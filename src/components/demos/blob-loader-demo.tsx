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
import { BlobLoader } from "@/registry/components/blob-loader";
import { SquashButton } from "@/registry/components/squash-button";
import type { SpringFeel } from "@/registry/lib/springs";

const LOADING_MESSAGES = [
  "Your data is on its way...",
  "Almost there...",
  "Final touches...",
];

const COLOR_OPTIONS = [
  { value: "default", label: "Default", color: undefined, swatches: [null] },
  { value: "gold", label: "Gold", color: "#D4AF37", swatches: ["#D4AF37"] },
  { value: "blue", label: "Blue", color: "#3B82F6", swatches: ["#3B82F6"] },
  { value: "rose", label: "Rose", color: "#F43F5E", swatches: ["#F43F5E"] },
] as const;

type ColorId = (typeof COLOR_OPTIONS)[number]["value"];

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  colorId: "default" as ColorId,
  size: 88,
  isLoading: true,
};

export function BlobLoaderDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [colorId, setColorId] = React.useState<ColorId>(DEFAULTS.colorId);
  const [size, setSize] = React.useState(DEFAULTS.size);
  const [isLoading, setIsLoading] = React.useState(DEFAULTS.isLoading);
  const timerRef = React.useRef<number | null>(null);

  const selectedSwatch =
    COLOR_OPTIONS.find((item) => item.value === colorId) ?? COLOR_OPTIONS[0];

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startSequence = React.useCallback(
    (durationMs: number) => {
      clearTimer();
      setIsLoading(true);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setIsLoading(false);
      }, durationMs);
    },
    [clearTimer]
  );

  React.useEffect(() => {
    const id = window.setTimeout(() => {
      timerRef.current = null;
      setIsLoading(false);
    }, 2400);
    timerRef.current = id;

    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  const isDirty =
    feel !== DEFAULTS.feel ||
    colorId !== DEFAULTS.colorId ||
    size !== DEFAULTS.size;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setColorId(DEFAULTS.colorId);
    setSize(DEFAULTS.size);
    startSequence(2400);
  }

  function handleToggleLoading(next: boolean) {
    clearTimer();
    setIsLoading(next);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative h-[380px] w-full max-w-2xl overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex h-full flex-col justify-between p-6 text-left sm:p-8">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800/80">
              <div className="space-y-0.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Workspace Overview
                </p>
                <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                  All systems ready
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Synced
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 py-4">
              {[
                { label: "Active users", value: "1,284" },
                { label: "Latency", value: "24ms" },
                { label: "Uptime", value: "99.98%" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-zinc-800/80 dark:bg-zinc-900/50"
                >
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-800/80">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Toggle isLoading or hit Replay to watch the morphing sequence.
              </p>
              <SquashButton
                size="sm"
                feel={feel}
                onClick={() => startSequence(4000)}
              >
                Replay loader
              </SquashButton>
            </div>
          </div>

          <BlobLoader
            isLoading={isLoading}
            label={LOADING_MESSAGES}
            labelInterval={1350}
            color={selectedSwatch.color}
            size={size}
            feel={feel}
            minDuration={0}
            contained
          />
        </div>
      </PlaygroundStage>

      <PlaygroundControls
        onReset={handleReset}
        isDirty={isDirty}
        onReplay={() => startSequence(4000)}
      >
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSlider
          label="size"
          value={size}
          onChange={setSize}
          min={64}
          max={120}
          step={8}
          unit="px"
        />
        <PlaygroundSwitch
          label="isLoading"
          checked={isLoading}
          onCheckedChange={handleToggleLoading}
          trueLabel="Loading"
          falseLabel="Dismissed"
        />
        <PlaygroundSwatches
          label="color"
          value={colorId}
          onChange={setColorId}
          options={COLOR_OPTIONS}
          className="sm:col-span-2 lg:col-span-3"
        />
      </PlaygroundControls>
    </>
  );
}
