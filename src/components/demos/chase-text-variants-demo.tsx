"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { ChaseText } from "@/registry/components/chase-text";

const SPECTRUM_COLORS = ["#EAB308", "#3B82F6", "#10B981", "#F43F5E"];

export function ChaseTextVariantsDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-col items-center gap-7 text-center">
      <div className="flex flex-col items-center gap-1.5">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          Single color · color=&quot;#D4AF37&quot;
        </span>
        <ChaseText
          as="h3"
          text="Motion that feels physical."
          color="#D4AF37"
          feel={feel}
          className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-3xl"
        />
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          Color array · loop=&#123;true&#125; · loopDelay=&#123;2200&#125;
        </span>
        <ChaseText
          as="p"
          text="Calm when idle, alive on touch."
          color={SPECTRUM_COLORS}
          feel={feel}
          loop
          loopDelay={2200}
          className="text-lg font-medium tracking-tight text-zinc-800 dark:text-zinc-200 sm:text-xl"
        />
      </div>
    </div>
  );
}
