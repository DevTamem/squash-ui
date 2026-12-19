import type { Metadata } from "next";

import { CodeBlock } from "@/components/docs/code-block";
import { DocsPager } from "@/components/docs/docs-pager";
import { SITE_WASH_COLORS } from "@/lib/site";
import { WashText } from "@/registry/components/wash-text";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "Reduced-motion compliance, keyboard focus rings, and disabled-state handling in Squash UI.",
};

const REDUCED_MOTION_SNIPPET = `const prefersReducedMotion = useReducedMotion();
const disableMotion = Boolean(disabled || prefersReducedMotion);

<motion.button
  whileHover={disableMotion ? undefined : transforms.hover}
  whileTap={disableMotion ? undefined : transforms.tap}
  transition={prefersReducedMotion ? { duration: 0.1 } : SPRINGS[feel]}
/>`;

export default function AccessibilityPage() {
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
          Accessibility
        </WashText>
        <p className="text-base leading-relaxed text-zinc-400">
          Playful motion should never come at the expense of comfort, keyboard
          navigation, or assistive technology support.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Reduced motion by default
        </h2>
        <p className="text-sm leading-7 text-zinc-400">
          Every animated component in{" "}
          <span className="font-medium text-zinc-200">Squash UI</span> reads the
          user&apos;s system preference with{" "}
          <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            useReducedMotion()
          </code>{" "}
          from{" "}
          <code className="font-mono text-xs text-zinc-200">motion/react</code>.
          When{" "}
          <code className="font-mono text-xs text-zinc-200">
            prefers-reduced-motion: reduce
          </code>{" "}
          is enabled, spring scale and translate transforms are disabled and
          transitions fall back to a minimal{" "}
          <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            {"{ duration: 0.1 }"}
          </code>{" "}
          timing.
        </p>
        <CodeBlock
          code={REDUCED_MOTION_SNIPPET}
          lang="tsx"
          filename="Reduced-motion pattern"
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Keyboard focus rings
        </h2>
        <p className="text-sm leading-7 text-zinc-400">
          Interactive primitives use{" "}
          <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            focus-visible:ring-2
          </code>{" "}
          with contrasting ring offsets across light and dark surfaces, ensuring
          keyboard users always see a crisp focus indicator without triggering
          outline flicker on mouse clicks.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Disabled state handling
        </h2>
        <p className="text-sm leading-7 text-zinc-400">
          When{" "}
          <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            disabled
          </code>{" "}
          is true, components apply{" "}
          <code className="font-mono text-xs text-zinc-200">
            disabled:pointer-events-none disabled:opacity-50
          </code>{" "}
          and explicitly suppress{" "}
          <code className="font-mono text-xs text-zinc-200">whileHover</code>{" "}
          and{" "}
          <code className="font-mono text-xs text-zinc-200">whileTap</code> so
          non-interactive controls never spring or squash under the pointer.
        </p>
      </section>

      <DocsPager href="/docs/accessibility" />
    </article>
  );
}
