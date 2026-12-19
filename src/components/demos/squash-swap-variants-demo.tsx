"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { SquashSwap } from "@/registry/components/squash-swap";

export function SquashSwapVariantsDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          Subtle bordered pill · interval=&#123;1800&#125;
        </span>
        <p className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1.5 text-xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
          <span>Built for</span>
          <SquashSwap
            words={["clarity", "craft", "tactile feel", "speed"]}
            feel={feel}
            interval={1800}
            className="rounded-md bg-zinc-100 text-zinc-900 border-zinc-300 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-700"
          />
        </p>
      </div>

      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          Single-word static pill (no timer)
        </span>
        <p className="flex flex-wrap items-baseline justify-center gap-x-2 text-base text-zinc-600 dark:text-zinc-400">
          <span>Calm at rest with</span>
          <SquashSwap
            words={["zero idle motion"]}
            feel={feel}
            className="rounded-md px-2 py-0.5 text-sm font-medium"
          />
        </p>
      </div>
    </div>
  );
}
