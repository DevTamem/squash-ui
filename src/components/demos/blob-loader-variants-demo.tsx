"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { BlobLoader } from "@/registry/components/blob-loader";
import { SquashButton } from "@/registry/components/squash-button";

const FETCH_STAGES = [
  "Connecting to API...",
  "Fetching profile...",
  "Hydrating workspace...",
] as const;

export function BlobLoaderVariantsDemo() {
  const feel = usePreviewFeel();
  const [isLoading, setIsLoading] = React.useState(false);
  const [stageLabel, setStageLabel] = React.useState<string>(FETCH_STAGES[0]);
  const [runs, setRuns] = React.useState(0);
  const timersRef = React.useRef<number[]>([]);

  const clearTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  React.useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  function simulateFetch() {
    clearTimers();
    setStageLabel(FETCH_STAGES[0]);
    setIsLoading(true);

    timersRef.current.push(
      window.setTimeout(() => setStageLabel(FETCH_STAGES[1]), 950),
      window.setTimeout(() => setStageLabel(FETCH_STAGES[2]), 1900),
      window.setTimeout(() => setIsLoading(false), 2850)
    );
  }

  return (
    <div className="relative h-[300px] w-full max-w-2xl overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Dynamic single-string label · size=&#123;72&#125;
          </p>
          <p className="text-base font-medium text-zinc-950 dark:text-zinc-100">
            Drive <code className="font-mono text-sm">label</code> from live
            fetch stages
          </p>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Completed reveals: {runs}
          </p>
        </div>

        <SquashButton
          size="sm"
          variant="secondary"
          feel={feel}
          onClick={simulateFetch}
        >
          Simulate live fetch
        </SquashButton>
      </div>

      <BlobLoader
        isLoading={isLoading}
        label={stageLabel}
        size={72}
        feel={feel}
        minDuration={600}
        onComplete={() => setRuns((count) => count + 1)}
        contained
      />
    </div>
  );
}
