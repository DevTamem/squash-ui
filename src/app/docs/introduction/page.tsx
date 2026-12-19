import type { Metadata } from "next";
import Link from "next/link";

import { DocsPager } from "@/components/docs/docs-pager";
import { SITE_WASH_COLORS } from "@/lib/site";
import { WashText } from "@/registry/components/wash-text";

export const metadata: Metadata = {
  title: "Introduction",
  description:
    "Overview of Squash UI: copy-paste React components with volume-preserving squash-and-stretch spring physics.",
};

export default function IntroductionPage() {
  return (
    <article className="space-y-10">
      <header className="space-y-3 border-b border-zinc-800 pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          Getting Started
        </p>
        <WashText
          as="h1"
          trigger="mount"
          colors={SITE_WASH_COLORS}
          duration={1.1}
          className="text-3xl font-semibold tracking-tight text-zinc-100"
        >
          Introduction
        </WashText>
        <p className="text-base leading-relaxed text-zinc-400">
          <strong className="font-medium text-zinc-200">Squash UI</strong> is a
          collection of copy-paste React components with playful, physics-based
          animations built on Motion and Tailwind CSS.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Why squash-and-stretch physics?
        </h2>
        <p className="text-sm leading-7 text-zinc-400">
          Traditional animation principles treat objects as physical mass rather
          than rigid rectangles. When you press a button in{" "}
          <span className="font-medium text-zinc-200">Squash UI</span>, it
          compresses vertically while expanding horizontally along a bottom
          anchor (<code className="font-mono text-zinc-200">origin-bottom</code>
          ), preserving perceived volume and rebounding with tuned spring
          physics.
        </p>
        <p className="text-sm leading-7 text-zinc-400">
          Motion carries the personality—letting the visual design stay calm,
          monochrome, and adaptable to any product surface.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Built to pair with Tailwind CSS &amp; shadcn/ui
        </h2>
        <p className="text-sm leading-7 text-zinc-400">
          Every primitive lives as a self-contained source file you copy
          directly into your codebase. Components follow the same conventions
          used in Tailwind and shadcn/ui ecosystems:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-400">
          <li>
            Uses the standard{" "}
            <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
              cn()
            </code>{" "}
            class-merging helper with{" "}
            <code className="font-mono text-xs text-zinc-200">clsx</code> and{" "}
            <code className="font-mono text-xs text-zinc-200">
              tailwind-merge
            </code>
            .
          </li>
          <li>
            Styled with a restrained monochrome{" "}
            <code className="font-mono text-xs text-zinc-200">zinc</code>{" "}
            palette and full{" "}
            <code className="font-mono text-xs text-zinc-200">dark:</code>{" "}
            support—easy to restyle with your own tokens.
          </li>
          <li>
            Zero runtime lock-in: own the source, adjust spring stiffness, or
            swap Tailwind utilities directly.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Next steps
        </h2>
        <p className="text-sm leading-7 text-zinc-400">
          Head to{" "}
          <Link
            href="/docs/installation"
            className="font-medium text-zinc-100 underline decoration-zinc-700 underline-offset-4 transition-colors hover:decoration-zinc-400"
          >
            Installation
          </Link>{" "}
          to add the core utilities and spring presets, or explore{" "}
          <Link
            href="/docs/components/squash-button"
            className="font-medium text-zinc-100 underline decoration-zinc-700 underline-offset-4 transition-colors hover:decoration-zinc-400"
          >
            SquashButton
          </Link>{" "}
          in the interactive playground.
        </p>
      </section>

      <DocsPager href="/docs/introduction" />
    </article>
  );
}
