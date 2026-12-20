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
import { BouncyText } from "@/registry/components/bouncy-text";
import type { SpringFeel } from "@/registry/lib/springs";

type EntranceMode = "drop" | "pop" | "none";

const ENTRANCE_OPTIONS: readonly { value: EntranceMode; label: string }[] = [
  { value: "drop", label: "Drop" },
  { value: "pop", label: "Pop" },
  { value: "none", label: "None" },
];

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  entrance: "drop" as EntranceMode,
  stagger: 0.035,
  interactive: true,
};

export function BouncyTextDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [entrance, setEntrance] = React.useState<EntranceMode>(
    DEFAULTS.entrance
  );
  const [stagger, setStagger] = React.useState(DEFAULTS.stagger);
  const [interactive, setInteractive] = React.useState(DEFAULTS.interactive);
  const [replayKey, setReplayKey] = React.useState(0);

  const isDirty =
    feel !== DEFAULTS.feel ||
    entrance !== DEFAULTS.entrance ||
    stagger !== DEFAULTS.stagger ||
    interactive !== DEFAULTS.interactive;

  const triggerReplay = () => setReplayKey((k) => k + 1);

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setEntrance(DEFAULTS.entrance);
    setStagger(DEFAULTS.stagger);
    setInteractive(DEFAULTS.interactive);
    triggerReplay();
  }

  return (
    <>
      <PlaygroundStage replayKey={replayKey}>
        <div className="flex flex-col items-center gap-3 text-center">
          <BouncyText
            as="h2"
            text="Squash UI"
            feel={feel}
            entrance={entrance}
            stagger={stagger}
            interactive={interactive}
            className="text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100"
          />
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {interactive
              ? "Hover or press individual letters, or hit Replay"
              : "Static headline with entrance choreography only"}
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
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSegmented
          label="entrance"
          value={entrance}
          onChange={(next) => {
            setEntrance(next);
            triggerReplay();
          }}
          options={ENTRANCE_OPTIONS}
        />
        <PlaygroundSlider
          label="stagger"
          value={stagger}
          onChange={(next) => {
            setStagger(next);
            triggerReplay();
          }}
          min={0.01}
          max={0.08}
          step={0.005}
          formatValue={(v) => `${v.toFixed(3)}s`}
        />
        <PlaygroundSwitch
          label="interactive"
          checked={interactive}
          onCheckedChange={setInteractive}
        />
      </PlaygroundControls>
    </>
  );
}
