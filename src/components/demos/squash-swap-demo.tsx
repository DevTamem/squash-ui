"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { cn } from "@/lib/utils";
import { SquashSwap } from "@/registry/components/squash-swap";

const INTERVAL_OPTIONS = [
  { label: "1.5s", value: 1500 },
  { label: "2.5s", value: 2500 },
  { label: "4s", value: 4000 },
] as const;

export function SquashSwapDemo() {
  const feel = usePreviewFeel();
  const [interval, setIntervalMs] = React.useState<number>(2500);
  const [pauseOnHover, setPauseOnHover] = React.useState(true);

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl">
        <span>Squash</span>
        <SquashSwap
          words={["Components", "UI", "Motion", "Interfaces"]}
          feel={feel}
          interval={interval}
          pauseOnHover={pauseOnHover}
        />
      </h2>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div
          role="group"
          aria-label="Swap interval"
          className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 dark:border-zinc-800 dark:bg-zinc-900/60"
        >
          {INTERVAL_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={interval === option.value}
              onClick={() => setIntervalMs(option.value)}
              className={cn(
                "rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                interval === option.value
                  ? "bg-white text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-pressed={pauseOnHover}
          onClick={() => setPauseOnHover((prev) => !prev)}
          className={cn(
            "rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
            pauseOnHover
              ? "border-zinc-300 bg-white text-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              : "border-zinc-200 bg-transparent text-zinc-500 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
          )}
        >
          pauseOnHover: {pauseOnHover ? "on" : "off"}
        </button>
      </div>
    </div>
  );
}
