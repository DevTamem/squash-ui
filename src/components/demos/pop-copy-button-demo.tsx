"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { PopCopyButton } from "@/registry/components/pop-copy-button";

const SAMPLE_SNIPPET = 'import { PopCopyButton } from "@/registry/components/pop-copy-button";';

export function PopCopyButtonDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <PopCopyButton value={SAMPLE_SNIPPET} feel={feel} />
      <PopCopyButton
        value={SAMPLE_SNIPPET}
        label="Copy snippet"
        copiedLabel="Copied"
        feel={feel}
      />
    </div>
  );
}
