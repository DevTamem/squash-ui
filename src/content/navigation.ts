import { getComponentsByCategory } from "@/content/components";

export interface NavItem {
  title: string;
  href: string;
}

export interface NavSection {
  title: string;
  kind: "guide" | "component";
  items: NavItem[];
}

export const DOCS_NAVIGATION: NavSection[] = [
  {
    title: "Getting Started",
    kind: "guide",
    items: [
      { title: "Introduction", href: "/docs/introduction" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Physics & Feel", href: "/docs/physics" },
      { title: "Accessibility", href: "/docs/accessibility" },
    ],
  },
  ...getComponentsByCategory().map(({ category, components }) => ({
    title: category,
    kind: "component" as const,
    items: components.map((component) => ({
      title: component.title,
      href: `/docs/components/${component.slug}`,
    })),
  })),
];

const FLATTENED_NAV: NavItem[] = DOCS_NAVIGATION.flatMap(
  (section) => section.items
);

export function getPagerForHref(href: string): {
  prev: NavItem | null;
  next: NavItem | null;
} {
  const index = FLATTENED_NAV.findIndex((item) => item.href === href);
  if (index === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: index > 0 ? FLATTENED_NAV[index - 1] : null,
    next: index < FLATTENED_NAV.length - 1 ? FLATTENED_NAV[index + 1] : null,
  };
}
