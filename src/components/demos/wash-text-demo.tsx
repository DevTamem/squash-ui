"use client";

import { WashText } from "@/registry/components/wash-text";

export function WashTextDemo() {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <WashText
        as="h2"
        className="text-3xl font-semibold tracking-tight leading-tight sm:text-4xl"
      >
        Physics that feel right
        <br />
        by default.
      </WashText>
      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
        Hit Replay to watch the diagonal wave sweep and settle
      </p>
    </div>
  );
}
