"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { InvertWalls } from "@/registry/components/invert-walls";
import type { SpringFeel } from "@/registry/lib/springs";

type WallAxis = "horizontal" | "vertical";

const AXIS_OPTIONS: readonly { value: WallAxis; label: string }[] = [
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
];

const DEFAULTS = {
  axis: "horizontal" as WallAxis,
  reverse: false,
  squish: true,
  feel: "playful" as SpringFeel,
};

export function InvertWallsDemo() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [axis, setAxis] = React.useState<WallAxis>(DEFAULTS.axis);
  const [reverse, setReverse] = React.useState(DEFAULTS.reverse);
  const [squish, setSquish] = React.useState(DEFAULTS.squish);
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [clicks, setClicks] = React.useState(0);

  const { scrollYProgress } = useScroll({ container: scrollRef });
  const hintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  const isDirty =
    axis !== DEFAULTS.axis ||
    reverse !== DEFAULTS.reverse ||
    squish !== DEFAULTS.squish ||
    feel !== DEFAULTS.feel;

  function handleReset() {
    setAxis(DEFAULTS.axis);
    setReverse(DEFAULTS.reverse);
    setSquish(DEFAULTS.squish);
    setFeel(DEFAULTS.feel);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative h-[440px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div
            ref={scrollRef}
            className="relative h-full w-full overflow-y-auto overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <InvertWalls
              containerRef={scrollRef}
              scrollHeight="1150px"
              stickyClassName="h-[440px]"
              axis={axis}
              reverse={reverse}
              squish={squish}
              feel={feel}
            >
              <div className="w-full max-w-md rounded-2xl border-2 border-zinc-950 bg-white p-6 text-center sm:p-8 dark:border-white dark:bg-zinc-950">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                  Difference Blend
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                  Flip the entire canvas.
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                  Two opposing walls slice cleanly across borders, typography,
                  and controls with zero duplicated DOM.
                </p>
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setClicks((c) => c + 1)}
                    className="inline-flex h-9 items-center rounded-full bg-zinc-950 px-5 text-xs font-semibold text-white transition-opacity hover:opacity-85 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:focus-visible:ring-white"
                  >
                    {clicks === 0
                      ? "Still interactive"
                      : `Clicked ${clicks}×`}
                  </button>
                </div>
              </div>
            </InvertWalls>

            <div className="flex h-[220px] flex-col items-center justify-center gap-2 border-t border-zinc-200 bg-white px-6 text-center dark:border-zinc-800/80 dark:bg-zinc-950">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Unpinned
              </span>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Normal scrolling resumes.
              </p>
            </div>
          </div>

          <motion.div
            style={{ opacity: hintOpacity }}
            className="pointer-events-none absolute bottom-4 left-1/2 z-30 -translate-x-1/2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400"
          >
            Scroll to invert ↓
          </motion.div>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="axis"
          value={axis}
          onChange={setAxis}
          options={AXIS_OPTIONS}
        />
        <PlaygroundSwitch
          label="reverse"
          checked={reverse}
          onCheckedChange={setReverse}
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
