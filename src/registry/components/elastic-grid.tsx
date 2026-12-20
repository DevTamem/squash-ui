"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface ElasticGridProps {
  /** Spacing in pixels between grid lines. */
  cellSize?: number;
  /** Stroke width in pixels for grid lines. */
  lineWidth?: number;
  /** Cursor influence radius in pixels. */
  interactionRadius?: number;
  /** Maximum radial vertex displacement in pixels. */
  strength?: number;
  /** Applies a soft radial fade mask around the edges of the grid. */
  masked?: boolean;
  /** Additional classes merged onto the canvas element. */
  className?: string;
}

interface Vertex {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  influence: number;
}

const STIFFNESS = 0.1;
const DAMPING = 0.76;
const SETTLE_EPSILON = 0.01;
const BASE_ALPHA = 0.09;
const PEAK_ALPHA = 0.28;
// Normalizes f(u) = (1 - u)^2 * (u / (u + 0.14)) so peak displacement equals `strength`
const CORE_SOFTNESS_RATIO = 0.14;
const PROFILE_PEAK_SCALE = 2.71;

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

export function ElasticGrid({
  cellSize = 40,
  lineWidth = 1,
  interactionRadius = 170,
  strength = 16,
  masked = true,
  className,
}: ElasticGridProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const safeCellSize = Math.max(12, cellSize);
    const safeLineWidth = Math.max(0.5, lineWidth);
    const safeInteractionRadius = Math.max(1, interactionRadius);
    const radiusSq = safeInteractionRadius * safeInteractionRadius;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

    let reducedMotion = reducedMotionQuery.matches;
    let isDark = resolveIsDark(canvas);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let vertices: Vertex[] = [];
    let rafId: number | null = null;

    const pointer = {
      active: false,
      x: 0,
      y: 0,
    };

    function buildMesh() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width <= 0 || height <= 0) {
        cols = 0;
        rows = 0;
        vertices = [];
        return;
      }

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.max(1, Math.floor(width * dpr));
      canvas!.height = Math.max(1, Math.floor(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const innerCols = Math.ceil(width / safeCellSize) + 1;
      const innerRows = Math.ceil(height / safeCellSize) + 1;
      const offsetX = (width - (innerCols - 1) * safeCellSize) / 2;
      const offsetY = (height - (innerRows - 1) * safeCellSize) / 2;

      // Include 1 extra row/column outside every edge so deformed lines never pull away.
      cols = innerCols + 2;
      rows = innerRows + 2;

      const nextVertices: Vertex[] = new Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        const baseY = offsetY + (r - 1) * safeCellSize;
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + (c - 1) * safeCellSize;
          nextVertices[r * cols + c] = {
            baseX,
            baseY,
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            influence: 0,
          };
        }
      }
      vertices = nextVertices;
    }

    function drawStatic() {
      if (width <= 0 || height <= 0 || cols === 0 || rows === 0) return;

      ctx!.clearRect(0, 0, width, height);
      ctx!.lineWidth = safeLineWidth;
      ctx!.strokeStyle = isDark
        ? `rgba(255, 255, 255, ${BASE_ALPHA})`
        : `rgba(24, 24, 27, ${BASE_ALPHA})`;

      for (let i = 0; i < vertices.length; i++) {
        const v = vertices[i];
        v.x = 0;
        v.y = 0;
        v.vx = 0;
        v.vy = 0;
        v.influence = 0;
      }

      ctx!.beginPath();
      for (let r = 0; r < rows; r++) {
        const first = vertices[r * cols];
        const last = vertices[r * cols + (cols - 1)];
        ctx!.moveTo(first.baseX, first.baseY);
        ctx!.lineTo(last.baseX, last.baseY);
      }
      for (let c = 0; c < cols; c++) {
        const first = vertices[c];
        const last = vertices[(rows - 1) * cols + c];
        ctx!.moveTo(first.baseX, first.baseY);
        ctx!.lineTo(last.baseX, last.baseY);
      }
      ctx!.stroke();
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function step() {
      rafId = null;
      if (reducedMotion || width <= 0 || height <= 0 || cols === 0 || rows === 0) {
        return;
      }

      ctx!.clearRect(0, 0, width, height);
      ctx!.lineWidth = safeLineWidth;

      let hasMotion = false;

      for (let i = 0; i < vertices.length; i++) {
        const v = vertices[i];
        let targetX = 0;
        let targetY = 0;
        let influence = 0;

        if (pointer.active) {
          const dx = v.baseX - pointer.x;
          const dy = v.baseY - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            const u = dist / safeInteractionRadius;
            const falloff = 1 - u;
            influence = falloff * falloff;

            if (dist > 0.001) {
              const smoothDent =
                influence *
                (u / (u + CORE_SOFTNESS_RATIO)) *
                PROFILE_PEAK_SCALE *
                strength;
              targetX = (dx / dist) * smoothDent;
              targetY = (dy / dist) * smoothDent;
            }
          }
        }

        v.vx = (v.vx + (targetX - v.x) * STIFFNESS) * DAMPING;
        v.vy = (v.vy + (targetY - v.y) * STIFFNESS) * DAMPING;
        v.x += v.vx;
        v.y += v.vy;
        v.influence = influence;

        if (
          Math.abs(v.x - targetX) > SETTLE_EPSILON ||
          Math.abs(v.y - targetY) > SETTLE_EPSILON ||
          Math.abs(v.vx) > SETTLE_EPSILON ||
          Math.abs(v.vy) > SETTLE_EPSILON
        ) {
          hasMotion = true;
        } else {
          v.x = targetX;
          v.y = targetY;
          v.vx = 0;
          v.vy = 0;
        }
      }

      const rgb = isDark ? "255, 255, 255" : "24, 24, 27";
      const alphaDelta = PEAK_ALPHA - BASE_ALPHA;

      // Batch all rest-opacity segments into a single stroke call; collect
      // cursor-brightened segments to draw with smooth local depth.
      const brightSegments: number[] = [];

      ctx!.strokeStyle = `rgba(${rgb}, ${BASE_ALPHA})`;
      ctx!.beginPath();

      // Horizontal segments
      for (let r = 0; r < rows; r++) {
        const rowOffset = r * cols;
        for (let c = 0; c < cols - 1; c++) {
          const a = vertices[rowOffset + c];
          const b = vertices[rowOffset + c + 1];
          const segInfluence = Math.max(a.influence, b.influence);
          const ax = a.baseX + a.x;
          const ay = a.baseY + a.y;
          const bx = b.baseX + b.x;
          const by = b.baseY + b.y;

          if (segInfluence > 0.002) {
            brightSegments.push(ax, ay, bx, by, segInfluence);
          } else {
            ctx!.moveTo(ax, ay);
            ctx!.lineTo(bx, by);
          }
        }
      }

      // Vertical segments
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows - 1; r++) {
          const a = vertices[r * cols + c];
          const b = vertices[(r + 1) * cols + c];
          const segInfluence = Math.max(a.influence, b.influence);
          const ax = a.baseX + a.x;
          const ay = a.baseY + a.y;
          const bx = b.baseX + b.x;
          const by = b.baseY + b.y;

          if (segInfluence > 0.002) {
            brightSegments.push(ax, ay, bx, by, segInfluence);
          } else {
            ctx!.moveTo(ax, ay);
            ctx!.lineTo(bx, by);
          }
        }
      }

      ctx!.stroke();

      for (let i = 0; i < brightSegments.length; i += 5) {
        const ax = brightSegments[i];
        const ay = brightSegments[i + 1];
        const bx = brightSegments[i + 2];
        const by = brightSegments[i + 3];
        const segInfluence = brightSegments[i + 4];
        const alpha = BASE_ALPHA + alphaDelta * segInfluence;

        ctx!.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx!.beginPath();
        ctx!.moveTo(ax, ay);
        ctx!.lineTo(bx, by);
        ctx!.stroke();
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
      const nextDark = resolveIsDark(canvas);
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

    buildMesh();
    drawStatic();

    if (!reducedMotion) {
      attachPointerListeners();
    }

    const resizeObserver = new ResizeObserver(() => {
      stopLoop();
      buildMesh();
      if (pointer.active && !reducedMotion) {
        startLoop();
      } else {
        drawStatic();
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
      detachPointerListeners();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      colorSchemeQuery.removeEventListener("change", handleThemeUpdate);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
    };
  }, [cellSize, lineWidth, interactionRadius, strength]);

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
