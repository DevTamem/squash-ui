import type { Metadata } from "next";
import * as React from "react";

import {
  ComponentDocSkeleton,
  ComponentDocView,
} from "@/components/docs/component-doc-view";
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

export default function LegacyDocsComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <React.Suspense fallback={<ComponentDocSkeleton />}>
      <ComponentDocView params={params} showBackLink />
    </React.Suspense>
  );
}
