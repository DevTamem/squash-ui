"use client";

import { MorphText } from "@/registry/components/morph-text";

export function MorphTextVariantsDemo() {
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6 text-center">
      <div className="space-y-1.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Inline Hero Headline
        </span>
        <h3 className="flex flex-wrap items-baseline justify-center gap-x-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-100">
          <span>Interfaces that feel</span>
          <MorphText
            as="span"
            texts={["alive", "fluid", "crafted"]}
            morphTime={0.85}
            cooldownTime={1.5}
          />
        </h3>
      </div>

      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Faster Cadence (0.7s / 1.0s)
        </span>
        <MorphText
          as="p"
          texts={["Design", "Motion", "Physics"]}
          morphTime={0.7}
          cooldownTime={1}
          className="text-3xl font-bold tracking-tight text-zinc-700 dark:text-zinc-300"
        />
      </div>
    </div>
  );
}
