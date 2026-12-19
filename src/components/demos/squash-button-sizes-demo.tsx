"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { SquashButton } from "@/registry/components/squash-button";

export function SquashButtonSizesDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <SquashButton feel={feel} size="sm">
        Small
      </SquashButton>
      <SquashButton feel={feel} size="md">
        Medium
      </SquashButton>
      <SquashButton feel={feel} size="lg">
        Large
      </SquashButton>
      <SquashButton feel={feel} size="md" disabled>
        Disabled
      </SquashButton>
    </div>
  );
}
