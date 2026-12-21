"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface DepthTextProps {
  /** Ordered words that cycle through the 3D depth arc on scroll. Returns `null` if empty. */
  words: string[];
  /** Total height of the outer scroll track. Defaults to `${Math.max(180, words.length * 90)}vh`. */
  scrollHeight?: string;
  /** Height classes for the pinned viewport frame; override when using `containerRef` inside a fixed-height box. */
  stickyClassName?: string;
  /** Vertical pixel spacing per word step along the 3D depth arc. */
  spread?: number;
  /** Maximum Gaussian blur in pixels applied to off-focus words. */
  maxBlur?: number;
  /** CSS perspective distance in pixels for the 3D word stage. */
  perspective?: number;
  /** Enables subtle velocity-driven vertical stretch and horizontal squeeze during fast scrolls. */
  squish?: boolean;
  /** Displays the tapered comet-tail progress bar along the side of the pinned frame. */
  showProgress?: boolean;
  /** Side edge where the vertical comet progress bar is rendered. */
  progressPosition?: "left" | "right";
  /** Optional scrollable container ref passed to `useScroll({ container })`. Defaults to `window` scroll. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Spring preset controlling scroll-progress smoothing (derived with high damping >= 36 for silky glide). */
  feel?: SpringFeel;
  /** Classes applied to the outer scroll track `<section>`. */
  className?: string;
  /** Typography classes applied to each floating word. */
  wordClassName?: string;
}

const PROGRESS_START = 0.08;
const PROGRESS_END = 0.92;

function getDepthSpring(feel: SpringFeel) {
  const preset = SPRINGS[feel] as {
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
  const mass = preset.mass ?? 0.8;
  const stiffness = Math.round(
    Math.min(340, Math.max(170, (preset.stiffness ?? 450) * 0.52))
  );
  // Keep damping >= 36 so discrete mouse-wheel scrolling glides cleanly without bouncing back and forth.
  const criticalDamping = 2 * Math.sqrt(stiffness * mass);
  const damping = Math.max(36, Math.round(criticalDamping * 1.25));

  return { stiffness, damping, mass, restDelta: 0.0005 };
}

interface DepthWordProps {
  word: string;
  index: number;
  activeIndex: MotionValue<number>;
  spread: number;
  maxBlur: number;
  wordClassName?: string;
}

function DepthWord({
  word,
  index,
  activeIndex,
  spread,
  maxBlur,
  wordClassName,
}: DepthWordProps) {
  const distance = useTransform(activeIndex, (v) => index - v);

  const y = useTransform(
    distance,
    [-2, -1, 0, 1, 2],
    [-spread * 1.55, -spread, 0, spread, spread * 1.55]
  );
  const z = useTransform(distance, [-2, -1, 0, 1, 2], [-340, -160, 0, -160, -340]);
  const scale = useTransform(distance, [-2, -1, 0, 1, 2], [0.5, 0.72, 1, 0.72, 0.5]);
  const rotateX = useTransform(distance, [-2, -1, 0, 1, 2], [42, 24, 0, -24, -42]);
  const opacity = useTransform(
    distance,
    [-1.85, -1, 0, 1, 1.85],
    [0, 0.34, 1, 0.34, 0]
  );
  const blur = useTransform(
    distance,
    [-1.85, -1, 0, 1, 1.85],
    [maxBlur, maxBlur * 0.55, 0, maxBlur * 0.55, maxBlur]
  );
  const filter = useMotionTemplate`blur(${blur}px)`;

  return (
    <motion.span
      className={cn(
        "absolute select-none text-center font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 will-change-transform",
        wordClassName
      )}
      style={{
        y,
        z,
        scale,
        rotateX,
        opacity,
        filter,
        backfaceVisibility: "hidden",
      }}
    >
      {word}
    </motion.span>
  );
}

interface DepthProgressProps {
  smoothProgress: MotionValue<number>;
  wordCount: number;
  position: "left" | "right";
}

function DepthProgress({
  smoothProgress,
  wordCount,
  position,
}: DepthProgressProps) {
  const headTop = useTransform(
    smoothProgress,
    (v) => `${Math.max(0, Math.min(1, v)) * 100}%`
  );

  const stops = React.useMemo(() => {
    if (wordCount <= 1) return [];
    const span = PROGRESS_END - PROGRESS_START;
    return Array.from(
      { length: wordCount },
      (_, idx) => PROGRESS_START + (idx / (wordCount - 1)) * span
    );
  }, [wordCount]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-1/2 flex h-[min(42%,200px)] w-4 -translate-y-1/2 justify-center text-zinc-900 dark:text-white",
        position === "left" ? "left-4 sm:left-6" : "right-4 sm:right-6"
      )}
    >
      {/* Base hairline track */}
      <div className="h-full w-[2px] rounded-full bg-current/15" />

      {/* Subtle word anchor ticks */}
      {stops.map((stop, idx) => (
        <span
          key={idx}
          style={{ top: `${stop * 100}%` }}
          className="absolute left-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current/25"
        />
      ))}

      {/* Tapered comet tail */}
      <motion.div
        style={{
          scaleY: smoothProgress,
          clipPath: "polygon(42% 0%, 58% 0%, 100% 100%, 0% 100%)",
          background:
            "linear-gradient(to bottom, transparent 0%, color-mix(in srgb, currentColor 25%, transparent) 45%, currentColor 100%)",
        }}
        className="absolute top-0 h-full w-[6px] origin-top will-change-transform"
      />

      {/* Glowing leading head cap */}
      <motion.div
        style={{ top: headTop }}
        className="absolute left-1/2 h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current shadow-[0_0_10px_currentColor]"
      />
    </div>
  );
}

