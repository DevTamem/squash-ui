"use client";

import * as React from "react";
import {
  animate,
  motion,
  useAnimate,
  useMotionValue,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type HoldButtonVariant = "primary" | "secondary";
export type HoldButtonSize = "sm" | "md" | "lg";

export interface HoldButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  /** Hold duration in milliseconds required to trigger completion. */
  duration?: number;
  /** Callback fired once each time the hold reaches 100%. */
  onComplete?: () => void;
  /** Optional label displayed briefly after completion. */
  completedLabel?: React.ReactNode;
  /** Spring preset controlling hold squash and completion pop intensity. */
  feel?: SpringFeel;
  /** Monochrome surface variant with light and dark mode support. */
  variant?: HoldButtonVariant;
  /** Size preset controlling button height, padding, and typography. */
  size?: HoldButtonSize;
  /** Button label content. */
  children?: React.ReactNode;
}

interface HoldPhysics {
  holdScaleX: number;
  holdScaleY: number;
  holdY: number;
  popY: number;
  popScaleX: number;
  popScaleY: number;
}

const HOLD_PHYSICS: Record<SpringFeel, HoldPhysics> = {
  snappy: {
    holdScaleX: 1.03,
    holdScaleY: 0.96,
    holdY: 1,
    popY: 3,
    popScaleX: 0.98,
    popScaleY: 1.04,
  },
  playful: {
    holdScaleX: 1.06,
    holdScaleY: 0.92,
    holdY: 2,
    popY: 5,
    popScaleX: 0.95,
    popScaleY: 1.07,
  },
  bouncy: {
    holdScaleX: 1.1,
    holdScaleY: 0.87,
    holdY: 3,
    popY: 8,
    popScaleX: 0.92,
    popScaleY: 1.11,
  },
};

const VARIANT_STYLES: Record<
  HoldButtonVariant,
  { button: string; fill: string }
> = {
  primary: {
    button:
      "border-zinc-900 bg-zinc-900 dark:border-zinc-100 dark:bg-zinc-100",
    fill: "bg-zinc-50 dark:bg-zinc-950",
  },
  secondary: {
    button:
      "border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900",
    fill: "bg-zinc-900 dark:bg-zinc-100",
  },
};

const SIZE_STYLES: Record<HoldButtonSize, string> = {
  sm: "h-8 px-3 text-xs rounded-md",
  md: "h-10 px-4 text-sm rounded-lg",
  lg: "h-12 px-6 text-base rounded-lg",
};

const COMPLETED_DISPLAY_MS = 1000;

