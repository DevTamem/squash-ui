"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";

import { BentoPreview } from "@/components/docs/bento-previews";
import type { ComponentCategory } from "@/content/components";
import { cn } from "@/lib/utils";
import { SPRINGS } from "@/registry/lib/springs";

export interface DirectoryComponentItem {
  slug: string;
  title: string;
  description: string;
  category: ComponentCategory;
}

export interface DirectoryCategoryGroup {
  category: ComponentCategory;
  components: DirectoryComponentItem[];
}

export interface ComponentsDirectoryProps {
  groups: DirectoryCategoryGroup[];
  totalCount: number;
}

type CategoryFilter = "All" | ComponentCategory;

// 6 wide showcase anchors + 18 standard tiles = 30 cells (exact 10x3 desktop packing).
const WIDE_SLUGS = new Set<string>([
  "scroll-portal",
  "domino-text",
  "velocity-text",
  "chroma-wall",
  "wipe-menu",
  "morph-stepper",
]);

// Editorial mosaic ordering for the "All" view so wide anchors alternate left/right
// with varied categories per row and zero orphan cells on desktop.
const BENTO_ORDER: string[] = [
  "scroll-portal",
  "squash-button",
  "chase-text",
  "domino-text",
  "dot-menu",
  "reactive-dot-grid",
  "peel-text",
  "velocity-text",
  "blob-loader",
  "elastic-grid",
  "wipe-menu",
  "chroma-wall",
  "wash-text",
  "hop-tabs",
  "morph-text",
  "anticipation-toggle",
  "hold-button",
  "morph-stepper",
  "warp-grid",
  "squash-swap",
  "pop-copy-button",
  "bouncy-text",
  "tilt-card",
  "drop-badge",
];

const BENTO_RANK = new Map<string, number>(
  BENTO_ORDER.map((slug, index) => [slug, index])
);

const GOLD_GLOW =
  "radial-gradient(420px circle at 50% 42%, rgba(212, 175, 55, 0.12), transparent 72%)";
const COBALT_GLOW =
  "radial-gradient(420px circle at 50% 42%, rgba(59, 130, 246, 0.14), transparent 72%)";

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

interface BentoCardProps {
  item: DirectoryComponentItem;
  index: number;
  isWide: boolean;
  isActive: boolean;
  isDimmed: boolean;
  reducedMotion: boolean;
  onActivate: (slug: string) => void;
  onDeactivate: (slug: string) => void;
}

