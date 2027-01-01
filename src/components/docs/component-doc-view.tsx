import Link from "next/link";
import { notFound } from "next/navigation";
import * as React from "react";
import { ArrowLeft } from "lucide-react";

import { AnticipationToggleDemo } from "@/components/demos/anticipation-toggle-demo";
import { BlobLoaderDemo } from "@/components/demos/blob-loader-demo";
import { BouncyTextDemo } from "@/components/demos/bouncy-text-demo";
import { ChaseTextDemo } from "@/components/demos/chase-text-demo";
import { ChromaWallDemo } from "@/components/demos/chroma-wall-demo";
import { DepthTextDemo } from "@/components/demos/depth-text-demo";
import { DominoTextDemo } from "@/components/demos/domino-text-demo";
import { DotMenuDemo } from "@/components/demos/dot-menu-demo";
import { DropBadgeDemo } from "@/components/demos/drop-badge-demo";
import { ElasticGridDemo } from "@/components/demos/elastic-grid-demo";
import { FocalStackDemo } from "@/components/demos/focal-stack-demo";
import { HoldButtonDemo } from "@/components/demos/hold-button-demo";
import { HopTabsDemo } from "@/components/demos/hop-tabs-demo";
import { InvertWallsDemo } from "@/components/demos/invert-walls-demo";
import { MorphStepperDemo } from "@/components/demos/morph-stepper-demo";
import { MorphTextDemo } from "@/components/demos/morph-text-demo";
import { PeelTextDemo } from "@/components/demos/peel-text-demo";
import { PopCopyButtonDemo } from "@/components/demos/pop-copy-button-demo";
import { ReactiveDotGridDemo } from "@/components/demos/reactive-dot-grid-demo";
import { ScrollPortalDemo } from "@/components/demos/scroll-portal-demo";
import { ScrollRibbonDemo } from "@/components/demos/scroll-ribbon-demo";
import { ShiftCardDemo } from "@/components/demos/shift-card-demo";
import { SquashButtonDemo } from "@/components/demos/squash-button-demo";
import { SquashSwapDemo } from "@/components/demos/squash-swap-demo";
import { TiltCardDemo } from "@/components/demos/tilt-card-demo";
import { VelocityTextDemo } from "@/components/demos/velocity-text-demo";
import { WarpGridDemo } from "@/components/demos/warp-grid-demo";
import { WashTextDemo } from "@/components/demos/wash-text-demo";
import { WaveOutButtonDemo } from "@/components/demos/wave-out-button-demo";
import { WipeMenuDemo } from "@/components/demos/wipe-menu-demo";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/component-preview";
import { DocsPager } from "@/components/docs/docs-pager";
import { InstallTabs } from "@/components/docs/install-tabs";
import { PropsTable } from "@/components/docs/props-table";
import { getComponentBySlug } from "@/content/components";
import { readSourceFile } from "@/lib/registry";

const DEMO_REGISTRY: Record<string, React.ComponentType> = {
  "squash-button": SquashButtonDemo,
  "hop-tabs": HopTabsDemo,
  "anticipation-toggle": AnticipationToggleDemo,
  "drop-badge": DropBadgeDemo,
  "blob-loader": BlobLoaderDemo,
  "scroll-portal": ScrollPortalDemo,
  "scroll-ribbon": ScrollRibbonDemo,
  "invert-walls": InvertWallsDemo,
  "chroma-wall": ChromaWallDemo,
  "shift-card": ShiftCardDemo,
  "hold-button": HoldButtonDemo,
  "bouncy-text": BouncyTextDemo,
  "tilt-card": TiltCardDemo,
  "pop-copy-button": PopCopyButtonDemo,
  "wave-out-button": WaveOutButtonDemo,
  "wash-text": WashTextDemo,
  "squash-swap": SquashSwapDemo,
  "chase-text": ChaseTextDemo,
  "morph-text": MorphTextDemo,
  "velocity-text": VelocityTextDemo,
  "peel-text": PeelTextDemo,
  "domino-text": DominoTextDemo,
  "depth-text": DepthTextDemo,
  "dot-menu": DotMenuDemo,
  "wipe-menu": WipeMenuDemo,
  "morph-stepper": MorphStepperDemo,
  "reactive-dot-grid": ReactiveDotGridDemo,
  "elastic-grid": ElasticGridDemo,
  "warp-grid": WarpGridDemo,
  "focal-stack": FocalStackDemo,
};

