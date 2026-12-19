import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SquashButtonDemo } from "@/components/demos/squash-button-demo";
import { SquashButtonSizesDemo } from "@/components/demos/squash-button-sizes-demo";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/component-preview";
import { DocsPager } from "@/components/docs/docs-pager";
import { PropsTable } from "@/components/docs/props-table";
import { COMPONENTS, getComponentBySlug } from "@/content/components";
import { readSourceFile } from "@/lib/registry";

export function generateStaticParams() {
  return COMPONENTS.map((component) => ({
    slug: component.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const component = getComponentBySlug(slug);

  if (!component) {
    return {
      title: "Component Not Found",
    };
  }

  return {
    title: component.title,
    description: component.description,
  };
}

export default async function ComponentDocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const component = getComponentBySlug(slug);

  if (!component) {
    notFound();
  }

  const componentSource = readSourceFile(component.filePath);
  const sizesDemoSource =
    component.slug === "squash-button"
      ? readSourceFile("src/components/demos/squash-button-sizes-demo.tsx")
      : null;

  return (
    <article className="space-y-12">
      <header className="space-y-3 border-b border-zinc-800 pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          Components / {component.category}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
          {component.title}
        </h1>
        <p className="text-base leading-relaxed text-zinc-400">
          {component.description}
        </p>
      </header>

      <section aria-label="Interactive preview">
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
          {component.slug === "squash-button" ? <SquashButtonDemo /> : null}
        </ComponentPreview>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Manual Installation
        </h2>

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
          </code>{" "}
          and{" "}
          <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            src/registry/lib/springs.ts
          </code>{" "}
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
          <strong className="font-medium text-zinc-200">Code</strong> tab above
          into{" "}
          <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            {component.filePath}
          </code>
          .
        </p>
      </section>

      {component.slug === "squash-button" && sizesDemoSource ? (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
              Examples
            </h2>
            <p className="text-sm text-zinc-400">
              Size presets (<code className="font-mono text-xs text-zinc-300">sm</code>,{" "}
              <code className="font-mono text-xs text-zinc-300">md</code>,{" "}
              <code className="font-mono text-xs text-zinc-300">lg</code>) and
              the non-interactive{" "}
              <code className="font-mono text-xs text-zinc-300">disabled</code>{" "}
              state.
            </p>
          </div>
          <ComponentPreview
            codeNode={
              <CodeBlock
                code={sizesDemoSource}
                lang="tsx"
                filename="squash-button-sizes-demo.tsx"
              />
            }
          >
            <SquashButtonSizesDemo />
          </ComponentPreview>
        </section>
      ) : null}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Props
        </h2>
        <PropsTable props={component.props} />
      </section>

      <DocsPager href={`/docs/components/${component.slug}`} />
    </article>
  );
}
