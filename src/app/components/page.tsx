import type { Metadata } from "next";

import {
  ComponentsDirectory,
  type DirectoryCategoryGroup,
} from "@/components/directory/components-directory";
import { Footer } from "@/components/docs/footer";
import { Header } from "@/components/docs/header";
import { COMPONENTS, getComponentsByCategory } from "@/content/components";

export const metadata: Metadata = {
  title: "Components",
  description:
    "Browse and filter all tactile, physics-based Squash UI React components by category.",
};

export default function ComponentsIndexPage() {
  const groups: DirectoryCategoryGroup[] = getComponentsByCategory().map(
    ({ category, components }) => ({
      category,
      components: components.map(({ slug, title, description }) => ({
        slug,
        title,
        description,
        category,
      })),
    })
  );

  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-950 text-zinc-100">
      <Header showSearch={false} />

      <main className="flex-1">
        <ComponentsDirectory groups={groups} totalCount={COMPONENTS.length} />
      </main>

      <Footer />
    </div>
  );
}
