import type { Metadata } from "next";

import { CodeBlock } from "@/components/docs/code-block";
import { DocsPager } from "@/components/docs/docs-pager";
import { InstallTabs } from "@/components/docs/install-tabs";
import { readSourceFile } from "@/lib/registry";
import { SITE_NAME, SITE_URL, SITE_WASH_COLORS } from "@/lib/site";
import { WashText } from "@/registry/components/wash-text";

export const metadata: Metadata = {
  title: "Installation",
  description: `Install ${SITE_NAME} components via the shadcn CLI or copy core utility and spring preset files manually.`,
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
        <WashText
          as="h1"
          trigger="mount"
          colors={SITE_WASH_COLORS}
          duration={1.1}
          className="text-3xl font-semibold tracking-tight text-zinc-100"
        >
          Installation
        </WashText>
        <p className="text-base leading-relaxed text-zinc-400">
          Add <span className="font-medium text-zinc-200">{SITE_NAME}</span>{" "}
          components directly with the shadcn CLI or copy the self-contained
          source files manually into any React + Tailwind CSS project.
        </p>
      </header>

      <InstallTabs
        cliNode={
          <div className="space-y-6">
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
                1. Add shared spring presets
              </h2>
              <p className="text-sm leading-7 text-zinc-400">
                Install the shared{" "}
                <code className="font-mono text-xs text-zinc-200">springs</code>{" "}
                preset file first (or let component installs reference it):
              </p>
              <CodeBlock
                code={`npx shadcn@latest add ${SITE_URL}/r/springs.json`}
                lang="bash"
                filename="Terminal"
              />
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
                2. Add any component
              </h2>
              <p className="text-sm leading-7 text-zinc-400">
                Point{" "}
                <code className="font-mono text-xs text-zinc-200">
                  shadcn@latest add
                </code>{" "}
                at any component registry manifest:
              </p>
              <CodeBlock
                code={`npx shadcn@latest add ${SITE_URL}/r/squash-button.json`}
                lang="bash"
                filename="Terminal"
              />
            </section>
          </div>
        }
        manualNode={
          <div className="space-y-10">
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
                <code className="font-mono text-xs text-zinc-200">clsx</code>{" "}
                and{" "}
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
                <code className="font-mono text-xs text-zinc-200">cn()</code>{" "}
                helper, create{" "}
                <code className="font-mono text-xs text-zinc-200">
                  src/lib/utils.ts
                </code>
                .
              </p>
              <CodeBlock
                code={utilsSource}
                lang="ts"
                filename="src/lib/utils.ts"
              />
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
                <code className="font-mono text-xs text-zinc-200">playful</code>
                , and{" "}
                <code className="font-mono text-xs text-zinc-200">bouncy</code>{" "}
                feel presets.
              </p>
              <CodeBlock
                code={springsSource}
                lang="ts"
                filename="src/registry/lib/springs.ts"
              />
            </section>
          </div>
        }
      />

      <DocsPager href="/docs/installation" />
    </article>
  );
}
