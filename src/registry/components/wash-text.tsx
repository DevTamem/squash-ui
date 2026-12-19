"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

export type WashTextTag = "h1" | "h2" | "h3" | "p" | "span";
export type WashTextTrigger = "mount" | "inView";

export interface WashTextProps
  extends Omit<
    React.HTMLAttributes<HTMLElement>,
    "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd" | "children"
  > {
  /** Semantic HTML element rendered as the wrapper. */
  as?: WashTextTag;
  /** Array of 2–4 CSS color stops forming the diagonal wave band. */
  colors?: string[];
  /** Optional CSS color the text starts and settles on. Defaults to zinc-950 (light) / white (dark). */
  baseColor?: string;
  /** Diagonal gradient angle in degrees. */
  angle?: number;
  /** Duration in seconds for the color wave to glide across the text. */
  duration?: number;
  /** Delay in seconds before the sweep begins. */
  delay?: number;
  /** Starts immediately on mount or once when scrolled into view. */
  trigger?: WashTextTrigger;
  /** Callback invoked once after the wave completes and settles into solid text. */
  onComplete?: () => void;
  /** Text content rendered inside the element. */
  children: React.ReactNode;
}

const DEFAULT_COLORS = ["#a1a1aa", "#52525b", "#d4d4d8"];

const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const;

function buildWashGradient(angle: number, colors: string[]): string {
  const palette = colors.length > 0 ? colors : DEFAULT_COLORS;
  const stops =
    palette.length === 1
      ? `${palette[0]} 55%`
      : palette
          .map((color, index) => {
            const pct = 44 + (index / (palette.length - 1)) * 22;
            return `${color} ${pct.toFixed(1)}%`;
          })
          .join(", ");

  return `linear-gradient(${angle}deg, var(--wash-base) 0%, var(--wash-base) 32%, ${stops}, var(--wash-base) 78%, var(--wash-base) 100%)`;
}

export const WashText = React.forwardRef<HTMLElement, WashTextProps>(
  (
    {
      as = "span",
      colors = DEFAULT_COLORS,
      baseColor,
      angle = 125,
      duration = 1.65,
      delay = 0.05,
      trigger = "mount",
      onComplete,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const internalRef = React.useRef<HTMLElement | null>(null);
    const completedRef = React.useRef(false);
    const [isDone, setIsDone] = React.useState(false);

    const setRefs = React.useCallback(
      (node: HTMLElement | null) => {
        internalRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    const isInView = useInView(internalRef, { once: true, amount: 0.4 });
    const shouldAnimate = trigger === "mount" || isInView;

    const notifyComplete = React.useCallback(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onComplete?.();
    }, [onComplete]);

    React.useEffect(() => {
      if (prefersReducedMotion) {
        notifyComplete();
      }
    }, [notifyComplete, prefersReducedMotion]);

    const displayClass = as === "span" ? "inline-block" : "block";
    const isSettled = Boolean(prefersReducedMotion || isDone);

    if (isSettled) {
      const StaticTag = as as React.ElementType;
      return (
        <StaticTag
          ref={setRefs}
          style={{
            ...(baseColor ? { color: baseColor } : undefined),
            ...style,
          }}
          className={cn(
            displayClass,
            "pb-1",
            !baseColor && "text-zinc-950 dark:text-white",
            className
          )}
          {...props}
        >
          {children}
        </StaticTag>
      );
    }

    const MotionTag = MOTION_TAGS[as] as React.ElementType;
    const backgroundImage = buildWashGradient(angle, colors);

    const mergedStyle: React.CSSProperties & { "--wash-base"?: string } = {
      ...(baseColor ? { "--wash-base": baseColor } : undefined),
      backgroundImage,
      backgroundSize: "300% 300%",
      WebkitBackgroundClip: "text",
      ...style,
    };

    return (
      <MotionTag
        ref={setRefs}
        initial={{ backgroundPosition: "100% 100%" }}
        animate={
          shouldAnimate
            ? { backgroundPosition: "0% 0%" }
            : { backgroundPosition: "100% 100%" }
        }
        transition={
          shouldAnimate
            ? {
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1],
              }
            : { duration: 0 }
        }
        onAnimationComplete={() => {
          if (!shouldAnimate) return;
          setIsDone(true);
          notifyComplete();
        }}
        style={mergedStyle}
        className={cn(
          displayClass,
          "pb-1",
          !baseColor &&
            "[--wash-base:var(--color-zinc-950)] dark:[--wash-base:var(--color-white)]",
          className,
          "bg-clip-text text-transparent"
        )}
        {...props}
      >
        {children}
      </MotionTag>
    );
  }
);

WashText.displayName = "WashText";
