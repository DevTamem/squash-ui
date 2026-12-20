"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { VelocityText } from "@/registry/components/velocity-text";

// Omit `containerRef` to track full-page `window` scroll automatically:
//   <VelocityText texts={["Squash UI", "Tactile Motion"]} separator=" — " />
// Set `baseVelocity={0}` for purely scroll-driven motion inside a container:
export function VelocityTextVariantsDemo() {
  const feel = usePreviewFeel();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  return (
    <div className="relative h-[260px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div
        ref={scrollRef}
        className="h-full w-full overflow-y-auto overscroll-contain"
      >
        <div className="relative h-[1200px] w-full">
          <div className="sticky top-0 flex h-[260px] w-full flex-col items-center justify-center gap-4 overflow-hidden">
            <VelocityText
              containerRef={scrollRef}
              texts={["Scroll Driven Only", "Zero Idle Drift"]}
              baseVelocity={0}
              velocityFactor={5}
              skew={8}
              feel={feel}
              separator=" — "
              rowClassName="text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-100"
            />
            <span className="pointer-events-none font-mono text-[11px] text-zinc-500">
              baseVelocity=&#123;0&#125; · Scroll to move
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
