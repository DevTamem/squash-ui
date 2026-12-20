"use client";

import { ReactiveDotGrid } from "@/registry/components/reactive-dot-grid";

export function ReactiveDotGridVariantsDemo() {
  return (
    <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950">
      <ReactiveDotGrid
        spacing={22}
        radius={1.3}
        interactionRadius={170}
        maxOffset={10}
        masked={false}
      />
      <div className="pointer-events-none relative z-10 max-w-sm space-y-1.5 text-center">
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Full-bleed · Unmasked
        </p>
        <p className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Edge-to-edge tactile dot matrix
        </p>
      </div>
    </div>
  );
}
