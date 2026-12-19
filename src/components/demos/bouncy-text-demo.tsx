"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { BouncyText } from "@/registry/components/bouncy-text";

export function BouncyTextDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <BouncyText
        as="h2"
        text="Squash UI"
        feel={feel}
        className="text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100"
      />
      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
        Hover or press individual letters, or hit Replay
      </p>
    </div>
  );
}
