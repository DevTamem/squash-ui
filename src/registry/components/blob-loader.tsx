"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface BlobLoaderProps {
  isLoading: boolean;
  label?: string | string[];
  labelInterval?: number;
  color?: string;
  size?: number;
  feel?: SpringFeel;
  minDuration?: number;
  onComplete?: () => void;
  contained?: boolean;
  className?: string;
  labelClassName?: string;
}

type LoaderPhase = "loading" | "pinching" | "bursting" | "fading" | "done";

interface FeelTuning {
  speed: number;
  wobbleScale: number;
  squashScale: number;
  floatScale: number;
}

const NUM_POINTS = 10;
const PINCH_MS = 200;
const PINCH_RATIO = 0.62;
const OUTER_BURST_MS = 620;
const INNER_DELAY_MS = 270;
const INNER_BURST_MS = 640;
const TOTAL_BURST_MS = INNER_DELAY_MS + INNER_BURST_MS;
const REDUCED_FADE_MS = 260;

function getFeelTuning(feel: SpringFeel): FeelTuning {
  const spring = SPRINGS[feel] as { stiffness?: number; damping?: number };
  const stiffness = spring.stiffness ?? 450;
  const damping = spring.damping ?? 18;

  const speed = 0.85 + (stiffness / 600) * 0.45;
  const energy = Math.min(1.35, Math.max(0.85, 22 / damping));

  return {
    speed,
    wobbleScale: energy,
    squashScale: energy,
    floatScale: Math.min(1.25, energy),
  };
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function createCubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const sampleX = (u: number) =>
    ((1 - 3 * x2 + 3 * x1) * u + (3 * x2 - 6 * x1)) * u * u + 3 * x1 * u;
  const sampleY = (u: number) =>
    ((1 - 3 * y2 + 3 * y1) * u + (3 * y2 - 6 * y1)) * u * u + 3 * y1 * u;
  const slopeX = (u: number) =>
    3 * (1 - 3 * x2 + 3 * x1) * u * u + 2 * (3 * x2 - 6 * x1) * u + 3 * x1;

  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;

    let u = x;
    for (let i = 0; i < 6; i++) {
      const err = sampleX(u) - x;
      if (Math.abs(err) < 1e-5) break;
      const d = slopeX(u);
      if (Math.abs(d) < 1e-6) break;
      u -= err / d;
    }

    if (u < 0 || u > 1 || Number.isNaN(u)) {
      let lo = 0;
      let hi = 1;
      u = x;
      for (let i = 0; i < 10; i++) {
        const val = sampleX(u);
        if (val < x) lo = u;
        else hi = u;
        u = (lo + hi) * 0.5;
      }
    }

    return sampleY(u);
  };
}

const EASE_OUTER_BURST = createCubicBezier(0.16, 1, 0.3, 1);
const EASE_INNER_BURST = createCubicBezier(0.22, 1, 0.36, 1);

function buildBlobPath(
  t: number,
  radius: number,
  wobbleAmplitude: number,
  tuning: FeelTuning
): string {
  const scaleX =
    1 + Math.sin(t * 2.7) * 0.06 * wobbleAmplitude * tuning.squashScale;
  const scaleY = 1 / scaleX;
  const offsetY = Math.sin(t * 2.0) * 6 * wobbleAmplitude * tuning.floatScale;
  // Compensate quadratic midpoint chord shrinkage as blob approaches a pure circle
  const circleRadius = radius * (1 + (1 - wobbleAmplitude) * 0.025);

  const xs = new Array<number>(NUM_POINTS);
  const ys = new Array<number>(NUM_POINTS);

  for (let i = 0; i < NUM_POINTS; i++) {
    const angle = (i / NUM_POINTS) * Math.PI * 2;
    const wobble =
      Math.sin(t * 2.1 + angle * 2) * 0.09 +
      Math.sin(t * 3.4 - angle * 3) * 0.055 +
      Math.cos(t * 1.5 + angle * 4) * 0.035;

    const r = circleRadius * (1 + wobble * wobbleAmplitude * tuning.wobbleScale);
    xs[i] = Math.cos(angle) * r * scaleX;
    ys[i] = Math.sin(angle) * r * scaleY + offsetY;
  }

  const startX = (xs[NUM_POINTS - 1] + xs[0]) * 0.5;
  const startY = (ys[NUM_POINTS - 1] + ys[0]) * 0.5;
  let d = `M ${startX.toFixed(2)} ${startY.toFixed(2)}`;

  for (let i = 0; i < NUM_POINTS; i++) {
    const next = (i + 1) % NUM_POINTS;
    const midX = (xs[i] + xs[next]) * 0.5;
    const midY = (ys[i] + ys[next]) * 0.5;
    d += ` Q ${xs[i].toFixed(2)} ${ys[i].toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`;
  }

  return `${d} Z`;
}

