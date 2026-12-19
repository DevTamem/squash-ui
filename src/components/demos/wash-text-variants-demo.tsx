"use client";

import { WashText } from "@/registry/components/wash-text";

export function WashTextVariantsDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 text-left">
      <div className="space-y-1">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          Warm Sunset
        </span>
        <WashText
          as="h3"
          colors={["#fbcfe8", "#fb7185", "#a5b4fc"]}
          className="text-2xl font-semibold tracking-tight leading-snug"
        >
          Diagonal color wash
          <br />
          clipped right to type.
        </WashText>
      </div>

      <div className="space-y-1">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          Gold &amp; Slate
        </span>
        <WashText
          as="h3"
          colors={["#fcd34d", "#d97706", "#60a5fa"]}
          delay={0.18}
          className="text-2xl font-semibold tracking-tight leading-snug"
        >
          Settles into native solid text.
        </WashText>
      </div>

      <div className="space-y-1">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          Slow &amp; Subtle (duration=&#123;2.5&#125;)
        </span>
        <WashText
          as="h3"
          duration={2.5}
          delay={0.32}
          className="text-2xl font-semibold tracking-tight leading-snug"
        >
          Calm monochrome sheen.
        </WashText>
      </div>
    </div>
  );
}
