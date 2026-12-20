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
import { HoldButton } from "@/registry/components/hold-button";
import type { SpringFeel } from "@/registry/lib/springs";

type HoldVariant = "primary" | "secondary";
type HoldSize = "sm" | "md" | "lg";

const VARIANT_OPTIONS: readonly { value: HoldVariant; label: string }[] = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
];

const SIZE_OPTIONS: readonly { value: HoldSize; label: string }[] = [
  { value: "sm", label: "sm" },
  { value: "md", label: "md" },
  { value: "lg", label: "lg" },
];

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  variant: "primary" as HoldVariant,
  size: "md" as HoldSize,
  duration: 1000,
  disabled: false,
};

export function HoldButtonDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [variant, setVariant] = React.useState<HoldVariant>(DEFAULTS.variant);
  const [size, setSize] = React.useState<HoldSize>(DEFAULTS.size);
  const [duration, setDuration] = React.useState(DEFAULTS.duration);
  const [disabled, setDisabled] = React.useState(DEFAULTS.disabled);
  const [confirmations, setConfirmations] = React.useState(0);

  const isDirty =
    feel !== DEFAULTS.feel ||
    variant !== DEFAULTS.variant ||
    size !== DEFAULTS.size ||
    duration !== DEFAULTS.duration ||
    disabled !== DEFAULTS.disabled;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setVariant(DEFAULTS.variant);
    setSize(DEFAULTS.size);
    setDuration(DEFAULTS.duration);
    setDisabled(DEFAULTS.disabled);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex flex-col items-center gap-4">
          <HoldButton
            feel={feel}
            variant={variant}
            size={size}
            duration={duration}
            disabled={disabled}
            completedLabel="Confirmed"
            onComplete={() => setConfirmations((count) => count + 1)}
          >
            Hold to confirm
          </HoldButton>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Confirmed:{" "}
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {confirmations}
            </span>{" "}
            {confirmations === 1 ? "time" : "times"}
          </p>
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
          label="variant"
          value={variant}
          onChange={setVariant}
          options={VARIANT_OPTIONS}
        />
        <PlaygroundSegmented
          label="size"
          value={size}
          onChange={setSize}
          options={SIZE_OPTIONS}
        />
        <PlaygroundSlider
          label="duration"
          value={duration}
          onChange={setDuration}
          min={400}
          max={2000}
          step={100}
          unit="ms"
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
