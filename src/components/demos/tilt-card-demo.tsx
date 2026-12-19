"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { TiltCard } from "@/registry/components/tilt-card";

export function TiltCardDemo() {
  const feel = usePreviewFeel();

  return (
    <TiltCard feel={feel} className="w-72 p-6">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Spring Surface
          </p>
          <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
            TiltCard
          </h3>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Tracks pointer depth in 3D and lands with a quiet scale thud on
            press.
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 pt-3 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <span>feel=&quot;{feel}&quot;</span>
          <span>900px</span>
        </div>
      </div>
    </TiltCard>
  );
}
