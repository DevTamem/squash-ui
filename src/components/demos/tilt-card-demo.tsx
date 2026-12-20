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
import { TiltCard } from "@/registry/components/tilt-card";
import type { SpringFeel } from "@/registry/lib/springs";

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  maxTilt: 8,
  pressable: true,
};

export function TiltCardDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [maxTilt, setMaxTilt] = React.useState(DEFAULTS.maxTilt);
  const [pressable, setPressable] = React.useState(DEFAULTS.pressable);

  const isDirty =
    feel !== DEFAULTS.feel ||
    maxTilt !== DEFAULTS.maxTilt ||
    pressable !== DEFAULTS.pressable;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setMaxTilt(DEFAULTS.maxTilt);
    setPressable(DEFAULTS.pressable);
  }

  return (
    <>
      <PlaygroundStage>
        <TiltCard
          feel={feel}
          maxTilt={maxTilt}
          pressable={pressable}
          className="w-72 p-6"
        >
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Spring Surface
              </p>
              <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                TiltCard
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Tracks pointer depth in 3D and lands with a quiet scale thud on
                press.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-200 pt-3 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              <span>feel=&quot;{feel}&quot;</span>
              <span>{maxTilt}°</span>
            </div>
          </div>
        </TiltCard>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSlider
          label="maxTilt"
          value={maxTilt}
          onChange={setMaxTilt}
          min={2}
          max={20}
          step={1}
          unit="°"
        />
        <PlaygroundSwitch
          label="pressable"
          checked={pressable}
          onCheckedChange={setPressable}
        />
      </PlaygroundControls>
    </>
  );
}
