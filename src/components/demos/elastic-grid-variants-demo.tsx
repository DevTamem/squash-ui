"use client";

import { ElasticGrid } from "@/registry/components/elastic-grid";

export function ElasticGridVariantsDemo() {
  return (
    <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950">
      <ElasticGrid
        cellSize={32}
        lineWidth={1}
        interactionRadius={190}
        strength={22}
        masked={false}
      />
      <div className="pointer-events-none relative z-10 max-w-sm space-y-1.5 text-center">
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Dense Mesh · Unmasked
        </p>
        <p className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Architectural grid with tactile cursor flex
        </p>
      </div>
    </div>
  );
}
