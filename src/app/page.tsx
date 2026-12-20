import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Footer } from "@/components/docs/footer";
import { Header } from "@/components/docs/header";
import { FadeIn } from "@/components/landing/fade-in";
import { HeroActions } from "@/components/landing/hero-actions";
import {
  LandingPlayground,
  type FeaturedBentoItem,
} from "@/components/landing/playground";
import { LandingScrollPortal } from "@/components/landing/scroll-portal-showcase";
import { WashHeading } from "@/components/landing/wash-heading";
import { getComponentBySlug } from "@/content/components";
import { GITHUB_URL, SITE_NAME, SITE_WASH_COLORS } from "@/lib/site";
import { BouncyText } from "@/registry/components/bouncy-text";
import { ReactiveDotGrid } from "@/registry/components/reactive-dot-grid";

const FEATURED_BENTO_SLUGS: ReadonlyArray<{ slug: string; wide: boolean }> = [
  { slug: "chroma-wall", wide: true },
  { slug: "morph-text", wide: false },
  { slug: "blob-loader", wide: false },
  { slug: "elastic-grid", wide: true },
  { slug: "velocity-text", wide: true },
  { slug: "peel-text", wide: false },
];

const FEATURED_BENTO_ITEMS: FeaturedBentoItem[] = FEATURED_BENTO_SLUGS.flatMap(
  ({ slug, wide }) => {
    const doc = getComponentBySlug(slug);
    if (!doc) return [];
    return [
      {
        slug: doc.slug,
        title: doc.title,
        description: doc.description,
        category: doc.category,
        wide,
      },
    ];
  }
);

const PHILOSOPHY_ITEMS = [
  {
    number: "01",
    title: "Squash & Stretch",
    description:
      "Volume-preserving scale transforms anchored at origin-bottom give clicks real weight—replacing lifeless linear opacity fades.",
  },
  {
    number: "02",
    title: "Anticipation",
    description:
      "A brief opposite pullback before motion telegraphs direction and intent, so state transitions feel physical rather than teleported.",
  },
  {
    number: "03",
    title: "Overshoot & Settle",
    description:
      "Tuned spring physics (snappy, playful, bouncy) react exclusively to user intent and stay completely calm at rest—zero idle wobble.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-950 text-zinc-100">
      <Header showSearch={false} />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <ReactiveDotGrid className="-z-10" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"
          />
          <div className="relative z-0 mx-auto flex max-w-4xl flex-col items-center px-4 pt-20 pb-14 text-center sm:px-6 sm:pt-28 sm:pb-16">
            <BouncyText
              as="h1"
              text={SITE_NAME}
              entrance="drop"
              interactive
              delay={0}
              feel="playful"
              washColors={SITE_WASH_COLORS}
              className="justify-center text-5xl font-semibold tracking-tight text-zinc-100 sm:text-7xl"
            />

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Copy-paste React components with playful, physics-based motion—built
              to rescue interfaces from looking flat and generically vibe-coded.
            </p>

            <div className="mt-10">
              <HeroActions />
            </div>
          </div>
        </section>

        {/* Full-bleed ScrollPortal Showcase */}
        <LandingScrollPortal />

        {/* Featured Hover-to-Wake Bento Grid */}
        <LandingPlayground items={FEATURED_BENTO_ITEMS} />

        {/* Philosophy */}
        <section
          aria-labelledby="philosophy-heading"
          className="border-t border-zinc-800/80"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <FadeIn delay={0}>
              <div className="mb-12 max-w-2xl space-y-2">
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Why {SITE_NAME}
                </p>
                <WashHeading
                  as="h2"
                  id="philosophy-heading"
                  colors={SITE_WASH_COLORS}
                  duration={3}
                  className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
                >
                  Real animation principles, not generic ease-in-out
                </WashHeading>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {PHILOSOPHY_ITEMS.map((item, index) => (
                <FadeIn
                  key={item.title}
                  delay={0.06 * (index + 1)}
                  className="h-full"
                >
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                    <span className="font-mono text-xs text-zinc-500">
                      {item.number}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-zinc-100">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className="border-t border-zinc-800/80">
          <FadeIn delay={0.05}>
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6">
              <div className="space-y-1">
                <WashHeading
                  as="h2"
                  colors={SITE_WASH_COLORS}
                  duration={3}
                  className="text-xl font-semibold tracking-tight text-zinc-100"
                >
                  Copy directly or install via shadcn CLI
                </WashHeading>
                <p className="text-sm text-zinc-400">
                  Zero lock-in. Monochrome zinc components you own in your own
                  codebase.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/docs/installation"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100 px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                >
                  <span>Installation Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 px-4 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-700 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                >
                  Star on GitHub
                </a>
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      <FadeIn y={10} duration={0.5}>
        <Footer />
      </FadeIn>
    </div>
  );
}
