"use client";

import * as React from "react";
import { Bell } from "lucide-react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { DropBadge } from "@/registry/components/drop-badge";
import type { SpringFeel } from "@/registry/lib/springs";

type BadgeVariant = "default" | "secondary" | "outline";

const VARIANT_OPTIONS: readonly { value: BadgeVariant; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "secondary", label: "Secondary" },
  { value: "outline", label: "Outline" },
];

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  variant: "default" as BadgeVariant,
  delay: 0,
  dot: false,
};

export function DropBadgeDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [variant, setVariant] = React.useState<BadgeVariant>(DEFAULTS.variant);
  const [delay, setDelay] = React.useState(DEFAULTS.delay);
  const [dot, setDot] = React.useState(DEFAULTS.dot);
  const [replayKey, setReplayKey] = React.useState(0);

  const isDirty =
    feel !== DEFAULTS.feel ||
    variant !== DEFAULTS.variant ||
    delay !== DEFAULTS.delay ||
    dot !== DEFAULTS.dot;

  const triggerReplay = () => setReplayKey((k) => k + 1);

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setVariant(DEFAULTS.variant);
    setDelay(DEFAULTS.delay);
    setDot(DEFAULTS.dot);
    triggerReplay();
  }

  return (
    <>
      <PlaygroundStage replayKey={replayKey}>
        <div className="flex flex-col items-center gap-6">
          {dot ? (
            <div className="relative inline-flex">
              <button
                type="button"
                aria-label="Notifications"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100 cursor-pointer"
              >
                <Bell className="h-5 w-5" aria-hidden="true" />
              </button>
              <DropBadge
                feel={feel}
                variant={variant}
                delay={delay}
                dot
                aria-label="Unread notification"
                className="absolute -top-1 -right-1"
              />
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <DropBadge feel={feel} variant={variant} delay={delay}>
                New release
              </DropBadge>
              <DropBadge
                feel={feel}
                variant={variant}
                delay={Number((delay + 0.08).toFixed(2))}
              >
                v1.0
              </DropBadge>
              <DropBadge
                feel={feel}
                variant={variant}
                delay={Number((delay + 0.16).toFixed(2))}
              >
                3 updates
              </DropBadge>
            </div>
          )}
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Hit Replay to watch the gravity drop and baseline squash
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
          onChange={(next) => {
            setFeel(next);
            triggerReplay();
          }}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSegmented
          label="variant"
          value={variant}
          onChange={setVariant}
          options={VARIANT_OPTIONS}
        />
        <PlaygroundSlider
          label="delay"
          value={delay}
          onChange={(next) => {
            setDelay(next);
            triggerReplay();
          }}
          min={0}
          max={0.5}
          step={0.05}
          formatValue={(v) => `${v.toFixed(2)}s`}
        />
        <PlaygroundSwitch
          label="dot"
          checked={dot}
          onCheckedChange={(next) => {
            setDot(next);
            triggerReplay();
          }}
          trueLabel="Compact dot"
          falseLabel="Pill badge"
        />
      </PlaygroundControls>
    </>
  );
}
