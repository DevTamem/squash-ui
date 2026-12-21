"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { RotateCcw } from "lucide-react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
} from "@/components/docs/playground-controls";
import {
  WaveOutButton,
  type WaveOutButtonVariant,
} from "@/registry/components/wave-out-button";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

const VARIANT_OPTIONS: readonly { value: WaveOutButtonVariant; label: string }[] =
  [
    { value: "red", label: "Red" },
    { value: "dark", label: "Dark" },
  ];

const FAREWELL_OPTIONS: readonly { value: string; label: string }[] = [
  { value: "cya", label: "cya" },
  { value: "bye", label: "bye" },
  { value: "later", label: "later" },
  { value: "see ya", label: "see ya" },
];

const DEFAULTS = {
  variant: "red" as WaveOutButtonVariant,
  farewellLabel: "cya",
  holdDuration: 900,
  feel: "playful" as SpringFeel,
};

export function WaveOutButtonDemo() {
  const [variant, setVariant] = React.useState<WaveOutButtonVariant>(
    DEFAULTS.variant
  );
  const [farewellLabel, setFarewellLabel] = React.useState(
    DEFAULTS.farewellLabel
  );
  const [holdDuration, setHoldDuration] = React.useState(DEFAULTS.holdDuration);
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [signedOut, setSignedOut] = React.useState(false);
  const [replayKey, setReplayKey] = React.useState(0);

  const isDirty =
    variant !== DEFAULTS.variant ||
    farewellLabel !== DEFAULTS.farewellLabel ||
    holdDuration !== DEFAULTS.holdDuration ||
    feel !== DEFAULTS.feel;

  function handleReplay() {
    setSignedOut(false);
    setReplayKey((prev) => prev + 1);
  }

  function handleReset() {
    setVariant(DEFAULTS.variant);
    setFarewellLabel(DEFAULTS.farewellLabel);
    setHoldDuration(DEFAULTS.holdDuration);
    setFeel(DEFAULTS.feel);
    setSignedOut(false);
    setReplayKey((prev) => prev + 1);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex min-h-[120px] flex-col items-center justify-center gap-4">
          <AnimatePresence mode="wait">
            {signedOut ? (
              <motion.div
                key="signed-out"
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={SPRINGS.snappy}
                className="flex flex-col items-center gap-3"
              >
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Signed out
                </span>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Replay</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`button-${replayKey}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={SPRINGS.snappy}
                className="flex flex-col items-center gap-5"
              >
                <WaveOutButton
                  variant={variant}
                  farewellLabel={farewellLabel}
                  holdDuration={holdDuration}
                  feel={feel}
                  onSignOut={() => setSignedOut(true)}
                />
                <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  Click to morph into &ldquo;{farewellLabel}&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </PlaygroundStage>

      <PlaygroundControls
        onReset={handleReset}
        isDirty={isDirty}
        onReplay={handleReplay}
        replayLabel="Replay"
      >
        <PlaygroundSegmented
          label="variant"
          value={variant}
          onChange={(next) => {
            setVariant(next);
            setSignedOut(false);
            setReplayKey((prev) => prev + 1);
          }}
          options={VARIANT_OPTIONS}
        />
        <PlaygroundSegmented
          label="farewellLabel"
          value={farewellLabel}
          onChange={(next) => {
            setFarewellLabel(next);
            setSignedOut(false);
            setReplayKey((prev) => prev + 1);
          }}
          options={FAREWELL_OPTIONS}
        />
        <PlaygroundSlider
          label="holdDuration"
          value={holdDuration}
          onChange={setHoldDuration}
          min={400}
          max={1800}
          step={100}
          unit="ms"
        />
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
      </PlaygroundControls>
    </>
  );
}
