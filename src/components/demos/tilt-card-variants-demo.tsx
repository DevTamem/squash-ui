"use client";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { TiltCard } from "@/registry/components/tilt-card";

export function TiltCardVariantsDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
      <TiltCard feel={feel} className="p-5">
        <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          Default
        </p>
        <p className="mt-1.5 text-sm font-medium text-zinc-950 dark:text-zinc-100">
          Dynamic feel tilt
        </p>
        <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          Tilts by feel preset with click thud enabled.
        </p>
      </TiltCard>

      <TiltCard feel={feel} maxTilt={4} pressable={false} className="p-5">
        <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          maxTilt=&#123;4&#125; pressable=&#123;false&#125;
        </p>
        <p className="mt-1.5 text-sm font-medium text-zinc-950 dark:text-zinc-100">
          Subtle tilt only
        </p>
        <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          Clamped to 4 degrees with press scale disabled.
        </p>
      </TiltCard>
    </div>
  );
}
