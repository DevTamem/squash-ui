"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { SquashSwap } from "@/registry/components/squash-swap";
import type { SpringFeel } from "@/registry/lib/springs";

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  interval: 2500,
  pauseOnHover: true,
};

export function SquashSwapDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [interval, setIntervalMs] = React.useState(DEFAULTS.interval);
  const [pauseOnHover, setPauseOnHover] = React.useState(DEFAULTS.pauseOnHover);

  const isDirty =
    feel !== DEFAULTS.feel ||
    interval !== DEFAULTS.interval ||
    pauseOnHover !== DEFAULTS.pauseOnHover;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setIntervalMs(DEFAULTS.interval);
    setPauseOnHover(DEFAULTS.pauseOnHover);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl">
            <span>Squash</span>
            <SquashSwap
              words={["Components", "UI", "Motion", "Interfaces"]}
              feel={feel}
              interval={interval}
              pauseOnHover={pauseOnHover}
            />
          </h2>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {pauseOnHover
              ? "Hover the pill to pause word cycling"
              : "Cycles continuously without pausing on hover"}
          </p>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSlider
          label="interval"
          value={interval}
          onChange={setIntervalMs}
          min={1000}
          max={4500}
          step={250}
          formatValue={(v) => `${(v / 1000).toFixed(2)}s`}
        />
        <PlaygroundSwitch
          label="pauseOnHover"
          checked={pauseOnHover}
          onCheckedChange={setPauseOnHover}
        />
      </PlaygroundControls>
    </>
  );
}
