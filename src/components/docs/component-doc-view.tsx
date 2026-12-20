import Link from "next/link";
import { notFound } from "next/navigation";
import * as React from "react";
import { ArrowLeft } from "lucide-react";

import { AnticipationToggleDemo } from "@/components/demos/anticipation-toggle-demo";
import { AnticipationToggleSizesDemo } from "@/components/demos/anticipation-toggle-sizes-demo";
import { BlobLoaderDemo } from "@/components/demos/blob-loader-demo";
import { BlobLoaderVariantsDemo } from "@/components/demos/blob-loader-variants-demo";
import { BouncyTextDemo } from "@/components/demos/bouncy-text-demo";
import { BouncyTextVariantsDemo } from "@/components/demos/bouncy-text-variants-demo";
import { ChaseTextDemo } from "@/components/demos/chase-text-demo";
import { ChaseTextVariantsDemo } from "@/components/demos/chase-text-variants-demo";
import { ChromaWallDemo } from "@/components/demos/chroma-wall-demo";
import { ChromaWallVariantsDemo } from "@/components/demos/chroma-wall-variants-demo";
import { DotMenuDemo } from "@/components/demos/dot-menu-demo";
import { DotMenuVariantsDemo } from "@/components/demos/dot-menu-variants-demo";
import { DropBadgeDemo } from "@/components/demos/drop-badge-demo";
import { DropBadgeVariantsDemo } from "@/components/demos/drop-badge-variants-demo";
import { ElasticGridDemo } from "@/components/demos/elastic-grid-demo";
import { ElasticGridVariantsDemo } from "@/components/demos/elastic-grid-variants-demo";
import { HoldButtonDemo } from "@/components/demos/hold-button-demo";
import { HoldButtonVariantsDemo } from "@/components/demos/hold-button-variants-demo";
import { HopTabsDemo } from "@/components/demos/hop-tabs-demo";
import { HopTabsSizesDemo } from "@/components/demos/hop-tabs-sizes-demo";
import { MorphStepperDemo } from "@/components/demos/morph-stepper-demo";
import { MorphStepperVariantsDemo } from "@/components/demos/morph-stepper-variants-demo";
import { MorphTextDemo } from "@/components/demos/morph-text-demo";
import { MorphTextVariantsDemo } from "@/components/demos/morph-text-variants-demo";
import { PeelTextDemo } from "@/components/demos/peel-text-demo";
import { PeelTextVariantsDemo } from "@/components/demos/peel-text-variants-demo";
import { PopCopyButtonDemo } from "@/components/demos/pop-copy-button-demo";
import { PopCopyButtonVariantsDemo } from "@/components/demos/pop-copy-button-variants-demo";
import { ReactiveDotGridDemo } from "@/components/demos/reactive-dot-grid-demo";
import { ReactiveDotGridVariantsDemo } from "@/components/demos/reactive-dot-grid-variants-demo";
import { ScrollPortalDemo } from "@/components/demos/scroll-portal-demo";
import { ScrollPortalVariantsDemo } from "@/components/demos/scroll-portal-variants-demo";
import { SquashButtonDemo } from "@/components/demos/squash-button-demo";
import { SquashButtonSizesDemo } from "@/components/demos/squash-button-sizes-demo";
import { SquashSwapDemo } from "@/components/demos/squash-swap-demo";
import { SquashSwapVariantsDemo } from "@/components/demos/squash-swap-variants-demo";
import { TiltCardDemo } from "@/components/demos/tilt-card-demo";
import { TiltCardVariantsDemo } from "@/components/demos/tilt-card-variants-demo";
import { VelocityTextDemo } from "@/components/demos/velocity-text-demo";
import { VelocityTextVariantsDemo } from "@/components/demos/velocity-text-variants-demo";
import { WarpGridDemo } from "@/components/demos/warp-grid-demo";
import { WarpGridVariantsDemo } from "@/components/demos/warp-grid-variants-demo";
import { WashTextDemo } from "@/components/demos/wash-text-demo";
import { WashTextVariantsDemo } from "@/components/demos/wash-text-variants-demo";
import { WipeMenuDemo } from "@/components/demos/wipe-menu-demo";
import { WipeMenuVariantsDemo } from "@/components/demos/wipe-menu-variants-demo";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/component-preview";
import { DocsPager } from "@/components/docs/docs-pager";
import { InstallTabs } from "@/components/docs/install-tabs";
import { PropsTable } from "@/components/docs/props-table";
import { getComponentBySlug } from "@/content/components";
import { readSourceFile } from "@/lib/registry";

interface DemoEntry {
  main: React.ComponentType;
  showFeelToggle?: boolean;
  example?: {
    component: React.ComponentType;
    filePath: string;
    filename: string;
    description: string;
  };
}

