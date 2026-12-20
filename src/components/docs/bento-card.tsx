"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { BentoPreview } from "@/components/docs/bento-previews";
import type { ComponentCategory } from "@/content/components";
import { cn } from "@/lib/utils";
import { SPRINGS } from "@/registry/lib/springs";

const GOLD_GLOW =
  "radial-gradient(420px circle at 50% 42%, rgba(212, 175, 55, 0.12), transparent 72%)";
const COBALT_GLOW =
  "radial-gradient(420px circle at 50% 42%, rgba(59, 130, 246, 0.14), transparent 72%)";

export interface BentoCardItem {
  slug: string;
  title: string;
  description: string;
  category: ComponentCategory;
}

export interface BentoCardProps {
  item: BentoCardItem;
  index: number;
  isActive: boolean;
  isDimmed: boolean;
  reducedMotion: boolean;
  onActivate: (slug: string) => void;
  onDeactivate: (slug: string) => void;
  headingAs?: "h2" | "h3";
  className?: string;
}

export function BentoCard({
  item,
  index,
  isActive,
  isDimmed,
  reducedMotion,
  onActivate,
  onDeactivate,
  headingAs: Heading = "h2",
  className,
}: BentoCardProps) {
  const glowBackground = index % 2 === 0 ? GOLD_GLOW : COBALT_GLOW;
  const isLive = isActive && !reducedMotion;

  return (
    <motion.div
      whileTap={reducedMotion ? undefined : { scaleX: 1.015, scaleY: 0.985 }}
      transition={reducedMotion ? { duration: 0.08 } : SPRINGS.snappy}
      className={cn(
        "relative transition-opacity duration-300",
        isDimmed && "opacity-55",
        className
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
            <Heading className="truncate text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
              {item.title}
            </Heading>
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