export function ComponentDocSkeleton() {
  return (
    <article
      className="space-y-12"
      aria-busy="true"
      aria-label="Loading component preview"
    >
      <header className="space-y-3 border-b border-zinc-800 pb-8">
        <div className="h-4 w-44 rounded bg-zinc-900" />
        <div className="h-3.5 w-32 rounded bg-zinc-900" />
        <div className="h-9 w-56 rounded-md bg-zinc-900" />
        <div className="h-5 w-full max-w-lg rounded bg-zinc-900" />
      </header>

      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
        <div className="h-12 border-b border-zinc-800 bg-zinc-900/40" />
        <div className="bg-grid min-h-[360px] w-full bg-zinc-950 sm:min-h-[400px]" />
        <div className="h-36 border-t border-zinc-800 bg-zinc-900/40" />
      </div>

      <div className="space-y-3">
        <div className="h-7 w-44 rounded bg-zinc-900" />
        <div className="h-24 w-full rounded-xl border border-zinc-800 bg-zinc-900/40" />
      </div>
    </article>
  );
}

export async function ComponentDocView({
  params,
  showBackLink = false,
}: {
  params: Promise<{ slug: string }>;
  showBackLink?: boolean;
}) {
  const { slug } = await params;
  const component = getComponentBySlug(slug);

  if (!component) {
    notFound();
  }

  const MainDemo = DEMO_REGISTRY[component.slug];
  const componentSource = readSourceFile(component.filePath);

  return (
    <article className="space-y-12">
      <header className="space-y-4 border-b border-zinc-800 pb-8">
        {showBackLink ? (
          <div>
            <Link
              href="/components"
              className="group inline-flex items-center gap-1.5 rounded-sm text-sm text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100"
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
              />
              <span>Browse more Components</span>
            </Link>
          </div>
        ) : null}

        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            Components · {component.category}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            {component.title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
            {component.description}
          </p>
        </div>
      </header>

      <section aria-label="Interactive preview and settings">
        <ComponentPreview
          codeNode={
            <CodeBlock
              code={componentSource}
              lang="tsx"
              filename={component.filePath}
              agentPrompt={component.agentPrompt}
            />
          }
        >
          {MainDemo ? <MainDemo /> : null}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Installation
        </h2>

        <InstallTabs
          cliNode={
            <div className="space-y-3">
              <CodeBlock
                code={`npx shadcn@latest add @squash/${component.slug}`}
                lang="bash"
                filename="Terminal"
              />
              {component.registryDependencies.includes("springs") ? (
                <p className="text-xs leading-relaxed text-zinc-500">
                  Automatically installs{" "}
                  <code className="font-mono text-zinc-300">lib/springs.ts</code>{" "}
                  (
                  <code className="font-mono text-zinc-300">
                    @squash/springs
                  </code>
                  ) and required npm dependencies.
                </p>
              ) : null}
            </div>
          }
          manualNode={
            <div className="space-y-4">
              <div className="space-y-3">
                <p className="text-sm leading-7 text-zinc-400">
                  1. Install the required dependencies:
                </p>
                <CodeBlock
                  code={`npm install ${component.dependencies.join(" ")}`}
                  lang="bash"
                  filename="Terminal"
                />
              </div>

              <p className="text-sm leading-7 text-zinc-400">
                2. Make sure you have{" "}
                <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                  src/lib/utils.ts
                </code>
                {component.registryDependencies.includes("springs") ? (
                  <>
                    {" "}
                    and{" "}
                    <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                      src/registry/lib/springs.ts
                    </code>
                  </>
                ) : null}{" "}
                from the{" "}
                <Link
                  href="/docs/installation"
                  className="font-medium text-zinc-100 underline decoration-zinc-700 underline-offset-4 transition-colors hover:decoration-zinc-400"
                >
                  Installation guide
                </Link>
                .
              </p>

              <p className="text-sm leading-7 text-zinc-400">
                3. Copy the component source from the{" "}
                <strong className="font-medium text-zinc-200">Code</strong> tab
                above into{" "}
                <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                  {component.filePath}
                </code>
                .
              </p>
            </div>
          }
        />
      </section>

      {component.usage ? (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
            Usage
          </h2>
          <CodeBlock
            code={component.usage}
            lang="tsx"
            filename={`${component.slug}-usage.tsx`}
          />
        </section>
      ) : null}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Props
        </h2>
        <PropsTable props={component.props} />
      </section>

      <DocsPager href={`/components/${component.slug}`} />
    </article>
  );
}
