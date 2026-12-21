"use client";

import * as React from "react";
import { ArrowDown } from "lucide-react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { ShiftCard } from "@/registry/components/shift-card";
import type { SpringFeel } from "@/registry/lib/springs";

type ShiftDirection = "left" | "right";

const DIRECTION_OPTIONS: readonly { value: ShiftDirection; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
];

const DEFAULTS = {
  direction: "left" as ShiftDirection,
  squish: true,
  feel: "playful" as SpringFeel,
};

export function ShiftCardDemo() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [direction, setDirection] = React.useState<ShiftDirection>(
    DEFAULTS.direction
  );
  const [squish, setSquish] = React.useState(DEFAULTS.squish);
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);

  const isDirty =
    direction !== DEFAULTS.direction ||
    squish !== DEFAULTS.squish ||
    feel !== DEFAULTS.feel;

  function handleReset() {
    setDirection(DEFAULTS.direction);
    setSquish(DEFAULTS.squish);
    setFeel(DEFAULTS.feel);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative h-[440px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div
            ref={scrollRef}
            className="relative h-full w-full overflow-y-auto overscroll-contain"
          >
            <ShiftCard
              containerRef={scrollRef}
              scrollHeight="1150px"
              stickyClassName="h-[440px]"
              direction={direction}
              squish={squish}
              feel={feel}
              cardClassName="p-5 sm:p-6"
              intro={
                <div className="flex flex-col items-center justify-center py-4 text-center">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]"
                    />
                    Pinned Stage
                  </span>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-zinc-100">
                    Start dead center.
                  </h3>
                  <p className="mt-3 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    Scroll to shift ↓
                  </p>
                </div>
              }
              aside={
                <div className="space-y-2.5 text-left">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    Split Reveal
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-100">
                    Reveal the story in motion.
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    The card glides aside with subtle velocity stretch, holds a
                    calm two-column balance for reading, then unpins seamlessly.
                  </p>
                </div>
              }
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]"
                    />
                    Settled Frame
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                    60 fps
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-100">
                    0 px{" "}
                    <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400">
                      layout reflow
                    </span>
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Pixel-exact centering via ResizeObserver and GPU-composited
                    transforms.
                  </p>
                </div>

                <div className="h-px w-full bg-zinc-200/80 dark:bg-zinc-800/80" />

                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <span>Phase 4 · Hold</span>
                  <span className="text-[#D4AF37]">Balanced</span>
                </div>
              </div>
            </ShiftCard>

            <div className="flex h-[220px] flex-col items-center justify-center gap-2 border-t border-zinc-200 bg-white px-6 text-center dark:border-zinc-800/80 dark:bg-zinc-950">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Unpinned
              </span>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Normal scrolling resumes.
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/80 px-2.5 py-1 font-mono text-[10px] text-zinc-700 backdrop-blur-md dark:border-white/15 dark:bg-zinc-950/70 dark:text-zinc-200">
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
            <span>Scroll inside frame</span>
          </div>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="direction"
          value={direction}
          onChange={setDirection}
          options={DIRECTION_OPTIONS}
        />
        <PlaygroundSwitch
          label="squish"
          checked={squish}
          onCheckedChange={setSquish}
        />
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
      </PlaygroundControls>
    </>
  );
}
