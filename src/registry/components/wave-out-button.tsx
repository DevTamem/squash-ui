"use client";

import * as React from "react";
import { LogOut } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type WaveOutButtonVariant = "red" | "dark";

export interface WaveOutButtonProps {
  /** Idle button text label. */
  label?: string;
  /** Farewell message the button morphs into on click. */
  farewellLabel?: string;
  /** Callback fired right after the farewell text finishes dissolving away. */
  onSignOut?: () => void;
  /** Milliseconds the farewell text holds visible before dissolving out. */
  holdDuration?: number;
  /** Visual variant: `"red"` uses red ink; `"dark"` uses monochrome zinc ink. */
  variant?: WaveOutButtonVariant;
  /** Shared Squash UI spring preset controlling button feel and staggered character hop. */
  feel?: SpringFeel;
  /** Disables interaction and motion transforms. */
  disabled?: boolean;
  /** Additional classes merged onto the idle button surface. */
  className?: string;
}

type WaveStatus = "idle" | "active" | "done";
type ActiveSubPhase = "enter" | "exit";

const BUTTON_VARIANT_CLASSES: Record<WaveOutButtonVariant, string> = {
  red: "border-red-700/20 bg-red-600 text-white shadow-sm hover:bg-red-500",
  dark: "border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 dark:border-zinc-700/80 dark:bg-zinc-900 dark:hover:bg-zinc-800",
};

const FAREWELL_VARIANT_CLASSES: Record<WaveOutButtonVariant, string> = {
  red: "text-red-500 dark:text-red-400",
  dark: "text-zinc-900 dark:text-zinc-100",
};

const ENTER_DELAY_S = 0.12;
const ENTER_STAGGER_S = 0.045;
const EXIT_STAGGER_S = 0.035;
const EXIT_DURATION_S = 0.24;

export function WaveOutButton({
  label = "Sign out",
  farewellLabel = "cya",
  onSignOut,
  holdDuration = 900,
  variant = "red",
  feel = "playful",
  disabled = false,
  className,
}: WaveOutButtonProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [status, setStatus] = React.useState<WaveStatus>("idle");
  const [subPhase, setSubPhase] = React.useState<ActiveSubPhase>("enter");

  const timersRef = React.useRef<ReturnType<typeof setTimeout>[]>([]);
  const onSignOutRef = React.useRef(onSignOut);

  React.useEffect(() => {
    onSignOutRef.current = onSignOut;
  }, [onSignOut]);

  const clearTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  React.useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const resolvedFarewell = farewellLabel.length > 0 ? farewellLabel : "cya";
  const chars = React.useMemo(
    () => Array.from(resolvedFarewell),
    [resolvedFarewell]
  );

  function schedule(fn: () => void, ms: number) {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
  }

  function handleClick() {
    if (disabled || status !== "idle") return;

    clearTimers();
    setStatus("active");
    setSubPhase("enter");

    if (prefersReducedMotion) {
      schedule(() => {
        setStatus("done");
        onSignOutRef.current?.();
      }, 200);
      return;
    }

    const enterSettleMs = Math.round(
      (ENTER_DELAY_S + Math.max(0, chars.length - 1) * ENTER_STAGGER_S) * 1000 +
        180
    );
    const clampedHoldMs = Math.max(200, holdDuration);

    schedule(() => {
      setSubPhase("exit");

      const exitFinishMs = Math.round(
        (EXIT_DURATION_S + Math.max(0, chars.length - 1) * EXIT_STAGGER_S) *
          1000
      );

      schedule(() => {
        setStatus("done");
        onSignOutRef.current?.();
      }, exitFinishMs);
    }, enterSettleMs + clampedHoldMs);
  }

  return (
    <div
      className="relative inline-flex h-11 items-center justify-center"
      aria-live="polite"
    >
      {/* Phase 1 & 2: Idle pill button collapsing into motion blur */}
      {status !== "done" ? (
        <motion.button
          type="button"
          disabled={disabled || status !== "idle"}
          onClick={handleClick}
          animate={
            status === "active"
              ? prefersReducedMotion
                ? { opacity: 0 }
                : {
                    scaleX: [1, 1.12, 0.45],
                    scaleY: [1, 0.88, 0.7],
                    filter: ["blur(0px)", "blur(2px)", "blur(10px)"],
                    opacity: [1, 0.9, 0],
                  }
              : {
                  scaleX: 1,
                  scaleY: 1,
                  filter: "blur(0px)",
                  opacity: 1,
                }
          }
          transition={
            status === "active"
              ? prefersReducedMotion
                ? { duration: 0.08 }
                : { duration: 0.22, ease: [0.4, 0, 0.2, 1] }
              : prefersReducedMotion
                ? { duration: 0.1 }
                : SPRINGS[feel]
          }
          whileHover={
            disabled || prefersReducedMotion || status !== "idle"
              ? undefined
              : { scaleX: 1.03, scaleY: 0.97 }
          }
          whileTap={
            disabled || prefersReducedMotion || status !== "idle"
              ? undefined
              : { scaleX: 1.07, scaleY: 0.91 }
          }
          className={cn(
            "group inline-flex h-10 origin-center items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium whitespace-nowrap select-none cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50",
            status === "active" && "pointer-events-none",
            BUTTON_VARIANT_CLASSES[variant],
            className
          )}
        >
          <span>{label}</span>
          <LogOut
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
        </motion.button>
      ) : null}

      {/* Phase 3 & 4: Staggered blur-morph farewell text wave, hold, and dissolve */}
      {status === "active" ? (
        <span
          role="status"
          className={cn(
            "pointer-events-none absolute inline-flex items-baseline whitespace-nowrap text-base font-semibold tracking-tight select-none",
            FAREWELL_VARIANT_CLASSES[variant]
          )}
        >
          <span className="sr-only">{resolvedFarewell}</span>

          {prefersReducedMotion ? (
            <span aria-hidden="true">{resolvedFarewell}</span>
          ) : (
            chars.map((char, index) => (
              <motion.span
                key={`${index}-${char}`}
                aria-hidden="true"
                initial={{
                  opacity: 0,
                  y: 10,
                  scaleX: 1.2,
                  scaleY: 0.65,
                  scale: 1,
                  filter: "blur(10px)",
                }}
                animate={
                  subPhase === "exit"
                    ? {
                        opacity: 0,
                        y: -10,
                        scale: 0.85,
                        scaleX: 1,
                        scaleY: 1,
                        filter: "blur(10px)",
                      }
                    : {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        scaleX: 1,
                        scaleY: 1,
                        filter: "blur(0px)",
                      }
                }
                transition={
                  subPhase === "exit"
                    ? {
                        duration: EXIT_DURATION_S,
                        delay: index * EXIT_STAGGER_S,
                        ease: [0.4, 0, 1, 1],
                      }
                    : {
                        ...SPRINGS[feel],
                        delay: ENTER_DELAY_S + index * ENTER_STAGGER_S,
                        opacity: {
                          duration: 0.2,
                          delay: ENTER_DELAY_S + index * ENTER_STAGGER_S,
                          ease: "easeOut",
                        },
                        filter: {
                          duration: 0.24,
                          delay: ENTER_DELAY_S + index * ENTER_STAGGER_S,
                          ease: "easeOut",
                        },
                      }
                }
                className="inline-block origin-bottom will-change-transform"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))
          )}
        </span>
      ) : null}
    </div>
  );
}
