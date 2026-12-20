"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface ReactiveDotGridProps {
  /** Distance in pixels between dot centers. */
  spacing?: number;
  /** Base dot radius in pixels at rest. */
  radius?: number;
  /** Cursor influence radius in pixels. */
  interactionRadius?: number;
  /** Maximum radial displacement in pixels when pushed by the cursor. */
  maxOffset?: number;
  /** Applies a soft radial fade mask around the edges of the grid. */
  masked?: boolean;
  /** Additional classes merged onto the outer wrapper. */
  className?: string;
}

interface Dot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const MAX_RADIUS_BOOST = 0.6;
const STIFFNESS = 0.12;
const DAMPING = 0.78;
const SETTLE_EPSILON = 0.01;
const TWO_PI = Math.PI * 2;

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

export function ReactiveDotGrid({
  spacing = 26,
  radius = 1.15,
  interactionRadius = 150,
  maxOffset = 7,
  masked = true,
  className,
}: ReactiveDotGridProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const safeSpacing = Math.max(8, spacing);
    const safeRadius = Math.max(0.4, radius);
    const safeInteractionRadius = Math.max(1, interactionRadius);
    const radiusSq = safeInteractionRadius * safeInteractionRadius;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

    let reducedMotion = reducedMotionQuery.matches;
    let isDark = resolveIsDark(container);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: Dot[] = [];
    let rafId: number | null = null;

    const pointer = {
      active: false,
      x: 0,
      y: 0,
    };

    function buildGrid() {
      const rect = container!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width <= 0 || height <= 0) {
        dots = [];
        return;
      }

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.max(1, Math.floor(width * dpr));
      canvas!.height = Math.max(1, Math.floor(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / safeSpacing) + 1;
      const rows = Math.ceil(height / safeSpacing) + 1;
      const offsetX = (width - (cols - 1) * safeSpacing) / 2;
      const offsetY = (height - (rows - 1) * safeSpacing) / 2;

      const nextDots: Dot[] = [];
      for (let row = 0; row < rows; row++) {
        const baseY = offsetY + row * safeSpacing;
        for (let col = 0; col < cols; col++) {
          const baseX = offsetX + col * safeSpacing;
          nextDots.push({ baseX, baseY, x: 0, y: 0, vx: 0, vy: 0 });
        }
      }
      dots = nextDots;
    }

    function drawStatic() {
      if (width <= 0 || height <= 0) return;

      ctx!.clearRect(0, 0, width, height);
      ctx!.fillStyle = isDark
        ? "rgba(255, 255, 255, 0.14)"
        : "rgba(24, 24, 27, 0.14)";
      ctx!.beginPath();

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        dot.x = 0;
        dot.y = 0;
        dot.vx = 0;
        dot.vy = 0;
        ctx!.moveTo(dot.baseX + safeRadius, dot.baseY);
        ctx!.arc(dot.baseX, dot.baseY, safeRadius, 0, TWO_PI);
      }

      ctx!.fill();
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

      ctx!.clearRect(0, 0, width, height);

      const rgb = isDark ? "255, 255, 255" : "24, 24, 27";
      const baseAlpha = 0.14;
      const peakAlpha = isDark ? 0.55 : 0.45;
      const alphaDelta = peakAlpha - baseAlpha;

      let hasMotion = false;
      const activeIndices: number[] = [];
      const activeInfluences: number[] = [];

      ctx!.fillStyle = `rgba(${rgb}, ${baseAlpha})`;
      ctx!.beginPath();

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let targetX = 0;
        let targetY = 0;
        let influence = 0;

        if (pointer.active) {
          const dx = dot.baseX - pointer.x;
          const dy = dot.baseY - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            const t = 1 - dist / safeInteractionRadius;
            influence = t * t;

            if (dist > 0.001) {
              const push = influence * maxOffset;
              targetX = (dx / dist) * push;
              targetY = (dy / dist) * push;
            }
          }
        }

        dot.vx = (dot.vx + (targetX - dot.x) * STIFFNESS) * DAMPING;
        dot.vy = (dot.vy + (targetY - dot.y) * STIFFNESS) * DAMPING;
        dot.x += dot.vx;
        dot.y += dot.vy;

        if (
          Math.abs(dot.x - targetX) > SETTLE_EPSILON ||
          Math.abs(dot.y - targetY) > SETTLE_EPSILON ||
          Math.abs(dot.vx) > SETTLE_EPSILON ||
          Math.abs(dot.vy) > SETTLE_EPSILON
        ) {
          hasMotion = true;
        } else {
          dot.x = targetX;
          dot.y = targetY;
          dot.vx = 0;
          dot.vy = 0;
        }

        if (influence > 0) {
          activeIndices.push(i);
          activeInfluences.push(influence);
        } else {
          const drawX = dot.baseX + dot.x;
          const drawY = dot.baseY + dot.y;
          ctx!.moveTo(drawX + safeRadius, drawY);
          ctx!.arc(drawX, drawY, safeRadius, 0, TWO_PI);
        }
      }

      ctx!.fill();

      for (let i = 0; i < activeIndices.length; i++) {
        const dot = dots[activeIndices[i]];
        const influence = activeInfluences[i];
        const drawX = dot.baseX + dot.x;
        const drawY = dot.baseY + dot.y;
        const nextRadius = safeRadius + MAX_RADIUS_BOOST * influence;
        const alpha = baseAlpha + alphaDelta * influence;

        ctx!.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx!.beginPath();
        ctx!.arc(drawX, drawY, nextRadius, 0, TWO_PI);
        ctx!.fill();
      }

      if (hasMotion) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    function startLoop() {
      if (reducedMotion || rafId !== null) return;
      rafId = window.requestAnimationFrame(step);
    }

    function handlePointerMove(event: PointerEvent) {
      if (reducedMotion || event.pointerType === "touch") return;

      const rect = canvas!.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;

      const withinZone =
        px >= -safeInteractionRadius &&
        px <= rect.width + safeInteractionRadius &&
        py >= -safeInteractionRadius &&
        py <= rect.height + safeInteractionRadius;

      if (withinZone) {
        pointer.active = true;
        pointer.x = px;
        pointer.y = py;
        startLoop();
      } else if (pointer.active) {
        pointer.active = false;
        startLoop();
      }
    }

    function clearPointer() {
      if (!pointer.active) return;
      pointer.active = false;
      startLoop();
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        pointer.active = false;
        stopLoop();
        drawStatic();
      }
    }

    function attachPointerListeners() {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("blur", clearPointer);
      document.addEventListener("pointerleave", clearPointer);
      document.addEventListener("visibilitychange", handleVisibilityChange);
    }

    function detachPointerListeners() {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", clearPointer);
      document.removeEventListener("pointerleave", clearPointer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    }

    function handleThemeUpdate() {
      const nextDark = resolveIsDark(container);
      if (nextDark === isDark) return;
      isDark = nextDark;
      if (reducedMotion || rafId === null) {
        if (pointer.active && !reducedMotion) {
          startLoop();
        } else {
          drawStatic();
        }
      }
    }

    function handleReducedMotionChange(event: MediaQueryListEvent) {
      reducedMotion = event.matches;
      if (reducedMotion) {
        pointer.active = false;
        stopLoop();
        detachPointerListeners();
        drawStatic();
      } else {
        attachPointerListeners();
      }
    }

    buildGrid();
    drawStatic();

    if (!reducedMotion) {
      attachPointerListeners();
    }

    const resizeObserver = new ResizeObserver(() => {
      stopLoop();
      buildGrid();
      if (pointer.active && !reducedMotion) {
        startLoop();
      } else {
        drawStatic();
      }
    });
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(handleThemeUpdate);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const nearestThemed = container.closest(".light, .dark");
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
      detachPointerListeners();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      colorSchemeQuery.removeEventListener("change", handleThemeUpdate);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
    };
  }, [spacing, radius, interactionRadius, maxOffset]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        masked &&
          "[mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
