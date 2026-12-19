"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { cn } from "@/lib/utils";
import { BlobLoader } from "@/registry/components/blob-loader";
import { SquashButton } from "@/registry/components/squash-button";

const LOADING_MESSAGES = [
  "Your data is on its way...",
  "Almost there...",
  "Final touches...",
];

const COLOR_SWATCHES = [
  { id: "default", label: "Default", value: undefined, swatch: null },
  { id: "gold", label: "Gold", value: "#D4AF37", swatch: "#D4AF37" },
  { id: "blue", label: "Blue", value: "#3B82F6", swatch: "#3B82F6" },
  { id: "rose", label: "Rose", value: "#F43F5E", swatch: "#F43F5E" },
] as const;

export function BlobLoaderDemo() {
  const feel = usePreviewFeel();
  const [isLoading, setIsLoading] = React.useState(true);
  const [colorId, setColorId] =
    React.useState<(typeof COLOR_SWATCHES)[number]["id"]>("default");
  const timerRef = React.useRef<number | null>(null);

  const selectedSwatch =
    COLOR_SWATCHES.find((item) => item.id === colorId) ?? COLOR_SWATCHES[0];

  const startSequence = React.useCallback((durationMs: number) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setIsLoading(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setIsLoading(false);
    }, durationMs);
  }, []);

  const finishNow = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsLoading(false);
  }, []);

  React.useEffect(() => {
    const id = window.setTimeout(() => {
      timerRef.current = null;
      setIsLoading(false);
    }, 2400);
    timerRef.current = id;

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div
          role="group"
          aria-label="Blob color"
          className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 dark:border-zinc-800 dark:bg-zinc-900/60"
        >
          {COLOR_SWATCHES.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={colorId === option.id}
              onClick={() => setColorId(option.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                colorId === option.id
                  ? "bg-white text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 rounded-full",
                  !option.swatch && "bg-zinc-950 dark:bg-zinc-100"
                )}
                style={
                  option.swatch ? { backgroundColor: option.swatch } : undefined
                }
              />
              {option.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <button
            type="button"
            onClick={finishNow}
            className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-950 transition-colors hover:bg-zinc-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 dark:focus-visible:ring-zinc-100"
          >
            Finish now
          </button>
        ) : (
          <button
            type="button"
            onClick={() => startSequence(4200)}
            className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-950 transition-colors hover:bg-zinc-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 dark:focus-visible:ring-zinc-100"
          >
            Replay (4.2s)
          </button>
        )}
      </div>

      {/* Framed mock viewport using contained={true} */}
      <div className="relative h-[380px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex h-full flex-col justify-between p-6 text-left sm:p-8">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800/80">
            <div className="space-y-0.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Workspace Overview
              </p>
              <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                All systems ready
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Synced
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 py-4">
            {[
              { label: "Active users", value: "1,284" },
              { label: "Latency", value: "24ms" },
              { label: "Uptime", value: "99.98%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-zinc-800/80 dark:bg-zinc-900/50"
              >
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </p>
                <p className="mt-1 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-800/80">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Trigger a full 4.2s rotating sequence or click Finish now mid-load.
            </p>
            <SquashButton
              size="sm"
              feel={feel}
              onClick={() => startSequence(4200)}
            >
              Replay loader
            </SquashButton>
          </div>
        </div>

        <BlobLoader
          isLoading={isLoading}
          label={LOADING_MESSAGES}
          labelInterval={1350}
          color={selectedSwatch.value}
          feel={feel}
          minDuration={0}
          contained
        />
      </div>
    </div>
  );
}
