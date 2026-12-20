"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { ElasticGrid } from "@/registry/components/elastic-grid";

export function ElasticGridDemo() {
  const [cellSize, setCellSize] = React.useState(40);
  const [strength, setStrength] = React.useState(16);
  const [masked, setMasked] = React.useState(true);

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="relative flex h-[360px] w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <ElasticGrid
          cellSize={cellSize}
          strength={strength}
          masked={masked}
        />
        <div className="pointer-events-none relative z-10 flex flex-col items-center gap-1 px-6 text-center">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Move your cursor across the surface
          </p>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Damped elastic mesh · Rebounds to crisp straight lines
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 sm:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-900/40">
        <label className="flex flex-col gap-1.5">
          <span className="flex items-center justify-between font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            <span>cellSize</span>
            <span className="text-zinc-900 dark:text-zinc-100">
              {cellSize}px
            </span>
          </span>
          <input
            type="range"
            min={24}
            max={64}
            step={4}
            value={cellSize}
            onChange={(event) => setCellSize(Number(event.target.value))}
            className="h-1.5 w-full cursor-pointer accent-zinc-900 dark:accent-zinc-100"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="flex items-center justify-between font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            <span>strength</span>
            <span className="text-zinc-900 dark:text-zinc-100">
              {strength}px
            </span>
          </span>
          <input
            type="range"
            min={4}
            max={32}
            step={2}
            value={strength}
            onChange={(event) => setStrength(Number(event.target.value))}
            className="h-1.5 w-full cursor-pointer accent-zinc-900 dark:accent-zinc-100"
          />
        </label>

        <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-start sm:justify-center">
          <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            masked
          </span>
          <button
            type="button"
            aria-pressed={masked}
            onClick={() => setMasked((prev) => !prev)}
            className={cn(
              "inline-flex h-7 items-center rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
              masked
                ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            )}
          >
            {masked ? "true" : "false"}
          </button>
        </div>
      </div>
    </div>
  );
}
