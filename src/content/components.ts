export interface ComponentPropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ComponentDoc {
  slug: string;
  title: string;
  description: string;
  category: string;
  filePath: string;
  dependencies: string[];
  registryDependencies: string[];
  props: ComponentPropDoc[];
  agentPrompt: string;
}

export const COMPONENTS: ComponentDoc[] = [
  {
    slug: "squash-button",
    title: "SquashButton",
    description:
      "A tactile button primitive with bottom-anchored, volume-preserving squash-and-stretch spring physics.",
    category: "Actions",
    filePath: "src/registry/components/squash-button.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Selects the spring preset and volume-preserving hover/tap squash intensity.",
      },
      {
        name: "variant",
        type: '"primary" | "secondary" | "ghost"',
        defaultValue: '"primary"',
        description:
          "Controls the monochrome surface and border treatment with light and dark mode support.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Sets button height, horizontal padding, and font size.",
      },
      {
        name: "type",
        type: '"button" | "submit" | "reset"',
        defaultValue: '"button"',
        description:
          "Native HTML button type. Defaults to 'button' to prevent accidental form submissions.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description:
          "Disables interaction, reduces opacity, and turns off hover and tap motion transforms.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged cleanly with cn() without breaking base physics or focus rings.",
      },
    ],
    agentPrompt: [
      "Integrate SquashButton from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts` (cn helper), `src/registry/lib/springs.ts` (SPRINGS + SpringFeel), and `src/registry/components/squash-button.tsx` unchanged.",
      "3. Import `{ SquashButton }` from `@/registry/components/squash-button` and use `feel` (`snappy` | `playful` | `bouncy`), `variant` (`primary` | `secondary` | `ghost`), and `size` (`sm` | `md` | `lg`).",
      "4. Preserve the minimalist monochrome zinc aesthetic with dark: support and clean focus-visible rings. Do NOT add neon/purple gradients, glow shadows, or unsolicited decorative icons.",
      "5. Keep `origin-bottom` and `useReducedMotion()` intact so squash-and-stretch physics remain volume-preserving and accessible.",
    ].join("\n"),
  },
  {
    slug: "hop-tabs",
    title: "HopTabs",
    description:
      "A segmented tab bar whose active pill hops in a subtle parabolic arc with takeoff and landing squash-and-stretch.",
    category: "Navigation",
    filePath: "src/registry/components/hop-tabs.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "tabs",
        type: "{ value: string; label: React.ReactNode; disabled?: boolean }[]",
        defaultValue: "required",
        description:
          "Ordered tab definitions rendered inside the tablist. Disabled items are skipped by arrow-key navigation.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        description: "Controlled active tab value.",
      },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "first enabled tab",
        description: "Initial active tab value when used uncontrolled.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        description: "Callback invoked whenever the active tab changes.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Controls horizontal spring glide, vertical hop arc height, and takeoff/landing squash intensity.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"md"',
        description: "Sets container padding, tab height, and font size.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the tablist container with cn(). Avoid overflow-hidden so the hop arc is not clipped.",
      },
    ],
    agentPrompt: [
      "Integrate HopTabs from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/hop-tabs.tsx` unchanged.",
      "3. Pass `tabs` (`{ value, label, disabled? }[]`) plus controlled (`value` + `onValueChange`) or uncontrolled (`defaultValue`) state, and choose `feel` (`snappy` | `playful` | `bouncy`) and `size` (`sm` | `md`).",
      "4. Keep the minimalist monochrome zinc styling with dark: support—do NOT add neon/purple gradients, heavy shadows, or `overflow-hidden` on the tablist (which clips the hop arc).",
      "5. Preserve `React.useId()`-scoped `layoutId`, ARIA tablist/tab roles, Left/Right arrow navigation, and `useReducedMotion()` flat fallback.",
    ].join("\n"),
  },
  {
    slug: "anticipation-toggle",
    title: "AnticipationToggle",
    description:
      "A switch whose thumb pulls back in anticipation before snapping across with a mid-flight stretch and spring settle.",
    category: "Inputs",
    filePath: "src/registry/components/anticipation-toggle.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "checked",
        type: "boolean",
        defaultValue: "undefined",
        description: "Controlled checked state of the switch.",
      },
      {
        name: "defaultChecked",
        type: "boolean",
        defaultValue: "false",
        description: "Initial checked state when used uncontrolled.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        defaultValue: "undefined",
        description: "Callback invoked when the switch toggles.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Controls anticipation pullback distance, mid-flight horizontal stretch, and spring settle.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description:
          "Selects explicit pixel track and thumb dimensions with exact centered travel math.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description:
          "Disables user interaction, dims opacity, and disables press transforms.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the native button switch with cn().",
      },
    ],
    agentPrompt: [
      "Integrate AnticipationToggle from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/anticipation-toggle.tsx` unchanged.",
      "3. Render `<AnticipationToggle>` with an accessible label (`aria-label` or paired `<label htmlFor>`), using `checked`/`onCheckedChange` (or `defaultChecked`), `feel`, and `size` (`sm` | `md` | `lg`).",
      "4. Keep the monochrome zinc palette with dark: support—do NOT add purple/neon gradients, decorative shadows, or replace the explicit pixel track/thumb travel calculation.",
      "5. Preserve `role=\"switch\"`, `aria-checked`, focus-visible rings, and `useReducedMotion()` support.",
    ].join("\n"),
  },
  {
    slug: "drop-badge",
    title: "DropBadge",
    description:
      "A badge or status dot that drops in under gravity, squashes flat on impact, and wobbles to rest.",
    category: "Feedback",
    filePath: "src/registry/components/drop-badge.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Controls drop height, impact squash intensity, and rebound spring wobble.",
      },
      {
        name: "variant",
        type: '"default" | "secondary" | "outline"',
        defaultValue: '"default"',
        description:
          "Selects the monochrome zinc badge fill and border style with light and dark mode support.",
      },
      {
        name: "dot",
        type: "boolean",
        defaultValue: "false",
        description:
          "Renders a compact circular status dot instead of a text pill.",
      },
      {
        name: "delay",
        type: "number",
        defaultValue: "0",
        description:
          "Optional stagger delay in seconds before the gravity drop begins.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        defaultValue: "undefined",
        description:
          "Text or inline content displayed inside the pill (omitted visually when `dot` is true).",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the badge span with cn() (useful for absolute corner positioning).",
      },
    ],
    agentPrompt: [
      "Integrate DropBadge from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/drop-badge.tsx` unchanged.",
      "3. Use `<DropBadge>` for pill labels (`variant`: `default` | `secondary` | `outline`) or corner indicators (`dot`, `delay`, `feel`). When using `dot`, include an `aria-label` if it conveys status.",
      "4. Keep the minimalist monochrome zinc aesthetic with dark: support—do NOT add neon/purple gradients, glow effects, or heavy shadows.",
      "5. Preserve `origin-bottom` and `useReducedMotion()` so impact squash stays anchored and accessible.",
    ].join("\n"),
  },
];

export function getComponentBySlug(slug: string): ComponentDoc | undefined {
  return COMPONENTS.find((component) => component.slug === slug);
}
