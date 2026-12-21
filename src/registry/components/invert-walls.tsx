"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface InvertWallsProps {
  /** Content centered inside the stage that gets cleanly inverted as the walls sweep across it. */
  children: React.ReactNode;
  /** Direction the two opposing walls travel (`horizontal` = left/right, `vertical` = top/bottom). */
  axis?: "horizontal" | "vertical";
  /** Starts fully inverted/closed and pulls the two walls apart as you scroll instead of closing them. */
  reverse?: boolean;
  /** Total height of the outer scroll track controlling pin and sweep duration. */
  scrollHeight?: string;
  /** Height classes for the pinned viewport frame; override when using `containerRef` inside a fixed-height preview box. */
  stickyClassName?: string;
  /** Enables subtle velocity-driven compression and center-impact pulse on `children`. */
  squish?: boolean;
  /** Optional scrollable container ref passed to `useScroll({ container })`. Defaults to `window` scroll. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Spring preset controlling scroll-progress smoothing (derived with high damping >= 36 for seamless glide). */
  feel?: SpringFeel;
  /** Additional classes merged onto the outer scroll track `<section>`. */
  className?: string;
  /** Additional classes merged into the centered content wrapper. */
  contentClassName?: string;
}

function getWallsSpring(feel: SpringFeel) {
  const preset = SPRINGS[feel] as {
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
  const mass = preset.mass ?? 0.8;
  const stiffness = Math.round(
    Math.min(340, Math.max(170, (preset.stiffness ?? 450) * 0.52))
  );
  // Keep damping >= 36 so discrete mouse-wheel scrolling glides cleanly without jittering at the seam.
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

function InvertWallsStatic({
  children,
  className,
  contentClassName,
}: InvertWallsProps) {
  return (
    <section
      className={cn(
        "relative flex w-full items-center justify-center bg-white px-6 py-16 text-zinc-950 dark:bg-zinc-950 dark:text-white",
        className
      )}
    >
      <div
        className={cn(
          "relative z-10 flex w-full items-center justify-center",
          contentClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}

function InvertWallsAnimated({
  children,
  axis = "horizontal",
  reverse = false,
  scrollHeight = "220vh",
  stickyClassName = "h-[100dvh]",
  squish = true,
  containerRef,
  feel = "playful",
  className,
  contentClassName,
}: InvertWallsProps) {
  const trackRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    ...(containerRef ? { container: containerRef } : {}),
    offset: ["start start", "end end"],
  });

  const springConfig = React.useMemo(() => getWallsSpring(feel), [feel]);
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  // Brief hold at start (0..0.1) and end (0.85..1.0) before unpinning.
  const t = useTransform(
    smoothProgress,
    [0.1, 0.85],
    reverse ? [1, 0] : [0, 1]
  );

  // Subtle velocity-driven compression along the active axis plus a tactile settle pulse at center meet.
  const velocity = useVelocity(smoothProgress);
  const speed = useTransform(velocity, (v) => Math.min(Math.abs(v), 3));
  const velCompress = useTransform(speed, [0, 3], [1, 0.965]);
  const velExpand = useTransform(speed, [0, 3], [1, 1.025]);
  const impactPulse = useTransform(t, [0.92, 0.98, 1], [1, 0.985, 1]);
  const combinedCompress = useTransform(
    [velCompress, impactPulse],
    ([c, p]: number[]) => c * p
  );

  const isHorizontal = axis === "horizontal";
  const contentScaleX = isHorizontal ? combinedCompress : velExpand;
  const contentScaleY = isHorizontal ? velExpand : combinedCompress;

  return (
    <section
      ref={trackRef}
      style={{ height: scrollHeight }}
      className={cn("relative w-full", className)}
    >
      <div
        className={cn(
          "sticky top-0 isolate flex w-full items-center justify-center overflow-hidden bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white",
          stickyClassName
        )}
      >
        <motion.div
          style={
            squish
              ? { scaleX: contentScaleX, scaleY: contentScaleY }
              : undefined
          }
          className={cn(
            "relative z-10 flex w-full items-center justify-center px-6 will-change-transform",
            contentClassName
          )}
        >
          {children}
        </motion.div>

        {/* Unified mix-blend-difference layer so the 1px center overlap never double-inverts */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 mix-blend-difference"
        >
          {isHorizontal ? (
            <>
              <motion.div
                style={{ scaleX: t }}
                className="absolute top-0 bottom-0 left-0 w-[calc(50%+1px)] origin-left bg-white will-change-transform"
              />
              <motion.div
                style={{ scaleX: t }}
                className="absolute top-0 right-0 bottom-0 w-[calc(50%+1px)] origin-right bg-white will-change-transform"
              />
            </>
          ) : (
            <>
              <motion.div
                style={{ scaleY: t }}
                className="absolute top-0 right-0 left-0 h-[calc(50%+1px)] origin-top bg-white will-change-transform"
              />
              <motion.div
                style={{ scaleY: t }}
                className="absolute right-0 bottom-0 left-0 h-[calc(50%+1px)] origin-bottom bg-white will-change-transform"
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export function InvertWalls(props: InvertWallsProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (prefersReducedMotion) {
    return <InvertWallsStatic {...props} />;
  }

  return <InvertWallsAnimated {...props} />;
}