function DepthTextStatic({
  words,
  className,
  wordClassName,
}: DepthTextProps) {
  return (
    <section
      className={cn(
        "relative flex w-full flex-col items-center justify-center gap-6 px-6 py-16 text-center",
        className
      )}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={cn(
            "font-semibold tracking-tight text-zinc-950 dark:text-zinc-100",
            wordClassName
          )}
        >
          {word}
        </span>
      ))}
    </section>
  );
}

function DepthTextAnimated({
  words,
  scrollHeight,
  stickyClassName = "h-[100dvh]",
  spread = 150,
  maxBlur = 12,
  perspective = 1000,
  squish = true,
  showProgress = true,
  progressPosition = "right",
  containerRef,
  feel = "playful",
  className,
  wordClassName,
}: DepthTextProps) {
  const trackRef = React.useRef<HTMLElement>(null);
  const computedScrollHeight =
    scrollHeight ?? `${Math.max(180, words.length * 90)}vh`;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    ...(containerRef ? { container: containerRef } : {}),
    offset: ["start start", "end end"],
  });

  const springConfig = React.useMemo(() => getDepthSpring(feel), [feel]);
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  const maxIndex = Math.max(0, words.length - 1);
  const activeIndex = useTransform(
    smoothProgress,
    [PROGRESS_START, PROGRESS_END],
    [0, maxIndex]
  );

  // Subtle velocity-driven vertical stretch / horizontal squeeze during fast scrolls.
  const rawVelocity = useVelocity(smoothProgress);
  const wordCount = Math.max(1, words.length);
  const normalizedSpeed = useTransform(rawVelocity, (v) =>
    Math.min(Math.abs(v) * wordCount, 6)
  );
  const stretchY = useTransform(normalizedSpeed, [0, 6], [1, 1.09]);
  const squeezeX = useTransform(normalizedSpeed, [0, 6], [1, 0.94]);

  return (
    <section
      ref={trackRef}
      style={{ height: computedScrollHeight }}
      className={cn("relative w-full", className)}
    >
      <div
        className={cn(
          "sticky top-0 flex w-full items-center justify-center overflow-hidden px-6",
          stickyClassName
        )}
      >
        <motion.div
          style={squish ? { scaleY: stretchY, scaleX: squeezeX } : undefined}
          className="relative flex h-full w-full items-center justify-center will-change-transform"
        >
          <div
            style={{
              perspective: `${perspective}px`,
              transformStyle: "preserve-3d",
            }}
            className="relative flex h-full w-full items-center justify-center"
          >
            {words.map((word, index) => (
              <DepthWord
                key={`${word}-${index}`}
                word={word}
                index={index}
                activeIndex={activeIndex}
                spread={spread}
                maxBlur={maxBlur}
                wordClassName={wordClassName}
              />
            ))}
          </div>
        </motion.div>

        {showProgress && words.length > 1 ? (
          <DepthProgress
            smoothProgress={smoothProgress}
            wordCount={words.length}
            position={progressPosition}
          />
        ) : null}
      </div>
    </section>
  );
}

export function DepthText(props: DepthTextProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (props.words.length === 0) {
    return null;
  }

  if (prefersReducedMotion) {
    return <DepthTextStatic {...props} />;
  }

  return <DepthTextAnimated {...props} />;
}
