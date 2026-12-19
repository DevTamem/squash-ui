"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type TargetAndTransition,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface WipeMenuItem {
  id?: string;
  label: string;
  color?: string;
  onSelect?: () => void;
  href?: string;
  disabled?: boolean;
  description?: string;
}

export type WipeMenuSide = "left" | "right";

type WipePhase = "closed" | "open" | "wiping-in" | "wiping-out";

export interface WipeMenuProps {
  items: WipeMenuItem[];
  side?: WipeMenuSide;
  accentColor?: string;
  feel?: SpringFeel;
  drawerWidth?: number | string;
  wipeHoldMs?: number;
  contained?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  className?: string;
}

const WATERFALL_EASE = [0.22, 1, 0.36, 1] as const;
const WIPE_EASE = [0.76, 0, 0.24, 1] as const;

const FEEL_TIMING: Record<
  SpringFeel,
  { drop: number; wipeIn: number; wipeOut: number }
> = {
  snappy: { drop: 0.36, wipeIn: 0.34, wipeOut: 0.34 },
  playful: { drop: 0.44, wipeIn: 0.42, wipeOut: 0.4 },
  bouncy: { drop: 0.52, wipeIn: 0.48, wipeOut: 0.46 },
};

const WATERFALL_TRAIL_S = 0.09;
const DISMISS_TRAIL_S = 0.07;
const WIPE_IN_TRAIL_S = 0.09;
const WIPE_OUT_TRAIL_S = 0.08;

