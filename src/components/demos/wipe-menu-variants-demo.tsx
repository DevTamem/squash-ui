"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { SquashButton } from "@/registry/components/squash-button";
import { WipeMenu, type WipeMenuItem } from "@/registry/components/wipe-menu";

const SECTIONS = [
  {
    id: "journal",
    label: "Journal",
    description: "Essays on spring physics",
    color: "#F43F5E",
  },
  {
    id: "archive",
    label: "Archive",
    description: "Past experiments & notes",
    color: "#8B5CF6",
  },
  {
    id: "credits",
    label: "Credits",
    description: "Coming soon",
    color: "#06B6D4",
    disabled: true,
  },
] as const;

export function WipeMenuVariantsDemo() {
  const feel = usePreviewFeel();
  const [selected, setSelected] = React.useState<string>("Journal");

  const items: WipeMenuItem[] = React.useMemo(
    () =>
      SECTIONS.map((section) => ({
        id: section.id,
        label: section.label,
        description: section.description,
        color: section.color,
        disabled: "disabled" in section ? section.disabled : false,
        onSelect: () => setSelected(section.label),
      })),
    []
  );

  return (
    <div className="relative h-[340px] w-[min(calc(100vw-5rem),580px)] overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800/80">
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          Active: <strong className="text-zinc-900 dark:text-zinc-100">{selected}</strong>
        </span>

        <WipeMenu
          items={items}
          side="right"
          accentColor="#F43F5E"
          feel={feel}
          contained
          drawerWidth={300}
          trigger={
            <SquashButton size="sm" variant="secondary" feel={feel}>
              Explore
            </SquashButton>
          }
        />
      </div>

      <div className="flex h-[calc(100%-61px)] flex-col items-center justify-center gap-2 px-6 text-center">
        <p className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
          {selected}
        </p>
        <p className="max-w-sm text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          Custom trigger, right-aligned drawer, rose default accent, item
          descriptions, and a disabled entry.
        </p>
      </div>
    </div>
  );
}
