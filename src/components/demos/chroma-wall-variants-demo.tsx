"use client";

import * as React from "react";

import {
  ChromaWall,
  type ChromaWallImage,
} from "@/registry/components/chroma-wall";

// Replace these seeded placeholder photos with local WebP assets or your own CDN URLs.
const ARCHIVE_IMAGES: ChromaWallImage[] = [
  { src: "https://picsum.photos/seed/squash-3/800/600", alt: "Archive plate 01", aspectRatio: "landscape" },
  { src: "https://picsum.photos/seed/squash-7/600/800", alt: "Archive plate 02", aspectRatio: "portrait" },
  { src: "https://picsum.photos/seed/squash-2/600/600", alt: "Archive plate 03", aspectRatio: "square" },
  { src: "https://picsum.photos/seed/squash-10/600/800", alt: "Archive plate 04", aspectRatio: "portrait" },
  { src: "https://picsum.photos/seed/squash-8/800/600", alt: "Archive plate 05", aspectRatio: "landscape" },
  { src: "https://picsum.photos/seed/squash-9/600/600", alt: "Archive plate 06", aspectRatio: "square" },
];

export function ChromaWallVariantsDemo() {
  const [selected, setSelected] = React.useState<string>("Click any tile");

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <ChromaWall
          images={ARCHIVE_IMAGES}
          columns={3}
          speed={18}
          gap={12}
          radius={12}
          feel="snappy"
          onImageClick={(image, index) =>
            setSelected(`Selected #${index + 1} · ${image.alt}`)
          }
          className="h-[380px] w-full"
        />
      </div>
      <p className="text-center font-mono text-xs text-zinc-500 dark:text-zinc-400">
        {selected}
      </p>
    </div>
  );
}
