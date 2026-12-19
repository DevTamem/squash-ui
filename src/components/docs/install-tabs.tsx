"use client";

import * as React from "react";

import { HopTabs, type HopTabItem } from "@/registry/components/hop-tabs";

const INSTALL_TABS: HopTabItem[] = [
  { value: "cli", label: "CLI" },
  { value: "manual", label: "Manual" },
];

export interface InstallTabsProps {
  cliNode: React.ReactNode;
  manualNode: React.ReactNode;
}

export function InstallTabs({ cliNode, manualNode }: InstallTabsProps) {
  const [mode, setMode] = React.useState<"cli" | "manual">("cli");

  return (
    <div className="space-y-5">
      <HopTabs
        tabs={INSTALL_TABS}
        value={mode}
        onValueChange={(next) => setMode(next as "cli" | "manual")}
        feel="snappy"
        size="sm"
        aria-label="Installation method"
      />
      <div>{mode === "cli" ? cliNode : manualNode}</div>
    </div>
  );
}
