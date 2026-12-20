"use client";

import * as React from "react";

import {
  PlaygroundControls,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwatches,
} from "@/components/docs/playground-controls";
import { WashText } from "@/registry/components/wash-text";

const PALETTES = [
  {
    value: "monochrome",
    label: "Monochrome",
    swatches: ["#a1a1aa", "#52525b", "#d4d4d8"],
  },
  {
    value: "sunset",
    label: "Warm Sunset",
    swatches: ["#f59e0b", "#f43f5e", "#fb923c"],
  },
  {
    value: "gold-slate",
    label: "Gold & Slate",
    swatches: ["#D4AF37", "#94a3b8", "#3b82f6"],
  },
  {
    value: "spectrum",
    label: "Spectrum",
    swatches: ["#eab308", "#3b82f6", "#10b981"],
  },
] as const;

type PaletteId = (typeof PALETTES)[number]["value"];

const DEFAULTS = {
  paletteId: "monochrome" as PaletteId,
  duration: 1.65,
  angle: 125,
};

export function WashTextDemo() {
  const [paletteId, setPaletteId] = React.useState<PaletteId>(
    DEFAULTS.paletteId
  );
  const [duration, setDuration] = React.useState(DEFAULTS.duration);
  const [angle, setAngle] = React.useState(DEFAULTS.angle);
  const [replayKey, setReplayKey] = React.useState(0);

  const activePalette =
    PALETTES.find((item) => item.value === paletteId) ?? PALETTES[0];

  const isDirty =
    paletteId !== DEFAULTS.paletteId ||
    duration !== DEFAULTS.duration ||
    angle !== DEFAULTS.angle;

  const triggerReplay = () => setReplayKey((k) => k + 1);

  function handleReset() {
    setPaletteId(DEFAULTS.paletteId);
    setDuration(DEFAULTS.duration);
    setAngle(DEFAULTS.angle);
    triggerReplay();
  }

  return (
    <>
      <PlaygroundStage replayKey={replayKey}>
        <div className="flex flex-col items-center gap-3 text-center">
          <WashText
            as="h2"
            colors={[...activePalette.swatches]}
            duration={duration}
            angle={angle}
            className="text-3xl font-semibold tracking-tight leading-tight sm:text-4xl"
          >
            Physics that feel right
            <br />
            by default.
          </WashText>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Hit Replay to watch the diagonal wave sweep and settle
          </p>
        </div>
      </PlaygroundStage>

      <PlaygroundControls
        onReset={handleReset}
        isDirty={isDirty}
        onReplay={triggerReplay}
      >
        <PlaygroundSlider
          label="duration"
          value={duration}
          onChange={(next) => {
            setDuration(next);
            triggerReplay();
          }}
          min={0.8}
          max={3.2}
          step={0.15}
          formatValue={(v) => `${v.toFixed(2)}s`}
        />
        <PlaygroundSlider
          label="angle"
          value={angle}
          onChange={(next) => {
            setAngle(next);
            triggerReplay();
          }}
          min={90}
          max={160}
          step={5}
          unit="°"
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
