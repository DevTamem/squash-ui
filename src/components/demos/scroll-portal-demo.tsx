"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
} from "@/components/docs/playground-controls";
import { ScrollPortal } from "@/registry/components/scroll-portal";
import type { SpringFeel } from "@/registry/lib/springs";

const DEFAULTS = {
  feel: "playful" as SpringFeel,
  initialRadius: 20,
  initialInsetX: 10,
  mediaScale: 1.12,
};

export function ScrollPortalDemo() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [initialRadius, setInitialRadius] = React.useState(
    DEFAULTS.initialRadius
  );
  const [initialInsetX, setInitialInsetX] = React.useState(
    DEFAULTS.initialInsetX
  );
  const [mediaScale, setMediaScale] = React.useState(DEFAULTS.mediaScale);

  const isDirty =
    feel !== DEFAULTS.feel ||
    initialRadius !== DEFAULTS.initialRadius ||
    initialInsetX !== DEFAULTS.initialInsetX ||
    mediaScale !== DEFAULTS.mediaScale;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setInitialRadius(DEFAULTS.initialRadius);
    setInitialInsetX(DEFAULTS.initialInsetX);
    setMediaScale(DEFAULTS.mediaScale);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative h-[420px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div
            ref={scrollRef}
            className="relative h-full w-full overflow-y-auto overscroll-contain"
          >
            <ScrollPortal
              containerRef={scrollRef}
              scrollHeight="1100px"
              stickyClassName="h-[420px]"
              initialInsetX={initialInsetX}
              initialInsetY={14}
              initialRadius={initialRadius}
              mediaScale={mediaScale}
              feel={feel}
              media={
                <>
                  <Image
                    src="/showcase-bg.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="pointer-events-none select-none object-cover opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-black/15"
                  />
                </>
              }
            >
              <div className="max-w-sm space-y-2 text-center">
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/75">
                  Scroll Portal
                </p>
                <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Full-bleed reveal.
                </h3>
                <p className="text-sm text-white/80">
                  Expands via GPU clip-path, holds briefly at full frame, then
                  releases cleanly back to scroll.
                </p>
              </div>
            </ScrollPortal>

            <div className="flex h-[240px] flex-col items-center justify-center gap-2 border-t border-zinc-200 bg-white px-6 text-center dark:border-zinc-800/80 dark:bg-zinc-950">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Unpinned
              </span>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                You&apos;ve passed the portal — normal scrolling resumes.
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/80 px-2.5 py-1 font-mono text-[10px] text-zinc-700 backdrop-blur-md dark:border-white/15 dark:bg-zinc-950/70 dark:text-zinc-200">
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
            <span>Scroll inside frame</span>
          </div>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSlider
          label="initialRadius"
          value={initialRadius}
          onChange={setInitialRadius}
          min={0}
          max={40}
          step={4}
          unit="px"
        />
        <PlaygroundSlider
          label="initialInsetX"
          value={initialInsetX}
          onChange={setInitialInsetX}
          min={0}
          max={20}
          step={2}
          unit="%"
        />
        <PlaygroundSlider
          label="mediaScale"
          value={mediaScale}
          onChange={setMediaScale}
          min={1}
          max={1.32}
          step={0.04}
          formatValue={(v) => `${v.toFixed(2)}×`}
        />
      </PlaygroundControls>
    </>
  );
}
