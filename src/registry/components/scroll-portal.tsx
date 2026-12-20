"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface ScrollPortalProps {
  /** Background media element to expand (e.g., next/image, video, canvas, or gradient). */
  media: React.ReactNode;
  /** Overlay content; ReactNode auto-reveals near full-screen, or pass a render function receiving smoothed progress (0..1). */
  children?:
    | React.ReactNode
    | ((progress: MotionValue<number>) => React.ReactNode);
  /** Total height of the scroll track controlling pin and expansion duration. */
  scrollHeight?: string;
  /** Height classes for the pinned viewport frame; override when using containerRef in a fixed-height preview box. */
  stickyClassName?: string;
  /** Left/right percentage inset at rest (e.g. 10 = 10%). */
  initialInsetX?: number;
  /** Top/bottom percentage inset at rest (e.g. 14 = 14%). */
  initialInsetY?: number;
  /** Border radius in pixels at rest; animates to 0 at full-screen. */
  initialRadius?: number;
  /** Subtle inverse zoom scale on media at rest; eases down to 1 during expansion. */
  mediaScale?: number;
  /** Optional scrollable container ref passed to useScroll({ container }). Defaults to window scroll. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Spring preset controlling scroll-progress smoothing (derived with high damping so it never bounces). */
  feel?: SpringFeel;
  /** Classes applied to the outer scroll track section. */
  className?: string;
  /** Classes applied to the centered overlay wrapper when children is a ReactNode. */
  contentClassName?: string;
}

const EXPAND_END = 0.72;

function getPortalSpring(feel: SpringFeel) {
  const preset = SPRINGS[feel] as {
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
  const mass = preset.mass ?? 0.8;
  const stiffness = Math.round(
    Math.min(360, Math.max(180, (preset.stiffness ?? 450) * 0.55))
  );
  // Keep damping high (>= 38) so discrete mouse-wheel scrolling glides silkily without bounce.
  const criticalDamping = 2 * Math.sqrt(stiffness * mass);
  const damping = Math.max(38, Math.round(criticalDamping * 1.25));

  return { stiffness, damping, mass, restDelta: 0.0005 };
}

function ScrollPortalStatic({
  media,
  children,
  stickyClassName = "min-h-[70vh]",
  className,
  contentClassName,
}: ScrollPortalProps) {
  const staticProgress = useMotionValue(1);

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden",
        stickyClassName,
        className
      )}
    >
      <div className="absolute inset-0 h-full w-full">{media}</div>
      {typeof children === "function" ? (
        <div className="relative z-10 h-full w-full">
          {children(staticProgress)}
        </div>
      ) : children !== undefined && children !== null ? (
        <div
          className={cn(
            "relative z-10 flex h-full w-full items-center justify-center px-6",
            contentClassName
          )}
        >
          {children}
        </div>
      ) : null}
    </section>
  );
}

function ScrollPortalAnimated({
  media,
  children,
  scrollHeight = "240vh",
  stickyClassName = "h-[100dvh]",
  initialInsetX = 10,
  initialInsetY = 14,
  initialRadius = 28,
  mediaScale = 1.12,
  containerRef,
  feel = "playful",
  className,
  contentClassName,
}: ScrollPortalProps) {
  const trackRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    ...(containerRef ? { container: containerRef } : {}),
    offset: ["start start", "end end"],
  });

  const springConfig = React.useMemo(() => getPortalSpring(feel), [feel]);
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  const insetX = useTransform(smoothProgress, [0, EXPAND_END], [initialInsetX, 0]);
  const insetY = useTransform(smoothProgress, [0, EXPAND_END], [initialInsetY, 0]);
  const radius = useTransform(smoothProgress, [0, EXPAND_END], [initialRadius, 0]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
  const scale = useTransform(smoothProgress, [0, EXPAND_END], [mediaScale, 1]);

  const contentOpacity = useTransform(smoothProgress, [0.48, 0.78], [0, 1]);
  const contentY = useTransform(smoothProgress, [0.48, 0.78], [28, 0]);
  const contentScale = useTransform(smoothProgress, [0.48, 0.78], [0.96, 1]);
  const contentBlur = useTransform(smoothProgress, [0.48, 0.78], [10, 0]);
  const contentFilter = useMotionTemplate`blur(${contentBlur}px)`;
  const contentPointerEvents = useTransform(smoothProgress, (v) =>
    v > 0.6 ? "auto" : "none"
  );

  return (
    <section
      ref={trackRef}
      style={{ height: scrollHeight }}
      className={cn("relative w-full", className)}
    >
      <div
        className={cn(
          "sticky top-0 w-full overflow-hidden",
          stickyClassName
        )}
      >
        <motion.div
          style={{ clipPath }}
          className="relative h-full w-full will-change-[clip-path]"
        >
          <motion.div
            style={{ scale }}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            {media}
          </motion.div>

          {typeof children === "function" ? (
            <div className="relative z-10 h-full w-full">
              {children(smoothProgress)}
            </div>
          ) : children !== undefined && children !== null ? (
            <motion.div
              style={{
                opacity: contentOpacity,
                y: contentY,
                scale: contentScale,
                filter: contentFilter,
                pointerEvents: contentPointerEvents,
              }}
              className={cn(
                "relative z-10 flex h-full w-full items-center justify-center px-6",
                contentClassName
              )}
            >
              {children}
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}

export function ScrollPortal(props: ScrollPortalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (prefersReducedMotion) {
    return <ScrollPortalStatic {...props} />;
  }

  return <ScrollPortalAnimated {...props} />;
}
