"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";

import type { SpringFeel } from "@/registry/lib/springs";

export interface ScreenWipeOptions {
  href: string;
  color?: string;
  feel?: SpringFeel;
  side?: "left" | "right";
}

type ScreenWipeListener = (options: ScreenWipeOptions) => void;

const listeners = new Set<ScreenWipeListener>();

export function triggerScreenWipe(options: ScreenWipeOptions): void {
  if (listeners.size === 0) {
    if (typeof window !== "undefined") {
      window.location.assign(options.href);
    }
    return;
  }
  for (const listener of listeners) {
    listener(options);
  }
}

const WIPE_EASE = [0.76, 0, 0.24, 1] as const;
const WIPE_IN_TRAIL_S = 0.09;
const WIPE_OUT_TRAIL_S = 0.08;
const WIPE_HOLD_MS = 100;
const NAV_FALLBACK_MS = 1400;

const FEEL_TIMING: Record<SpringFeel, { wipeIn: number; wipeOut: number }> = {
  snappy: { wipeIn: 0.34, wipeOut: 0.34 },
  playful: { wipeIn: 0.42, wipeOut: 0.4 },
  bouncy: { wipeIn: 0.48, wipeOut: 0.46 },
};

type WipePhase = "idle" | "wiping-in" | "holding" | "wiping-out";

interface ActiveWipe {
  href: string;
  originPathname: string;
  color: string;
  feel: SpringFeel;
  side: "left" | "right";
}

export function ScreenWipeTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [phase, setPhase] = React.useState<WipePhase>("idle");
  const [active, setActive] = React.useState<ActiveWipe | null>(null);

  const pathnameRef = React.useRef(pathname);
  const phaseRef = React.useRef<WipePhase>("idle");
  const timersRef = React.useRef<number[]>([]);

  React.useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  React.useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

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

  const startWipeOut = React.useCallback(
    (feel: SpringFeel) => {
      if (phaseRef.current === "wiping-out" || phaseRef.current === "idle") {
        return;
      }
      clearTimers();
      phaseRef.current = "wiping-out";
      setPhase("wiping-out");

      const timing = FEEL_TIMING[feel];
      const wipeOutDoneMs = Math.round(
        (timing.wipeOut + WIPE_OUT_TRAIL_S) * 1000
      );

      scheduleTimer(() => {
        phaseRef.current = "idle";
        setPhase("idle");
        setActive(null);
      }, wipeOutDoneMs);
    },
    [clearTimers, scheduleTimer]
  );

  React.useEffect(() => {
    const handleTrigger: ScreenWipeListener = (options) => {
      if (phaseRef.current !== "idle") return;

      const feel = options.feel ?? "playful";
      const color = options.color ?? "#fb7185";
      const side = options.side ?? "right";

      if (prefersReducedMotion) {
        router.push(options.href);
        return;
      }

      clearTimers();
      const nextActive: ActiveWipe = {
        href: options.href,
        originPathname: pathnameRef.current,
        color,
        feel,
        side,
      };
      setActive(nextActive);
      phaseRef.current = "wiping-in";
      setPhase("wiping-in");

      const timing = FEEL_TIMING[feel];
      const wipeInDoneMs = Math.round((timing.wipeIn + WIPE_IN_TRAIL_S) * 1000);

      scheduleTimer(() => {
        phaseRef.current = "holding";
        setPhase("holding");
        router.push(options.href);

        // Safety fallback so the curtain never stalls even if navigation
        // resolves to the same path or takes unusually long.
        scheduleTimer(() => {
          startWipeOut(feel);
        }, NAV_FALLBACK_MS);
      }, wipeInDoneMs);
    };

    listeners.add(handleTrigger);
    return () => {
      listeners.delete(handleTrigger);
    };
  }, [
    clearTimers,
    prefersReducedMotion,
    router,
    scheduleTimer,
    startWipeOut,
  ]);

  // Once the new route commits while the full-screen curtain is holding,
  // hold briefly for paint stability and peel the curtain smoothly away.
  React.useEffect(() => {
    if (phase !== "holding" || !active) return;
    if (pathname === active.originPathname) return;

    clearTimers();
    scheduleTimer(() => {
      startWipeOut(active.feel);
    }, WIPE_HOLD_MS);
  }, [active, clearTimers, pathname, phase, scheduleTimer, startWipeOut]);

  React.useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  if (phase === "idle" || !active) {
    return null;
  }

  const timing = FEEL_TIMING[active.feel];
  const isWipingOut = phase === "wiping-out";
  const wipeInOrigin = active.side === "right" ? "right center" : "left center";
  const wipeOutOrigin = active.side === "right" ? "left center" : "right center";
  const transformOrigin = isWipingOut ? wipeOutOrigin : wipeInOrigin;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Layer 1: Accent Curtain */}
      <motion.div
        style={{
          transformOrigin,
          backgroundColor: active.color,
        }}
        initial={{ scaleX: 0 }}
        animate={
          isWipingOut
            ? {
                scaleX: 0,
                transition: {
                  duration: timing.wipeOut,
                  ease: WIPE_EASE,
                  delay: WIPE_OUT_TRAIL_S,
                },
              }
            : {
                scaleX: 1,
                transition: {
                  duration: timing.wipeIn,
                  ease: WIPE_EASE,
                  delay: 0,
                },
              }
        }
        className="absolute inset-0"
      />

      {/* Layer 2: Monochrome Dark Surface Curtain */}
      <motion.div
        style={{ transformOrigin }}
        initial={{ scaleX: 0 }}
        animate={
          isWipingOut
            ? {
                scaleX: 0,
                transition: {
                  duration: timing.wipeOut,
                  ease: WIPE_EASE,
                  delay: 0,
                },
              }
            : {
                scaleX: 1,
                transition: {
                  duration: timing.wipeIn,
                  ease: WIPE_EASE,
                  delay: WIPE_IN_TRAIL_S,
                },
              }
        }
        className="absolute inset-0 bg-zinc-950"
      />
    </div>
  );
}