const DEMO_REGISTRY: Record<string, DemoEntry> = {
  "squash-button": {
    main: SquashButtonDemo,
    example: {
      component: SquashButtonSizesDemo,
      filePath: "src/components/demos/squash-button-sizes-demo.tsx",
      filename: "squash-button-sizes-demo.tsx",
      description:
        "Size presets (sm, md, lg) and the non-interactive disabled state.",
    },
  },
  "hop-tabs": {
    main: HopTabsDemo,
    example: {
      component: HopTabsSizesDemo,
      filePath: "src/components/demos/hop-tabs-sizes-demo.tsx",
      filename: "hop-tabs-sizes-demo.tsx",
      description:
        "Size presets (sm, md) and a tab bar with a disabled item skipped by keyboard navigation.",
    },
  },
  "anticipation-toggle": {
    main: AnticipationToggleDemo,
    example: {
      component: AnticipationToggleSizesDemo,
      filePath: "src/components/demos/anticipation-toggle-sizes-demo.tsx",
      filename: "anticipation-toggle-sizes-demo.tsx",
      description:
        "Explicitly sized sm, md, and lg switches alongside the disabled state.",
    },
  },
  "drop-badge": {
    main: DropBadgeDemo,
    example: {
      component: DropBadgeVariantsDemo,
      filePath: "src/components/demos/drop-badge-variants-demo.tsx",
      filename: "drop-badge-variants-demo.tsx",
      description:
        "Monochrome default, secondary, outline, and compact dot variants.",
    },
  },
  "blob-loader": {
    main: BlobLoaderDemo,
    example: {
      component: BlobLoaderVariantsDemo,
      filePath: "src/components/demos/blob-loader-variants-demo.tsx",
      filename: "blob-loader-variants-demo.tsx",
      description:
        "Dynamic single-string label driven by live fetch stages with minDuration and onComplete callback (omit contained for full-screen fixed preloading).",
    },
  },
  "scroll-portal": {
    main: ScrollPortalDemo,
    example: {
      component: ScrollPortalVariantsDemo,
      filePath: "src/components/demos/scroll-portal-variants-demo.tsx",
      filename: "scroll-portal-variants-demo.tsx",
      description:
        "Custom render-prop choreography reading the smoothed progress MotionValue inside a containerRef (omit containerRef for full-page window scroll).",
    },
  },
  "chroma-wall": {
    main: ChromaWallDemo,
    showFeelToggle: false,
    example: {
      component: ChromaWallVariantsDemo,
      filePath: "src/components/demos/chroma-wall-variants-demo.tsx",
      filename: "chroma-wall-variants-demo.tsx",
      description:
        "Compact 3-column interactive gallery with keyboard-accessible onImageClick callbacks and slower drift.",
    },
  },
  "hold-button": {
    main: HoldButtonDemo,
    example: {
      component: HoldButtonVariantsDemo,
      filePath: "src/components/demos/hold-button-variants-demo.tsx",
      filename: "hold-button-variants-demo.tsx",
      description:
        "Primary, secondary, shorter 600ms hold duration, and disabled states.",
    },
  },
  "bouncy-text": {
    main: BouncyTextDemo,
    example: {
      component: BouncyTextVariantsDemo,
      filePath: "src/components/demos/bouncy-text-variants-demo.tsx",
      filename: "bouncy-text-variants-demo.tsx",
      description:
        "Pop entrance choreography and a non-interactive static subtitle.",
    },
  },
  "tilt-card": {
    main: TiltCardDemo,
    example: {
      component: TiltCardVariantsDemo,
      filePath: "src/components/demos/tilt-card-variants-demo.tsx",
      filename: "tilt-card-variants-demo.tsx",
      description:
        "Side-by-side comparison of default feel tilt vs. clamped maxTilt with pressable disabled.",
    },
  },
  "pop-copy-button": {
    main: PopCopyButtonDemo,
    example: {
      component: PopCopyButtonVariantsDemo,
      filePath: "src/components/demos/pop-copy-button-variants-demo.tsx",
      filename: "pop-copy-button-variants-demo.tsx",
      description:
        "Primary, secondary, and ghost variants across small, medium, and large sizes.",
    },
  },
  "wash-text": {
    main: WashTextDemo,
    showFeelToggle: false,
    example: {
      component: WashTextVariantsDemo,
      filePath: "src/components/demos/wash-text-variants-demo.tsx",
      filename: "wash-text-variants-demo.tsx",
      description:
        "Custom multi-stop color palettes (Warm Sunset, Gold & Slate) and a slower monochrome sweep.",
    },
  },
  "squash-swap": {
    main: SquashSwapDemo,
    example: {
      component: SquashSwapVariantsDemo,
      filePath: "src/components/demos/squash-swap-variants-demo.tsx",
      filename: "squash-swap-variants-demo.tsx",
      description:
        "Custom subtle bordered pill styling with a faster interval and a static single-word pill.",
    },
  },
  "chase-text": {
    main: ChaseTextDemo,
    example: {
      component: ChaseTextVariantsDemo,
      filePath: "src/components/demos/chase-text-variants-demo.tsx",
      filename: "chase-text-variants-demo.tsx",
      description:
        "Single-color gold heading reveal and looping multi-color spectrum subtitle.",
    },
  },
  "morph-text": {
    main: MorphTextDemo,
    showFeelToggle: false,
    example: {
      component: MorphTextVariantsDemo,
      filePath: "src/components/demos/morph-text-variants-demo.tsx",
      filename: "morph-text-variants-demo.tsx",
      description:
        "Inline headline morph paired with a faster cadence subtitle—each instance gets an isolated SVG filter ID via useId().",
    },
  },
  "velocity-text": {
    main: VelocityTextDemo,
    example: {
      component: VelocityTextVariantsDemo,
      filePath: "src/components/demos/velocity-text-variants-demo.tsx",
      filename: "velocity-text-variants-demo.tsx",
      description:
        "Scroll-only mode (baseVelocity={0}) inside a nested containerRef—omit containerRef to track full-page window scroll.",
    },
  },
  "peel-text": {
    main: PeelTextDemo,
    showFeelToggle: false,
    example: {
      component: PeelTextVariantsDemo,
      filePath: "src/components/demos/peel-text-variants-demo.tsx",
      filename: "peel-text-variants-demo.tsx",
      description:
        "Two-color gold-to-blue unfold from the left paired with a delayed three-color mint unfold from the right.",
    },
  },
  "dot-menu": {
    main: DotMenuDemo,
    example: {
      component: DotMenuVariantsDemo,
      filePath: "src/components/demos/dot-menu-variants-demo.tsx",
      filename: "dot-menu-variants-demo.tsx",
      description:
        "Controlled left-expanding menu inside a card row with a disabled action item.",
    },
  },
  "wipe-menu": {
    main: WipeMenuDemo,
    example: {
      component: WipeMenuVariantsDemo,
      filePath: "src/components/demos/wipe-menu-variants-demo.tsx",
      filename: "wipe-menu-variants-demo.tsx",
      description:
        "Right-aligned drawer with custom SquashButton trigger, rose accent color, item descriptions, and contained={true} scoping (omit contained for full-screen fixed navigation).",
    },
  },
  "morph-stepper": {
    main: MorphStepperDemo,
    example: {
      component: MorphStepperVariantsDemo,
      filePath: "src/components/demos/morph-stepper-variants-demo.tsx",
      filename: "morph-stepper-variants-demo.tsx",
      description:
        "Async onBeforeNext validation hook with progress bar indicator and pending spinner state.",
    },
  },
  "reactive-dot-grid": {
    main: ReactiveDotGridDemo,
    showFeelToggle: false,
    example: {
      component: ReactiveDotGridVariantsDemo,
      filePath: "src/components/demos/reactive-dot-grid-variants-demo.tsx",
      filename: "reactive-dot-grid-variants-demo.tsx",
      description:
        "Full-bleed unmasked dot matrix with tighter spacing and stronger cursor deflection.",
    },
  },
  "elastic-grid": {
    main: ElasticGridDemo,
    showFeelToggle: false,
    example: {
      component: ElasticGridVariantsDemo,
      filePath: "src/components/demos/elastic-grid-variants-demo.tsx",
      filename: "elastic-grid-variants-demo.tsx",
      description:
        "Denser unmasked structural mesh with increased cursor bend strength.",
    },
  },
  "warp-grid": {
    main: WarpGridDemo,
    showFeelToggle: false,
    example: {
      component: WarpGridVariantsDemo,
      filePath: "src/components/demos/warp-grid-variants-demo.tsx",
      filename: "warp-grid-variants-demo.tsx",
      description:
        "Full-bleed unmasked scroll warp using containerRef (omit containerRef to track window.scrollY on full pages).",
    },
  },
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
        <div className="bg-grid min-h-[420px] w-full bg-zinc-950 sm:min-h-[480px]" />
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

  const demoEntry = DEMO_REGISTRY[component.slug];
  const MainDemo = demoEntry?.main;
  const ExampleDemo = demoEntry?.example?.component;

  const componentSource = readSourceFile(component.filePath);
  const exampleSource = demoEntry?.example
    ? readSourceFile(demoEntry.example.filePath)
    : null;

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

      <section aria-label="Interactive preview">
        <ComponentPreview
          showFeelToggle={demoEntry?.showFeelToggle ?? true}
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
                code={`npx shadcn@latest add DevTamem/squash-ui/${component.slug}`}
                lang="bash"
                filename="Terminal"
              />
              {component.registryDependencies.includes("springs") ? (
                <p className="text-xs leading-relaxed text-zinc-500">
                  Automatically installs{" "}
                  <code className="font-mono text-zinc-300">lib/springs.ts</code>{" "}
                  (
                  <code className="font-mono text-zinc-300">
                    DevTamem/squash-ui/springs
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

      {ExampleDemo && demoEntry?.example && exampleSource ? (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
              Examples
            </h2>
            <p className="text-sm text-zinc-400">
              {demoEntry.example.description}
            </p>
          </div>
          <ComponentPreview
            showFeelToggle={demoEntry?.showFeelToggle ?? true}
            codeNode={
              <CodeBlock
                code={exampleSource}
                lang="tsx"
                filename={demoEntry.example.filename}
              />
            }
          >
            <ExampleDemo />
          </ComponentPreview>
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
