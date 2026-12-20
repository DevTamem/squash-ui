"use client";

import * as React from "react";

import {
  PlaygroundControls,
  PlaygroundSlider,
  PlaygroundStage,
} from "@/components/docs/playground-controls";
import { MorphText } from "@/registry/components/morph-text";

const WORDS = ["Tactile", "Liquid", "Seamless", "Squash"];

const DEFAULTS = {
  morphTime: 1,
  cooldownTime: 1.8,
};

export function MorphTextDemo() {
  const [morphTime, setMorphTime] = React.useState(DEFAULTS.morphTime);
  const [cooldownTime, setCooldownTime] = React.useState(DEFAULTS.cooldownTime);

  const isDirty =
    morphTime !== DEFAULTS.morphTime ||
    cooldownTime !== DEFAULTS.cooldownTime;

  function handleReset() {
    setMorphTime(DEFAULTS.morphTime);
    setCooldownTime(DEFAULTS.cooldownTime);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex min-h-[160px] w-full flex-col items-center justify-center gap-3 text-center">
          <MorphText
            as="h2"
            texts={WORDS}
            morphTime={morphTime}
            cooldownTime={cooldownTime}
            className="text-5xl font-bold tracking-tight text-zinc-950 sm:text-7xl dark:text-zinc-100"
          />
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            SVG alpha-threshold melt · Filter stripped at rest
          </p>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSlider
          label="morphTime"
          value={morphTime}
          onChange={setMorphTime}
          min={0.5}
          max={1.8}
          step={0.1}
          formatValue={(v) => `${v.toFixed(1)}s`}
        />
        <PlaygroundSlider
          label="cooldownTime"
          value={cooldownTime}
          onChange={setCooldownTime}
          min={0.6}
          max={3.2}
          step={0.2}
          formatValue={(v) => `${v.toFixed(1)}s`}
        />
      </PlaygroundControls>
    </>
  );
}
