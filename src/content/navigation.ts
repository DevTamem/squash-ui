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

export const DOCS_GUIDE_SECTIONS: NavSection[] = [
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
];

export const COMPONENT_NAV_SECTIONS: NavSection[] =
  getComponentsByCategory().map(({ category, components }) => ({
    title: category,
    kind: "component" as const,
    items: components.map((component) => ({
      title: component.title,
      href: `/components/${component.slug}`,
    })),
  }));

export const DOCS_NAVIGATION: NavSection[] = [
  ...DOCS_GUIDE_SECTIONS,
  ...COMPONENT_NAV_SECTIONS,
];

const FLATTENED_GUIDES: NavItem[] = DOCS_GUIDE_SECTIONS.flatMap(
  (section) => section.items
);

const FLATTENED_COMPONENTS: NavItem[] = COMPONENT_NAV_SECTIONS.flatMap(
  (section) => section.items
);

function getPagerFromList(
  list: NavItem[],
  href: string
): { prev: NavItem | null; next: NavItem | null } | null {
  const index = list.findIndex((item) => item.href === href);
  if (index === -1) {
    return null;
  }

  return {
    prev: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
  };
}

export function getPagerForHref(href: string): {
  prev: NavItem | null;
  next: NavItem | null;
} {
  return (
    getPagerFromList(FLATTENED_GUIDES, href) ??
    getPagerFromList(FLATTENED_COMPONENTS, href) ?? {
      prev: null,
      next: null,
    }
  );
}
