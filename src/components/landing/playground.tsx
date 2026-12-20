"use client";

import * as React from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { BentoCard, type BentoCardItem } from "@/components/docs/bento-card";
import { FadeIn } from "@/components/landing/fade-in";
import { WashHeading } from "@/components/landing/wash-heading";
import { SITE_WASH_COLORS } from "@/lib/site";

export interface FeaturedBentoItem extends BentoCardItem {
  wide: boolean;
}

export interface LandingPlaygroundProps {
  items: FeaturedBentoItem[];
}

export function LandingPlayground({ items }: LandingPlaygroundProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeSlug, setActiveSlug] = React.useState<string | null>(null);

  const handleActivate = React.useCallback((slug: string) => {
    setActiveSlug(slug);
  }, []);

  const handleDeactivate = React.useCallback((slug: string) => {
    setActiveSlug((prev) => (prev === slug ? null : prev));
  }, []);

  return (
    <section
      aria-labelledby="playground-heading"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <FadeIn delay={0}>
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Featured Components
            </p>
            <WashHeading
              as="h2"
              id="playground-heading"
              colors={SITE_WASH_COLORS}
              duration={3}
              className="text-2xl font-semibold tracking-tight text-zinc-100"
            >
              Hover to wake the physics
            </WashHeading>
          </div>

          <Link
            href="/components"
            className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            <span>Explore all components</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </Link>
        </div>
      </FadeIn>

      <FadeIn delay={0.08}>
        <div
          onMouseLeave={() => setActiveSlug(null)}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item, index) => {
            const isActive = activeSlug === item.slug;
            const isDimmed =
              !prefersReducedMotion && activeSlug !== null && !isActive;

            return (
              <BentoCard
                key={item.slug}
                item={item}
                index={index}
                isActive={isActive}
                isDimmed={isDimmed}
                reducedMotion={prefersReducedMotion}
                onActivate={handleActivate}
                onDeactivate={handleDeactivate}
                headingAs="h3"
                className={item.wide ? "lg:col-span-2" : "lg:col-span-1"}
              />
            );
          })}
        </div>
      </FadeIn>
    </section>
  );
}
