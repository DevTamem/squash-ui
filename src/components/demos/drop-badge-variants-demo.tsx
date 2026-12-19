"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { DropBadge } from "@/registry/components/drop-badge";

export function DropBadgeVariantsDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <DropBadge feel={feel} variant="default" delay={0}>
        Default
      </DropBadge>
      <DropBadge feel={feel} variant="secondary" delay={0.07}>
        Secondary
      </DropBadge>
      <DropBadge feel={feel} variant="outline" delay={0.14}>
        Outline
      </DropBadge>
      <div className="inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
        <DropBadge feel={feel} dot delay={0.21} aria-label="Active status" />
        <span className="font-mono">dot</span>
      </div>
    </div>
  );
}
