"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { PopCopyButton } from "@/registry/components/pop-copy-button";

export function PopCopyButtonVariantsDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <PopCopyButton
        value="npm install motion clsx tailwind-merge lucide-react"
        variant="primary"
        size="sm"
        label="Primary sm"
        feel={feel}
      />
      <PopCopyButton
        value="npm install motion clsx tailwind-merge lucide-react"
        variant="secondary"
        size="md"
        label="Secondary md"
        feel={feel}
      />
      <PopCopyButton
        value="npm install motion clsx tailwind-merge lucide-react"
        variant="ghost"
        size="lg"
        label="Ghost lg"
        feel={feel}
      />
    </div>
  );
}
