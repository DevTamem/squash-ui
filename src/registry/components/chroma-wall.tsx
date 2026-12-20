"use client";

import * as React from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type ChromaWallAspectRatio = "portrait" | "square" | "landscape";

export interface ChromaWallImage {
  src: string;
  alt: string;
  aspectRatio?: ChromaWallAspectRatio;
}

export interface ChromaWallProps {
  /** Images distributed across infinitely drifting monochrome columns. */
  images: ChromaWallImage[];
  /** Number of columns on desktop (clamped between 2 and 6; scales down on smaller viewports). */
  columns?: number;
  /** Vertical drift speed in pixels per second (0 disables drifting). */
  speed?: number;
  /** Gap in pixels between columns and tiles. */
  gap?: number;
  /** Border radius in pixels applied to each image tile. */
  radius?: number;
  /** Smoothly brakes the hovered column's drift to a stop. */
  pauseOnHover?: boolean;
  /** Softly dims all non-hovered tiles while one tile is hovered. */
  dimOthers?: boolean;
  /** Enables neighbor cushion-squish and volume-preserving press micro-squash. */
  squish?: boolean;
  /** Applies a soft vertical top/bottom CSS fade mask to the wall. */
  masked?: boolean;
  /** Spring preset controlling hover bloom and neighbor squish physics. */
  feel?: SpringFeel;
  /** Optional callback fired when a tile is clicked or activated via keyboard. */
  onImageClick?: (image: ChromaWallImage, index: number) => void;
  /** Additional classes merged onto the outer wrapper (set height here, e.g. `h-[520px]`). */
  className?: string;
}

interface ColumnEntry {
  image: ChromaWallImage;
  sourceIndex: number;
  aspectRatio: ChromaWallAspectRatio;
}

interface HoveredTile {
  col: number;
  copy: number;
  idx: number;
}

const MIN_ITEMS_PER_COLUMN = 4;
const MAX_DELTA_MS = 50;

const STAGGER_PATTERN: ChromaWallAspectRatio[] = [
  "portrait",
  "square",
  "landscape",
  "portrait",
  "landscape",
  "square",
];

const ASPECT_CLASSES: Record<ChromaWallAspectRatio, string> = {
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
};

const DESKTOP_GRID_COLS: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
  6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
};

function wrap(min: number, max: number, v: number): number {
  const range = max - min;
  if (range === 0) return min;
  return ((((v - min) % range) + range) % range) + min;
}

function getColumnVisibilityClass(colIndex: number): string | undefined {
  if (colIndex === 2) return "hidden sm:block";
  if (colIndex >= 3) return "hidden lg:block";
  return undefined;
}

interface ChromaTileProps {
  entry: ColumnEntry;
  colIndex: number;
  copyIndex: number;
  itemIndex: number;
  itemCount: number;
  radius: number;
  dimOthers: boolean;
  squish: boolean;
  feel: SpringFeel;
  reducedMotion: boolean;
  hoveredTile: HoveredTile | null;
  onHoverChange: (next: HoveredTile | null) => void;
  onImageClick?: (image: ChromaWallImage, index: number) => void;
}