export function BlobLoader({
  isLoading,
  label,
  labelInterval = 1800,
  color,
  size = 88,
  feel = "playful",
  minDuration = 600,
  onComplete,
  contained = false,
  className,
  labelClassName,
}: BlobLoaderProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const uid = React.useId();
  const backdropMaskId = `${uid}-backdrop-mask`;
  const waveMaskId = `${uid}-wave-mask`;

  const overlayRef = React.useRef<HTMLDivElement>(null);
  const blobPathRef = React.useRef<SVGPathElement>(null);
  const backdropHoleRef = React.useRef<SVGCircleElement>(null);
  const waveOuterRef = React.useRef<SVGCircleElement>(null);
  const waveInnerRef = React.useRef<SVGCircleElement>(null);

  const dimsRef = React.useRef({ width: 0, height: 0, maxRadius: 900 });
  const startedAtRef = React.useRef<number | null>(null);
  const hasLoadedRef = React.useRef(isLoading);
  const timersRef = React.useRef<number[]>([]);
  const onCompleteRef = React.useRef(onComplete);

  const animRef = React.useRef<{
    stage: "loading" | "pinching" | "bursting" | "idle";
    t: number;
    stageStartMs: number;
    wobbleAmplitude: number;
    portalOpened: boolean;
  }>({
    stage: isLoading ? "loading" : "idle",
    t: 0,
    stageStartMs: 0,
    wobbleAmplitude: 1,
    portalOpened: false,
  });

  React.useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const [exitPhase, setExitPhase] = React.useState<
    "none" | "pinching" | "bursting" | "fading" | "done"
  >(() => (isLoading ? "none" : "done"));
  const [labelIndex, setLabelIndex] = React.useState(0);

  const phase: LoaderPhase = isLoading
    ? "loading"
    : exitPhase === "none"
      ? "loading"
      : exitPhase;
  const isDone = phase === "done";

  const feelTuning = React.useMemo(() => getFeelTuning(feel), [feel]);
  const feelTuningRef = React.useRef(feelTuning);
  React.useEffect(() => {
    feelTuningRef.current = feelTuning;
  }, [feelTuning]);

  const initialBlobPath = React.useMemo(
    () => buildBlobPath(0, size / 2, 1, feelTuning),
    [size, feelTuning]
  );

  const labels = React.useMemo(
    () =>
      Array.isArray(label) ? label : typeof label === "string" ? [label] : [],
    [label]
  );
  const labelArrayKey = Array.isArray(label) ? label.join("\u0000") : "";

  const clearTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const scheduleTimer = React.useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  // Measure overlay dimensions via ResizeObserver so portal clears all corners
  React.useEffect(() => {
    if (phase === "done") return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const updateDims = () => {
      const rect = overlay.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        dimsRef.current = {
          width: rect.width,
          height: rect.height,
          maxRadius: Math.hypot(rect.width * 0.5, rect.height * 0.5) * 1.08,
        };
      }
    };

    updateDims();
    const observer = new ResizeObserver(updateDims);
    observer.observe(overlay);

    return () => {
      observer.disconnect();
    };
  }, [phase]);

  // Continuous 60fps SVG liquid spline + portal pop loop
  React.useEffect(() => {
    if (isDone || prefersReducedMotion) return;

    let rafId: number | null = null;
    let lastNow = performance.now();
    const baseRadius = size / 2;
    const pinchedRadius = baseRadius * PINCH_RATIO;

    const tick = (now: number) => {
      rafId = null;
      const dt = Math.min(Math.max((now - lastNow) / 1000, 0), 0.05);
      lastNow = now;

      const state = animRef.current;
      const tuning = feelTuningRef.current;

      if (state.stage === "loading") {
        state.t += dt * tuning.speed;
        state.wobbleAmplitude = 1;

        if (blobPathRef.current) {
          blobPathRef.current.style.opacity = "1";
          blobPathRef.current.setAttribute(
            "d",
            buildBlobPath(state.t, baseRadius, 1, tuning)
          );
        }
        waveOuterRef.current?.setAttribute("r", "0");
        waveInnerRef.current?.setAttribute("r", "0");
        backdropHoleRef.current?.setAttribute("r", "0");

        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (state.stage === "pinching") {
        const p = Math.min((now - state.stageStartMs) / PINCH_MS, 1);
        const eased = easeInOutCubic(p);

        state.wobbleAmplitude = 1 - eased;
        state.t += dt * tuning.speed * state.wobbleAmplitude;
        const currentRadius =
          baseRadius - (baseRadius - pinchedRadius) * eased;

        if (blobPathRef.current) {
          blobPathRef.current.style.opacity = "1";
          blobPathRef.current.setAttribute(
            "d",
            buildBlobPath(
              state.t,
              currentRadius,
              state.wobbleAmplitude,
              tuning
            )
          );
        }

        if (p >= 1) {
          // Seamless handoff to bursting on exact same radius and frame
          state.stage = "bursting";
          state.stageStartMs = now;
          state.portalOpened = false;

          if (blobPathRef.current) {
            blobPathRef.current.style.opacity = "0";
          }
          waveOuterRef.current?.setAttribute("r", pinchedRadius.toFixed(2));
          waveInnerRef.current?.setAttribute("r", "0");
          backdropHoleRef.current?.setAttribute("r", "0");
          setExitPhase("bursting");
        }

        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (state.stage === "bursting") {
        const elapsed = now - state.stageStartMs;
        const maxRadius = dimsRef.current.maxRadius;

        const outerP = Math.min(elapsed / OUTER_BURST_MS, 1);
        const outerR =
          pinchedRadius +
          (maxRadius - pinchedRadius) * EASE_OUTER_BURST(outerP);
        waveOuterRef.current?.setAttribute("r", outerR.toFixed(2));

        let innerR = 0;
        if (elapsed >= INNER_DELAY_MS) {
          if (!state.portalOpened) {
            state.portalOpened = true;
            if (overlayRef.current) {
              overlayRef.current.style.pointerEvents = "none";
            }
          }
          const innerP = Math.min(
            (elapsed - INNER_DELAY_MS) / INNER_BURST_MS,
            1
          );
          innerR = maxRadius * EASE_INNER_BURST(innerP);
          waveInnerRef.current?.setAttribute("r", innerR.toFixed(2));
          backdropHoleRef.current?.setAttribute("r", innerR.toFixed(2));
        }

        if (elapsed >= TOTAL_BURST_MS) {
          state.stage = "idle";
          waveOuterRef.current?.setAttribute("r", maxRadius.toFixed(2));
          waveInnerRef.current?.setAttribute("r", maxRadius.toFixed(2));
          backdropHoleRef.current?.setAttribute("r", maxRadius.toFixed(2));
          setExitPhase("done");
          onCompleteRef.current?.();
          return;
        }

        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isDone, prefersReducedMotion, size]);

  // State machine transitions driven by isLoading
  React.useEffect(() => {
    clearTimers();

    if (isLoading) {
      hasLoadedRef.current = true;
      startedAtRef.current = performance.now();

      animRef.current = {
        stage: "loading",
        t: 0,
        stageStartMs: 0,
        wobbleAmplitude: 1,
        portalOpened: false,
      };

      if (overlayRef.current) {
        overlayRef.current.style.pointerEvents = "";
      }
      if (blobPathRef.current) {
        blobPathRef.current.style.opacity = "1";
      }
      waveOuterRef.current?.setAttribute("r", "0");
      waveInnerRef.current?.setAttribute("r", "0");
      backdropHoleRef.current?.setAttribute("r", "0");

      scheduleTimer(() => {
        setExitPhase("none");
        setLabelIndex(0);
      }, 0);

      return () => {
        clearTimers();
      };
    }

    if (!hasLoadedRef.current) {
      return;
    }

    const elapsed =
      startedAtRef.current !== null
        ? performance.now() - startedAtRef.current
        : minDuration;
    const waitMs = Math.max(0, minDuration - elapsed);

    scheduleTimer(() => {
      if (prefersReducedMotion) {
        setExitPhase("fading");
        scheduleTimer(() => {
          setExitPhase("done");
          onCompleteRef.current?.();
        }, REDUCED_FADE_MS);
        return;
      }

      // Refresh container dimensions right before pinching
      const rect = overlayRef.current?.getBoundingClientRect();
      if (rect && rect.width > 0 && rect.height > 0) {
        dimsRef.current = {
          width: rect.width,
          height: rect.height,
          maxRadius: Math.hypot(rect.width * 0.5, rect.height * 0.5) * 1.08,
        };
      }

      animRef.current.stage = "pinching";
      animRef.current.stageStartMs = performance.now();
      setExitPhase("pinching");
    }, waitMs);

    return () => {
      clearTimers();
    };
  }, [isLoading, minDuration, prefersReducedMotion, clearTimers, scheduleTimer]);

  // Auto-advance array labels while loading (stops cleanly on last message)
  React.useEffect(() => {
    if (phase !== "loading" || !Array.isArray(label) || label.length <= 1) {
      return;
    }

    const total = label.length;
    const resetTimer = window.setTimeout(() => {
      setLabelIndex(0);
    }, 0);

    const intervalId = window.setInterval(() => {
      setLabelIndex((prev) => Math.min(prev + 1, total - 1));
    }, Math.max(labelInterval, 400));

    return () => {
      window.clearTimeout(resetTimer);
      window.clearInterval(intervalId);
    };
  }, [phase, label, labelArrayKey, labelInterval]);

  // Lock body scroll for full-screen loader while active
  React.useEffect(() => {
    if (contained || phase === "done" || typeof document === "undefined") {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [contained, phase]);

  if (phase === "done") {
    return null;
  }

  const activeLabel =
    labels.length > 0 ? labels[Math.min(labelIndex, labels.length - 1)] : null;
  const showLabel = phase === "loading" && activeLabel !== null;

  return (
    <motion.div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-busy={isLoading}
      initial={false}
      animate={
        prefersReducedMotion
          ? {
              opacity: phase === "fading" ? 0 : 1,
              transition: {
                duration: REDUCED_FADE_MS / 1000,
                ease: "easeOut",
              },
            }
          : { opacity: 1 }
      }
      className={cn(
        contained ? "absolute inset-0 z-40" : "fixed inset-0 z-50",
        "flex items-center justify-center overflow-hidden select-none",
        phase === "fading" ? "pointer-events-none" : "pointer-events-auto",
        className
      )}
    >
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <mask id={backdropMaskId} maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            <circle
              ref={backdropHoleRef}
              cx="50%"
              cy="50%"
              r="0"
              fill="black"
            />
          </mask>

          <mask id={waveMaskId} maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="100%" height="100%" fill="black" />
            <circle ref={waveOuterRef} cx="50%" cy="50%" r="0" fill="white" />
            <circle ref={waveInnerRef} cx="50%" cy="50%" r="0" fill="black" />
          </mask>
        </defs>

        {/* Backdrop layer with center portal cutout */}
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="currentColor"
          mask={`url(#${backdropMaskId})`}
          className="text-white dark:text-zinc-950"
        />

        {/* Color wave / shockwave ring layer during portal pop */}
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill={color ?? "currentColor"}
          mask={`url(#${waveMaskId})`}
          className={cn(!color && "text-zinc-950 dark:text-zinc-100")}
        />

        {/* Centered liquid blob */}
        <svg x="50%" y="50%" overflow="visible">
          {prefersReducedMotion ? (
            <circle
              cx="0"
              cy="0"
              r={size / 2}
              fill={color ?? "currentColor"}
              className={cn(
                !color && "text-zinc-950 dark:text-zinc-100",
                phase === "loading" && "animate-pulse"
              )}
            />
          ) : (
            <path
              ref={blobPathRef}
              d={initialBlobPath}
              fill={color ?? "currentColor"}
              className={cn(!color && "text-zinc-950 dark:text-zinc-100")}
            />
          )}
        </svg>
      </svg>

      {activeLabel !== null ? (
        <motion.div
          initial={false}
          animate={
            showLabel
              ? { opacity: 1, y: 0, transition: { duration: 0.16 } }
              : {
                  opacity: 0,
                  y: 6,
                  transition: { duration: 0.12, ease: "easeIn" },
                }
          }
          style={{ marginTop: size + 56 }}
          className={cn(
            "pointer-events-none relative z-10 min-h-5 max-w-xs px-4 text-center text-sm font-medium text-zinc-600 dark:text-zinc-400",
            labelClassName
          )}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={activeLabel}
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
              }
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {activeLabel}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </motion.div>
  );
}
