"use client";

import * as React from "react";
import { Copy, Pencil, Share2, Trash2 } from "lucide-react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { cn } from "@/lib/utils";
import {
  DotMenu,
  type DotMenuItem,
  type DotMenuSide,
} from "@/registry/components/dot-menu";

const SIDES: { label: string; value: DotMenuSide }[] = [
  { label: "side: right", value: "right" },
  { label: "side: left", value: "left" },
];

export function DotMenuDemo() {
  const feel = usePreviewFeel();
  const [side, setSide] = React.useState<DotMenuSide>("right");
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  const items: DotMenuItem[] = React.useMemo(
    () => [
      {
        id: "edit",
        label: "Edit",
        icon: <Pencil />,
        onSelect: () => setLastAction("Edit"),
      },
      {
        id: "duplicate",
        label: "Duplicate",
        icon: <Copy />,
        onSelect: () => setLastAction("Duplicate"),
      },
      {
        id: "share",
        label: "Share",
        icon: <Share2 />,
        onSelect: () => setLastAction("Share"),
      },
      {
        id: "delete",
        label: "Delete",
        icon: <Trash2 />,
        destructive: true,
        onSelect: () => setLastAction("Delete"),
      },
    ],
    []
  );

  return (
    <div className="flex min-h-[320px] w-full flex-col items-center justify-start gap-4 pt-1">
      <div className="flex flex-col items-center gap-2">
        <div
          role="group"
          aria-label="Menu expand direction"
          className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 dark:border-zinc-800 dark:bg-zinc-900/60"
        >
          {SIDES.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={side === option.value}
              onClick={() => setSide(option.value)}
              className={cn(
                "rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                side === option.value
                  ? "bg-white text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          {lastAction ? (
            <>
              Selected:{" "}
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {lastAction}
              </span>
            </>
          ) : (
            "Click the trigger or press ArrowDown to drop the dots"
          )}
        </p>
      </div>

      <DotMenu items={items} side={side} feel={feel} label="Item actions" />
    </div>
  );
}
