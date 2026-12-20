"use client";

import { PeelText } from "@/registry/components/peel-text";

export function PeelTextVariantsDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 text-left">
      <div className="space-y-1">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          2-Color Shift · Left to Right
        </span>
        <PeelText
          as="h3"
          text="Unfolding like a deck."
          colors={["#D4AF37", "#3B82F6"]}
          feel="playful"
          className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100"
        />
      </div>

      <div className="space-y-1">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          3-Color Mint · Right to Left
        </span>
        <PeelText
          as="p"
          text="Settles cleanly to zinc."
          colors={["#10B981", "#06B6D4", "#3B82F6"]}
          direction="right"
          delay={0.25}
          stagger={0.04}
          className="text-xl font-semibold tracking-tight text-zinc-700 dark:text-zinc-300"
        />
      </div>
    </div>
  );
}
