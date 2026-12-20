"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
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

const COLUMN_OPTIONS = [3, 4, 5] as const;
const SPEED_OPTIONS = [0, 28, 55] as const;
const FEEL_OPTIONS: { value: SpringFeel; label: string }[] = [
  { value: "snappy", label: "Snappy" },
  { value: "playful", label: "Playful" },
  { value: "bouncy", label: "Bouncy" },
];

export function ChromaWallDemo() {
  const [columns, setColumns] = React.useState<number>(4);
  const [speed, setSpeed] = React.useState<number>(28);
  const [squish, setSquish] = React.useState<boolean>(true);
  const [dimOthers, setDimOthers] = React.useState<boolean>(true);
  const [feel, setFeel] = React.useState<SpringFeel>("playful");

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <ChromaWall
          images={DEMO_IMAGES}
          columns={columns}
          speed={speed}
          squish={squish}
          dimOthers={dimOthers}
          feel={feel}
          className="h-[520px] w-full"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
              columns
            </span>
            <div className="inline-flex items-center gap-1">
              {COLUMN_OPTIONS.map((count) => (
                <button
                  key={count}
                  type="button"
                  aria-pressed={columns === count}
                  onClick={() => setColumns(count)}
                  className={cn(
                    "inline-flex h-7 w-7 items-center justify-center rounded-md border font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                    columns === count
                      ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                      : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  )}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
              speed
            </span>
            <div className="inline-flex items-center gap-1">
              {SPEED_OPTIONS.map((val) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={speed === val}
                  onClick={() => setSpeed(val)}
                  className={cn(
                    "inline-flex h-7 items-center rounded-md border px-2 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                    speed === val
                      ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                      : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  )}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-pressed={squish}
              onClick={() => setSquish((prev) => !prev)}
              className={cn(
                "inline-flex h-7 items-center rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                squish
                  ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                  : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              )}
            >
              squish: {squish ? "on" : "off"}
            </button>

            <button
              type="button"
              aria-pressed={dimOthers}
              onClick={() => setDimOthers((prev) => !prev)}
              className={cn(
                "inline-flex h-7 items-center rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                dimOthers
                  ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                  : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              )}
            >
              dimOthers: {dimOthers ? "on" : "off"}
            </button>
          </div>
        </div>

        <div
          role="group"
          aria-label="Spring feel"
          className="inline-flex items-center rounded-md border border-zinc-300 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-950"
        >
          {FEEL_OPTIONS.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={feel === item.value}
              onClick={() => setFeel(item.value)}
              className={cn(
                "rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                feel === item.value
                  ? "bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
