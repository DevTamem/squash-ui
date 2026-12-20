"use client";

import * as React from "react";

import {
  PlaygroundControls,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { ReactiveDotGrid } from "@/registry/components/reactive-dot-grid";

const DEFAULTS = {
  spacing: 26,
  maxOffset: 7,
  interactionRadius: 150,
  masked: true,
};

export function ReactiveDotGridDemo() {
  const [spacing, setSpacing] = React.useState(DEFAULTS.spacing);
  const [maxOffset, setMaxOffset] = React.useState(DEFAULTS.maxOffset);
  const [interactionRadius, setInteractionRadius] = React.useState(
    DEFAULTS.interactionRadius
  );
  const [masked, setMasked] = React.useState(DEFAULTS.masked);

  const isDirty =
    spacing !== DEFAULTS.spacing ||
    maxOffset !== DEFAULTS.maxOffset ||
    interactionRadius !== DEFAULTS.interactionRadius ||
    masked !== DEFAULTS.masked;

  function handleReset() {
    setSpacing(DEFAULTS.spacing);
    setMaxOffset(DEFAULTS.maxOffset);
    setInteractionRadius(DEFAULTS.interactionRadius);
    setMasked(DEFAULTS.masked);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative flex h-[360px] w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <ReactiveDotGrid
            spacing={spacing}
            maxOffset={maxOffset}
            interactionRadius={interactionRadius}
            masked={masked}
          />
          <div className="pointer-events-none relative z-10 flex flex-col items-center gap-1 px-6 text-center">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Move your cursor across the surface
            </p>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Idle-sleeping canvas · 0% CPU at rest
            </p>
          </div>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSlider
          label="spacing"
          value={spacing}
          onChange={setSpacing}
          min={16}
          max={44}
          step={2}
          unit="px"
        />
        <PlaygroundSlider
          label="maxOffset"
          value={maxOffset}
          onChange={setMaxOffset}
          min={2}
          max={18}
          step={1}
          unit="px"
        />
        <PlaygroundSlider
          label="interactionRadius"
          value={interactionRadius}
          onChange={setInteractionRadius}
          min={80}
          max={240}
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
