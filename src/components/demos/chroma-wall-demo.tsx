"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundSlider,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import {
  ChromaWall,
  type ChromaWallImage,
} from "@/registry/components/chroma-wall";
import type { SpringFeel } from "@/registry/lib/springs";

// Replace these seeded placeholder photos with local WebP assets or your own CDN URLs.
const DEMO_IMAGES: ChromaWallImage[] = [
  {
    src: "https://picsum.photos/seed/squash-1/600/800",
    alt: "Editorial study 01",
    aspectRatio: "portrait",
  },
  {
    src: "https://picsum.photos/seed/squash-2/600/600",
    alt: "Editorial study 02",
    aspectRatio: "square",
  },
  {
    src: "https://picsum.photos/seed/squash-3/800/600",
    alt: "Editorial study 03",
    aspectRatio: "landscape",
  },
  {
    src: "https://picsum.photos/seed/squash-4/600/800",
    alt: "Editorial study 04",
    aspectRatio: "portrait",
  },
  {
    src: "https://picsum.photos/seed/squash-5/800/600",
    alt: "Editorial study 05",
    aspectRatio: "landscape",
  },
  {
    src: "https://picsum.photos/seed/squash-6/600/600",
    alt: "Editorial study 06",
    aspectRatio: "square",
  },
  {
    src: "https://picsum.photos/seed/squash-7/600/800",
    alt: "Editorial study 07",
    aspectRatio: "portrait",
  },
  {
    src: "https://picsum.photos/seed/squash-8/800/600",
    alt: "Editorial study 08",
    aspectRatio: "landscape",
  },
  {
    src: "https://picsum.photos/seed/squash-9/600/600",
    alt: "Editorial study 09",
    aspectRatio: "square",
  },
  {
    src: "https://picsum.photos/seed/squash-10/600/800",
    alt: "Editorial study 10",
    aspectRatio: "portrait",
  },
  {
    src: "https://picsum.photos/seed/squash-11/800/600",
    alt: "Editorial study 11",
    aspectRatio: "landscape",
  },
  {
    src: "https://picsum.photos/seed/squash-12/600/600",
    alt: "Editorial study 12",
    aspectRatio: "square",
  },
];

const COLUMN_OPTIONS: readonly { value: number; label: string }[] = [
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 5, label: "5" },
];

const DEFAULTS = {
  columns: 4,
  speed: 28,
  squish: true,
  dimOthers: true,
  feel: "playful" as SpringFeel,
};

export function ChromaWallDemo() {
  const [columns, setColumns] = React.useState(DEFAULTS.columns);
  const [speed, setSpeed] = React.useState(DEFAULTS.speed);
  const [squish, setSquish] = React.useState(DEFAULTS.squish);
  const [dimOthers, setDimOthers] = React.useState(DEFAULTS.dimOthers);
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [selectedLabel, setSelectedLabel] = React.useState<string | null>(null);

  const isDirty =
    columns !== DEFAULTS.columns ||
    speed !== DEFAULTS.speed ||
    squish !== DEFAULTS.squish ||
    dimOthers !== DEFAULTS.dimOthers ||
    feel !== DEFAULTS.feel;

  function handleReset() {
    setColumns(DEFAULTS.columns);
    setSpeed(DEFAULTS.speed);
    setSquish(DEFAULTS.squish);
    setDimOthers(DEFAULTS.dimOthers);
    setFeel(DEFAULTS.feel);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <ChromaWall
            images={DEMO_IMAGES}
            columns={columns}
            speed={speed}
            squish={squish}
            dimOthers={dimOthers}
            feel={feel}
            onImageClick={(image) => setSelectedLabel(image.alt)}
            className="h-[520px] w-full"
          />
          {selectedLabel ? (
            <div className="pointer-events-none absolute right-3 bottom-3 z-20 rounded-full border border-zinc-200/80 bg-white/85 px-3 py-1 font-mono text-[11px] text-zinc-700 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-200">
              Selected: {selectedLabel}
            </div>
          ) : null}
        </div>
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSegmented
          label="columns"
          value={columns}
          onChange={setColumns}
          options={COLUMN_OPTIONS}
        />
        <PlaygroundSlider
          label="speed"
          value={speed}
          onChange={setSpeed}
          min={0}
          max={70}
          step={2}
          unit=" px/s"
        />
        <PlaygroundSwitch
          label="squish"
          checked={squish}
          onCheckedChange={setSquish}
        />
        <PlaygroundSwitch
          label="dimOthers"
          checked={dimOthers}
          onCheckedChange={setDimOthers}
        />
      </PlaygroundControls>
    </>
  );
}
