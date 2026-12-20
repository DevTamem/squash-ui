"use client";

import * as React from "react";

import { WarpGrid } from "@/registry/components/warp-grid";

// Omit `containerRef` to track `window.scrollY` automatically on full pages:
//   <WarpGrid className="fixed inset-0 -z-10" />
// Pass `containerRef` when embedding inside a nested scrollable container:
export function WarpGridVariantsDemo() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  return (
    <div className="relative h-[280px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div
        ref={scrollRef}
        className="h-full w-full overflow-y-auto overscroll-contain"
      >
        <div className="relative h-[1100px] w-full">
          <div className="sticky top-0 flex h-[280px] w-full items-center justify-center overflow-hidden p-8">
            <WarpGrid
              containerRef={scrollRef}
              cellSize={36}
              strength={40}
              masked={false}
            />
            <div className="pointer-events-none relative z-10 max-w-sm space-y-1.5 text-center">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Unmasked · High Strength
              </p>
              <p className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                Scroll to bow the full-bleed mesh
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
