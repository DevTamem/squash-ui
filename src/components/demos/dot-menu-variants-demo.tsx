"use client";

import * as React from "react";
import { Archive, Download, Lock } from "lucide-react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { DotMenu, type DotMenuItem } from "@/registry/components/dot-menu";

export function DotMenuVariantsDemo() {
  const feel = usePreviewFeel();
  const [open, setOpen] = React.useState(false);

  const items: DotMenuItem[] = React.useMemo(
    () => [
      { id: "download", label: "Download", icon: <Download /> },
      { id: "archive", label: "Archive", icon: <Archive /> },
      { id: "locked", label: "Locked", icon: <Lock />, disabled: true },
    ],
    []
  );

  return (
    <div className="flex min-h-[260px] w-full items-start justify-center pt-2">
      <div className="flex w-full max-w-sm items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="space-y-0.5 text-left">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            release-notes.md
          </p>
          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            Controlled · side=&quot;left&quot; · disabled item
          </p>
        </div>

        <DotMenu
          items={items}
          side="left"
          feel={feel}
          open={open}
          onOpenChange={setOpen}
          label="File actions"
        />
      </div>
    </div>
  );
}
