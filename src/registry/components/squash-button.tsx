"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type TargetAndTransition,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type SquashButtonVariant = "primary" | "secondary" | "ghost";
export type SquashButtonSize = "sm" | "md" | "lg";

export interface SquashButtonProps extends HTMLMotionProps<"button"> {
  feel?: SpringFeel;
  variant?: SquashButtonVariant;
  size?: SquashButtonSize;
}

const FEEL_TRANSFORMS: Record<
  SpringFeel,
  { hover: TargetAndTransition; tap: TargetAndTransition }
> = {
  snappy: {
    hover: { scaleX: 1.01, scaleY: 1.02 },
    tap: { scaleX: 1.04, scaleY: 0.94, y: 1 },
  },
  playful: {
    hover: { scaleX: 0.98, scaleY: 1.04 },
    tap: { scaleX: 1.09, scaleY: 0.87, y: 2 },
  },
  bouncy: {
    hover: { scaleX: 0.96, scaleY: 1.07 },
    tap: { scaleX: 1.15, scaleY: 0.8, y: 3 },
  },
};

const VARIANT_STYLES: Record<SquashButtonVariant, string> = {
  primary:
    "bg-zinc-900 text-zinc-50 border border-zinc-800 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-200 dark:hover:bg-zinc-200",
  secondary:
    "bg-zinc-100 text-zinc-900 border border-zinc-200 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800",
  ghost:
    "bg-transparent text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100",
};

const SIZE_STYLES: Record<SquashButtonSize, string> = {
  sm: "h-8 px-3 text-xs rounded-md",
  md: "h-10 px-4 text-sm rounded-lg",
  lg: "h-12 px-6 text-base rounded-lg",
};

export const SquashButton = React.forwardRef<
  HTMLButtonElement,
  SquashButtonProps
>(
  (
    {
      feel = "playful",
      variant = "primary",
      size = "md",
      type = "button",
      className,
      disabled,
      whileHover,
      whileTap,
      transition,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const disableMotion = Boolean(disabled || prefersReducedMotion);
    const transforms = FEEL_TRANSFORMS[feel];

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={disabled}
        whileHover={disableMotion ? undefined : (whileHover ?? transforms.hover)}
        whileTap={disableMotion ? undefined : (whileTap ?? transforms.tap)}
        transition={
          prefersReducedMotion
            ? { duration: 0.1 }
            : (transition ?? SPRINGS[feel])
        }
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap select-none cursor-pointer origin-bottom transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50",
          VARIANT_STYLES[variant],
          SIZE_STYLES[size],
          className
        )}
        {...props}
      />
    );
  }
);

SquashButton.displayName = "SquashButton";
