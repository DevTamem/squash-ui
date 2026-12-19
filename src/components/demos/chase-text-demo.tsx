"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { cn } from "@/lib/utils";
import { ChaseText } from "@/registry/components/chase-text";

interface ColorPreset {
  id: string;
  label: string;
  value: string | string[];
  swatches: string[];
}

const COLOR_PRESETS: ColorPreset[] = [
  {
    id: "gold",
    label: "Gold",
    value: "#D4AF37",
    swatches: ["#D4AF37"],
  },
  {
    id: "blue",
    label: "Blue",
    value: "#3B82F6",
    swatches: ["#3B82F6"],
  },
  {
    id: "emerald",
    label: "Emerald",
    value: "#10B981",
    swatches: ["#10B981"],
  },
  {
    id: "spectrum",
    label: "Spectrum",
    value: ["#EAB308", "#3B82F6", "#10B981", "#F43F5E"],
    swatches: ["#EAB308", "#3B82F6", "#10B981", "#F43F5E"],
  },
];

export function ChaseTextDemo() {
  const feel = usePreviewFeel();
  const [colorId, setColorId] = React.useState<string>("gold");
  const [loop, setLoop] = React.useState(false);
  const [replayKey, setReplayKey] = React.useState(0);

  const preset =
    COLOR_PRESETS.find((item) => item.id === colorId) ?? COLOR_PRESETS[0];

  function handleSelectColor(id: string) {
    setColorId(id);
    setReplayKey((prev) => prev + 1);
  }

  return (
    <div className="flex w-full flex-col items-center gap-8 text-center">
      <ChaseText
        key={`${replayKey}-${colorId}-${loop ? "loop" : "once"}-${feel}`}
        as="h2"
        text="Squash UI"
        color={preset.value}
        feel={feel}
        loop={loop}
        className="text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-6xl"
      />

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div
          role="group"
          aria-label="Highlight color preset"
          className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 dark:border-zinc-800 dark:bg-zinc-900/60"
        >
          {COLOR_PRESETS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={colorId === option.id}
              onClick={() => handleSelectColor(option.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                colorId === option.id
                  ? "bg-white text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
              )}
            >
              <span className="inline-flex items-center -space-x-0.5" aria-hidden="true">
                {option.swatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </span>
              {option.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-pressed={loop}
          onClick={() => {
            setLoop((prev) => !prev);
            setReplayKey((prev) => prev + 1);
          }}
          className={cn(
            "rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
            loop
              ? "border-zinc-300 bg-white text-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              : "border-zinc-200 bg-transparent text-zinc-500 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
          )}
        >
          loop: {loop ? "on" : "off"}
        </button>

        <button
          type="button"
          onClick={() => setReplayKey((prev) => prev + 1)}
          className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-950 transition-colors hover:bg-zinc-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 dark:focus-visible:ring-zinc-100"
        >
          Replay
        </button>
      </div>
    </div>
  );
}