function BentoCard({
  item,
  index,
  isWide,
  isActive,
  isDimmed,
  reducedMotion,
  onActivate,
  onDeactivate,
}: BentoCardProps) {
  const glowBackground = index % 2 === 0 ? GOLD_GLOW : COBALT_GLOW;
  const isLive = isActive && !reducedMotion;

  return (
    <motion.div
      whileTap={reducedMotion ? undefined : { scaleX: 1.015, scaleY: 0.985 }}
      transition={reducedMotion ? { duration: 0.08 } : SPRINGS.snappy}
      className={cn(
        "relative transition-opacity duration-300",
        isWide && "md:col-span-2",
        isDimmed && "opacity-55"
      )}
    >
      <Link
        href={`/components/${item.slug}`}
        onMouseEnter={() => onActivate(item.slug)}
        onMouseLeave={() => onDeactivate(item.slug)}
        onFocus={() => onActivate(item.slug)}
        onBlur={() => onDeactivate(item.slug)}
        className={cn(
          "group relative flex h-[270px] w-full flex-col overflow-hidden rounded-2xl border bg-zinc-50/80 transition-colors duration-300 sm:h-[290px] dark:bg-zinc-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950",
          isActive
            ? "border-zinc-900/20 dark:border-white/20"
            : "border-zinc-200 dark:border-zinc-800/80"
        )}
      >
        {/* Subtle warm-gold or cobalt ambient glow on hover (never purple) */}
        <div
          aria-hidden="true"
          style={{ background: glowBackground }}
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-500",
            isActive ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Visual Stage (~74% of card height) — pointer-events-none keeps full-card navigation crisp */}
        <div className="pointer-events-none relative flex flex-1 items-center justify-center overflow-hidden">
          <BentoPreview slug={item.slug} title={item.title} isLive={isLive} />
        </div>

        {/* Minimal Footer Strip */}
        <div className="relative z-10 flex items-end justify-between gap-4 border-t border-zinc-200/80 bg-zinc-50/90 px-4 py-3.5 backdrop-blur-xs dark:border-zinc-800/70 dark:bg-zinc-950/75">
          <div className="min-w-0 space-y-0.5">
            <h2 className="truncate text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
              {item.title}
            </h2>
            <p className="line-clamp-1 text-xs text-zinc-500 dark:text-zinc-400">
              {item.description}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
            <span>{item.category}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-zinc-900 motion-reduce:transform-none dark:text-zinc-500 dark:group-hover:text-zinc-100"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function ComponentsDirectory({
  groups,
  totalCount,
}: ComponentsDirectoryProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const [query, setQuery] = React.useState("");
  const [activeCategory, setActiveCategory] =
    React.useState<CategoryFilter>("All");
  const [activeSlug, setActiveSlug] = React.useState<string | null>(null);

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();
  const isSearching = normalizedQuery.length > 0;
  const isFiltered = activeCategory !== "All" || isSearching;

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditableElement(event.target)
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const allComponents = React.useMemo(() => {
    const flat = groups.flatMap((group) => group.components);
    return flat.sort((a, b) => {
      const rankA = BENTO_RANK.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
      const rankB = BENTO_RANK.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
      if (rankA !== rankB) return rankA - rankB;
      return a.title.localeCompare(b.title);
    });
  }, [groups]);

  const visibleComponents = React.useMemo(() => {
    const matches = allComponents.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack =
        `${item.title} ${item.description} ${item.category}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });

    if (isFiltered) {
      return [...matches].sort((a, b) => a.title.localeCompare(b.title));
    }
    return matches;
  }, [allComponents, activeCategory, normalizedQuery, isFiltered]);

  const handleActivate = React.useCallback((slug: string) => {
    setActiveSlug(slug);
  }, []);

  const handleDeactivate = React.useCallback((slug: string) => {
    setActiveSlug((prev) => (prev === slug ? null : prev));
  }, []);

  function clearFilters() {
    setQuery("");
    setActiveCategory("All");
    setActiveSlug(null);
    searchInputRef.current?.focus();
  }

  const filterTabs: { value: CategoryFilter; label: string; count: number }[] =
    React.useMemo(
      () => [
        { value: "All", label: "All", count: totalCount },
        ...groups.map((group) => ({
          value: group.category as CategoryFilter,
          label: group.category,
          count: group.components.length,
        })),
      ],
      [groups, totalCount]
    );

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header + Search */}
      <header className="space-y-6 border-b border-zinc-800/80 pb-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                Components
              </h1>
              <span className="inline-flex h-6 items-center rounded-full border border-zinc-800 bg-zinc-900 px-2.5 font-mono text-xs text-zinc-400">
                {totalCount}
              </span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Hover any tile to wake its live motion. Copy directly or install
              via the shadcn CLI.
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveSlug(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  if (query) {
                    event.preventDefault();
                    setQuery("");
                    setActiveSlug(null);
                  } else {
                    searchInputRef.current?.blur();
                  }
                }
              }}
              placeholder="Search components..."
              aria-label="Search components"
              className="h-10 w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pr-10 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors hover:border-zinc-700 focus:border-zinc-600 focus:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveSlug(null);
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-zinc-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-2.5 hidden h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded border border-zinc-700/70 bg-zinc-800/80 px-1.5 font-mono text-[11px] text-zinc-400 sm:inline-flex"
              >
                /
              </kbd>
            )}
          </div>
        </div>

        {/* Category Filter Pills with sliding layoutId spring highlight */}
        <div
          role="tablist"
          aria-label="Filter components by category"
          className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1"
        >
          {filterTabs.map((tab) => {
            const isSelected = activeCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(tab.value);
                  setActiveSlug(null);
                }}
                className={cn(
                  "relative inline-flex h-8 shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
                  isSelected
                    ? "border-transparent text-zinc-950"
                    : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100"
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="directory-category-pill"
                    transition={
                      prefersReducedMotion ? { duration: 0.1 } : SPRINGS.snappy
                    }
                    className="absolute inset-0 rounded-full bg-zinc-100"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={cn(
                    "relative z-10 font-mono text-[11px]",
                    isSelected ? "text-zinc-600" : "text-zinc-500"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Asymmetric Hover-to-Wake Bento Grid */}
      <div className="pt-8">
        {isFiltered && visibleComponents.length > 0 ? (
          <div className="mb-5 flex items-center justify-between gap-2">
            <p className="font-mono text-xs text-zinc-500">
              Showing{" "}
              <span className="text-zinc-200">{visibleComponents.length}</span>{" "}
              {visibleComponents.length === 1 ? "component" : "components"}
              {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
              {isSearching ? ` matching "${trimmedQuery}"` : ""}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 rounded-sm"
            >
              Clear filters
            </button>
          </div>
        ) : null}

        {visibleComponents.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/20 px-6 py-20 text-center">
            <div className="space-y-1">
              <p className="text-sm font-medium text-zinc-200">
                No components found
              </p>
              <p className="text-xs text-zinc-500">
                No matches for{" "}
                {isSearching ? (
                  <span className="font-mono text-zinc-300">
                    &quot;{trimmedQuery}&quot;
                  </span>
                ) : (
                  <span className="font-mono text-zinc-300">
                    {activeCategory}
                  </span>
                )}
                .
              </p>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex h-8 items-center rounded-lg border border-zinc-200 bg-zinc-100 px-3.5 text-xs font-medium text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div
            onMouseLeave={() => setActiveSlug(null)}
            className="grid grid-flow-dense grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleComponents.map((item, index) => {
              const isWide = WIDE_SLUGS.has(item.slug);
              const isActive = activeSlug === item.slug;
              const isDimmed =
                !prefersReducedMotion && activeSlug !== null && !isActive;

              return (
                <BentoCard
                  key={item.slug}
                  item={item}
                  index={index}
                  isWide={isWide}
                  isActive={isActive}
                  isDimmed={isDimmed}
                  reducedMotion={prefersReducedMotion}
                  onActivate={handleActivate}
                  onDeactivate={handleDeactivate}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
