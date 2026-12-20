"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { PopCopyButton } from "@/registry/components/pop-copy-button";
import type { SpringFeel } from "@/registry/lib/springs";

type CopyVariant = "primary" | "secondary" | "ghost";
type CopySize = "sm" | "md" | "lg";

const SAMPLE_SNIPPET =
  'import { PopCopyButton } from "@/registry/components/pop-copy-button";';

const VARIANT_OPTIONS: readonly { value: CopyVariant; label: string }[] = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
  { value: "ghost", label: "Ghost" },
];

const SIZE_OPTIONS: readonly { value: CopySize; label: string }[] = [
  { value: "sm", label: "sm" },
  { value: "md", label: "md" },
  { value: "lg", label: "lg" },
];

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  variant: "secondary" as CopyVariant,
  size: "md" as CopySize,
  showLabel: true,
  disabled: false,
};

export function PopCopyButtonDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [variant, setVariant] = React.useState<CopyVariant>(DEFAULTS.variant);
  const [size, setSize] = React.useState<CopySize>(DEFAULTS.size);
  const [showLabel, setShowLabel] = React.useState(DEFAULTS.showLabel);
  const [disabled, setDisabled] = React.useState(DEFAULTS.disabled);

  const isDirty =
    feel !== DEFAULTS.feel ||
    variant !== DEFAULTS.variant ||
    size !== DEFAULTS.size ||
    showLabel !== DEFAULTS.showLabel ||
    disabled !== DEFAULTS.disabled;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setVariant(DEFAULTS.variant);
    setSize(DEFAULTS.size);
    setShowLabel(DEFAULTS.showLabel);
    setDisabled(DEFAULTS.disabled);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex flex-col items-center gap-4">
          <PopCopyButton
            value={SAMPLE_SNIPPET}
            feel={feel}
            variant={variant}
            size={size}
            label={showLabel ? "Copy snippet" : undefined}
            copiedLabel="Copied"
            disabled={disabled}
          />
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Click to copy and watch the rotational spring icon morph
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
          label="label"
          checked={showLabel}
          onCheckedChange={setShowLabel}
          trueLabel="With text"
          falseLabel="Icon only"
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
