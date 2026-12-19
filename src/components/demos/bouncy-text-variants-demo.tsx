"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { BouncyText } from "@/registry/components/bouncy-text";

export function BouncyTextVariantsDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <div className="flex flex-col items-center gap-1.5">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          entrance=&quot;pop&quot;
        </span>
        <BouncyText
          as="h3"
          text="Tactile springs"
          entrance="pop"
          feel={feel}
          className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100"
        />
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          entrance=&quot;none&quot; interactive=&#123;false&#125;
        </span>
        <BouncyText
          as="p"
          text="Static subtitle with zero idle motion."
          entrance="none"
          interactive={false}
          feel={feel}
          className="text-sm text-zinc-600 dark:text-zinc-400"
        />
      </div>
    </div>
  );
}
