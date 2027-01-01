"use client";

import * as React from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

import { cn } from "@/lib/utils";

export type FocalStackDirection = "up" | "down";
export type FocalStackAlign = "left" | "center";

export interface FocalStackProps {
  /** Words stacked vertically into a continuous editorial column. */
  words: string[];
  /** Seconds per full vertical loop of the word list (lower is faster; 0 pauses). */
  speed?: number;
  /** Vertical scroll direction of the kinetic column. */
  direction?: FocalStackDirection;
  /** Inner text alignment of words within the stacked column. */
  align?: FocalStackAlign;
  /** Peak Gaussian blur radius in pixels applied across the center optical band. */
  blurAmount?: number;
  /** Height of the center blur/dissolve core as a percentage of container height. */
  bandHeight?: number;
  /** Optional horizontal left offset override. When omitted, the intrinsic-width column is centered horizontally. Numbers are treated as percentages (e.g. 28 -> "28%"). */
  offsetX?: string | number;
  /** Smoothly brakes the vertical scroll to a stop while the pointer hovers the container. */
  pauseOnHover?: boolean;
  /** Optional centered foreground overlay rendered above the optical blur band (e.g. a wordmark). */
  children?: React.ReactNode;
  /** Additional classes merged onto the outer `@container` wrapper (set background color & height here). */
  className?: string;
  /** Typography classes merged onto the stacked word column (size, weight, color, tracking, leading). */
  textClassName?: string;
}

const INITIAL_COPY_COUNT = 2;
const MAX_DELTA_MS = 50;

/**
 * Five stacked progressive blur layers scaled so their combined optical blur
 * matches `blurAmount` smoothly from wide/subtle outer tails to a dense core,
 * eliminating single-step ghosting and Mach banding.
 */
const PROGRESSIVE_BLUR_STEPS = [
  { blurFactor: 0.06, coreScale: 1.48, featherScale: 1.85 },
  { blurFactor: 0.14, coreScale: 1.26, featherScale: 1.5 },
  { blurFactor: 0.28, coreScale: 1.06, featherScale: 1.2 },
  { blurFactor: 0.5, coreScale: 0.86, featherScale: 0.92 },
  { blurFactor: 0.82, coreScale: 0.64, featherScale: 0.68 },
] as const;

const RAMP_SAMPLES = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.88, 1] as const;

