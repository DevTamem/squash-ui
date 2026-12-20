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
import {
  DominoText,
  type DominoDirection,
  type DominoFont,
  type DominoTrigger,
} from "@/registry/components/domino-text";
import type { SpringFeel } from "@/registry/lib/springs";

const DEMO_FONTS: DominoFont[] = [
  {
    family: "var(--font-syne), sans-serif",
    weight: 800,
    scale: 0.96,
  },
  {
    family: "var(--font-fraunces), Georgia, serif",
    style: "italic",
    weight: 600,
    scale: 1.04,
  },
  {
    family: "var(--font-pixelify-sans), ui-monospace, monospace",
    weight: 700,
    scale: 1.02,
  },
  {
    family: "var(--font-bebas-neue), Impact, sans-serif",
    weight: 400,
    scale: 1.16,
  },
];

const TRIGGER_OPTIONS: readonly { value: DominoTrigger; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "hover", label: "Hover" },
  { value: "click", label: "Click" },
];

const DIRECTION_OPTIONS: readonly { value: DominoDirection; label: string }[] =
  [
    { value: "ltr", label: "LTR" },
    { value: "rtl", label: "RTL" },
    { value: "bl-tr", label: "BL→TR" },
    { value: "tr-bl", label: "TR→BL" },
    { value: "tl-br", label: "TL→BR" },
    { value: "br-tl", label: "BR→TL" },
  ];

const DEFAULTS = {
  trigger: "auto" as DominoTrigger,
  feel: "snappy" as SpringFeel,
  stagger: 0.045,
  interval: 2600,
  cycleAll: true,
  direction: "ltr" as DominoDirection,
};

export function DominoTextDemo() {
  const [trigger, setTrigger] = React.useState<DominoTrigger>(DEFAULTS.trigger);
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [stagger, setStagger] = React.useState(DEFAULTS.stagger);
  const [interval, setIntervalMs] = React.useState(DEFAULTS.interval);
  const [cycleAll, setCycleAll] = React.useState(DEFAULTS.cycleAll);
  const [direction, setDirection] = React.useState<DominoDirection>(
    DEFAULTS.direction
  );

  const directions = React.useMemo<DominoDirection[] | undefined>(
    () => (cycleAll ? undefined : [direction]),
    [cycleAll, direction]
  );

  const isDirty =
    trigger !== DEFAULTS.trigger ||
    feel !== DEFAULTS.feel ||
    stagger !== DEFAULTS.stagger ||
    interval !== DEFAULTS.interval ||
    cycleAll !== DEFAULTS.cycleAll ||
    direction !== DEFAULTS.direction;

  function handleReset() {
    setTrigger(DEFAULTS.trigger);
    setFeel(DEFAULTS.feel);
    setStagger(DEFAULTS.stagger);
    setIntervalMs(DEFAULTS.interval);
    setCycleAll(DEFAULTS.cycleAll);
    setDirection(DEFAULTS.direction);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex min-h-[160px] w-full flex-col items-center justify-center gap-4 text-center">
          <DominoText
            as="h2"
            text="Domino Effect"
            fonts={DEMO_FONTS}
            directions={directions}
            interval={interval}
            stagger={stagger}
            trigger={trigger}
            feel={feel}
            className="py-1 text-4xl font-semibold leading-[1.15] tracking-tight text-zinc-950 sm:text-6xl dark:text-zinc-100"
          />
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {trigger === "auto"
              ? `Auto-cycling every ${(interval / 1000).toFixed(1)}s · ${
                  cycleAll ? "6 directions" : direction.toUpperCase()
                }`
              : trigger === "hover"
                ? "Hover the headline to topple into the next font"
                : "Click the headline to topple into the next font"}
          </p>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="trigger"
          value={trigger}
          onChange={setTrigger}
          options={TRIGGER_OPTIONS}
        />
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSlider
          label="stagger"
          value={stagger}
          onChange={setStagger}
          min={0.015}
          max={0.1}
          step={0.005}
          formatValue={(v) => `${v.toFixed(3)}s`}
        />
        <PlaygroundSlider
          label="interval"
          value={interval}
          onChange={setIntervalMs}
          min={1200}
          max={4400}
          step={200}
          formatValue={(v) => `${(v / 1000).toFixed(1)}s`}
        />
        <PlaygroundSwitch
          label="directions"
          checked={cycleAll}
          onCheckedChange={setCycleAll}
          trueLabel="Cycle all"
          falseLabel="Single"
        />
        {!cycleAll ? (
          <PlaygroundSegmented
            label="direction"
            value={direction}
            onChange={setDirection}
            options={DIRECTION_OPTIONS}
            className="sm:col-span-2 lg:col-span-3"
          />
        ) : null}
      </PlaygroundControls>
    </>
  );
}