export const HoldButton = React.forwardRef<HTMLButtonElement, HoldButtonProps>(
  (
    {
      duration = 1000,
      onComplete,
      completedLabel,
      feel = "playful",
      variant = "primary",
      size = "md",
      type = "button",
      disabled = false,
      className,
      children,
      onPointerDown,
      onPointerUp,
      onPointerLeave,
      onPointerCancel,
      onKeyDown,
      onKeyUp,
      onBlur,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const [scope, animateButton] = useAnimate<HTMLButtonElement>();
    const progress = useMotionValue(0);

    const [isHolding, setIsHolding] = React.useState(false);
    const [isCompleted, setIsCompleted] = React.useState(false);

    const isHoldingRef = React.useRef(false);
    const rafRef = React.useRef<number | null>(null);
    const completedTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
      null
    );
    const fillAnimRef = React.useRef<ReturnType<typeof animate> | null>(null);

    const setRefs = React.useCallback(
      (node: HTMLButtonElement | null) => {
        (scope as { current: HTMLButtonElement | null }).current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref, scope]
    );

    const clearFrame = React.useCallback(() => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    }, []);

    const clearCompletedTimer = React.useCallback(() => {
      if (completedTimerRef.current !== null) {
        clearTimeout(completedTimerRef.current);
        completedTimerRef.current = null;
      }
    }, []);

    React.useEffect(() => {
      return () => {
        clearFrame();
        clearCompletedTimer();
        fillAnimRef.current?.stop();
      };
    }, [clearCompletedTimer, clearFrame]);

    const resetButtonTransform = React.useCallback(() => {
      const el = scope.current;
      if (!el || prefersReducedMotion) return;
      void animateButton(
        el,
        { scaleX: 1, scaleY: 1, y: 0 },
        SPRINGS[feel]
      );
    }, [animateButton, feel, prefersReducedMotion, scope]);

    const triggerCompletion = React.useCallback(() => {
      clearFrame();
      isHoldingRef.current = false;
      setIsHolding(false);
      setIsCompleted(true);
      progress.set(1);

      onComplete?.();

      const el = scope.current;
      if (el && !prefersReducedMotion) {
        const physics = HOLD_PHYSICS[feel];
        void (async () => {
          await animateButton(
            el,
            {
              y: -physics.popY,
              scaleX: physics.popScaleX,
              scaleY: physics.popScaleY,
            },
            { duration: 0.1, ease: "easeOut" }
          );
          await animateButton(
            el,
            { y: 0, scaleX: 1, scaleY: 1 },
            SPRINGS[feel]
          );
        })();
      }

      clearCompletedTimer();
      completedTimerRef.current = setTimeout(() => {
        setIsCompleted(false);
        fillAnimRef.current?.stop();
        fillAnimRef.current = animate(progress, 0, {
          duration: 0.2,
          ease: "easeOut",
        });
      }, COMPLETED_DISPLAY_MS);
    }, [
      animateButton,
      clearCompletedTimer,
      clearFrame,
      feel,
      onComplete,
      prefersReducedMotion,
      progress,
      scope,
    ]);

    const startHold = React.useCallback(() => {
      if (disabled || isHoldingRef.current) return;

      clearFrame();
      clearCompletedTimer();
      fillAnimRef.current?.stop();

      isHoldingRef.current = true;
      setIsHolding(true);
      setIsCompleted(false);
      progress.set(0);

      const el = scope.current;
      if (el && !prefersReducedMotion) {
        const physics = HOLD_PHYSICS[feel];
        void animateButton(
          el,
          {
            scaleX: physics.holdScaleX,
            scaleY: physics.holdScaleY,
            y: physics.holdY,
          },
          SPRINGS[feel]
        );
      }

      const safeDuration = Math.max(50, duration);
      const startTime = performance.now();

      const step = (now: number) => {
        if (!isHoldingRef.current) return;
        const ratio = Math.min(1, (now - startTime) / safeDuration);
        progress.set(ratio);

        if (ratio >= 1) {
          triggerCompletion();
          return;
        }

        rafRef.current = requestAnimationFrame(step);
      };

      rafRef.current = requestAnimationFrame(step);
    }, [
      animateButton,
      clearCompletedTimer,
      clearFrame,
      disabled,
      duration,
      feel,
      prefersReducedMotion,
      progress,
      scope,
      triggerCompletion,
    ]);

    const cancelHold = React.useCallback(() => {
      if (!isHoldingRef.current) return;

      clearFrame();
      isHoldingRef.current = false;
      setIsHolding(false);

      fillAnimRef.current?.stop();
      fillAnimRef.current = animate(progress, 0, {
        duration: 0.18,
        ease: "easeOut",
      });

      resetButtonTransform();
    }, [clearFrame, progress, resetButtonTransform]);

    function handlePointerDown(event: React.PointerEvent<HTMLButtonElement>) {
      onPointerDown?.(event);
      if (event.defaultPrevented || event.button !== 0) return;
      startHold();
    }

    function handlePointerUp(event: React.PointerEvent<HTMLButtonElement>) {
      onPointerUp?.(event);
      cancelHold();
    }

    function handlePointerLeave(event: React.PointerEvent<HTMLButtonElement>) {
      onPointerLeave?.(event);
      cancelHold();
    }

    function handlePointerCancel(event: React.PointerEvent<HTMLButtonElement>) {
      onPointerCancel?.(event);
      cancelHold();
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
      onKeyDown?.(event);
      if (event.defaultPrevented || event.repeat) return;
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        startHold();
      }
    }

    function handleKeyUp(event: React.KeyboardEvent<HTMLButtonElement>) {
      onKeyUp?.(event);
      if (event.key === " " || event.key === "Enter") {
        cancelHold();
      }
    }

    function handleBlur(event: React.FocusEvent<HTMLButtonElement>) {
      onBlur?.(event);
      cancelHold();
    }

    const styles = VARIANT_STYLES[variant];

    return (
      <motion.button
        ref={setRefs}
        type={type}
        disabled={disabled}
        aria-pressed={isHolding}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerCancel}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onBlur={handleBlur}
        className={cn(
          "relative isolate inline-flex origin-bottom items-center justify-center overflow-hidden border font-medium whitespace-nowrap select-none cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50",
          styles.button,
          SIZE_STYLES[size],
          className
        )}
        {...props}
      >
        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className={cn(
            "pointer-events-none absolute inset-0 origin-left",
            styles.fill
          )}
        />
        <span className="relative z-10 inline-flex items-center gap-2 text-white mix-blend-difference">
          {isCompleted && completedLabel ? completedLabel : children}
        </span>
      </motion.button>
    );
  }
);

HoldButton.displayName = "HoldButton";
