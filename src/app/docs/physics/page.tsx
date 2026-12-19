import type { Metadata } from "next";

import { CodeBlock } from "@/components/docs/code-block";
import { DocsPager } from "@/components/docs/docs-pager";
import { SITE_WASH_COLORS } from "@/lib/site";
import { WashText } from "@/registry/components/wash-text";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export const metadata: Metadata = {
  title: "Physics & Feel",
  description:
    "How Squash UI spring presets (snappy, playful, bouncy) shape tactile motion.",
};

interface SpringParams {
  stiffness?: number;
  damping?: number;
  mass?: number;
}

const PRESET_DESCRIPTIONS: Record<SpringFeel, string> = {
  snappy:
    "Crisp, minimal overshoot. Best for high-frequency productivity controls, toolbars, and navigation drawers.",
  playful:
    "Balanced elasticity with noticeable squash-and-stretch rebound. The default feel across Squash UI.",
  bouncy:
    "Expressive low-damping spring with deeper compression and lively settle. Ideal for hero actions and celebratory triggers.",
};

const FEEL_ORDER: SpringFeel[] = ["snappy", "playful", "bouncy"];

const USAGE_SNIPPET = `import { SquashButton } from "@/registry/components/squash-button";

export function Actions() {
  return (
    <div className="flex gap-3">
      <SquashButton feel="snappy">Save</SquashButton>
      <SquashButton feel="playful">Publish</SquashButton>
      <SquashButton feel="bouncy">Launch</SquashButton>
    </div>
  );
}`;

export default function PhysicsPage() {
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
          Physics &amp; Feel
        </WashText>
        <p className="text-base leading-relaxed text-zinc-400">
          Every interactive component in{" "}
          <span className="font-medium text-zinc-200">Squash UI</span> accepts a{" "}
          <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            feel
          </code>{" "}
          prop backed by three shared spring presets in{" "}
          <code className="font-mono text-xs text-zinc-200">
            src/registry/lib/springs.ts
          </code>
          .
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Spring Presets
        </h2>
        <div className="overflow-x-auto rounded-xl border border-zinc-800">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/50 text-xs font-medium uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-3">Preset</th>
                <th className="px-4 py-3">Stiffness</th>
                <th className="px-4 py-3">Damping</th>
                <th className="px-4 py-3">Mass</th>
                <th className="px-4 py-3">Character</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {FEEL_ORDER.map((feel) => {
                const spring = SPRINGS[feel] as SpringParams;
                return (
                  <tr key={feel} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-medium text-zinc-100">
                      {feel}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-zinc-300">
                      {spring.stiffness}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-zinc-300">
                      {spring.damping}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-zinc-300">
                      {spring.mass}
                    </td>
                    <td className="min-w-[240px] px-4 py-3 text-sm leading-relaxed text-zinc-400">
                      {PRESET_DESCRIPTIONS[feel]}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Passing the feel prop
        </h2>
        <p className="text-sm leading-7 text-zinc-400">
          Switch between presets per component without hand-tuning spring
          numbers. When omitted, components default to{" "}
          <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            &quot;playful&quot;
          </code>
          .
        </p>
        <CodeBlock code={USAGE_SNIPPET} lang="tsx" filename="example.tsx" />
      </section>

      <DocsPager href="/docs/physics" />
    </article>
  );
}
