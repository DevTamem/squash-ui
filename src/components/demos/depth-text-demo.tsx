"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { DepthText } from "@/registry/components/depth-text";
import type { SpringFeel } from "@/registry/lib/springs";

const DEMO_WORDS = [
  "Lightweight",
  "Copy-Paste",
  "Spring-Driven",
  "Zero Lock-In",
];

const DEFAULTS = {
  squish: true,
  showProgress: true,
  maxBlur: 12,
  spread: 150,
  feel: "playful" as SpringFeel,
};

export function DepthTextDemo() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [squish, setSquish] = React.useState(DEFAULTS.squish);
  const [showProgress, setShowProgress] = React.useState(DEFAULTS.showProgress);
  const [maxBlur, setMaxBlur] = React.useState(DEFAULTS.maxBlur);
  const [spread, setSpread] = React.useState(DEFAULTS.spread);
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);

  const { scrollYProgress } = useScroll({ container: scrollRef });
  const hintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  const isDirty =
    squish !== DEFAULTS.squish ||
    showProgress !== DEFAULTS.showProgress ||
    maxBlur !== DEFAULTS.maxBlur ||
    spread !== DEFAULTS.spread ||
    feel !== DEFAULTS.feel;

  function handleReset() {
    setSquish(DEFAULTS.squish);
    setShowProgress(DEFAULTS.showProgress);
    setMaxBlur(DEFAULTS.maxBlur);
    setSpread(DEFAULTS.spread);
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
            <DepthText
              containerRef={scrollRef}
              scrollHeight="1450px"
              stickyClassName="h-[440px]"
              words={DEMO_WORDS}
              squish={squish}
              showProgress={showProgress}
              maxBlur={maxBlur}
              spread={spread}
              feel={feel}
              wordClassName="text-4xl sm:text-6xl font-semibold tracking-tight"
            />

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
            className="pointer-events-none absolute bottom-4 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/80 px-3 py-1 font-mono text-[10px] text-zinc-600 backdrop-blur-md dark:border-white/15 dark:bg-zinc-950/70 dark:text-zinc-300"
          >
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
            <span>Scroll inside</span>
          </motion.div>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSwitch
          label="squish"
          checked={squish}
          onCheckedChange={setSquish}
        />
        <PlaygroundSwitch
          label="showProgress"
          checked={showProgress}
          onCheckedChange={setShowProgress}
        />
        <PlaygroundSlider
          label="maxBlur"
          value={maxBlur}
          onChange={setMaxBlur}
          min={0}
          max={20}
          step={1}
          unit="px"
        />
        <PlaygroundSlider
          label="spread"
          value={spread}
          onChange={setSpread}
          min={100}
          max={220}
          step={10}
          unit="px"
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
