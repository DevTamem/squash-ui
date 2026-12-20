"use client";

import * as React from "react";
import { ArrowUpDown } from "lucide-react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { cn } from "@/lib/utils";
import { VelocityText } from "@/registry/components/velocity-text";

const SPEED_PRESETS = [0, 48, 100] as const;

export function VelocityTextDemo() {
  const feel = usePreviewFeel();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const [baseVelocity, setBaseVelocity] = React.useState<number>(48);
  const [skew, setSkew] = React.useState<number>(6);
  const [twoRows, setTwoRows] = React.useState(true);

  const texts = React.useMemo(
    () => (twoRows ? ["Squash UI", "Tactile Motion"] : ["Squash UI"]),
    [twoRows]
  );

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="relative h-[380px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div
          ref={scrollRef}
          className="h-full w-full overflow-y-auto overscroll-contain"
        >
          <div className="relative h-[1600px] w-full">
            <div className="sticky top-0 flex h-[380px] w-full flex-col items-center justify-center gap-6 overflow-hidden">
              <VelocityText
                containerRef={scrollRef}
                texts={texts}
                baseVelocity={baseVelocity}
                skew={skew}
                feel={feel}
                separator=" · "
                rowClassName="text-5xl font-bold tracking-tight text-zinc-950 sm:text-7xl dark:text-zinc-100"
              />
              <div className="pointer-events-none flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1 font-mono text-[11px] text-zinc-500 backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                <span>Scroll inside this frame</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 sm:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            baseVelocity
          </span>
          <div className="inline-flex items-center gap-1">
            {SPEED_PRESETS.map((speed) => (
              <button
                key={speed}
                type="button"
                aria-pressed={baseVelocity === speed}
                onClick={() => setBaseVelocity(speed)}
                className={cn(
                  "inline-flex h-7 items-center rounded-md border px-2 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                  baseVelocity === speed
                    ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                )}
              >
                {speed}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            skew
          </span>
          <div className="inline-flex items-center gap-1">
            {[0, 6].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={skew === value}
                onClick={() => setSkew(value)}
                className={cn(
                  "inline-flex h-7 items-center rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                  skew === value
                    ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                )}
              >
                {value === 0 ? "0°" : `${value}°`}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            rows
          </span>
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              aria-pressed={!twoRows}
              onClick={() => setTwoRows(false)}
              className={cn(
                "inline-flex h-7 items-center rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                !twoRows
                  ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                  : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              )}
            >
              1 row
            </button>
            <button
              type="button"
              aria-pressed={twoRows}
              onClick={() => setTwoRows(true)}
              className={cn(
                "inline-flex h-7 items-center rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                twoRows
                  ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                  : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              )}
            >
              2 opposing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
