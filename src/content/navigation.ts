export interface NavItem {
  title: string;
  href: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const DOCS_NAVIGATION: NavSection[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs/introduction" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Physics & Feel", href: "/docs/physics" },
      { title: "Accessibility", href: "/docs/accessibility" },
    ],
  },
  {
    title: "Components",
    items: [
      { title: "SquashButton", href: "/docs/components/squash-button" },
      { title: "HopTabs", href: "/docs/components/hop-tabs" },
      {
        title: "AnticipationToggle",
        href: "/docs/components/anticipation-toggle",
      },
      { title: "DropBadge", href: "/docs/components/drop-badge" },
      { title: "HoldButton", href: "/docs/components/hold-button" },
      { title: "BouncyText", href: "/docs/components/bouncy-text" },
      { title: "TiltCard", href: "/docs/components/tilt-card" },
      { title: "PopCopyButton", href: "/docs/components/pop-copy-button" },
      { title: "WashText", href: "/docs/components/wash-text" },
    ],
  },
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
