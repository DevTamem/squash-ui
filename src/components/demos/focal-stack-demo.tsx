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
  FocalStack,
  type FocalStackAlign,
  type FocalStackDirection,
} from "@/registry/components/focal-stack";

const EDITORIAL_WORDS = [
  "Clarity",
  "Layout",
  "Motion",
  "Speed",
  "Story",
  "Search",
  "Booking",
  "Photos",
  "Launch",
  "Care",
  "Design",
];

const DIRECTION_OPTIONS: readonly {
  value: FocalStackDirection;
  label: string;
}[] = [
  { value: "up", label: "Up" },
  { value: "down", label: "Down" },
];

const ALIGN_OPTIONS: readonly {
  value: FocalStackAlign;
  label: string;
}[] = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
];

const DEFAULTS = {
  direction: "up" as FocalStackDirection,
  align: "left" as FocalStackAlign,
  speed: 18,
  blurAmount: 10,
  bandHeight: 24,
  pauseOnHover: true,
};

export function FocalStackDemo() {
  const [direction, setDirection] = React.useState<FocalStackDirection>(
    DEFAULTS.direction
  );
  const [align, setAlign] = React.useState<FocalStackAlign>(DEFAULTS.align);
  const [speed, setSpeed] = React.useState(DEFAULTS.speed);
  const [blurAmount, setBlurAmount] = React.useState(DEFAULTS.blurAmount);
  const [bandHeight, setBandHeight] = React.useState(DEFAULTS.bandHeight);
  const [pauseOnHover, setPauseOnHover] = React.useState(DEFAULTS.pauseOnHover);

  const isDirty =
    direction !== DEFAULTS.direction ||
    align !== DEFAULTS.align ||
    speed !== DEFAULTS.speed ||
    blurAmount !== DEFAULTS.blurAmount ||
    bandHeight !== DEFAULTS.bandHeight ||
    pauseOnHover !== DEFAULTS.pauseOnHover;

  function handleReset() {
    setDirection(DEFAULTS.direction);
    setAlign(DEFAULTS.align);
    setSpeed(DEFAULTS.speed);
    setBlurAmount(DEFAULTS.blurAmount);
    setBandHeight(DEFAULTS.bandHeight);
    setPauseOnHover(DEFAULTS.pauseOnHover);
  }

  return (
    <>
      <PlaygroundStage className="p-4 sm:p-8">
        <div className="relative h-[440px] w-full overflow-hidden rounded-xl border border-zinc-200 sm:h-[520px] dark:border-zinc-800">
          <FocalStack
            words={EDITORIAL_WORDS}
            direction={direction}
            align={align}
            speed={speed}
            blurAmount={blurAmount}
            bandHeight={bandHeight}
            pauseOnHover={pauseOnHover}
            className="h-full w-full bg-[#0047FF]"
            textClassName="text-[#050505]"
          >
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                Squash UI
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/75">
                Swiss Editorial System
              </span>
            </div>
          </FocalStack>

          {/* Subtle top-left editorial index label */}
          <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#050505]/80 sm:top-5 sm:left-5">
            <span>01</span>
            <span aria-hidden="true">/</span>
            <span>Focal Stack</span>
          </div>
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="direction"
          value={direction}
          onChange={setDirection}
          options={DIRECTION_OPTIONS}
        />
        <PlaygroundSegmented
          label="align"
          value={align}
          onChange={setAlign}
          options={ALIGN_OPTIONS}
        />
        <PlaygroundSlider
          label="speed"
          value={speed}
          onChange={setSpeed}
          min={6}
          max={36}
          step={2}
          unit="s / loop"
        />
        <PlaygroundSlider
          label="blurAmount"
          value={blurAmount}
          onChange={setBlurAmount}
          min={0}
          max={24}
          step={1}
          unit="px"
        />
        <PlaygroundSlider
          label="bandHeight"
          value={bandHeight}
          onChange={setBandHeight}
          min={0}
          max={50}
          step={2}
          unit="%"
        />
        <PlaygroundSwitch
          label="pauseOnHover"
          checked={pauseOnHover}
          onCheckedChange={setPauseOnHover}
        />
      </PlaygroundControls>
    </>
  );
}
