"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { SquashButton } from "@/registry/components/squash-button";

export function SquashButtonDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <SquashButton feel={feel} variant="primary">
        Primary
      </SquashButton>
      <SquashButton feel={feel} variant="secondary">
        Secondary
      </SquashButton>
      <SquashButton feel={feel} variant="ghost">
        Ghost
      </SquashButton>
    </div>
  );
}
