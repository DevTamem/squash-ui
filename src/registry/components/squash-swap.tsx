"use client";

import * as React from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface SquashSwapProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  words: string[];
  interval?: number;
  feel?: SpringFeel;
  pauseOnHover?: boolean;
  textClassName?: string;
}

const SQUEEZE_MS = 115;

const FEEL_SQUEEZE: Record<SpringFeel, { scaleX: number; scaleY: number }> = {
  snappy: { scaleX: 1.14, scaleY: 0.16 },
  playful: { scaleX: 1.18, scaleY: 0.12 },
  bouncy: { scaleX: 1.24, scaleY: 0.08 },
};

const PILL_BASE_CLASS =
  "inline-flex items-center justify-center align-baseline overflow-hidden rounded-lg px-2.5 py-0.5 border bg-zinc-900 text-zinc-50 border-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-200";

const WIDTH_SPRING: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 34,
  mass: 0.7,
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export const SquashSwap = React.forwardRef<HTMLSpanElement, SquashSwapProps>(
  (
    {
      words,
      interval = 2500,
      feel = "playful",
      pauseOnHover = true,
      className,
      textClassName,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const sizerRef = React.useRef<HTMLSpanElement>(null);
    const swapTimeoutRef = React.useRef<number | null>(null);

    const [index, setIndex] = React.useState(0);
    const [phase, setPhase] = React.useState<"idle" | "squeezing">("idle");
    const [measuredWidth, setMeasuredWidth] = React.useState<number | null>(
      null
    );
    const [isHovered, setIsHovered] = React.useState(false);
    const [isHidden, setIsHidden] = React.useState(false);

    const wordCount = words.length;
    const safeIndex = wordCount > 0 ? index % wordCount : 0;
    const activeWord = wordCount > 0 ? words[safeIndex] : "";

    useIsomorphicLayoutEffect(() => {
      const sizer = sizerRef.current;
      if (!sizer || wordCount <= 1) return;

      const updateWidth = () => {
        const nextWidth = Math.ceil(sizer.getBoundingClientRect().width);
        if (nextWidth > 0) {
          setMeasuredWidth((prev) => (prev === nextWidth ? prev : nextWidth));
        }
      };

      const observer = new ResizeObserver(updateWidth);
      observer.observe(sizer);

      return () => {
        observer.disconnect();
      };
    }, [wordCount, activeWord, className, textClassName]);

    React.useEffect(() => {
      if (wordCount <= 1 || typeof document === "undefined") return;

      const handleVisibilityChange = () => {
        setIsHidden(document.visibilityState === "hidden");
      };

      document.addEventListener("visibilitychange", handleVisibilityChange);
      return () => {
        document.removeEventListener(
          "visibilitychange",
          handleVisibilityChange
        );
      };
    }, [wordCount]);

    React.useEffect(() => {
      return () => {
        if (swapTimeoutRef.current !== null) {
          window.clearTimeout(swapTimeoutRef.current);
          swapTimeoutRef.current = null;
        }
      };
    }, []);

    const isPaused = (pauseOnHover && isHovered) || isHidden;

    React.useEffect(() => {
      if (wordCount <= 1 || isPaused) return;

      const safeInterval = Math.max(interval, SQUEEZE_MS + 150);

      const intervalId = window.setInterval(() => {
        setPhase("squeezing");

        if (swapTimeoutRef.current !== null) {
          window.clearTimeout(swapTimeoutRef.current);
        }

        swapTimeoutRef.current = window.setTimeout(() => {
          swapTimeoutRef.current = null;
          setIndex((prev) => (prev + 1) % wordCount);
          setPhase("idle");
        }, SQUEEZE_MS);
      }, safeInterval);

      return () => {
        window.clearInterval(intervalId);
      };
    }, [wordCount, interval, isPaused]);

    if (wordCount === 0) {
      return null;
    }

    if (wordCount === 1) {
      return (
        <span
          ref={ref}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className={cn(PILL_BASE_CLASS, "whitespace-nowrap", className)}
          {...props}
        >
          <span className={cn("inline-block whitespace-nowrap", textClassName)}>
            {activeWord}
          </span>
        </span>
      );
    }

    const isSqueezing = phase === "squeezing";
    const squeeze = FEEL_SQUEEZE[feel];

    const pillAnimate = prefersReducedMotion
      ? { scaleX: 1, scaleY: 1 }
      : isSqueezing
        ? { scaleX: squeeze.scaleX, scaleY: squeeze.scaleY }
        : { scaleX: 1, scaleY: 1 };

    const pillTransition: Transition = prefersReducedMotion
      ? { duration: 0.01 }
      : isSqueezing
        ? { duration: SQUEEZE_MS / 1000, ease: [0.4, 0, 1, 1] }
        : SPRINGS[feel];

    const wordAnimate = prefersReducedMotion
      ? { opacity: isSqueezing ? 0 : 1, y: 0 }
      : { opacity: isSqueezing ? 0 : 1, y: isSqueezing ? 2 : 0 };

    const wordTransition: Transition = prefersReducedMotion
      ? { duration: 0.14, ease: "easeInOut" }
      : isSqueezing
        ? { duration: (SQUEEZE_MS * 0.85) / 1000, ease: "easeIn" }
        : { duration: 0.16, ease: "easeOut" };

    return (
      <span
        ref={ref}
        onMouseEnter={(event) => {
          if (pauseOnHover) setIsHovered(true);
          onMouseEnter?.(event);
        }}
        onMouseLeave={(event) => {
          if (pauseOnHover) setIsHovered(false);
          onMouseLeave?.(event);
        }}
        className="relative inline-flex align-baseline"
        {...props}
      >
        <span
          ref={sizerRef}
          aria-hidden="true"
          className={cn(
            PILL_BASE_CLASS,
            "pointer-events-none invisible absolute left-0 top-0 w-max whitespace-nowrap select-none",
            className
          )}
        >
          <span className={cn("inline-block whitespace-nowrap", textClassName)}>
            {activeWord}
          </span>
        </span>

        <motion.span
          initial={false}
          animate={measuredWidth !== null ? { width: measuredWidth } : undefined}
          transition={
            prefersReducedMotion ? { duration: 0.12 } : WIDTH_SPRING
          }
          className="inline-flex align-baseline"
        >
          <motion.span
            initial={false}
            animate={pillAnimate}
            transition={pillTransition}
            className={cn(
              PILL_BASE_CLASS,
              "w-full origin-bottom whitespace-nowrap",
              className
            )}
          >
            <motion.span
              initial={false}
              animate={wordAnimate}
              transition={wordTransition}
              className={cn("inline-block whitespace-nowrap", textClassName)}
            >
              {activeWord}
            </motion.span>
          </motion.span>
        </motion.span>
      </span>
    );
  }
);

SquashSwap.displayName = "SquashSwap";
