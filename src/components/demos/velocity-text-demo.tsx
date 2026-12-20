"use client";

import * as React from "react";
import { ArrowUpDown } from "lucide-react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
} from "@/components/docs/playground-controls";
import { VelocityText } from "@/registry/components/velocity-text";
import type { SpringFeel } from "@/registry/lib/springs";

type RowMode = "single" | "opposing";

const ROW_OPTIONS: readonly { value: RowMode; label: string }[] = [
  { value: "single", label: "1 row" },
  { value: "opposing", label: "2 opposing" },
];

const DEFAULTS = {
  feel: "snappy" as SpringFeel,
  baseVelocity: 48,
  skew: 6,
  rows: "opposing" as RowMode,
};

export function VelocityTextDemo() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [baseVelocity, setBaseVelocity] = React.useState(DEFAULTS.baseVelocity);
  const [skew, setSkew] = React.useState(DEFAULTS.skew);
  const [rows, setRows] = React.useState<RowMode>(DEFAULTS.rows);

  const texts = React.useMemo(
    () => (rows === "opposing" ? ["Squash UI", "Tactile Motion"] : ["Squash UI"]),
    [rows]
  );

  const isDirty =
    feel !== DEFAULTS.feel ||
    baseVelocity !== DEFAULTS.baseVelocity ||
    skew !== DEFAULTS.skew ||
    rows !== DEFAULTS.rows;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setBaseVelocity(DEFAULTS.baseVelocity);
    setSkew(DEFAULTS.skew);
    setRows(DEFAULTS.rows);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative h-[380px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div
            ref={scrollRef}
            className="h-full w-full overflow-y-auto overscroll-contain"
          >
            <div className="relative h-[1600px] w-full">
              <div className="sticky top-0 flex h-[380px] w-full flex-col items-center justify-center gap-6 overflow-hidden">
                <VelocityText
                  containerRef={scrollRef}
                  texts={texts}
                  baseVelocity={baseVelocity}
                  skew={skew}
                  feel={feel}
                  separator=" · "
                  rowClassName="text-5xl font-bold tracking-tight text-zinc-950 sm:text-7xl dark:text-zinc-100"
                />
                <div className="pointer-events-none flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1 font-mono text-[11px] text-zinc-500 backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                  <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  <span>
                    {baseVelocity === 0
                      ? "Scroll-only mode · Scroll inside frame"
                      : "Scroll inside this frame"}
                  </span>
                </div>
              </div>
            </div>
          </div>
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
          label="baseVelocity"
          value={baseVelocity}
          onChange={setBaseVelocity}
          min={0}
          max={120}
          step={8}
          unit=" px/s"
        />
        <PlaygroundSlider
          label="skew"
          value={skew}
          onChange={setSkew}
          min={0}
          max={12}
          step={1}
          unit="°"
        />
        <PlaygroundSegmented
          label="rows"
          value={rows}
          onChange={setRows}
          options={ROW_OPTIONS}
        />
      </PlaygroundControls>
    </>
  );
}
