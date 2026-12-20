import type { Metadata } from "next";
import * as React from "react";

import {
  ComponentDocSkeleton,
  ComponentDocView,
} from "@/components/docs/component-doc-view";
import { Footer } from "@/components/docs/footer";
import { Header } from "@/components/docs/header";
import { COMPONENTS, getComponentBySlug } from "@/content/components";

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

export default function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-950 text-zinc-100">
      <Header showSearch={false} />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <React.Suspense fallback={<ComponentDocSkeleton />}>
            <ComponentDocView params={params} showBackLink />
          </React.Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
