"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type RibbonPreset = "loop" | "wave" | "arc";

export interface ScrollRibbonProps {
  /** Built-in centerline geometry preset. Ignored when a custom `path` is provided. */
  preset?: RibbonPreset;
  /** Optional custom SVG centerline `d` string overriding `preset`. */
  path?: string;
  /** Optional custom SVG `viewBox`. Defaults to the active preset's viewBox. */
  viewBox?: string;
  /** Reverses the drawing direction along the sampled centerline. */
  reverse?: boolean;
  /** Minimum ribbon thickness on sharp twists, in SVG units. */
  minWidth?: number;
  /** Maximum ribbon thickness on broad horizontal sweeps, in SVG units. */
  maxWidth?: number;
  /** Angle in degrees of the virtual flat calligraphy nib controlling pinch vs. flare. */
  nibAngle?: number;
  /** Ink tone: `"mono"` uses `currentColor`; `"accent"` uses a warm gold to cobalt gradient. */
  tone?: "mono" | "accent";
  /** Enables subtle velocity-driven nib pressure that swells ribbon thickness during fast scrolls. */
  squish?: boolean;
  /** `useScroll` intersection offset controlling when the ribbon starts and finishes drawing. */
  offset?: NonNullable<Parameters<typeof useScroll>[0]>["offset"];
  /** Optional scrollable container ref passed to `useScroll({ container })`. Defaults to `window` scroll. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Spring preset controlling scroll-progress smoothing (derived with high damping >= 36 for silky glide). */
  feel?: SpringFeel;
  /** Optional overlay content (plain ReactNode fades/rises in across progress 0.22–0.60, or pass a render function). */
  children?:
    | React.ReactNode
    | ((progress: MotionValue<number>) => React.ReactNode);
  /** Additional classes merged onto the outer wrapper `<div>`. */
  className?: string;
  /** Additional classes merged onto the `<svg>` element. */
  svgClassName?: string;
}

interface RibbonSample {
  x: number;
  y: number;
  nx: number;
  ny: number;
  halfWidth: number;
}

const SAMPLES = 180;

const PRESET_PATHS: Record<RibbonPreset, { d: string; viewBox: string }> = {
  loop: {
    viewBox: "0 0 1200 320",
    d: [
      "M 1220 150",
      "C 1105 170, 1010 228, 920 225",
      "C 830 222, 715 210, 715 165",
      "C 715 120, 755 90, 800 90",
      "C 845 90, 885 165, 830 225",
      "C 775 285, 700 268, 620 255",
      "C 520 238, 465 145, 390 145",
      "C 275 145, 135 235, -20 225",
    ].join(" "),
  },
  wave: {
    viewBox: "0 0 1200 260",
    d: [
      "M 1220 150",
      "C 1070 65, 930 65, 790 135",
      "C 650 205, 520 205, 380 130",
      "C 240 55, 110 85, -20 165",
    ].join(" "),
  },
  arc: {
    viewBox: "0 0 1200 220",
    d: [
      "M 1220 65",
      "C 940 45, 720 135, 540 155",
      "C 340 178, 160 155, -20 120",
    ].join(" "),
  },
};

