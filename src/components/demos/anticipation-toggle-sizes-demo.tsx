"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { AnticipationToggle } from "@/registry/components/anticipation-toggle";

export function AnticipationToggleSizesDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <AnticipationToggle
          size="sm"
          defaultChecked
          feel={feel}
          aria-label="Small toggle"
        />
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          sm
        </span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <AnticipationToggle
          size="md"
          defaultChecked
          feel={feel}
          aria-label="Medium toggle"
        />
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          md
        </span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <AnticipationToggle
          size="lg"
          defaultChecked
          feel={feel}
          aria-label="Large toggle"
        />
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          lg
        </span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <AnticipationToggle
          size="md"
          disabled
          defaultChecked
          feel={feel}
          aria-label="Disabled toggle"
        />
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          disabled
        </span>
      </div>
    </div>
  );
}
