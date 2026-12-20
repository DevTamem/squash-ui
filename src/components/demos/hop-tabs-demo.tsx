"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { HopTabs, type HopTabItem } from "@/registry/components/hop-tabs";
import type { SpringFeel } from "@/registry/lib/springs";

type TabsSize = "sm" | "md";

const SIZE_OPTIONS: readonly { value: TabsSize; label: string }[] = [
  { value: "sm", label: "sm" },
  { value: "md", label: "md" },
];

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  size: "md" as TabsSize,
  disabledTab: false,
};

export function HopTabsDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [size, setSize] = React.useState<TabsSize>(DEFAULTS.size);
  const [disabledTab, setDisabledTab] = React.useState(DEFAULTS.disabledTab);
  const [active, setActive] = React.useState("overview");

  const tabs: HopTabItem[] = React.useMemo(
    () => [
      { value: "overview", label: "Overview" },
      { value: "physics", label: "Physics" },
      { value: "usage", label: "Usage", disabled: disabledTab },
      { value: "api", label: "API" },
    ],
    [disabledTab]
  );

  const isDirty =
    feel !== DEFAULTS.feel ||
    size !== DEFAULTS.size ||
    disabledTab !== DEFAULTS.disabledTab;

  function handleDisabledTabChange(next: boolean) {
    setDisabledTab(next);
    if (next && active === "usage") {
      setActive("overview");
    }
  }

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setSize(DEFAULTS.size);
    setDisabledTab(DEFAULTS.disabledTab);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex flex-col items-center gap-4">
          <HopTabs
            tabs={tabs}
            value={active}
            onValueChange={setActive}
            feel={feel}
            size={size}
            aria-label="Documentation sections"
          />
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Active tab:{" "}
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {active}
            </span>
          </p>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSegmented
          label="size"
          value={size}
          onChange={setSize}
          options={SIZE_OPTIONS}
        />
        <PlaygroundSwitch
          label="disabled item"
          checked={disabledTab}
          onCheckedChange={handleDisabledTabChange}
          trueLabel="Usage disabled"
          falseLabel="All enabled"
        />
      </PlaygroundControls>
    </>
  );
}
