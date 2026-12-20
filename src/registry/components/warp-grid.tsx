"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface WarpGridProps {
  /** Optional scrollable container ref; defaults to tracking `window.scrollY`. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Spacing in pixels between grid lines at rest. */
  cellSize?: number;
  /** Stroke width in pixels for grid lines. */
  lineWidth?: number;
  /** Maximum vertical quadratic bow displacement in pixels during fast scrolling. */
  strength?: number;
  /** Applies a soft radial fade mask around the edges of the grid. */
  masked?: boolean;
  /** Additional classes merged onto the canvas element. */
  className?: string;
}

const STIFFNESS = 0.08;
const DAMPING = 0.78;
const TARGET_DECAY = 0.82;
const SETTLE_EPSILON = 0.001;
const BASE_ALPHA = 0.08;
const PEAK_ALPHA = 0.24;
const VELOCITY_SCALE = 55;
const STRETCH_FACTOR = 0.18;
const DRIFT_FACTOR = 0.35;
const OVERSCAN_ROWS = 3;

function resolveIsDark(element: HTMLElement | null): boolean {
  const nearestThemed = element?.closest(".light, .dark");
  if (nearestThemed) {
    return nearestThemed.classList.contains("dark");
  }
  const root = document.documentElement;
  if (root.classList.contains("dark")) return true;
  if (root.classList.contains("light")) return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function WarpGrid({
  containerRef,
  cellSize = 44,
  lineWidth = 1,
  strength = 28,
  masked = true,
  className,
}: WarpGridProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const safeCellSize = Math.max(12, cellSize);
    const safeLineWidth = Math.max(0.5, lineWidth);
    const scrollTarget = containerRef?.current ?? null;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

    let reducedMotion = reducedMotionQuery.matches;
    let isDark = resolveIsDark(canvas);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;

    function readScrollPos(): number {
      return scrollTarget ? scrollTarget.scrollTop : window.scrollY;
    }

    let scrollPos = readScrollPos();
    let lastScrollPos = scrollPos;
    let lastScrollTime = performance.now();
    let targetWarp = 0;
    let warp = 0;
    let warpVelocity = 0;

    function resizeCanvas() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width <= 0 || height <= 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.max(1, Math.floor(width * dpr));
      canvas!.height = Math.max(1, Math.floor(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(currentWarp: number, currentScroll: number) {
      if (width <= 0 || height <= 0) return;

      ctx!.clearRect(0, 0, width, height);
      ctx!.lineWidth = safeLineWidth;

      const rgb = isDark ? "255, 255, 255" : "24, 24, 27";
      const absWarp = Math.min(1, Math.abs(currentWarp));
      const alphaDelta = PEAK_ALPHA - BASE_ALPHA;

      // Vertical lines — crisp straight columns that subtly brighten near center with |warp|
      const cols = Math.ceil(width / safeCellSize) + 1;
      const offsetX = (width - (cols - 1) * safeCellSize) / 2;
      const halfWidth = width * 0.5;

      if (absWarp < SETTLE_EPSILON) {
        ctx!.strokeStyle = `rgba(${rgb}, ${BASE_ALPHA})`;
        ctx!.beginPath();
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * safeCellSize;
          ctx!.moveTo(x, 0);
          ctx!.lineTo(x, height);
        }
        ctx!.stroke();
      } else {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * safeCellSize;
          const distRatio =
            halfWidth > 0 ? Math.abs(x - halfWidth) / halfWidth : 0;
          const centerWeight = Math.max(0, 1 - distRatio);
          const colAlpha =
            BASE_ALPHA +
            alphaDelta * absWarp * (0.35 + 0.65 * centerWeight * centerWeight);

          ctx!.strokeStyle = `rgba(${rgb}, ${colAlpha.toFixed(3)})`;
          ctx!.beginPath();
          ctx!.moveTo(x, 0);
          ctx!.lineTo(x, height);
          ctx!.stroke();
        }
      }

      // Horizontal lines — subtly stretch apart with |warp|, drift with scroll, and bow quadratically
      const dynamicSpacing = safeCellSize * (1 + absWarp * STRETCH_FACTOR);
      const rawDrift = -(currentScroll * DRIFT_FACTOR);
      const wrappedDrift =
        ((rawDrift % safeCellSize) + safeCellSize) % safeCellSize;
      const normalizedPhase = wrappedDrift / safeCellSize;

      const centerY = height * 0.5;
      const halfRows =
        Math.ceil(centerY / dynamicSpacing) + OVERSCAN_ROWS;
      const bowControlOffset = -currentWarp * strength * 2;
      const horizAlpha = BASE_ALPHA + alphaDelta * absWarp;

      ctx!.strokeStyle = `rgba(${rgb}, ${horizAlpha.toFixed(3)})`;
      ctx!.beginPath();

      for (let r = -halfRows; r <= halfRows; r++) {
        const y = centerY + (r + normalizedPhase) * dynamicSpacing;
        if (
          y < -dynamicSpacing * OVERSCAN_ROWS ||
          y > height + dynamicSpacing * OVERSCAN_ROWS
        ) {
          continue;
        }

        ctx!.moveTo(0, y);
        if (absWarp < SETTLE_EPSILON) {
          ctx!.lineTo(width, y);
        } else {
          ctx!.quadraticCurveTo(halfWidth, y + bowControlOffset, width, y);
        }
      }

      ctx!.stroke();
    }

    function drawStatic() {
      targetWarp = 0;
      warp = 0;
      warpVelocity = 0;
      drawFrame(0, reducedMotion ? 0 : scrollPos);
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function step() {
      rafId = null;
      if (reducedMotion || width <= 0 || height <= 0) return;

      warpVelocity = (warpVelocity + (targetWarp - warp) * STIFFNESS) * DAMPING;
      warp += warpVelocity;
      targetWarp *= TARGET_DECAY;

      if (Math.abs(targetWarp) < SETTLE_EPSILON) {
        targetWarp = 0;
      }

      const isSettled =
        targetWarp === 0 &&
        Math.abs(warp) < SETTLE_EPSILON &&
        Math.abs(warpVelocity) < SETTLE_EPSILON;

      if (isSettled) {
        warp = 0;
        warpVelocity = 0;
        drawFrame(0, scrollPos);
        return;
      }

      drawFrame(warp, scrollPos);
      rafId = window.requestAnimationFrame(step);
    }

    function startLoop() {
      if (reducedMotion || rafId !== null) return;
      rafId = window.requestAnimationFrame(step);
    }

    function handleScroll() {
      if (reducedMotion) return;

      const now = performance.now();
      const dt = Math.min(Math.max(now - lastScrollTime, 8), 64);
      lastScrollTime = now;

      const nextScroll = readScrollPos();
      const delta = nextScroll - lastScrollPos;
      lastScrollPos = nextScroll;
      scrollPos = nextScroll;

      const normalizedDelta = (delta / dt) * 16.67;
      const instant = Math.max(
        -1,
        Math.min(1, normalizedDelta / VELOCITY_SCALE)
      );
      targetWarp = Math.max(-1, Math.min(1, targetWarp * 0.4 + instant * 0.75));

      startLoop();
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        stopLoop();
        drawStatic();
      }
    }

    function attachScrollListeners() {
      const eventSource: EventTarget = scrollTarget ?? window;
      eventSource.addEventListener("scroll", handleScroll, { passive: true });
      document.addEventListener("visibilitychange", handleVisibilityChange);
    }

    function detachScrollListeners() {
      const eventSource: EventTarget = scrollTarget ?? window;
      eventSource.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    }

    function handleThemeUpdate() {
      const nextDark = resolveIsDark(canvas);
      if (nextDark === isDark) return;
      isDark = nextDark;
      if (reducedMotion || rafId === null) {
        drawFrame(warp, reducedMotion ? 0 : scrollPos);
      }
    }

    function handleReducedMotionChange(event: MediaQueryListEvent) {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stopLoop();
        detachScrollListeners();
        drawStatic();
      } else {
        scrollPos = readScrollPos();
        lastScrollPos = scrollPos;
        lastScrollTime = performance.now();
        attachScrollListeners();
        drawStatic();
      }
    }

    resizeCanvas();
    drawStatic();

    if (!reducedMotion) {
      attachScrollListeners();
    }

    const resizeObserver = new ResizeObserver(() => {
      stopLoop();
      resizeCanvas();
      if (!reducedMotion && (Math.abs(warp) > SETTLE_EPSILON || targetWarp !== 0)) {
        startLoop();
      } else {
        drawFrame(warp, reducedMotion ? 0 : scrollPos);
      }
    });
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(handleThemeUpdate);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const nearestThemed = canvas.closest(".light, .dark");
    if (nearestThemed && nearestThemed !== document.documentElement) {
      themeObserver.observe(nearestThemed, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    colorSchemeQuery.addEventListener("change", handleThemeUpdate);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      stopLoop();
      detachScrollListeners();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      colorSchemeQuery.removeEventListener("change", handleThemeUpdate);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
    };
  }, [containerRef, cellSize, lineWidth, strength]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        masked &&
          "[mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]",
        className
      )}
    />
  );
}
