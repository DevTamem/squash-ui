"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { HopTabs, type HopTabItem } from "@/registry/components/hop-tabs";

const TABS: HopTabItem[] = [
  { value: "overview", label: "Overview" },
  { value: "physics", label: "Physics" },
  { value: "usage", label: "Usage" },
  { value: "api", label: "API" },
];

export function HopTabsDemo() {
  const feel = usePreviewFeel();
  const [active, setActive] = React.useState("overview");

  return (
    <div className="flex flex-col items-center gap-4">
      <HopTabs
        tabs={TABS}
        value={active}
        onValueChange={setActive}
        feel={feel}
        aria-label="Documentation sections"
      />
      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
        Active tab:{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          {active}
        </span>
      </p>
    </div>
  );
}
