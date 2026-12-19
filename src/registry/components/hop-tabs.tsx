"use client";

import * as React from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface HopTabItem {
  /** Unique identifier for the tab. */
  value: string;
  /** Visible label rendered inside the tab trigger. */
  label: React.ReactNode;
  /** Disables selection and skips this tab during keyboard navigation. */
  disabled?: boolean;
}

export type HopTabsSize = "sm" | "md";

export interface HopTabsProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "defaultValue" | "onChange"
  > {
  /** Ordered list of tabs to display. */
  tabs: HopTabItem[];
  /** Controlled active tab value. */
  value?: string;
  /** Initial active tab value when uncontrolled. */
  defaultValue?: string;
  /** Callback fired whenever the active tab changes. */
  onValueChange?: (value: string) => void;
  /** Spring preset controlling horizontal glide and hop arc intensity. */
  feel?: SpringFeel;
  /** Size preset controlling padding and typography. */
  size?: HopTabsSize;
}

interface HopPhysics {
  arcHeight: number;
  takeoffScaleX: number;
  takeoffScaleY: number;
  apexScaleX: number;
  apexScaleY: number;
  landingScaleX: number;
  landingScaleY: number;
  duration: number;
}

const HOP_PHYSICS: Record<SpringFeel, HopPhysics> = {
  snappy: {
    arcHeight: 4,
    takeoffScaleX: 1.05,
    takeoffScaleY: 0.94,
    apexScaleX: 0.96,
    apexScaleY: 1.05,
    landingScaleX: 1.04,
    landingScaleY: 0.95,
    duration: 0.28,
  },
  playful: {
    arcHeight: 9,
    takeoffScaleX: 1.1,
    takeoffScaleY: 0.89,
    apexScaleX: 0.92,
    apexScaleY: 1.1,
    landingScaleX: 1.09,
    landingScaleY: 0.9,
    duration: 0.36,
  },
  bouncy: {
    arcHeight: 14,
    takeoffScaleX: 1.16,
    takeoffScaleY: 0.84,
    apexScaleX: 0.88,
    apexScaleY: 1.15,
    landingScaleX: 1.14,
    landingScaleY: 0.85,
    duration: 0.44,
  },
};

const SIZE_STYLES: Record<HopTabsSize, { list: string; tab: string }> = {
  sm: {
    list: "p-1 rounded-lg gap-0.5",
    tab: "h-7 px-2.5 text-xs rounded-md",
  },
  md: {
    list: "p-1 rounded-xl gap-1",
    tab: "h-9 px-3.5 text-sm rounded-lg",
  },
};

export const HopTabs = React.forwardRef<HTMLDivElement, HopTabsProps>(
  (
    {
      tabs,
      value,
      defaultValue,
      onValueChange,
      feel = "playful",
      size = "md",
      className,
      ...props
    },
    ref
  ) => {
    const firstEnabled = tabs.find((tab) => !tab.disabled)?.value ?? "";
    const [uncontrolledValue, setUncontrolledValue] = React.useState(
      () => defaultValue ?? firstEnabled
    );

    const isControlled = value !== undefined;
    const activeValue = isControlled ? value : uncontrolledValue;

    const prefersReducedMotion = useReducedMotion();
    const layoutId = `hop-tabs-pill-${React.useId()}`;
    const [pillScope, animatePill] = useAnimate<HTMLSpanElement>();
    const prevValueRef = React.useRef(activeValue);
    const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

    const selectTab = React.useCallback(
      (nextValue: string) => {
        if (nextValue === activeValue) return;
        if (!isControlled) {
          setUncontrolledValue(nextValue);
        }
        onValueChange?.(nextValue);
      },
      [activeValue, isControlled, onValueChange]
    );

    React.useEffect(() => {
      if (prevValueRef.current === activeValue) return;
      prevValueRef.current = activeValue;

      if (prefersReducedMotion || !pillScope.current) return;

      const physics = HOP_PHYSICS[feel];
      void animatePill(
        pillScope.current,
        {
          y: [0, 1, -physics.arcHeight, 1, 0],
          scaleX: [
            1,
            physics.takeoffScaleX,
            physics.apexScaleX,
            physics.landingScaleX,
            1,
          ],
          scaleY: [
            1,
            physics.takeoffScaleY,
            physics.apexScaleY,
            physics.landingScaleY,
            1,
          ],
        },
        {
          duration: physics.duration,
          times: [0, 0.14, 0.48, 0.82, 1],
          ease: ["easeOut", "easeOut", "easeIn", "easeOut"],
        }
      );
    }, [activeValue, animatePill, feel, pillScope, prefersReducedMotion]);

    function handleKeyDown(
      event: React.KeyboardEvent<HTMLButtonElement>,
      currentIndex: number
    ) {
      const enabledIndices = tabs
        .map((tab, index) => (tab.disabled ? -1 : index))
        .filter((index) => index !== -1);

      if (enabledIndices.length === 0) return;

      let targetIndex: number | undefined;

      if (event.key === "ArrowRight") {
        const pos = enabledIndices.indexOf(currentIndex);
        targetIndex = enabledIndices[(pos + 1) % enabledIndices.length];
      } else if (event.key === "ArrowLeft") {
        const pos = enabledIndices.indexOf(currentIndex);
        targetIndex =
          enabledIndices[
            (pos - 1 + enabledIndices.length) % enabledIndices.length
          ];
      } else if (event.key === "Home") {
        targetIndex = enabledIndices[0];
      } else if (event.key === "End") {
        targetIndex = enabledIndices[enabledIndices.length - 1];
      }

      if (targetIndex !== undefined) {
        event.preventDefault();
        const targetTab = tabs[targetIndex];
        if (targetTab) {
          selectTab(targetTab.value);
          tabRefs.current[targetIndex]?.focus();
        }
      }
    }

    return (
      <div
        ref={ref}
        role="tablist"
        aria-orientation="horizontal"
        className={cn(
          "relative inline-flex items-center border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900",
          SIZE_STYLES[size].list,
          className
        )}
        {...props}
      >
        {tabs.map((tab, index) => {
          const isActive = tab.value === activeValue;

          return (
            <button
              key={tab.value}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => selectTab(tab.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "relative inline-flex items-center justify-center font-medium whitespace-nowrap select-none cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-100 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-900 disabled:pointer-events-none disabled:opacity-40",
                SIZE_STYLES[size].tab,
                isActive
                  ? "text-zinc-50 dark:text-zinc-950"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId={layoutId}
                  layout
                  transition={{
                    layout: prefersReducedMotion
                      ? { duration: 0.1 }
                      : SPRINGS[feel],
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit]"
                >
                  <span
                    ref={pillScope}
                    className="block h-full w-full origin-bottom rounded-[inherit] bg-zinc-900 dark:bg-zinc-100"
                  />
                </motion.span>
              ) : null}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>
    );
  }
);

HopTabs.displayName = "HopTabs";
