"use client";

import * as React from "react";
import { Copy, Pencil, Share2, Trash2 } from "lucide-react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import {
  DotMenu,
  type DotMenuItem,
  type DotMenuSide,
} from "@/registry/components/dot-menu";
import type { SpringFeel } from "@/registry/lib/springs";

const SIDE_OPTIONS: readonly { value: DotMenuSide; label: string }[] = [
  { value: "right", label: "Right" },
  { value: "left", label: "Left" },
];

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  side: "right" as DotMenuSide,
  disabledItem: false,
};

export function DotMenuDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [side, setSide] = React.useState<DotMenuSide>(DEFAULTS.side);
  const [disabledItem, setDisabledItem] = React.useState(DEFAULTS.disabledItem);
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
        disabled: disabledItem,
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
    [disabledItem]
  );

  const isDirty =
    feel !== DEFAULTS.feel ||
    side !== DEFAULTS.side ||
    disabledItem !== DEFAULTS.disabledItem;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setSide(DEFAULTS.side);
    setDisabledItem(DEFAULTS.disabledItem);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="flex min-h-[260px] w-full flex-col items-center justify-start gap-5 pt-2">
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

          <DotMenu
            items={items}
            side={side}
            feel={feel}
            label="Item actions"
          />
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
          label="side"
          value={side}
          onChange={setSide}
          options={SIDE_OPTIONS}
        />
        <PlaygroundSwitch
          label="disabled item"
          checked={disabledItem}
          onCheckedChange={setDisabledItem}
          trueLabel="Duplicate off"
          falseLabel="All enabled"
        />
      </PlaygroundControls>
    </>
  );
}