function ChromaTile({
  entry,
  colIndex,
  copyIndex,
  itemIndex,
  itemCount,
  radius,
  dimOthers,
  squish,
  feel,
  reducedMotion,
  hoveredTile,
  onHoverChange,
  onImageClick,
}: ChromaTileProps) {
  const isDuplicate = copyIndex === 1;
  const isHovered =
    hoveredTile !== null &&
    hoveredTile.col === colIndex &&
    hoveredTile.copy === copyIndex &&
    hoveredTile.idx === itemIndex;
  const isDimmed = dimOthers && hoveredTile !== null && !isHovered;

  const flatIndex = copyIndex * itemCount + itemIndex;
  const hoveredFlatIndex =
    hoveredTile !== null && hoveredTile.col === colIndex
      ? hoveredTile.copy * itemCount + hoveredTile.idx
      : -10;

  const isAboveHovered =
    !reducedMotion &&
    squish &&
    hoveredTile !== null &&
    hoveredTile.col === colIndex &&
    flatIndex === hoveredFlatIndex - 1;

  const isBelowHovered =
    !reducedMotion &&
    squish &&
    hoveredTile !== null &&
    hoveredTile.col === colIndex &&
    flatIndex === hoveredFlatIndex + 1;

  const animateState = reducedMotion
    ? { opacity: isDimmed ? 0.45 : 1 }
    : isHovered
      ? { scaleX: 1.05, scaleY: 1.05, y: 0, opacity: 1, zIndex: 20 }
      : isAboveHovered
        ? {
            scaleX: 1.015,
            scaleY: 0.96,
            y: -6,
            opacity: isDimmed ? 0.45 : 1,
            zIndex: 1,
          }
        : isBelowHovered
          ? {
              scaleX: 1.015,
              scaleY: 0.96,
              y: 6,
              opacity: isDimmed ? 0.45 : 1,
              zIndex: 1,
            }
          : {
              scaleX: 1,
              scaleY: 1,
              y: 0,
              opacity: isDimmed ? 0.45 : 1,
              zIndex: 1,
            };

  const isInteractive = Boolean(onImageClick) && !isDuplicate;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isInteractive || !onImageClick) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onImageClick(entry.image, entry.sourceIndex);
    }
  };

  return (
    <motion.div
      role={isInteractive ? "button" : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={
        onImageClick
          ? () => onImageClick(entry.image, entry.sourceIndex)
          : undefined
      }
      onKeyDown={isInteractive ? handleKeyDown : undefined}
      onMouseEnter={() =>
        onHoverChange({ col: colIndex, copy: copyIndex, idx: itemIndex })
      }
      onMouseLeave={() => onHoverChange(null)}
      onFocus={
        isInteractive
          ? () =>
              onHoverChange({ col: colIndex, copy: copyIndex, idx: itemIndex })
          : undefined
      }
      onBlur={isInteractive ? () => onHoverChange(null) : undefined}
      initial={false}
      animate={animateState}
      whileTap={
        !reducedMotion && squish ? { scaleX: 1.05, scaleY: 0.93 } : undefined
      }
      transition={
        reducedMotion
          ? { duration: 0.2, ease: "easeOut" }
          : {
              ...SPRINGS[feel],
              opacity: { duration: 0.28, ease: "easeOut" },
            }
      }
      style={{ borderRadius: radius }}
      className={cn(
        "relative w-full overflow-hidden bg-zinc-200 ring-1 ring-inset ring-black/10 transition-shadow duration-300 dark:bg-zinc-900 dark:ring-white/10",
        ASPECT_CLASSES[entry.aspectRatio],
        isHovered && "shadow-2xl shadow-black/50",
        onImageClick && "cursor-pointer",
        isInteractive &&
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
      )}
    >
      {/* Native <img> keeps the registry component portable without requiring Next.js remotePatterns. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={entry.image.src}
        alt={isDuplicate ? "" : entry.image.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={cn(
          "h-full w-full select-none object-cover transition-[filter,transform] duration-500 ease-out",
          isHovered
            ? "scale-[1.03] grayscale-0"
            : "grayscale contrast-[1.04]"
        )}
      />
    </motion.div>
  );
}

interface ChromaColumnProps {
  items: ColumnEntry[];
  colIndex: number;
  speed: number;
  gap: number;
  radius: number;
  pauseOnHover: boolean;
  dimOthers: boolean;
  squish: boolean;
  feel: SpringFeel;
  reducedMotion: boolean;
  isWallInView: boolean;
  hoveredTile: HoveredTile | null;
  onHoverChange: (next: HoveredTile | null) => void;
  onImageClick?: (image: ChromaWallImage, index: number) => void;
}

function ChromaColumn({
  items,
  colIndex,
  speed,
  gap,
  radius,
  pauseOnHover,
  dimOthers,
  squish,
  feel,
  reducedMotion,
  isWallInView,
  hoveredTile,
  onHoverChange,
  onImageClick,
}: ChromaColumnProps) {
  const firstCopyRef = React.useRef<HTMLDivElement>(null);
  const copyHeightRef = React.useRef(0);
  const currentSpeedFactorRef = React.useRef(1);

  const isColumnHovered = hoveredTile !== null && hoveredTile.col === colIndex;
  const isColumnHoveredRef = React.useRef(isColumnHovered);
  React.useEffect(() => {
    isColumnHoveredRef.current = isColumnHovered;
  }, [isColumnHovered]);

  const direction = colIndex % 2 === 0 ? -1 : 1;
  const baseY = useMotionValue(0);

  const y = useTransform(baseY, (v) => {
    const h = copyHeightRef.current;
    return h > 0 ? wrap(-h, 0, v) : 0;
  });

  React.useEffect(() => {
    if (reducedMotion) return;
    const firstCopy = firstCopyRef.current;
    if (!firstCopy) return;

    const measure = () => {
      const nextHeight = firstCopy.offsetHeight;
      if (nextHeight <= 0) {
        copyHeightRef.current = 0;
        return;
      }
      const stride = nextHeight + gap;
      copyHeightRef.current = stride;
      baseY.set(wrap(-stride, 0, baseY.get()));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(firstCopy);

    return () => {
      observer.disconnect();
    };
  }, [baseY, gap, items.length, reducedMotion]);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || !isWallInView || speed === 0) return;
    const stride = copyHeightRef.current;
    if (stride <= 0) return;

    const clampedDelta = Math.min(delta, MAX_DELTA_MS);
    const targetFactor = pauseOnHover && isColumnHoveredRef.current ? 0 : 1;
    const smoothAlpha = 1 - Math.exp(-clampedDelta * 0.008);
    currentSpeedFactorRef.current +=
      (targetFactor - currentSpeedFactorRef.current) * smoothAlpha;

    if (currentSpeedFactorRef.current < 0.0005) {
      currentSpeedFactorRef.current = 0;
      return;
    }

    const moveBy =
      direction * speed * currentSpeedFactorRef.current * (clampedDelta / 1000);
    baseY.set(baseY.get() + moveBy);
  });

  const visibilityClass = getColumnVisibilityClass(colIndex);

  if (reducedMotion) {
    return (
      <div className={cn("min-w-0", visibilityClass)}>
        <div className="flex flex-col" style={{ gap }}>
          {items.map((entry, itemIndex) => (
            <ChromaTile
              key={`static-${colIndex}-${itemIndex}`}
              entry={entry}
              colIndex={colIndex}
              copyIndex={0}
              itemIndex={itemIndex}
              itemCount={items.length}
              radius={radius}
              dimOthers={dimOthers}
              squish={squish}
              feel={feel}
              reducedMotion
              hoveredTile={hoveredTile}
              onHoverChange={onHoverChange}
              onImageClick={onImageClick}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("min-w-0", visibilityClass)}>
      <motion.div
        style={{ y, gap }}
        className="flex flex-col will-change-transform"
      >
        <div ref={firstCopyRef} className="flex flex-col" style={{ gap }}>
          {items.map((entry, itemIndex) => (
            <ChromaTile
              key={`c0-${colIndex}-${itemIndex}`}
              entry={entry}
              colIndex={colIndex}
              copyIndex={0}
              itemIndex={itemIndex}
              itemCount={items.length}
              radius={radius}
              dimOthers={dimOthers}
              squish={squish}
              feel={feel}
              reducedMotion={false}
              hoveredTile={hoveredTile}
              onHoverChange={onHoverChange}
              onImageClick={onImageClick}
            />
          ))}
        </div>

        <div aria-hidden="true" className="flex flex-col" style={{ gap }}>
          {items.map((entry, itemIndex) => (
            <ChromaTile
              key={`c1-${colIndex}-${itemIndex}`}
              entry={entry}
              colIndex={colIndex}
              copyIndex={1}
              itemIndex={itemIndex}
              itemCount={items.length}
              radius={radius}
              dimOthers={dimOthers}
              squish={squish}
              feel={feel}
              reducedMotion={false}
              hoveredTile={hoveredTile}
              onHoverChange={onHoverChange}
              onImageClick={onImageClick}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function ChromaWall({
  images,
  columns = 4,
  speed = 28,
  gap = 14,
  radius = 16,
  pauseOnHover = true,
  dimOthers = true,
  squish = true,
  masked = true,
  feel = "playful",
  onImageClick,
  className,
}: ChromaWallProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const wallRef = React.useRef<HTMLDivElement>(null);
  const isWallInView = useInView(wallRef, { amount: "some" });
  const [hoveredTile, setHoveredTile] = React.useState<HoveredTile | null>(
    null
  );

  const clampedColumns = Math.min(6, Math.max(2, Math.round(columns)));

  const columnStacks = React.useMemo(() => {
    if (images.length === 0) return [];

    const buckets: { image: ChromaWallImage; sourceIndex: number }[][] =
      Array.from({ length: clampedColumns }, () => []);

    images.forEach((image, sourceIndex) => {
      buckets[sourceIndex % clampedColumns].push({ image, sourceIndex });
    });

    return buckets.map((bucket, colIndex) => {
      const filled = [...bucket];
      let repeatIdx = 0;

      // Guarantee at least 4 tiles per column so the stack is always taller than the viewport.
      while (filled.length < MIN_ITEMS_PER_COLUMN) {
        if (bucket.length > 0) {
          filled.push(bucket[repeatIdx % bucket.length]);
        } else {
          const fallbackIdx = (colIndex + repeatIdx) % images.length;
          filled.push({ image: images[fallbackIdx], sourceIndex: fallbackIdx });
        }
        repeatIdx += 1;
      }

      return filled.map<ColumnEntry>((item, itemIndex) => ({
        image: item.image,
        sourceIndex: item.sourceIndex,
        aspectRatio:
          item.image.aspectRatio ??
          STAGGER_PATTERN[(colIndex * 2 + itemIndex) % STAGGER_PATTERN.length],
      }));
    });
  }, [images, clampedColumns]);

  if (images.length === 0) {
    return null;
  }

  return (
    <div
      ref={wallRef}
      onMouseLeave={() => setHoveredTile(null)}
      className={cn(
        "relative w-full overflow-hidden p-2",
        masked &&
          "[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]",
        className
      )}
    >
      <div
        style={{ gap }}
        className={cn("grid h-full w-full", DESKTOP_GRID_COLS[clampedColumns])}
      >
        {columnStacks.map((items, colIndex) => (
          <ChromaColumn
            key={colIndex}
            items={items}
            colIndex={colIndex}
            speed={speed}
            gap={gap}
            radius={radius}
            pauseOnHover={pauseOnHover}
            dimOthers={dimOthers}
            squish={squish}
            feel={feel}
            reducedMotion={prefersReducedMotion}
            isWallInView={isWallInView}
            hoveredTile={hoveredTile}
            onHoverChange={setHoveredTile}
            onImageClick={onImageClick}
          />
        ))}
      </div>
    </div>
  );
}
