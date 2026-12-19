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
    registryDependencies: ["src/lib/utils.ts", "src/registry/lib/springs.ts"],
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
      "Integrate SquashButton from squash-ui into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts` (cn helper), `src/registry/lib/springs.ts` (SPRINGS + SpringFeel), and `src/registry/components/squash-button.tsx` unchanged.",
      "3. Import `{ SquashButton }` from `@/registry/components/squash-button` and use `feel` (`snappy` | `playful` | `bouncy`), `variant` (`primary` | `secondary` | `ghost`), and `size` (`sm` | `md` | `lg`).",
      "4. Preserve the minimalist monochrome zinc aesthetic with dark: support and clean focus-visible rings. Do NOT add neon/purple gradients, glow shadows, or unsolicited decorative icons.",
      "5. Keep `origin-bottom` and `useReducedMotion()` intact so squash-and-stretch physics remain volume-preserving and accessible.",
    ].join("\n"),
  },
];

export function getComponentBySlug(slug: string): ComponentDoc | undefined {
  return COMPONENTS.find((component) => component.slug === slug);
}
