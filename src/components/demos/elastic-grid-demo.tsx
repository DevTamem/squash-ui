"use client";

import * as React from "react";

import {
  PlaygroundControls,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { ElasticGrid } from "@/registry/components/elastic-grid";

const DEFAULTS = {
  cellSize: 40,
  strength: 16,
  interactionRadius: 170,
  masked: true,
};

export function ElasticGridDemo() {
  const [cellSize, setCellSize] = React.useState(DEFAULTS.cellSize);
  const [strength, setStrength] = React.useState(DEFAULTS.strength);
  const [interactionRadius, setInteractionRadius] = React.useState(
    DEFAULTS.interactionRadius
  );
  const [masked, setMasked] = React.useState(DEFAULTS.masked);

  const isDirty =
    cellSize !== DEFAULTS.cellSize ||
    strength !== DEFAULTS.strength ||
    interactionRadius !== DEFAULTS.interactionRadius ||
    masked !== DEFAULTS.masked;

  function handleReset() {
    setCellSize(DEFAULTS.cellSize);
    setStrength(DEFAULTS.strength);
    setInteractionRadius(DEFAULTS.interactionRadius);
    setMasked(DEFAULTS.masked);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative flex h-[360px] w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <ElasticGrid
            cellSize={cellSize}
            strength={strength}
            interactionRadius={interactionRadius}
            masked={masked}
          />
          <div className="pointer-events-none relative z-10 flex flex-col items-center gap-1 px-6 text-center">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Move your cursor across the surface
            </p>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Damped elastic mesh · Rebounds to crisp straight lines
            </p>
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
          min={4}
          max={32}
          step={2}
          unit="px"
        />
        <PlaygroundSlider
          label="interactionRadius"
          value={interactionRadius}
          onChange={setInteractionRadius}
          min={90}
          max={260}
          step={10}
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
