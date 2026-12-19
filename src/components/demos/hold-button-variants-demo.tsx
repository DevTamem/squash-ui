"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { HoldButton } from "@/registry/components/hold-button";

export function HoldButtonVariantsDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <HoldButton feel={feel} variant="primary" completedLabel="Done">
        Primary
      </HoldButton>
      <HoldButton feel={feel} variant="secondary" completedLabel="Done">
        Secondary
      </HoldButton>
      <HoldButton
        feel={feel}
        variant="secondary"
        duration={600}
        completedLabel="Fast"
      >
        Quick (600ms)
      </HoldButton>
      <HoldButton feel={feel} disabled>
        Disabled
      </HoldButton>
    </div>
  );
}
