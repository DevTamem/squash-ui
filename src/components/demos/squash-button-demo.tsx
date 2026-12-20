"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { SquashButton } from "@/registry/components/squash-button";
import type { SpringFeel } from "@/registry/lib/springs";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_OPTIONS: readonly { value: ButtonVariant; label: string }[] = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
  { value: "ghost", label: "Ghost" },
];

const SIZE_OPTIONS: readonly { value: ButtonSize; label: string }[] = [
  { value: "sm", label: "sm" },
  { value: "md", label: "md" },
  { value: "lg", label: "lg" },
];

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  variant: "primary" as ButtonVariant,
  size: "md" as ButtonSize,
  disabled: false,
};

export function SquashButtonDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [variant, setVariant] = React.useState<ButtonVariant>(DEFAULTS.variant);
  const [size, setSize] = React.useState<ButtonSize>(DEFAULTS.size);
  const [disabled, setDisabled] = React.useState(DEFAULTS.disabled);

  const isDirty =
    feel !== DEFAULTS.feel ||
    variant !== DEFAULTS.variant ||
    size !== DEFAULTS.size ||
    disabled !== DEFAULTS.disabled;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setVariant(DEFAULTS.variant);
    setSize(DEFAULTS.size);
    setDisabled(DEFAULTS.disabled);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex flex-col items-center gap-4">
          <SquashButton
            feel={feel}
            variant={variant}
            size={size}
            disabled={disabled}
          >
            Press me
          </SquashButton>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Hover and press to feel bottom-anchored volume squash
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
        <PlaygroundSwitch
          label="disabled"
          checked={disabled}
          onCheckedChange={setDisabled}
        />
      </PlaygroundControls>
    </>
  );
}
