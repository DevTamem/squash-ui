"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { cn } from "@/lib/utils";
import { ScrollPortal } from "@/registry/components/scroll-portal";

const RADIUS_OPTIONS = [0, 20, 32] as const;
const INSET_X_OPTIONS = [6, 10, 16] as const;

export function ScrollPortalDemo() {
  const feel = usePreviewFeel();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const [initialRadius, setInitialRadius] = React.useState<number>(20);
  const [initialInsetX, setInitialInsetX] = React.useState<number>(10);

  return (
    <div className="flex w-full flex-col gap-4">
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

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            initialRadius
          </span>
          <div className="inline-flex items-center gap-1">
            {RADIUS_OPTIONS.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={initialRadius === value}
                onClick={() => setInitialRadius(value)}
                className={cn(
                  "inline-flex h-7 items-center rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                  initialRadius === value
                    ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                )}
              >
                {value}px
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            initialInsetX
          </span>
          <div className="inline-flex items-center gap-1">
            {INSET_X_OPTIONS.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={initialInsetX === value}
                onClick={() => setInitialInsetX(value)}
                className={cn(
                  "inline-flex h-7 items-center rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                  initialInsetX === value
                    ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-zinc-300 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                )}
              >
                {value}%
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
