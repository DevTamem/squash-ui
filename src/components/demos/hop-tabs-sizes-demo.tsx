"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { HopTabs, type HopTabItem } from "@/registry/components/hop-tabs";

const SIZE_TABS: HopTabItem[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

const DISABLED_TABS: HopTabItem[] = [
  { value: "design", label: "Design" },
  { value: "motion", label: "Motion" },
  { value: "export", label: "Export", disabled: true },
];

export function HopTabsSizesDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-col items-center gap-1.5">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          size=&quot;sm&quot;
        </span>
        <HopTabs
          tabs={SIZE_TABS}
          defaultValue="day"
          size="sm"
          feel={feel}
          aria-label="Small tabs"
        />
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          size=&quot;md&quot;
        </span>
        <HopTabs
          tabs={SIZE_TABS}
          defaultValue="week"
          size="md"
          feel={feel}
          aria-label="Medium tabs"
        />
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          with disabled tab
        </span>
        <HopTabs
          tabs={DISABLED_TABS}
          defaultValue="design"
          feel={feel}
          aria-label="Tabs with disabled item"
        />
      </div>
    </div>
  );
}
