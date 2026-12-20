"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwatches,
} from "@/components/docs/playground-controls";
import {
  PeelText,
  type PeelTextDirection,
} from "@/registry/components/peel-text";
import type { SpringFeel } from "@/registry/lib/springs";

const PALETTES = [
  {
    value: "triad",
    label: "Triad",
    swatches: ["#D4AF37", "#3B82F6", "#F43F5E"],
  },
  {
    value: "gold-blue",
    label: "Gold & Blue",
    swatches: ["#D4AF37", "#3B82F6"],
  },
  {
    value: "mint",
    label: "Mint",
    swatches: ["#10B981", "#06B6D4", "#3B82F6"],
  },
] as const;

type PaletteId = (typeof PALETTES)[number]["value"];

const DIRECTION_OPTIONS: readonly { value: PeelTextDirection; label: string }[] =
  [
    { value: "left", label: "Left" },
    { value: "right", label: "Right" },
  ];

const DEFAULTS = {
  feel: "snappy" as SpringFeel,
  direction: "left" as PeelTextDirection,
  paletteId: "triad" as PaletteId,
  stagger: 0.045,
};

export function PeelTextDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [direction, setDirection] = React.useState<PeelTextDirection>(
    DEFAULTS.direction
  );
  const [paletteId, setPaletteId] = React.useState<PaletteId>(
    DEFAULTS.paletteId
  );
  const [stagger, setStagger] = React.useState(DEFAULTS.stagger);
  const [replayKey, setReplayKey] = React.useState(0);

  const activePalette =
    PALETTES.find((item) => item.value === paletteId) ?? PALETTES[0];

  const isDirty =
    feel !== DEFAULTS.feel ||
    direction !== DEFAULTS.direction ||
    paletteId !== DEFAULTS.paletteId ||
    stagger !== DEFAULTS.stagger;

  const triggerReplay = () => setReplayKey((k) => k + 1);

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setDirection(DEFAULTS.direction);
    setPaletteId(DEFAULTS.paletteId);
    setStagger(DEFAULTS.stagger);
    triggerReplay();
  }

  return (
    <>
      <PlaygroundStage replayKey={replayKey}>
        <div className="flex min-h-[150px] w-full flex-col items-center justify-center gap-3 text-center">
          <PeelText
            as="h2"
            text="Built to feel tactile."
            colors={[...activePalette.swatches]}
            direction={direction}
            stagger={stagger}
            feel={feel}
            className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-6xl dark:text-zinc-100"
          />
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Cards unfolding from {direction} · {activePalette.label} palette
          </p>
        </div>
      </PlaygroundStage>

      <PlaygroundControls
        onReset={handleReset}
        isDirty={isDirty}
        onReplay={triggerReplay}
      >
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={(next) => {
            setFeel(next);
            triggerReplay();
          }}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSegmented
          label="direction"
          value={direction}
          onChange={(next) => {
            setDirection(next);
            triggerReplay();
          }}
          options={DIRECTION_OPTIONS}
        />
        <PlaygroundSlider
          label="stagger"
          value={stagger}
          onChange={(next) => {
            setStagger(next);
            triggerReplay();
          }}
          min={0.015}
          max={0.09}
          step={0.005}
          formatValue={(v) => `${v.toFixed(3)}s`}
        />
        <PlaygroundSwatches
          label="colors"
          value={paletteId}
          onChange={(next) => {
            setPaletteId(next);
            triggerReplay();
          }}
          options={PALETTES}
          className="sm:col-span-2 lg:col-span-3"
        />
      </PlaygroundControls>
    </>
  );
}
