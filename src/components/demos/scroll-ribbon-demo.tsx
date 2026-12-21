"use client";

import * as React from "react";

import {
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import {
  ScrollRibbon,
  type RibbonPreset,
} from "@/registry/components/scroll-ribbon";

type RibbonTone = "mono" | "accent";

const PRESET_OPTIONS: readonly { value: RibbonPreset; label: string }[] = [
  { value: "loop", label: "Loop" },
  { value: "wave", label: "Wave" },
  { value: "arc", label: "Arc" },
];

const TONE_OPTIONS: readonly { value: RibbonTone; label: string }[] = [
  { value: "mono", label: "Mono" },
  { value: "accent", label: "Accent" },
];

const DEFAULTS = {
  preset: "loop" as RibbonPreset,
  tone: "mono" as RibbonTone,
  reverse: false,
  squish: true,
  maxWidth: 28,
};

export function ScrollRibbonDemo() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [preset, setPreset] = React.useState<RibbonPreset>(DEFAULTS.preset);
  const [tone, setTone] = React.useState<RibbonTone>(DEFAULTS.tone);
  const [reverse, setReverse] = React.useState(DEFAULTS.reverse);
  const [squish, setSquish] = React.useState(DEFAULTS.squish);
  const [maxWidth, setMaxWidth] = React.useState(DEFAULTS.maxWidth);

  const isDirty =
    preset !== DEFAULTS.preset ||
    tone !== DEFAULTS.tone ||
    reverse !== DEFAULTS.reverse ||
    squish !== DEFAULTS.squish ||
    maxWidth !== DEFAULTS.maxWidth;

  function handleReset() {
    setPreset(DEFAULTS.preset);
    setTone(DEFAULTS.tone);
    setReverse(DEFAULTS.reverse);
    setSquish(DEFAULTS.squish);
    setMaxWidth(DEFAULTS.maxWidth);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative h-[440px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div
            ref={scrollRef}
            className="relative h-full w-full overflow-y-auto overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex h-[440px] flex-col items-center justify-center gap-1.5 px-6 text-center">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Natural Scroll
              </span>
              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                Scroll to draw ↓
              </p>
            </div>

            <ScrollRibbon
              containerRef={scrollRef}
              offset={["start 85%", "end 45%"]}
              preset={preset}
              tone={tone}
              reverse={reverse}
              squish={squish}
              maxWidth={maxWidth}
            >
              <p className="text-center text-lg font-medium tracking-tight text-zinc-900/90 sm:text-xl dark:text-zinc-100/90">
                Built to flow between sections.
              </p>
            </ScrollRibbon>

            <div className="flex h-[440px] flex-col items-center justify-center gap-1.5 px-6 text-center">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Complete
              </span>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                Scroll back up to unwind the ribbon.
              </p>
            </div>
          </div>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="preset"
          value={preset}
          onChange={setPreset}
          options={PRESET_OPTIONS}
        />
        <PlaygroundSegmented
          label="tone"
          value={tone}
          onChange={setTone}
          options={TONE_OPTIONS}
        />
        <PlaygroundSwitch
          label="reverse"
          checked={reverse}
          onCheckedChange={setReverse}
        />
        <PlaygroundSwitch
          label="squish"
          checked={squish}
          onCheckedChange={setSquish}
        />
        <PlaygroundSlider
          label="maxWidth"
          value={maxWidth}
          onChange={setMaxWidth}
          min={14}
          max={44}
          step={2}
          unit="px"
        />
      </PlaygroundControls>
    </>
  );
}
