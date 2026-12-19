"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { AnticipationToggle } from "@/registry/components/anticipation-toggle";

export function AnticipationToggleDemo() {
  const feel = usePreviewFeel();
  const [enabled, setEnabled] = React.useState(false);

  return (
    <div className="flex items-center gap-3.5">
      <AnticipationToggle
        id="anticipation-demo-switch"
        checked={enabled}
        onCheckedChange={setEnabled}
        feel={feel}
        aria-label="Spring physics mode"
      />
      <label
        htmlFor="anticipation-demo-switch"
        className="flex items-center gap-2 text-sm font-medium text-zinc-900 select-none cursor-pointer dark:text-zinc-100"
      >
        <span>Spring physics</span>
        <span className="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          {enabled ? "ON" : "OFF"}
        </span>
      </label>
    </div>
  );
}
