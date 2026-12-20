"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  PeelText,
  type PeelTextDirection,
} from "@/registry/components/peel-text";
import type { SpringFeel } from "@/registry/lib/springs";

const PALETTES = [
  {
    id: "triad",
    label: "Triad",
    colors: ["#D4AF37", "#3B82F6", "#F43F5E"],
  },
  {
    id: "gold-blue",
    label: "Gold & Blue",
    colors: ["#D4AF37", "#3B82F6"],
  },
  {
    id: "mint",
    label: "Mint",
    colors: ["#10B981", "#06B6D4", "#3B82F6"],
  },
] as const;

type PaletteId = (typeof PALETTES)[number]["id"];

const FEELS: { value: SpringFeel; label: string }[] = [
  { value: "snappy", label: "Snappy" },
  { value: "playful", label: "Playful" },
  { value: "bouncy", label: "Bouncy" },
];

export function PeelTextDemo() {
  const [paletteId, setPaletteId] = React.useState<PaletteId>("triad");
  const [direction, setDirection] = React.useState<PeelTextDirection>("left");
  const [feel, setFeel] = React.useState<SpringFeel>("snappy");
  const [replayKey, setReplayKey] = React.useState(0);

  const activePalette =
    PALETTES.find((item) => item.id === paletteId) ?? PALETTES[0];

  const triggerReplay = () => setReplayKey((k) => k + 1);

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex min-h-[150px] w-full flex-col items-center justify-center gap-3 text-center">
        <PeelText
          key={replayKey}
          as="h2"
          text="Built to feel tactile."
          colors={[...activePalette.colors]}
          direction={direction}
          feel={feel}
          className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-6xl dark:text-zinc-100"
        />
        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          Cards unfolding from {direction} · {activePalette.label} palette
        </p>
      </div>

      <div className="flex w-full max-w-2xl flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/40">
        {/* Palette swatches */}
        <div className="flex flex-wrap items-center gap-1.5">
          {PALETTES.map((item) => {
            const isActive = item.id === paletteId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setPaletteId(item.id);
                  triggerReplay();
                }}
                className={cn(
                  "inline-flex h-7 items-center gap-1.5 rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                  isActive
                    ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                )}
              >
                <span className="inline-flex items-center -space-x-0.5">
                  {item.colors.map((hex) => (
                    <span
                      key={hex}
                      aria-hidden="true"
                      style={{ backgroundColor: hex }}
                      className="h-2 w-2 rounded-full ring-1 ring-black/20"
                    />
                  ))}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Direction, Feel, and Replay */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Peel direction"
            className="inline-flex items-center rounded-md border border-zinc-300 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-950"
          >
            {(["left", "right"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                aria-pressed={direction === dir}
                onClick={() => {
                  setDirection(dir);
                  triggerReplay();
                }}
                className={cn(
                  "rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                  direction === dir
                    ? "bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                )}
              >
                {dir}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Spring feel"
            className="inline-flex items-center rounded-md border border-zinc-300 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-950"
          >
            {FEELS.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={feel === item.value}
                onClick={() => {
                  setFeel(item.value);
                  triggerReplay();
                }}
                className={cn(
                  "rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                  feel === item.value
                    ? "bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={triggerReplay}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-2.5 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      </div>
    </div>
  );
}
