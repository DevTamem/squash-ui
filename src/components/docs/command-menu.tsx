"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, FileText, Search, Sparkles } from "lucide-react";

import { COMPONENTS } from "@/content/components";
import { DOCS_NAVIGATION } from "@/content/navigation";
import { cn } from "@/lib/utils";
import { SPRINGS } from "@/registry/lib/springs";

interface CommandEntry {
  title: string;
  href: string;
  group: "Getting Started" | "Components";
  category?: string;
  description: string;
}

const GUIDE_DESCRIPTIONS: Record<string, string> = {
  "/docs/introduction":
    "Overview of Squash UI, squash-and-stretch motion principles, and Tailwind CSS setup.",
  "/docs/installation":
    "Install via shadcn CLI or copy core utility and spring preset files manually.",
  "/docs/physics":
    "Shared snappy, playful, and bouncy spring presets with stiffness, damping, and mass.",
  "/docs/accessibility":
    "Built-in prefers-reduced-motion compliance, keyboard focus rings, and disabled states.",
};

const ALL_ENTRIES: CommandEntry[] = (() => {
  const componentMap = new Map(
    COMPONENTS.map((comp) => [`/docs/components/${comp.slug}`, comp])
  );

  const entries: CommandEntry[] = [];

  for (const section of DOCS_NAVIGATION) {
    const group: CommandEntry["group"] =
      section.title === "Components" ? "Components" : "Getting Started";

    for (const item of section.items) {
      const comp = componentMap.get(item.href);
      entries.push({
        title: comp?.title ?? item.title,
        href: item.href,
        group,
        category: comp?.category,
        description:
          comp?.description ?? GUIDE_DESCRIPTIONS[item.href] ?? section.title,
      });
    }
  }

  return entries;
})();

export interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const inputRef = React.useRef<HTMLInputElement>(null);

  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const closeMenu = React.useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    onOpenChange(false);
  }, [onOpenChange]);

  React.useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          closeMenu();
        } else {
          setQuery("");
          setActiveIndex(0);
          onOpenChange(true);
        }
      }
    }

    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => document.removeEventListener("keydown", handleGlobalKeyDown);
  }, [closeMenu, onOpenChange, open]);

  React.useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_ENTRIES;

    return ALL_ENTRIES.filter((entry) => {
      const haystack = `${entry.title} ${entry.category ?? ""} ${entry.description}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const grouped = React.useMemo(() => {
    const gettingStarted = filtered.filter(
      (item) => item.group === "Getting Started"
    );
    const components = filtered.filter((item) => item.group === "Components");
    return [
      { title: "Getting Started" as const, items: gettingStarted },
      { title: "Components" as const, items: components },
    ].filter((group) => group.items.length > 0);
  }, [filtered]);

  const flatResults = React.useMemo(
    () => grouped.flatMap((group) => group.items),
    [grouped]
  );

  const clampedIndex =
    flatResults.length === 0
      ? -1
      : Math.min(activeIndex, flatResults.length - 1);

  function selectEntry(entry: CommandEntry) {
    closeMenu();
    router.push(entry.href);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (flatResults.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatResults.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + flatResults.length) % flatResults.length
      );
    } else if (event.key === "Enter" && clampedIndex >= 0) {
      event.preventDefault();
      const selected = flatResults[clampedIndex];
      if (selected) {
        selectEntry(selected);
      }
    }
  }

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Search documentation"
          onKeyDown={handleKeyDown}
        >
          <motion.button
            type="button"
            aria-label="Close search"
            onClick={closeMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.14 }}
            className="fixed inset-0 bg-zinc-950/75 backdrop-blur-xs"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: -8 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: -6 }
            }
            transition={
              prefersReducedMotion ? { duration: 0.1 } : SPRINGS.snappy
            }
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100"
          >
            <div className="flex items-center gap-3 border-b border-zinc-800 px-4">
              <Search
                className="h-4 w-4 shrink-0 text-zinc-500"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search guides and components..."
                aria-label="Search guides and components"
                className="h-12 w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-zinc-500">
                  No results found for &quot;{query}&quot;.
                </div>
              ) : (
                <div className="space-y-3">
                  {grouped.map((group) => (
                    <div key={group.title} className="space-y-1">
                      <p className="px-2.5 pt-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                        {group.title}
                      </p>
                      <ul role="listbox" className="space-y-0.5">
                        {group.items.map((item) => {
                          runningIndex += 1;
                          const itemIndex = runningIndex;
                          const isSelected = itemIndex === clampedIndex;

                          return (
                            <li key={item.href} role="option" aria-selected={isSelected}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(itemIndex)}
                                onClick={() => selectEntry(item)}
                                className={cn(
                                  "flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer focus-visible:outline-none",
                                  isSelected
                                    ? "bg-zinc-900 text-zinc-100"
                                    : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100"
                                )}
                              >
                                <div className="flex min-w-0 items-start gap-2.5">
                                  {item.group === "Components" ? (
                                    <Sparkles
                                      className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <FileText
                                      className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                      <span className="truncate text-sm font-medium text-zinc-100">
                                        {item.title}
                                      </span>
                                      {item.category ? (
                                        <span className="rounded border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                                          {item.category}
                                        </span>
                                      ) : null}
                                    </div>
                                    <p className="truncate text-xs text-zinc-500">
                                      {item.description}
                                    </p>
                                  </div>
                                </div>

                                <ArrowRight
                                  className={cn(
                                    "h-3.5 w-3.5 shrink-0 transition-opacity",
                                    isSelected
                                      ? "text-zinc-300 opacity-100"
                                      : "opacity-0"
                                  )}
                                  aria-hidden="true"
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-800 bg-zinc-900/40 px-4 py-2 font-mono text-[11px] text-zinc-500">
              <span>↑↓ navigate · ↵ open</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
