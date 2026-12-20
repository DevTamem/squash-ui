"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { AnticipationToggle } from "@/registry/components/anticipation-toggle";
import type { SpringFeel } from "@/registry/lib/springs";

type ToggleSize = "sm" | "md" | "lg";

const SIZE_OPTIONS: readonly { value: ToggleSize; label: string }[] = [
  { value: "sm", label: "sm" },
  { value: "md", label: "md" },
  { value: "lg", label: "lg" },
];

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  size: "md" as ToggleSize,
  disabled: false,
};

export function AnticipationToggleDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [size, setSize] = React.useState<ToggleSize>(DEFAULTS.size);
  const [disabled, setDisabled] = React.useState(DEFAULTS.disabled);
  const [enabled, setEnabled] = React.useState(false);

  const isDirty =
    feel !== DEFAULTS.feel ||
    size !== DEFAULTS.size ||
    disabled !== DEFAULTS.disabled;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setSize(DEFAULTS.size);
    setDisabled(DEFAULTS.disabled);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex items-center gap-3.5">
          <AnticipationToggle
            id="anticipation-demo-switch"
            checked={enabled}
            onCheckedChange={setEnabled}
            feel={feel}
            size={size}
            disabled={disabled}
            aria-label="Spring physics mode"
          />
          <label
            htmlFor="anticipation-demo-switch"
            className="flex items-center gap-2 text-sm font-medium text-zinc-900 select-none cursor-pointer dark:text-zinc-100"
          >
            <span>Spring physics</span>
            <span className="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              {enabled ? "ON" : "OFF"}
            </span>
          </label>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSegmented
          label="size"
          value={size}
          onChange={setSize}
          options={SIZE_OPTIONS}
        />
        <PlaygroundSwitch
          label="disabled"
          checked={disabled}
          onCheckedChange={setDisabled}
        />
      </PlaygroundControls>
    </>
  );
}