function wrap(min: number, max: number, value: number): number {
  const range = max - min;
  if (range === 0) return min;
  return ((((value - min) % range) + range) % range) + min;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Quintic smootherstep (C2 continuous: zero 1st & 2nd derivative at endpoints). */
function smootherstep(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function resolveOffsetX(offsetX?: string | number): string | undefined {
  if (offsetX === undefined) {
    return undefined;
  }
  if (typeof offsetX === "number") {
    return `${offsetX}%`;
  }
  return offsetX;
}

function fmt(n: number): string {
  return Number(n.toFixed(3)).toString();
}

/**
 * Builds a symmetrical vertical linear-gradient mask centered at 50% with
 * smootherstep-eased opacity stops so transitions vanish invisibly.
 */
function buildSymmetricalEasedMask(
  outerTop: number,
  innerTop: number,
  innerBottom: number,
  outerBottom: number,
  edgeAlpha: number,
  centerAlpha: number
): string {
  const stops: string[] = [];

  if (outerTop > 0) {
    stops.push(`rgba(0,0,0,${fmt(edgeAlpha)}) 0%`);
  }

  for (const t of RAMP_SAMPLES) {
    const pos = outerTop + (innerTop - outerTop) * t;
    const alpha = edgeAlpha + (centerAlpha - edgeAlpha) * smootherstep(t);
    stops.push(`rgba(0,0,0,${fmt(alpha)}) ${fmt(pos)}%`);
  }

  for (const t of RAMP_SAMPLES) {
    const pos = innerBottom + (outerBottom - innerBottom) * t;
    const alpha = centerAlpha + (edgeAlpha - centerAlpha) * smootherstep(t);
    stops.push(`rgba(0,0,0,${fmt(alpha)}) ${fmt(pos)}%`);
  }

  if (outerBottom < 100) {
    stops.push(`rgba(0,0,0,${fmt(edgeAlpha)}) 100%`);
  }

  return `linear-gradient(to bottom, ${stops.join(", ")})`;
}

interface ProgressiveBlurLayerConfig {
  blurPx: number;
  mask: string;
}

function buildProgressiveBlurConfig(
  bandHeight: number,
  blurAmount: number
): {
  textMask: string;
  blurLayers: ProgressiveBlurLayerConfig[];
} {
  const safeBand = clamp(bandHeight, 0, 70);
  const coreHalf = safeBand / 2;
  const baseFeather = Math.max(8, coreHalf * 0.95);

  // Softly dissolve text opacity through the center band so foreground content stays legible.
  const textInnerHalf = clamp(coreHalf * 0.95, 0, 32);
  const textFeather = clamp(baseFeather * 1.45, 8, 48 - textInnerHalf);
  const textOuterTop = clamp(50 - textInnerHalf - textFeather, 1, 50);
  const textInnerTop = clamp(50 - textInnerHalf, textOuterTop, 50);
  const textInnerBottom = clamp(50 + textInnerHalf, 50, 99);
  const textOuterBottom = clamp(
    50 + textInnerHalf + textFeather,
    textInnerBottom,
    99
  );

  const textMask = buildSymmetricalEasedMask(
    textOuterTop,
    textInnerTop,
    textInnerBottom,
    textOuterBottom,
    1,
    0.52
  );

  const blurLayers: ProgressiveBlurLayerConfig[] = PROGRESSIVE_BLUR_STEPS.map(
    (step) => {
      const innerHalf = clamp(coreHalf * step.coreScale, 0, 34);
      const maxFeather = Math.max(4, 48 - innerHalf);
      const feather = clamp(baseFeather * step.featherScale, 4, maxFeather);

      const outerTop = clamp(50 - innerHalf - feather, 1, 50);
      const innerTop = clamp(50 - innerHalf, outerTop, 50);
      const innerBottom = clamp(50 + innerHalf, 50, 99);
      const outerBottom = clamp(50 + innerHalf + feather, innerBottom, 99);

      return {
        blurPx: Math.max(0.25, blurAmount * step.blurFactor),
        mask: buildSymmetricalEasedMask(
          outerTop,
          innerTop,
          innerBottom,
          outerBottom,
          0,
          1
        ),
      };
    }
  );

  return { textMask, blurLayers };
}

interface WordColumnCopiesProps {
  words: string[];
  copies: number[];
  firstCopyRef?: React.RefObject<HTMLDivElement | null>;
  columnStyle?: React.CSSProperties;
  align: FocalStackAlign;
  textClassName?: string;
}

function WordColumnCopies({
  words,
  copies,
  firstCopyRef,
  columnStyle,
  align,
  textClassName,
}: WordColumnCopiesProps) {
  return (
    <>
      {copies.map((copyIndex) => (
        <div
          key={copyIndex}
          ref={copyIndex === 0 ? firstCopyRef : undefined}
          style={columnStyle}
          className={cn(
            "flex flex-col",
            align === "center"
              ? "items-center text-center"
              : "items-start text-left"
          )}
        >
          {words.map((word, wordIndex) => (
            <span
              key={`${copyIndex}-${wordIndex}`}
              className={cn(
                "block whitespace-nowrap font-bold leading-[0.83] tracking-[-0.045em] text-[clamp(2rem,16.5cqw,12rem)]",
                textClassName
              )}
            >
              {word}
            </span>
          ))}
        </div>
      ))}
    </>
  );
}

export function FocalStack({
  words,
  speed = 18,
  direction = "up",
  align = "left",
  blurAmount = 10,
  bandHeight = 24,
  offsetX,
  pauseOnHover = false,
  children,
  className,
  textClassName,
}: FocalStackProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = React.useRef<HTMLDivElement>(null);
  const firstCopyRef = React.useRef<HTMLDivElement>(null);

  const isInView = useInView(containerRef, { amount: "some" });
  const [numCopies, setNumCopies] = React.useState(INITIAL_COPY_COUNT);
  const listHeightRef = React.useRef(0);

  const isHoveredRef = React.useRef(false);
  const speedScaleRef = React.useRef(1);

  const baseY = useMotionValue(0);
  const y = useTransform(baseY, (value) => {
    const height = listHeightRef.current;
    return height > 0 ? wrap(-height, 0, value) : 0;
  });

  const resolvedOffsetX = React.useMemo(
    () => resolveOffsetX(offsetX),
    [offsetX]
  );

  const hasCustomOffset = resolvedOffsetX !== undefined;

  const columnStyle = React.useMemo<React.CSSProperties | undefined>(
    () => (hasCustomOffset ? { paddingLeft: resolvedOffsetX } : undefined),
    [hasCustomOffset, resolvedOffsetX]
  );

  const hasBlurBand = blurAmount > 0 && bandHeight > 0;

  const { textMask, blurLayers } = React.useMemo(
    () => buildProgressiveBlurConfig(bandHeight, blurAmount),
    [bandHeight, blurAmount]
  );

  const textLayerStyle = React.useMemo<React.CSSProperties | undefined>(
    () =>
      hasBlurBand
        ? {
            maskImage: textMask,
            WebkitMaskImage: textMask,
          }
        : undefined,
    [hasBlurBand, textMask]
  );

  const wordsKey = words.join("\0");

  React.useEffect(() => {
    const container = containerRef.current;
    const firstCopy = firstCopyRef.current;
    if (!container || !firstCopy) return;

    const measure = () => {
      const containerHeight = container.offsetHeight;
      const copyHeight = firstCopy.offsetHeight;
      if (copyHeight <= 0) return;

      listHeightRef.current = copyHeight;
      baseY.set(wrap(-copyHeight, 0, baseY.get()));

      const needed = Math.max(
        INITIAL_COPY_COUNT,
        Math.ceil(containerHeight / copyHeight) + 2
      );
      setNumCopies((prev) => (prev === needed ? prev : needed));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(firstCopy);

    return () => {
      observer.disconnect();
    };
  }, [baseY, wordsKey, textClassName, resolvedOffsetX]);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || !isInView) return;

    const listHeight = listHeightRef.current;
    if (listHeight <= 0 || speed <= 0) return;

    const dt = Math.min(delta, MAX_DELTA_MS) / 1000;
    const targetScale = pauseOnHover && isHoveredRef.current ? 0 : 1;
    // Exponential damping for smooth, tactile hover braking and release.
    const smoothing = 1 - Math.exp(-10 * dt);
    speedScaleRef.current +=
      (targetScale - speedScaleRef.current) * smoothing;

    if (speedScaleRef.current < 0.001 && targetScale === 0) {
      speedScaleRef.current = 0;
      return;
    }

    const pxPerSecond = listHeight / speed;
    const dir = direction === "down" ? 1 : -1;
    const moveBy = dir * pxPerSecond * speedScaleRef.current * dt;

    if (moveBy !== 0) {
      baseY.set(baseY.get() + moveBy);
    }
  });

  const copies = React.useMemo(
    () => Array.from({ length: numCopies }, (_, index) => index),
    [numCopies]
  );

  if (words.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className={cn(
        "@container relative overflow-hidden select-none",
        className
      )}
    >
      <span className="sr-only">{words.join(", ")}</span>

      {/* Scrolling kinetic typography with soft eased center dissolve */}
      <div
        aria-hidden="true"
        style={textLayerStyle}
        className={cn(
          "pointer-events-none absolute inset-0 overflow-hidden",
          !hasCustomOffset && "flex items-start justify-center"
        )}
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { y }}
          className={cn(
            "flex flex-col will-change-transform",
            hasCustomOffset ? "w-full" : "w-max shrink-0"
          )}
        >
          <WordColumnCopies
            words={words}
            copies={copies}
            firstCopyRef={firstCopyRef}
            columnStyle={columnStyle}
            align={align}
            textClassName={textClassName}
          />
        </motion.div>
      </div>

      {/* Full-bleed progressive multi-step optical blur band (zero cropped box edges) */}
      {hasBlurBand
        ? blurLayers.map((layer, index) => (
            <div
              key={index}
              aria-hidden="true"
              style={{
                backdropFilter: `blur(${fmt(layer.blurPx)}px)`,
                WebkitBackdropFilter: `blur(${fmt(layer.blurPx)}px)`,
                maskImage: layer.mask,
                WebkitMaskImage: layer.mask,
              }}
              className="pointer-events-none absolute inset-0"
            />
          ))
        : null}

      {/* Centered foreground slot (e.g. brand wordmark or focal headline) */}
      {children ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className="pointer-events-auto">{children}</div>
        </div>
      ) : null}
    </div>
  );
}