const DEFAULT_OFFSET: NonNullable<ScrollRibbonProps["offset"]> = [
  "start 85%",
  "end 35%",
];

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function getRibbonSpring(feel: SpringFeel) {
  const preset = SPRINGS[feel] as {
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
  const mass = preset.mass ?? 0.8;
  const stiffness = Math.round(
    Math.min(340, Math.max(170, (preset.stiffness ?? 450) * 0.52))
  );
  // Keep damping >= 36 so discrete mouse-wheel scrolling glides cleanly without bounce.
  const criticalDamping = 2 * Math.sqrt(stiffness * mass);
  const damping = Math.max(36, Math.round(criticalDamping * 1.25));

  return {
    stiffness,
    damping,
    mass,
    restDelta: 0.001,
    restSpeed: 0.001,
  };
}

function sampleCenterline(
  guide: SVGPathElement,
  reverse: boolean,
  minWidth: number,
  maxWidth: number,
  nibAngle: number
): RibbonSample[] {
  const totalLength = guide.getTotalLength();
  if (!Number.isFinite(totalLength) || totalLength <= 0) {
    return [];
  }

  const rawPoints: { x: number; y: number }[] = new Array(SAMPLES + 1);
  for (let i = 0; i <= SAMPLES; i++) {
    const ratio = reverse ? (SAMPLES - i) / SAMPLES : i / SAMPLES;
    const pt = guide.getPointAtLength(ratio * totalLength);
    rawPoints[i] = { x: pt.x, y: pt.y };
  }

  const safeMin = Math.max(0.5, minWidth);
  const safeMax = Math.max(safeMin, maxWidth);
  const nibRad = (nibAngle * Math.PI) / 180;
  const cosNib = Math.cos(nibRad);
  const sinNib = Math.sin(nibRad);

  const samples: RibbonSample[] = new Array(SAMPLES + 1);
  for (let i = 0; i <= SAMPLES; i++) {
    const prev = rawPoints[Math.max(0, i - 1)];
    const next = rawPoints[Math.min(SAMPLES, i + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    const tx = dx / len;
    const ty = dy / len;
    const nx = -ty;
    const ny = tx;

    const factor = Math.abs(tx * cosNib + ty * sinNib);
    const t = i / SAMPLES;

    let endTaper = 1;
    if (t < 0.04) {
      const u = t / 0.04;
      endTaper = 0.22 + 0.78 * (u * u * (3 - 2 * u));
    } else if (t > 0.96) {
      const u = (1 - t) / 0.04;
      endTaper = 0.22 + 0.78 * (u * u * (3 - 2 * u));
    }

    const width =
      (safeMin + (safeMax - safeMin) * Math.pow(factor, 1.75)) * endTaper;

    samples[i] = {
      x: rawPoints[i].x,
      y: rawPoints[i].y,
      nx,
      ny,
      halfWidth: width / 2,
    };
  }

  return samples;
}

function buildRibbonD(
  samples: RibbonSample[],
  progress: number,
  pressure: number
): string {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0.002 || samples.length < 2) {
    return "";
  }

  const parts: string[] = [];

  // Snap cleanly to the complete ribbon at 100% with zero gap at the final sample.
  if (p >= 0.998) {
    const end = samples.length - 1;
    for (let i = 0; i <= end; i++) {
      const s = samples[i];
      const hw = s.halfWidth * pressure;
      const lx = s.x + s.nx * hw;
      const ly = s.y + s.ny * hw;
      parts.push(`${i === 0 ? "M" : "L"}${lx.toFixed(2)} ${ly.toFixed(2)}`);
    }
    for (let i = end; i >= 0; i--) {
      const s = samples[i];
      const hw = s.halfWidth * pressure;
      const rx = s.x - s.nx * hw;
      const ry = s.y - s.ny * hw;
      parts.push(`L${rx.toFixed(2)} ${ry.toFixed(2)}`);
    }
    parts.push("Z");
    return parts.join(" ");
  }

  const exactEnd = p * (samples.length - 1);
  const lastIdx = Math.floor(exactEnd);
  const nextIdx = Math.min(lastIdx + 1, samples.length - 1);
  const frac = exactEnd - lastIdx;

  const a = samples[lastIdx];
  const b = samples[nextIdx];

  const tipX = a.x + (b.x - a.x) * frac;
  const tipY = a.y + (b.y - a.y) * frac;

  // Smoothly taper the active leading edge over ~5 samples so the nib glides instead of ending flat.
  const leadWindow = 5;
  const finishBlend = p > 0.94 ? (p - 0.94) / 0.058 : 0;

  const getLeadScale = (idx: number) => {
    const distFromTip = exactEnd - idx;
    if (distFromTip >= leadWindow) return 1;
    const u = Math.max(0, distFromTip / leadWindow);
    const tapered = 0.15 + 0.85 * (u * u * (3 - 2 * u));
    return tapered + (1 - tapered) * finishBlend;
  };

  for (let i = 0; i <= lastIdx; i++) {
    const s = samples[i];
    const hw = s.halfWidth * pressure * getLeadScale(i);
    const lx = s.x + s.nx * hw;
    const ly = s.y + s.ny * hw;
    parts.push(`${i === 0 ? "M" : "L"}${lx.toFixed(2)} ${ly.toFixed(2)}`);
  }

  parts.push(`L${tipX.toFixed(2)} ${tipY.toFixed(2)}`);

  for (let i = lastIdx; i >= 0; i--) {
    const s = samples[i];
    const hw = s.halfWidth * pressure * getLeadScale(i);
    const rx = s.x - s.nx * hw;
    const ry = s.y - s.ny * hw;
    parts.push(`L${rx.toFixed(2)} ${ry.toFixed(2)}`);
  }

  parts.push("Z");
  return parts.join(" ");
}

function ScrollRibbonStatic({
  preset = "loop",
  path,
  viewBox,
  reverse = false,
  minWidth = 4,
  maxWidth = 28,
  nibAngle = 28,
  tone = "mono",
  children,
  className,
  svgClassName,
}: ScrollRibbonProps) {
  const guideRef = React.useRef<SVGPathElement>(null);
  const ribbonPathRef = React.useRef<SVGPathElement>(null);
  const gradientId = React.useId();
  const staticProgress = useMotionValue(1);

  const activePreset = PRESET_PATHS[preset];
  const activePath = path ?? activePreset.d;
  const activeViewBox = viewBox ?? activePreset.viewBox;

  useIsomorphicLayoutEffect(() => {
    const guide = guideRef.current;
    const ribbon = ribbonPathRef.current;
    if (!guide || !ribbon) return;

    const samples = sampleCenterline(
      guide,
      reverse,
      minWidth,
      maxWidth,
      nibAngle
    );
    ribbon.setAttribute("d", buildRibbonD(samples, 1, 1));
  }, [activePath, reverse, minWidth, maxWidth, nibAngle]);

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <svg
        aria-hidden="true"
        viewBox={activeViewBox}
        preserveAspectRatio="xMidYMid meet"
        className={cn(
          "block h-auto w-full text-zinc-900 dark:text-zinc-100",
          svgClassName
        )}
      >
        {tone === "accent" ? (
          <defs>
            <linearGradient
              id={gradientId}
              x1="100%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        ) : null}
        <path ref={guideRef} d={activePath} fill="none" stroke="none" />
        <path
          ref={ribbonPathRef}
          fill={tone === "accent" ? `url(#${gradientId})` : "currentColor"}
        />
      </svg>

      {typeof children === "function" ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
          {children(staticProgress)}
        </div>
      ) : children !== undefined && children !== null ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function ScrollRibbonAnimated({
  preset = "loop",
  path,
  viewBox,
  reverse = false,
  minWidth = 4,
  maxWidth = 28,
  nibAngle = 28,
  tone = "mono",
  squish = true,
  offset = DEFAULT_OFFSET,
  containerRef,
  feel = "playful",
  children,
  className,
  svgClassName,
}: ScrollRibbonProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const guideRef = React.useRef<SVGPathElement>(null);
  const ribbonPathRef = React.useRef<SVGPathElement>(null);
  const samplesRef = React.useRef<RibbonSample[]>([]);
  const gradientId = React.useId();

  const activePreset = PRESET_PATHS[preset];
  const activePath = path ?? activePreset.d;
  const activeViewBox = viewBox ?? activePreset.viewBox;

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    ...(containerRef ? { container: containerRef } : {}),
    offset,
  });

  const springConfig = React.useMemo(() => getRibbonSpring(feel), [feel]);
  const smoothProgress = useSpring(scrollYProgress, springConfig);
  const progressVelocity = useVelocity(smoothProgress);

  const overlayOpacity = useTransform(smoothProgress, [0.22, 0.6], [0, 1]);
  const overlayY = useTransform(smoothProgress, [0.22, 0.6], [16, 0]);

  const paintRibbon = React.useCallback(
    (progressValue: number) => {
      const ribbon = ribbonPathRef.current;
      if (!ribbon) return;

      let pressure = 1;
      if (squish) {
        const clamped = Math.min(Math.abs(progressVelocity.get()), 3);
        pressure = 1 + (clamped / 3) * 0.22;
      }

      ribbon.setAttribute(
        "d",
        buildRibbonD(samplesRef.current, progressValue, pressure)
      );
    },
    [progressVelocity, squish]
  );

  useIsomorphicLayoutEffect(() => {
    const guide = guideRef.current;
    const ribbon = ribbonPathRef.current;
    if (!guide || !ribbon) return;

    samplesRef.current = sampleCenterline(
      guide,
      reverse,
      minWidth,
      maxWidth,
      nibAngle
    );
    ribbon.setAttribute(
      "d",
      buildRibbonD(samplesRef.current, smoothProgress.get(), 1)
    );
  }, [activePath, reverse, minWidth, maxWidth, nibAngle, smoothProgress]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    paintRibbon(latest);
  });

  useMotionValueEvent(progressVelocity, "change", () => {
    if (squish) {
      paintRibbon(smoothProgress.get());
    }
  });

  return (
    <div
      ref={wrapperRef}
      className={cn("relative w-full overflow-hidden", className)}
    >
      <svg
        aria-hidden="true"
        viewBox={activeViewBox}
        preserveAspectRatio="xMidYMid meet"
        className={cn(
          "block h-auto w-full text-zinc-900 dark:text-zinc-100",
          svgClassName
        )}
      >
        {tone === "accent" ? (
          <defs>
            <linearGradient
              id={gradientId}
              x1="100%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        ) : null}
        <path ref={guideRef} d={activePath} fill="none" stroke="none" />
        <path
          ref={ribbonPathRef}
          fill={tone === "accent" ? `url(#${gradientId})` : "currentColor"}
        />
      </svg>

      {typeof children === "function" ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
          {children(smoothProgress)}
        </div>
      ) : children !== undefined && children !== null ? (
        <motion.div
          style={{ opacity: overlayOpacity, y: overlayY }}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6"
        >
          {children}
        </motion.div>
      ) : null}
    </div>
  );
}

export function ScrollRibbon(props: ScrollRibbonProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (prefersReducedMotion) {
    return <ScrollRibbonStatic {...props} />;
  }

  return <ScrollRibbonAnimated {...props} />;
}
