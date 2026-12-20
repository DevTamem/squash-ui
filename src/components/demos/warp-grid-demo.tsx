"use client";

import * as React from "react";
import { ArrowUpDown } from "lucide-react";

import {
  PlaygroundControls,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { WarpGrid } from "@/registry/components/warp-grid";

const DEFAULTS = {
  cellSize: 44,
  strength: 28,
  masked: true,
};

export function WarpGridDemo() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [cellSize, setCellSize] = React.useState(DEFAULTS.cellSize);
  const [strength, setStrength] = React.useState(DEFAULTS.strength);
  const [masked, setMasked] = React.useState(DEFAULTS.masked);

  const isDirty =
    cellSize !== DEFAULTS.cellSize ||
    strength !== DEFAULTS.strength ||
    masked !== DEFAULTS.masked;

  function handleReset() {
    setCellSize(DEFAULTS.cellSize);
    setStrength(DEFAULTS.strength);
    setMasked(DEFAULTS.masked);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative h-[380px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div
            ref={scrollRef}
            className="h-full w-full overflow-y-auto overscroll-contain"
          >
            <div className="relative h-[1400px] w-full">
              <div className="sticky top-0 flex h-[380px] w-full items-center justify-center overflow-hidden">
                <WarpGrid
                  containerRef={scrollRef}
                  cellSize={cellSize}
                  strength={strength}
                  masked={masked}
                />
                <div className="pointer-events-none relative z-10 flex flex-col items-center gap-1.5 px-6 text-center">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white/80 text-zinc-600 backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
                    <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    Scroll inside this frame
                  </p>
                  <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    Flick up or down to feel the grid bow and rebound
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSlider
          label="cellSize"
          value={cellSize}
          onChange={setCellSize}
          min={24}
          max={64}
          step={4}
          unit="px"
        />
        <PlaygroundSlider
          label="strength"
          value={strength}
          onChange={setStrength}
          min={8}
          max={56}
          step={4}
          unit="px"
        />
        <PlaygroundSwitch
          label="masked"
          checked={masked}
          onCheckedChange={setMasked}
        />
      </PlaygroundControls>
    </>
  );
}
