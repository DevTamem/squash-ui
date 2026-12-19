import type { Metadata } from "next";

import { CodeBlock } from "@/components/docs/code-block";
import { DocsPager } from "@/components/docs/docs-pager";
import { readSourceFile } from "@/lib/registry";

export const metadata: Metadata = {
  title: "Installation",
  description:
    "Install dependencies and add the core utility and spring preset files for Squash UI.",
};

export default function InstallationPage() {
  const utilsSource = readSourceFile("src/lib/utils.ts");
  const springsSource = readSourceFile("src/registry/lib/springs.ts");

  return (
    <article className="space-y-10">
      <header className="space-y-3 border-b border-zinc-800 pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          Getting Started
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
          Installation
        </h1>
        <p className="text-base leading-relaxed text-zinc-400">
          Set up <span className="font-medium text-zinc-200">Squash UI</span>{" "}
          manually in any React + Tailwind CSS project.
        </p>
      </header>

      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 font-mono text-xs text-zinc-300">
            1
          </span>
          <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
            Install dependencies
          </h2>
        </div>
        <p className="text-sm leading-7 text-zinc-400">
          Install Motion for spring physics along with{" "}
          <code className="font-mono text-xs text-zinc-200">clsx</code> and{" "}
          <code className="font-mono text-xs text-zinc-200">
            tailwind-merge
          </code>{" "}
          for class composition.
        </p>
        <CodeBlock
          code="npm install motion clsx tailwind-merge"
          lang="bash"
          filename="Terminal"
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 font-mono text-xs text-zinc-300">
            2
          </span>
          <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
            Add the class-name utility
          </h2>
        </div>
        <p className="text-sm leading-7 text-zinc-400">
          If your project does not already define a{" "}
          <code className="font-mono text-xs text-zinc-200">cn()</code> helper,
          create{" "}
          <code className="font-mono text-xs text-zinc-200">
            src/lib/utils.ts
          </code>
          .
        </p>
        <CodeBlock code={utilsSource} lang="ts" filename="src/lib/utils.ts" />
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 font-mono text-xs text-zinc-300">
            3
          </span>
          <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
            Add shared spring presets
          </h2>
        </div>
        <p className="text-sm leading-7 text-zinc-400">
          Copy{" "}
          <code className="font-mono text-xs text-zinc-200">
            src/registry/lib/springs.ts
          </code>{" "}
          so every component shares the same{" "}
          <code className="font-mono text-xs text-zinc-200">snappy</code>,{" "}
          <code className="font-mono text-xs text-zinc-200">playful</code>, and{" "}
          <code className="font-mono text-xs text-zinc-200">bouncy</code> feel
          presets.
        </p>
        <CodeBlock
          code={springsSource}
          lang="ts"
          filename="src/registry/lib/springs.ts"
        />
      </section>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 text-sm leading-relaxed text-zinc-400">
        <p className="font-medium text-zinc-200">Registry CLI coming soon</p>
        <p className="mt-1">
          One-command installs powered by registry JSON manifests are planned
          for an upcoming release. Until then, copy each component directly from
          its documentation page.
        </p>
      </div>

      <DocsPager href="/docs/installation" />
    </article>
  );
}
