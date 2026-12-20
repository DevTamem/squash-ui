"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwatches,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { ChaseText } from "@/registry/components/chase-text";
import type { SpringFeel } from "@/registry/lib/springs";

const COLOR_PRESETS = [
  {
    value: "gold",
    label: "Gold",
    color: "#D4AF37",
    swatches: ["#D4AF37"],
  },
  {
    value: "blue",
    label: "Blue",
    color: "#3B82F6",
    swatches: ["#3B82F6"],
  },
  {
    value: "emerald",
    label: "Emerald",
    color: "#10B981",
    swatches: ["#10B981"],
  },
  {
    value: "spectrum",
    label: "Spectrum",
    color: ["#EAB308", "#3B82F6", "#10B981", "#F43F5E"] as string[],
    swatches: ["#EAB308", "#3B82F6", "#10B981", "#F43F5E"],
  },
] as const;

type ColorPresetId = (typeof COLOR_PRESETS)[number]["value"];

const DEFAULTS = {
  feel: "snappy" as SpringFeel,
  colorId: "gold" as ColorPresetId,
  stagger: 0.055,
  loop: false,
};

export function ChaseTextDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [colorId, setColorId] = React.useState<ColorPresetId>(DEFAULTS.colorId);
  const [stagger, setStagger] = React.useState(DEFAULTS.stagger);
  const [loop, setLoop] = React.useState(DEFAULTS.loop);
  const [replayKey, setReplayKey] = React.useState(0);

  const preset =
    COLOR_PRESETS.find((item) => item.value === colorId) ?? COLOR_PRESETS[0];

  const isDirty =
    feel !== DEFAULTS.feel ||
    colorId !== DEFAULTS.colorId ||
    stagger !== DEFAULTS.stagger ||
    loop !== DEFAULTS.loop;

  const triggerReplay = () => setReplayKey((prev) => prev + 1);

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setColorId(DEFAULTS.colorId);
    setStagger(DEFAULTS.stagger);
    setLoop(DEFAULTS.loop);
    triggerReplay();
  }

  return (
    <>
      <PlaygroundStage replayKey={replayKey}>
        <div className="flex flex-col items-center gap-3 text-center">
          <ChaseText
            key={`${colorId}-${loop ? "loop" : "once"}-${feel}-${stagger}`}
            as="h2"
            text="Squash UI"
            color={
              Array.isArray(preset.color) ? [...preset.color] : preset.color
            }
            feel={feel}
            stagger={stagger}
            loop={loop}
            className="text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-6xl"
          />
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Sequential spring chase · Hit Replay or toggle loop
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
        <PlaygroundSlider
          label="stagger"
          value={stagger}
          onChange={(next) => {
            setStagger(next);
            triggerReplay();
          }}
          min={0.02}
          max={0.12}
          step={0.005}
          formatValue={(v) => `${v.toFixed(3)}s`}
        />
        <PlaygroundSwitch
          label="loop"
          checked={loop}
          onCheckedChange={(next) => {
            setLoop(next);
            triggerReplay();
          }}
        />
        <PlaygroundSwatches
          label="color"
          value={colorId}
          onChange={(next) => {
            setColorId(next);
            triggerReplay();
          }}
          options={COLOR_PRESETS}
          className="sm:col-span-2 lg:col-span-3"
        />
      </PlaygroundControls>
    </>
  );
}