export function WipeMenu({
  items,
  side = "left",
  accentColor = "#D4AF37",
  feel = "snappy",
  drawerWidth = 420,
  wipeHoldMs = 100,
  contained = false,
  open: controlledOpen,
  onOpenChange,
  trigger,
  className,
}: WipeMenuProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const timersRef = React.useRef<number[]>([]);

  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const [wipeState, setWipeState] = React.useState<
    "idle" | "wiping-in" | "wiping-out"
  >("idle");
  const [activeAccent, setActiveAccent] = React.useState<string | null>(null);
  const [closingViaWipe, setClosingViaWipe] = React.useState(false);
  const [highlightedIndex, setHighlightedIndex] = React.useState<number | null>(
    null
  );

  const isControlled = controlledOpen !== undefined;
  const isDrawerOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const phase: WipePhase =
    wipeState !== "idle" ? wipeState : isDrawerOpen ? "open" : "closed";

  const isWiping = phase === "wiping-in" || phase === "wiping-out";
  const isMounted = phase !== "closed";
  const currentAccentColor = activeAccent ?? accentColor;

  const clearTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const scheduleTimer = React.useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const setDrawerOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  React.useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  React.useEffect(() => {
    if (contained || !isMounted || typeof document === "undefined") return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [contained, isMounted]);

  React.useEffect(() => {
    if (phase !== "open") return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setClosingViaWipe(false);
        setHighlightedIndex(null);
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [phase, setDrawerOpen]);

  function handleOpen() {
    if (isWiping || phase === "open") return;
    clearTimers();
    setClosingViaWipe(false);
    setActiveAccent(null);
    setHighlightedIndex(null);
    setDrawerOpen(true);
  }

  function handleDismiss() {
    if (phase !== "open") return;
    setClosingViaWipe(false);
    setHighlightedIndex(null);
    setDrawerOpen(false);
    triggerRef.current?.focus();
  }

  function handleSelect(item: WipeMenuItem) {
    if (phase !== "open" || item.disabled) return;

    const nextColor = item.color ?? accentColor;

    if (prefersReducedMotion) {
      setHighlightedIndex(null);
      item.onSelect?.();
      setDrawerOpen(false);
      if (item.href) {
        window.location.assign(item.href);
      }
      return;
    }

    clearTimers();
    setClosingViaWipe(true);
    setHighlightedIndex(null);
    setActiveAccent(nextColor);
    setWipeState("wiping-in");

    const timing = FEEL_TIMING[feel];
    const wipeInDoneMs = Math.round((timing.wipeIn + WIPE_IN_TRAIL_S) * 1000);
    const wipeOutDoneMs = Math.round(
      (timing.wipeOut + WIPE_OUT_TRAIL_S) * 1000
    );

    scheduleTimer(() => {
      item.onSelect?.();
      if (item.href) {
        window.location.assign(item.href);
        return;
      }

      scheduleTimer(() => {
        setWipeState("wiping-out");

        scheduleTimer(() => {
          setWipeState("idle");
          setActiveAccent(null);
          setDrawerOpen(false);
        }, wipeOutDoneMs);
      }, wipeHoldMs);
    }, wipeInDoneMs);
  }

  const timing = FEEL_TIMING[feel];
  const spring = SPRINGS[feel];
  const resolvedDrawerWidth =
    typeof drawerWidth === "number" ? `min(${drawerWidth}px, 100%)` : drawerWidth;

  const positionClass = contained ? "absolute inset-0" : "fixed inset-0";
  const anchorSideClass = side === "left" ? "left-0" : "right-0";
  const wipeOutOrigin = side === "left" ? "right center" : "left center";
  const curtainTransformOrigin =
    phase === "wiping-out" ? wipeOutOrigin : "top center";

  const accentAnimate: TargetAndTransition = prefersReducedMotion
    ? { opacity: 1 }
    : phase === "wiping-out"
      ? {
          scaleY: 1,
          scaleX: 0,
          width: "100%",
          backgroundColor: currentAccentColor,
          transition: {
            scaleX: {
              duration: timing.wipeOut,
              ease: WIPE_EASE,
              delay: WIPE_OUT_TRAIL_S,
            },
            backgroundColor: { duration: 0.16 },
          },
        }
      : phase === "wiping-in"
        ? {
            scaleY: 1,
            scaleX: 1,
            width: "100%",
            backgroundColor: currentAccentColor,
            transition: {
              width: { duration: timing.wipeIn, ease: WIPE_EASE, delay: 0 },
              backgroundColor: { duration: 0.18, ease: "easeOut" },
            },
          }
        : {
            scaleY: 1,
            scaleX: 1,
            width: resolvedDrawerWidth,
            backgroundColor: currentAccentColor,
            transition: {
              scaleY: { duration: timing.drop, ease: WATERFALL_EASE, delay: 0 },
              backgroundColor: { duration: 0.18 },
            },
          };

  const surfaceAnimate: TargetAndTransition = prefersReducedMotion
    ? { opacity: 1 }
    : phase === "wiping-out"
      ? {
          scaleY: 1,
          scaleX: 0,
          width: "100%",
          transition: {
            scaleX: { duration: timing.wipeOut, ease: WIPE_EASE, delay: 0 },
          },
        }
      : phase === "wiping-in"
        ? {
            scaleY: 1,
            scaleX: 1,
            width: "100%",
            transition: {
              width: {
                duration: timing.wipeIn,
                ease: WIPE_EASE,
                delay: WIPE_IN_TRAIL_S,
              },
            },
          }
        : {
            scaleY: 1,
            scaleX: 1,
            width: resolvedDrawerWidth,
            transition: {
              scaleY: {
                duration: timing.drop,
                ease: WATERFALL_EASE,
                delay: WATERFALL_TRAIL_S,
              },
            },
          };

  const accentExit: TargetAndTransition = prefersReducedMotion
    ? { opacity: 0, transition: { duration: 0.14 } }
    : closingViaWipe
      ? { opacity: 0, transition: { duration: 0.01 } }
      : {
          scaleY: 0,
          transition: {
            scaleY: {
              duration: 0.28,
              ease: WIPE_EASE,
              delay: DISMISS_TRAIL_S + 0.05,
            },
          },
        };

  const surfaceExit: TargetAndTransition = prefersReducedMotion
    ? { opacity: 0, transition: { duration: 0.14 } }
    : closingViaWipe
      ? { opacity: 0, transition: { duration: 0.01 } }
      : {
          scaleY: 0,
          transition: {
            scaleY: { duration: 0.26, ease: WIPE_EASE, delay: 0.05 },
          },
        };

  return (
    <>
      {trigger !== undefined ? (
        <span onClick={handleOpen} className={cn("inline-flex", className)}>
          {trigger}
        </span>
      ) : (
        <motion.button
          ref={triggerRef}
          type="button"
          aria-expanded={phase === "open"}
          aria-haspopup="dialog"
          onClick={handleOpen}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          transition={prefersReducedMotion ? { duration: 0.08 } : spring}
          className={cn(
            "inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 text-sm font-medium text-zinc-900 shadow-xs transition-colors hover:bg-zinc-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950",
            className
          )}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M1.5 4.5H12.5M1.5 9.5H12.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span>Menu</span>
        </motion.button>
      )}

      <AnimatePresence>
        {isMounted ? (
          <motion.div
            key="wipe-menu-root"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            className={cn(positionClass, "z-50 overflow-hidden")}
          >
            {/* Backdrop */}
            <motion.div
              aria-hidden="true"
              onPointerDown={() => {
                if (phase === "open") handleDismiss();
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "open" ? 1 : 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.12 : 0.22 }}
              className={cn(
                "absolute inset-0 bg-black/40 backdrop-blur-[2px]",
                phase === "open"
                  ? "pointer-events-auto"
                  : "pointer-events-none"
              )}
            />

            {/* Layer 1: Accent Curtain */}
            <motion.div
              aria-hidden="true"
              style={{
                transformOrigin: curtainTransformOrigin,
                width: prefersReducedMotion ? resolvedDrawerWidth : undefined,
                backgroundColor: prefersReducedMotion
                  ? currentAccentColor
                  : undefined,
              }}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      scaleY: 0,
                      scaleX: 1,
                      width: resolvedDrawerWidth,
                      backgroundColor: currentAccentColor,
                    }
              }
              animate={accentAnimate}
              exit={accentExit}
              className={cn(
                "pointer-events-none absolute top-0 bottom-0",
                anchorSideClass
              )}
            />

            {/* Layer 2: Monochrome Surface Curtain */}
            <motion.div
              aria-hidden="true"
              style={{
                transformOrigin: curtainTransformOrigin,
                width: prefersReducedMotion ? resolvedDrawerWidth : undefined,
              }}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      scaleY: 0,
                      scaleX: 1,
                      width: resolvedDrawerWidth,
                    }
              }
              animate={surfaceAnimate}
              exit={surfaceExit}
              className={cn(
                "pointer-events-none absolute top-0 bottom-0 bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50",
                anchorSideClass,
                side === "left"
                  ? "border-r border-zinc-200 dark:border-zinc-800/80"
                  : "border-l border-zinc-200 dark:border-zinc-800/80"
              )}
            />

            {/* Foreground Drawer Content (Close Button + Editorial Navigation) */}
            <motion.div
              style={{ width: resolvedDrawerWidth }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: phase === "open" ? 1 : 0,
                transition:
                  phase === "open"
                    ? {
                        duration: prefersReducedMotion ? 0.12 : 0.16,
                        delay: prefersReducedMotion ? 0 : 0.08,
                      }
                    : { duration: 0.1, ease: "easeIn" },
              }}
              exit={{ opacity: 0, transition: { duration: 0.09 } }}
              className={cn(
                "absolute top-0 bottom-0 flex flex-col justify-between p-6 sm:p-10",
                anchorSideClass,
                phase === "open"
                  ? "pointer-events-auto"
                  : "pointer-events-none"
              )}
            >
              <div
                className={cn(
                  "flex items-center",
                  side === "left" ? "justify-end" : "justify-start"
                )}
              >
                <motion.button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={handleDismiss}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  transition={prefersReducedMotion ? { duration: 0.08 } : spring}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 3L11 11M11 3L3 11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.button>
              </div>

              <nav
                aria-label="Primary"
                className="my-auto flex flex-col gap-3 sm:gap-4"
              >
                {items.map((item, index) => {
                  const key = item.id ?? `${item.label}-${index}`;
                  const isHighlighted =
                    highlightedIndex === index && !item.disabled;
                  const hoverColor = item.color ?? accentColor;
                  const nudgeX = side === "left" ? 10 : -10;
                  const itemDelay = prefersReducedMotion
                    ? 0
                    : 0.18 + index * 0.045;

                  return (
                    <motion.div
                      key={key}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 18 }
                      }
                      animate={
                        phase === "open"
                          ? prefersReducedMotion
                            ? { opacity: 1, transition: { duration: 0.14 } }
                            : {
                                opacity: 1,
                                y: 0,
                                transition: {
                                  y: { ...spring, delay: itemDelay },
                                  opacity: {
                                    duration: 0.18,
                                    delay: itemDelay,
                                  },
                                },
                              }
                          : {
                              opacity: 0,
                              x: side === "left" ? -10 : 10,
                              transition: { duration: 0.1, ease: "easeIn" },
                            }
                      }
                      exit={{
                        opacity: 0,
                        y: prefersReducedMotion ? 0 : -6,
                        transition: { duration: 0.08 },
                      }}
                    >
                      <motion.button
                        type="button"
                        disabled={item.disabled}
                        aria-disabled={item.disabled || undefined}
                        onClick={() => handleSelect(item)}
                        onMouseEnter={() => {
                          if (!item.disabled) setHighlightedIndex(index);
                        }}
                        onMouseLeave={() => {
                          setHighlightedIndex((prev) =>
                            prev === index ? null : prev
                          );
                        }}
                        onFocus={() => {
                          if (!item.disabled) setHighlightedIndex(index);
                        }}
                        onBlur={() => {
                          setHighlightedIndex((prev) =>
                            prev === index ? null : prev
                          );
                        }}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { x: isHighlighted ? nudgeX : 0 }
                        }
                        whileTap={
                          prefersReducedMotion || item.disabled
                            ? undefined
                            : { scale: 0.98 }
                        }
                        transition={
                          prefersReducedMotion ? { duration: 0.08 } : spring
                        }
                        style={
                          isHighlighted ? { color: hoverColor } : undefined
                        }
                        className={cn(
                          "group flex flex-col gap-0.5 rounded-md text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                          side === "right" && "ml-auto items-end text-right",
                          "text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl",
                          item.disabled
                            ? "cursor-not-allowed opacity-40"
                            : "cursor-pointer"
                        )}
                      >
                        <span>{item.label}</span>
                        {item.description ? (
                          <span className="text-xs font-normal tracking-normal text-zinc-500 dark:text-zinc-400 sm:text-sm">
                            {item.description}
                          </span>
                        ) : null}
                      </motion.button>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="h-4" aria-hidden="true" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
