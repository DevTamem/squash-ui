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

export type AnticipationToggleSize = "sm" | "md" | "lg";

export interface AnticipationToggleProps
  extends Omit<HTMLMotionProps<"button">, "onChange"> {
  /** Controlled checked state of the switch. */
  checked?: boolean;
  /** Initial checked state when uncontrolled. */
  defaultChecked?: boolean;
  /** Callback fired whenever the checked state toggles. */
  onCheckedChange?: (checked: boolean) => void;
  /** Spring preset controlling anticipation pullback, stretch, and settle. */
  feel?: SpringFeel;
  /** Size preset defining explicit track and thumb dimensions. */
  size?: AnticipationToggleSize;
  /** Disables user interaction and turns off motion transforms. */
  disabled?: boolean;
}

interface SizeMetrics {
  trackWidth: number;
  trackHeight: number;
  thumbSize: number;
  padding: number;
}

const SIZE_METRICS: Record<AnticipationToggleSize, SizeMetrics> = {
  sm: { trackWidth: 36, trackHeight: 20, thumbSize: 14, padding: 3 },
  md: { trackWidth: 48, trackHeight: 26, thumbSize: 20, padding: 3 },
  lg: { trackWidth: 60, trackHeight: 32, thumbSize: 24, padding: 4 },
};

interface TogglePhysics {
  pullback: number;
  anticipationDuration: number;
  anticipationScaleX: number;
  anticipationScaleY: number;
  stretchScaleX: number;
  stretchScaleY: number;
  stretchDuration: number;
  tapScaleX: number;
  tapScaleY: number;
}

const TOGGLE_PHYSICS: Record<SpringFeel, TogglePhysics> = {
  snappy: {
    pullback: 2,
    anticipationDuration: 0.055,
    anticipationScaleX: 0.94,
    anticipationScaleY: 1.06,
    stretchScaleX: 1.12,
    stretchScaleY: 0.9,
    stretchDuration: 0.16,
    tapScaleX: 1.03,
    tapScaleY: 0.96,
  },
  playful: {
    pullback: 3.5,
    anticipationDuration: 0.075,
    anticipationScaleX: 0.88,
    anticipationScaleY: 1.12,
    stretchScaleX: 1.24,
    stretchScaleY: 0.82,
    stretchDuration: 0.22,
    tapScaleX: 1.05,
    tapScaleY: 0.94,
  },
  bouncy: {
    pullback: 5,
    anticipationDuration: 0.09,
    anticipationScaleX: 0.82,
    anticipationScaleY: 1.18,
    stretchScaleX: 1.34,
    stretchScaleY: 0.76,
    stretchDuration: 0.28,
    tapScaleX: 1.07,
    tapScaleY: 0.91,
  },
};

export const AnticipationToggle = React.forwardRef<
  HTMLButtonElement,
  AnticipationToggleProps
>(
  (
    {
      checked,
      defaultChecked = false,
      onCheckedChange,
      feel = "playful",
      size = "md",
      disabled = false,
      className,
      onClick,
      style,
      whileTap,
      transition,
      ...props
    },
    ref
  ) => {
    const [uncontrolledChecked, setUncontrolledChecked] =
      React.useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : uncontrolledChecked;

    const prefersReducedMotion = useReducedMotion();
    const disableMotion = Boolean(disabled || prefersReducedMotion);

    const metrics = SIZE_METRICS[size];
    const travel = metrics.trackWidth - metrics.thumbSize - metrics.padding * 2;
    const targetX = isChecked ? travel : 0;

    const [thumbScope, animateThumb] = useAnimate<HTMLSpanElement>();
    const prevCheckedRef = React.useRef(isChecked);
    const prevTravelRef = React.useRef(travel);

    React.useEffect(() => {
      const thumbEl = thumbScope.current;
      if (!thumbEl) return;

      // Keep thumb aligned immediately if only size changed without toggling.
      if (prevCheckedRef.current === isChecked) {
        if (prevTravelRef.current !== travel) {
          prevTravelRef.current = travel;
          void animateThumb(
            thumbEl,
            { x: targetX, scaleX: 1, scaleY: 1 },
            { duration: 0 }
          );
        }
        return;
      }

      prevCheckedRef.current = isChecked;
      prevTravelRef.current = travel;

      if (prefersReducedMotion) {
        void animateThumb(
          thumbEl,
          { x: targetX, scaleX: 1, scaleY: 1 },
          { duration: 0.1 }
        );
        return;
      }

      let cancelled = false;
      const physics = TOGGLE_PHYSICS[feel];
      const direction = isChecked ? 1 : -1;
      const startX = isChecked ? 0 : travel;
      const pullbackX = startX - direction * physics.pullback;

      async function runToggleAnimation() {
        if (!thumbEl) return;

        await animateThumb(
          thumbEl,
          {
            x: pullbackX,
            scaleX: physics.anticipationScaleX,
            scaleY: physics.anticipationScaleY,
          },
          {
            duration: physics.anticipationDuration,
            ease: "easeOut",
          }
        );

        if (cancelled) return;

        await animateThumb(
          thumbEl,
          {
            x: targetX,
            scaleX: [physics.anticipationScaleX, physics.stretchScaleX, 1],
            scaleY: [physics.anticipationScaleY, physics.stretchScaleY, 1],
          },
          {
            x: SPRINGS[feel],
            scaleX: {
              duration: physics.stretchDuration,
              times: [0, 0.45, 1],
              ease: "easeOut",
            },
            scaleY: {
              duration: physics.stretchDuration,
              times: [0, 0.45, 1],
              ease: "easeOut",
            },
          }
        );
      }

      void runToggleAnimation();

      return () => {
        cancelled = true;
      };
    }, [
      animateThumb,
      feel,
      isChecked,
      prefersReducedMotion,
      targetX,
      thumbScope,
      travel,
    ]);

    function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
      onClick?.(event);
      if (event.defaultPrevented || disabled) return;

      const nextChecked = !isChecked;
      if (!isControlled) {
        setUncontrolledChecked(nextChecked);
      }
      onCheckedChange?.(nextChecked);
    }

    const physics = TOGGLE_PHYSICS[feel];

    return (
      <motion.button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        onClick={handleClick}
        whileTap={
          disableMotion
            ? undefined
            : (whileTap ?? {
                scaleX: physics.tapScaleX,
                scaleY: physics.tapScaleY,
              })
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.1 }
            : (transition ?? SPRINGS[feel])
        }
        style={{
          width: metrics.trackWidth,
          height: metrics.trackHeight,
          ...style,
        }}
        className={cn(
          "relative inline-flex shrink-0 items-center rounded-full ring-1 ring-inset transition-colors select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50",
          isChecked
            ? "bg-zinc-900 ring-zinc-900 dark:bg-zinc-100 dark:ring-zinc-100"
            : "bg-zinc-200 ring-zinc-300 dark:bg-zinc-800 dark:ring-zinc-700",
          className
        )}
        {...props}
      >
        <motion.span
          ref={thumbScope}
          aria-hidden="true"
          initial={{ x: targetX, scaleX: 1, scaleY: 1 }}
          style={{
            width: metrics.thumbSize,
            height: metrics.thumbSize,
            left: metrics.padding,
            top: metrics.padding,
          }}
          className={cn(
            "pointer-events-none absolute block rounded-full transition-colors",
            isChecked
              ? "bg-zinc-50 dark:bg-zinc-950"
              : "bg-white dark:bg-zinc-200"
          )}
        />
      </motion.button>
    );
  }
);

AnticipationToggle.displayName = "AnticipationToggle";
