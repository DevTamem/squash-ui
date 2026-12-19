"use client";

import * as React from "react";
import {
  motion,
  useAnimate,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type DropBadgeVariant = "default" | "secondary" | "outline";

export interface DropBadgeProps extends HTMLMotionProps<"span"> {
  /** Spring preset controlling drop height, impact squash, and rebound wobble. */
  feel?: SpringFeel;
  /** Visual surface treatment in monochrome zinc with dark mode support. */
  variant?: DropBadgeVariant;
  /** Renders a compact circular status dot instead of a text pill. */
  dot?: boolean;
  /** Optional stagger delay in seconds before the drop begins. */
  delay?: number;
  /** Badge label content (ignored visually when `dot` is true). */
  children?: React.ReactNode;
}

interface DropPhysics {
  dropHeight: number;
  dropDuration: number;
  impactScaleX: number;
  impactScaleY: number;
}

const DROP_PHYSICS: Record<SpringFeel, DropPhysics> = {
  snappy: {
    dropHeight: 16,
    dropDuration: 0.14,
    impactScaleX: 1.15,
    impactScaleY: 0.86,
  },
  playful: {
    dropHeight: 24,
    dropDuration: 0.18,
    impactScaleX: 1.28,
    impactScaleY: 0.72,
  },
  bouncy: {
    dropHeight: 32,
    dropDuration: 0.21,
    impactScaleX: 1.38,
    impactScaleY: 0.64,
  },
};

const VARIANT_STYLES: Record<DropBadgeVariant, string> = {
  default:
    "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950",
  secondary:
    "border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100",
  outline:
    "border-zinc-300 bg-transparent text-zinc-900 dark:border-zinc-700 dark:text-zinc-100",
};

export const DropBadge = React.forwardRef<HTMLSpanElement, DropBadgeProps>(
  (
    {
      feel = "playful",
      variant = "default",
      dot = false,
      delay = 0,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const [scope, animate] = useAnimate<HTMLSpanElement>();
    const physics = DROP_PHYSICS[feel];

    const setRefs = React.useCallback(
      (node: HTMLSpanElement | null) => {
        (scope as { current: HTMLSpanElement | null }).current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref, scope]
    );

    React.useEffect(() => {
      const el = scope.current;
      if (!el) return;

      let cancelled = false;

      async function runDropAnimation() {
        if (!el) return;

        if (prefersReducedMotion) {
          await animate(
            el,
            { opacity: 1, y: 0, scaleX: 1, scaleY: 1 },
            { duration: 0.15, delay }
          );
          return;
        }

        await animate(
          el,
          {
            opacity: 0,
            y: -physics.dropHeight,
            scaleX: 0.85,
            scaleY: 1.2,
          },
          { duration: 0 }
        );

        if (cancelled) return;

        await animate(
          el,
          {
            opacity: 1,
            y: 0,
            scaleX: physics.impactScaleX,
            scaleY: physics.impactScaleY,
          },
          {
            duration: physics.dropDuration,
            delay,
            ease: [0.55, 0.05, 0.9, 0.25],
          }
        );

        if (cancelled) return;

        await animate(
          el,
          {
            scaleX: 1,
            scaleY: 1,
          },
          SPRINGS[feel]
        );
      }

      void runDropAnimation();

      return () => {
        cancelled = true;
      };
    }, [
      animate,
      delay,
      feel,
      physics.dropDuration,
      physics.dropHeight,
      physics.impactScaleX,
      physics.impactScaleY,
      prefersReducedMotion,
      scope,
    ]);

    return (
      <motion.span
        ref={setRefs}
        initial={
          prefersReducedMotion
            ? { opacity: 0, y: 0, scaleX: 1, scaleY: 1 }
            : {
                opacity: 0,
                y: -physics.dropHeight,
                scaleX: 0.85,
                scaleY: 1.2,
              }
        }
        className={cn(
          "inline-flex shrink-0 origin-bottom items-center justify-center rounded-full border select-none",
          dot
            ? "h-2.5 w-2.5 p-0"
            : "px-2.5 py-0.5 text-xs font-medium leading-4 whitespace-nowrap",
          dot && variant === "outline" && "border-2",
          VARIANT_STYLES[variant],
          className
        )}
        {...props}
      >
        {dot ? null : children}
      </motion.span>
    );
  }
);

DropBadge.displayName = "DropBadge";
