"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
  type SpringOptions,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface TiltCardProps extends HTMLMotionProps<"div"> {
  /** Spring preset controlling tilt responsiveness, default max tilt, and press thud. */
  feel?: SpringFeel;
  /** Maximum tilt angle in degrees. Defaults to 5 (snappy), 8 (playful), or 12 (bouncy). */
  maxTilt?: number;
  /** Enables a subtle physical scale thud when pressed. */
  pressable?: boolean;
}

const DEFAULT_MAX_TILT: Record<SpringFeel, number> = {
  snappy: 5,
  playful: 8,
  bouncy: 12,
};

const THUD_SCALE: Record<SpringFeel, number> = {
  snappy: 0.985,
  playful: 0.975,
  bouncy: 0.96,
};

function getSpringOptions(feel: SpringFeel): SpringOptions {
  const preset = SPRINGS[feel] as SpringOptions;
  return {
    stiffness: preset.stiffness,
    damping: preset.damping,
    mass: preset.mass,
  };
}

export const TiltCard = React.forwardRef<HTMLDivElement, TiltCardProps>(
  (
    {
      feel = "playful",
      maxTilt,
      pressable = true,
      className,
      style,
      onPointerMove,
      onPointerLeave,
      onPointerCancel,
      whileTap,
      transition,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const tiltLimit = maxTilt ?? DEFAULT_MAX_TILT[feel];
    const springOptions = getSpringOptions(feel);

    const rawRotateX = useMotionValue(0);
    const rawRotateY = useMotionValue(0);

    const rotateX = useSpring(rawRotateX, springOptions);
    const rotateY = useSpring(rawRotateY, springOptions);

    function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
      onPointerMove?.(event);
      if (prefersReducedMotion) return;

      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      rawRotateX.set((0.5 - py) * 2 * tiltLimit);
      rawRotateY.set((px - 0.5) * 2 * tiltLimit);
    }

    function handlePointerReset() {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }

    function handlePointerLeave(event: React.PointerEvent<HTMLDivElement>) {
      onPointerLeave?.(event);
      handlePointerReset();
    }

    function handlePointerCancel(event: React.PointerEvent<HTMLDivElement>) {
      onPointerCancel?.(event);
      handlePointerReset();
    }

    return (
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerCancel}
        whileTap={
          prefersReducedMotion || !pressable
            ? undefined
            : (whileTap ?? { scale: THUD_SCALE[feel] })
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.1 }
            : (transition ?? SPRINGS[feel])
        }
        style={{
          transformPerspective: prefersReducedMotion ? undefined : 900,
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          ...style,
        }}
        className={cn(
          "rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/80",
          pressable && !prefersReducedMotion && "cursor-pointer",
          className
        )}
        {...props}
      />
    );
  }
);

TiltCard.displayName = "TiltCard";
