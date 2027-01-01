export const COMPONENT_CATEGORIES = [
  "Backgrounds",
  "Buttons",
  "Controls",
  "Display",
  "Text",
] as const;

export type ComponentCategory = (typeof COMPONENT_CATEGORIES)[number];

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
  category: ComponentCategory;
  filePath: string;
  dependencies: string[];
  registryDependencies: string[];
  props: ComponentPropDoc[];
  usage?: string;
  agentPrompt: string;
}

export interface ComponentCategoryGroup {
  category: ComponentCategory;
  components: ComponentDoc[];
}

export const COMPONENTS: ComponentDoc[] = [
  {
    slug: "squash-button",
    title: "SquashButton",
    description:
      "A tactile button primitive with bottom-anchored, volume-preserving squash-and-stretch spring physics.",
    category: "Buttons",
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
    slug: "hold-button",
    title: "HoldButton",
    description:
      "A hold-to-confirm button with a monochrome progress fill, anticipation squash during press, and a crisp spring pop on completion.",
    category: "Buttons",
    filePath: "src/registry/components/hold-button.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "duration",
        type: "number",
        defaultValue: "1000",
        description:
          "Hold duration in milliseconds required to reach 100% and fire onComplete.",
      },
      {
        name: "onComplete",
        type: "() => void",
        defaultValue: "undefined",
        description: "Callback invoked once when the hold completes.",
      },
      {
        name: "completedLabel",
        type: "React.ReactNode",
        defaultValue: "undefined",
        description:
          "Optional confirmation label shown briefly immediately after completion.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Controls hold anticipation squash depth and completion vertical spring pop.",
      },
      {
        name: "variant",
        type: '"primary" | "secondary"',
        defaultValue: '"primary"',
        description:
          "Selects the monochrome surface and inverted high-contrast progress fill.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Sets button height, horizontal padding, and font size.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description:
          "Disables pointer and keyboard hold interactions and dims opacity.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the button with cn().",
      },
    ],
    agentPrompt: [
      "Integrate HoldButton from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/hold-button.tsx` unchanged.",
      "3. Render `<HoldButton duration={1000} completedLabel=\"Confirmed\" onComplete={...}>Hold to confirm</HoldButton>` with `feel`, `variant` (`primary` | `secondary`), and `size` (`sm` | `md` | `lg`).",
      "4. Preserve the monochrome zinc aesthetic, `isolate` + inverted progress fill contrast, and clean focus-visible rings—do NOT add purple/neon gradients or heavy shadows.",
      "5. Keep pointer and Space/Enter keyboard hold handling, rAF/timer cleanup, and `useReducedMotion()` intact.",
    ].join("\n"),
  },
  {
    slug: "pop-copy-button",
    title: "PopCopyButton",
    description:
      "A clipboard copy button that morphs Copy into Check with a rotational spring overshoot and subtle press squash.",
    category: "Buttons",
    filePath: "src/registry/components/pop-copy-button.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge", "lucide-react"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "value",
        type: "string",
        defaultValue: "required",
        description: "Text string written to the clipboard when activated.",
      },
      {
        name: "timeout",
        type: "number",
        defaultValue: "1800",
        description:
          "Milliseconds before the button reverts from Check back to Copy.",
      },
      {
        name: "onCopied",
        type: "() => void",
        defaultValue: "undefined",
        description: "Callback invoked after copying succeeds.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        description:
          "Optional visible text label; omit to render as a compact square icon button.",
      },
      {
        name: "copiedLabel",
        type: "string",
        defaultValue: '"Copied"',
        description:
          "Visible and accessible label used while in the copied state.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Controls icon rotational overshoot, spring pop, and press squash.",
      },
      {
        name: "variant",
        type: '"primary" | "secondary" | "ghost"',
        defaultValue: '"secondary"',
        description:
          "Monochrome zinc surface style with light and dark mode support.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Sets button height, width/padding, and icon size.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description:
          "Disables interaction, lowers opacity, and turns off tap squash.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the button with cn().",
      },
    ],
    agentPrompt: [
      "Integrate PopCopyButton from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, `tailwind-merge`, and `lucide-react` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/pop-copy-button.tsx` unchanged.",
      "3. Render `<PopCopyButton value={text} />` for a compact icon button, or pass `label` and `copiedLabel` for a labeled trigger alongside `feel`, `variant`, and `size`.",
      "4. Keep the monochrome zinc aesthetic with dark: support and clean focus-visible rings—do NOT add neon colors or decorative shadows.",
      "5. Preserve dynamic `aria-label`, timer cleanup, and `useReducedMotion()` opacity-only swap.",
    ].join("\n"),
  },
  {
    slug: "wave-out-button",
    title: "WaveOutButton",
    description:
      "A sign-out button that compresses with motion blur into a staggered farewell text wave (default \"cya\"), holds briefly, and dissolves away cleanly before triggering sign-out.",
    category: "Buttons",
    filePath: "src/registry/components/wave-out-button.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge", "lucide-react"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: '"Sign out"',
        description: "Text label displayed on the button in its idle state.",
      },
      {
        name: "farewellLabel",
        type: "string",
        defaultValue: '"cya"',
        description:
          "Customizable farewell text the button morphs into with a staggered blur-unblur character wave.",
      },
      {
        name: "onSignOut",
        type: "() => void",
        defaultValue: "undefined",
        description:
          "Callback invoked right after the farewell text dissolves away (or after 200ms under reduced motion).",
      },
      {
        name: "holdDuration",
        type: "number",
        defaultValue: "900",
        description:
          "Duration in milliseconds the farewell text remains visible before blurring and drifting out.",
      },
      {
        name: "variant",
        type: '"red" | "dark"',
        defaultValue: '"red"',
        description:
          "`red` uses a red pill button and red farewell ink; `dark` uses a monochrome zinc pill and zinc farewell ink.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Shared spring preset controlling button hover/press feel and staggered character squash-hop settle.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description:
          "Disables clicks, lowers opacity, and turns off hover and tap motion transforms.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the idle button surface with cn().",
      },
    ],
    usage: `import { WaveOutButton } from "@/components/ui/wave-out-button";

export function AccountMenu() {
  return (
    <WaveOutButton
      label="Sign out"
      farewellLabel="cya"
      holdDuration={900}
      variant="red"
      feel="playful"
      onSignOut={() => {
        // Clear session or redirect
      }}
    />
  );
}`,
    agentPrompt: [
      "Integrate WaveOutButton from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, `tailwind-merge`, and `lucide-react` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/wave-out-button.tsx` unchanged.",
      "3. Render `<WaveOutButton onSignOut={handleSignOut} />` with optional `label`, `farewellLabel` (default `\"cya\"`), `holdDuration`, `variant` (`red` | `dark`), and `feel` (`snappy` | `playful` | `bouncy`).",
      "4. Preserve the fixed-height centered anchor (`h-11`), blur-bridged button collapse into staggered character squash-hop wave, `sr-only` + `aria-hidden` character spans, timer cleanup on unmount, and `useReducedMotion()` static fallback.",
    ].join("\n"),
  },
  {
    slug: "anticipation-toggle",
    title: "AnticipationToggle",
    description:
      "A switch whose thumb pulls back in anticipation before snapping across with a mid-flight stretch and spring settle.",
    category: "Controls",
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
    slug: "hop-tabs",
    title: "HopTabs",
    description:
      "A segmented tab bar whose active pill hops in a subtle parabolic arc with takeoff and landing squash-and-stretch.",
    category: "Controls",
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
    slug: "dot-menu",
    title: "DotMenu",
    description:
      "A vertical three-dot menu trigger whose dots physically drop into a column and stretch horizontally into rounded action pills.",
    category: "Controls",
    filePath: "src/registry/components/dot-menu.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "items",
        type: "DotMenuItem[]",
        defaultValue: "required",
        description:
          "Ordered action items (`{ id?, label, icon?, onSelect?, href?, disabled?, destructive? }`). Drops one dot per item while keeping 3 dots in the trigger.",
      },
      {
        name: "side",
        type: '"right" | "left"',
        defaultValue: '"right"',
        description:
          "Controls which direction the dropped dots stretch horizontally into pills.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Selects the spring preset driving both the vertical drop and horizontal pill stretch.",
      },
      {
        name: "open",
        type: "boolean",
        defaultValue: "undefined",
        description: "Controlled open state of the menu.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "undefined",
        description: "Callback invoked when the menu opens or closes.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: '"Open menu"',
        description:
          "Accessible name for the trigger when closed (switches to 'Close menu' while open).",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the outer wrapper with cn().",
      },
      {
        name: "triggerClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the circular trigger button with cn().",
      },
    ],
    agentPrompt: [
      "Integrate DotMenu from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/dot-menu.tsx` unchanged.",
      "3. Pass `items` (`{ id?, label, icon?, onSelect?, href?, disabled?, destructive? }[]`), `side` (`right` | `left`), `feel` (`snappy` | `playful` | `bouncy`), and optional controlled `open`/`onOpenChange`.",
      "4. Keep the empty recessed trigger state when open (do NOT morph the dots into an X) and preserve the monochrome zinc surface with subtle red tint only for `destructive` items.",
      "5. Preserve width/height pill stretching (not `scaleX`), ARIA menu/menuitem semantics, Arrow/Home/End/Escape navigation, outside pointerdown dismissal, and `useReducedMotion()` opacity fallback.",
    ].join("\n"),
  },
  {
    slug: "wipe-menu",
    title: "WipeMenu",
    description:
      "An editorial two-layer curtain drawer that drops from the top like a waterfall and sweeps full-screen horizontally in the selected item's color to reveal the new view.",
    category: "Controls",
    filePath: "src/registry/components/wipe-menu.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "items",
        type: "WipeMenuItem[]",
        defaultValue: "required",
        description:
          "Ordered editorial navigation items (`{ id?, label, color?, onSelect?, href?, disabled?, description? }`). Each item can define its own hover and wipe color.",
      },
      {
        name: "side",
        type: '"left" | "right"',
        defaultValue: '"left"',
        description:
          "Controls which edge the curtain drawer drops along and the direction of the full-screen horizontal wipe.",
      },
      {
        name: "accentColor",
        type: "string",
        defaultValue: '"#D4AF37"',
        description:
          "Initial accent curtain color (warm gold by default) used on open and as fallback when an item omits `color`.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"snappy"',
        description:
          "Tunes curtain sweep cadence and selects the spring preset for menu item entrances and hover nudges.",
      },
      {
        name: "drawerWidth",
        type: "number | string",
        defaultValue: "420",
        description:
          "Drawer width on desktop; numeric values clamp automatically via `min(<width>px, 100%)` so mobile viewports never overflow.",
      },
      {
        name: "wipeHoldMs",
        type: "number",
        defaultValue: "100",
        description:
          "Brief hold duration in milliseconds at 100% curtain coverage while the view or route swaps before the cinema wipe-out begins.",
      },
      {
        name: "contained",
        type: "boolean",
        defaultValue: "false",
        description:
          "When `false` (default), renders full-screen with `fixed inset-0` and locks body scroll. Set `true` inside a `relative overflow-hidden` frame to scope the curtains to a container.",
      },
      {
        name: "open",
        type: "boolean",
        defaultValue: "undefined",
        description: "Controlled open state of the drawer.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "undefined",
        description: "Callback invoked when the drawer opens or closes.",
      },
      {
        name: "trigger",
        type: "React.ReactNode",
        defaultValue: "undefined",
        description:
          "Optional custom trigger element; defaults to a minimal monochrome Menu button when omitted.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the trigger button/wrapper with cn().",
      },
    ],
    agentPrompt: [
      "Integrate WipeMenu from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/wipe-menu.tsx` unchanged.",
      "3. Pass `items` with per-item `color` values (`{ label, color, onSelect, href?, description? }[]`), `side` (`left` | `right`), `accentColor`, and `feel`. Leave `contained={false}` (default) for full-screen `fixed inset-0` app navigation, or set `contained={true}` inside a `relative overflow-hidden` container for framed previews.",
      "4. Keep the monochrome zinc drawer surface with dark: support—only the accent curtain and active item hover/focus text use editorial colors.",
      "5. Preserve the 4-phase state machine (`closed` | `open` | `wiping-in` | `wiping-out`), opposite-edge `transformOrigin` flip on wipe-out, body scroll lock when `!contained`, timer cleanup, and `useReducedMotion()` direct fallback.",
    ].join("\n"),
  },
  {
    slug: "morph-stepper",
    title: "MorphStepper",
    description:
      "A multi-step flow container with smooth ResizeObserver height transitions, three indicator styles, async validation hooks, and an optical blur-morph step transition.",
    category: "Controls",
    filePath: "src/registry/components/morph-stepper.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "steps",
        type: "MorphStepperStep[]",
        defaultValue: "required",
        description:
          "Ordered step definitions (`{ id?, title, description?, content }`). Returns `null` when empty.",
      },
      {
        name: "step",
        type: "number",
        defaultValue: "undefined",
        description:
          "Controlled zero-based active step index (clamped to valid range).",
      },
      {
        name: "onStepChange",
        type: "(index: number) => void",
        defaultValue: "undefined",
        description: "Callback invoked when the active step changes.",
      },
      {
        name: "initialStep",
        type: "number",
        defaultValue: "0",
        description: "Initial active step index when used uncontrolled.",
      },
      {
        name: "onBeforeNext",
        type: "(currentStep: number) => boolean | void | Promise<boolean | void>",
        defaultValue: "undefined",
        description:
          "Sync or async validation hook before advancing. Return `false` to block progression; shows a validating spinner and ignores duplicate clicks while a Promise is pending.",
      },
      {
        name: "onComplete",
        type: "() => void",
        defaultValue: "undefined",
        description:
          "Callback fired when the final step's primary action is clicked and `onBeforeNext` passes.",
      },
      {
        name: "indicator",
        type: '"numbers" | "bar" | "dots"',
        defaultValue: '"numbers"',
        description:
          "Selects numbered circular badges with animated checkmarks, a sliding progress bar, or expanding pill dots.",
      },
      {
        name: "allowStepClick",
        type: "boolean",
        defaultValue: "false",
        description:
          "Allows clicking completed step badges or dots in the indicator to jump back to earlier steps.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"snappy"',
        description:
          "Selects the spring preset for smooth container height resizing, indicator transitions, and step scale/offset.",
      },
      {
        name: "backLabel",
        type: "string",
        defaultValue: '"Back"',
        description: "Label for the secondary back button in the footer.",
      },
      {
        name: "nextLabel",
        type: "string",
        defaultValue: '"Continue"',
        description:
          "Label for the primary button on all steps before the final step.",
      },
      {
        name: "completeLabel",
        type: "string",
        defaultValue: '"Complete"',
        description: "Label for the primary button on the final step.",
      },
      {
        name: "hideFooter",
        type: "boolean",
        defaultValue: "false",
        description:
          "Hides the built-in Back/Continue footer for callers driving `step` with custom form controls.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the outer card wrapper with cn().",
      },
      {
        name: "contentClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the inner step body container.",
      },
    ],
    agentPrompt: [
      "Integrate MorphStepper from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/morph-stepper.tsx` unchanged.",
      "3. Pass `steps` (`{ id?, title, description?, content }[]`), optional `indicator` (`numbers` | `bar` | `dots`), `onBeforeNext` (return `false` or a `Promise<boolean>` to validate before advancing), `onComplete`, and `feel`.",
      "4. Keep the anchored monochrome zinc card (`rounded-2xl border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950`)—do NOT add purple/neon gradients or heavy shadows.",
      "5. Preserve the ResizeObserver height animation (no initial collapse flash), directional optical blur-morph (`blur(8px)` rack-focus), `type=\"button\"` controls, `aria-live=\"polite\"` announcements, and `useReducedMotion()` plain crossfade fallback.",
    ].join("\n"),
  },
  {
    slug: "tilt-card",
    title: "TiltCard",
    description:
      "A 3D cursor-tracking card container driven by motion values and springs with a subtle physical press thud.",
    category: "Display",
    filePath: "src/registry/components/tilt-card.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Sets spring tracking dynamics, default max tilt angle (5 / 8 / 12 deg), and press thud scale.",
      },
      {
        name: "maxTilt",
        type: "number",
        defaultValue: "5 | 8 | 12 (by feel)",
        description:
          "Overrides the maximum X/Y 3D tilt angle in degrees.",
      },
      {
        name: "pressable",
        type: "boolean",
        defaultValue: "true",
        description:
          "Enables a subtle physical scale-down thud on pointer press.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the monochrome card container with cn().",
      },
    ],
    agentPrompt: [
      "Integrate TiltCard from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/tilt-card.tsx` unchanged.",
      "3. Wrap card content in `<TiltCard feel=\"playful\" className=\"p-6\">...</TiltCard>` with optional `maxTilt` and `pressable` props.",
      "4. Keep the monochrome zinc surface (`border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/80`)—do NOT add neon glow borders, purple gradients, or heavy drop shadows.",
      "5. Preserve `useMotionValue` + `useSpring` pointer tracking (zero React re-renders on move) and `useReducedMotion()` support.",
    ].join("\n"),
  },
  {
    slug: "drop-badge",
    title: "DropBadge",
    description:
      "A badge or status dot that drops in under gravity, squashes flat on impact, and wobbles to rest.",
    category: "Display",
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
  {
    slug: "blob-loader",
    title: "BlobLoader",
    description:
      "A state-driven organic liquid blob preloader that continuously morphs while loading, pinches inward on completion, and explodes full-screen to reveal page content.",
    category: "Display",
    filePath: "src/registry/components/blob-loader.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "isLoading",
        type: "boolean",
        defaultValue: "required",
        description:
          "State-driven loading trigger. Flipping from `true` to `false` plays the pinch → full-screen flood → fade reveal; flipping back to `true` cleanly resets into loading.",
      },
      {
        name: "label",
        type: "string | string[]",
        defaultValue: "undefined",
        description:
          "Optional status text below the blob. Pass a single `string` to reflect live fetch stages, or a `string[]` to auto-cycle through messages in order.",
      },
      {
        name: "labelInterval",
        type: "number",
        defaultValue: "1800",
        description:
          "Interval in milliseconds between array messages when `label` is a `string[]` with 2 or more entries.",
      },
      {
        name: "color",
        type: "string",
        defaultValue: "zinc-950 / zinc-100",
        description:
          "Optional custom CSS color for the blob and flood reveal. Defaults to high-contrast monochrome zinc (`bg-zinc-950 dark:bg-zinc-100`) when omitted.",
      },
      {
        name: "size",
        type: "number",
        defaultValue: "88",
        description: "Base diameter of the organic blob in pixels while loading.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Controls the liquid spring feel driving the organic morphing while loading.",
      },
      {
        name: "minDuration",
        type: "number",
        defaultValue: "600",
        description:
          "Minimum loading duration in milliseconds before starting the exit explosion, preventing awkward flashes on fast loads. Set to `0` to disable.",
      },
      {
        name: "onComplete",
        type: "() => void",
        defaultValue: "undefined",
        description:
          "Callback invoked once after the full-screen flood and fade reveal finish.",
      },
      {
        name: "contained",
        type: "boolean",
        defaultValue: "false",
        description:
          "When `false` (default), renders full-screen with `fixed inset-0 z-50` and locks body scroll. Set `true` inside a `relative overflow-hidden` container to scope the loader to a card or panel.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the outer overlay wrapper with cn().",
      },
      {
        name: "labelClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Optional Tailwind classes applied to the status label container.",
      },
    ],
    agentPrompt: [
      "Integrate BlobLoader from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/blob-loader.tsx` unchanged.",
      "3. Render `<BlobLoader isLoading={isLoading} label={[\"Your data is on its way...\", \"Almost there...\", \"Final touches...\"]} />` for auto-rotating status copy, or pass a dynamic single `string` for live fetch stages. Use `contained={true}` inside a `relative overflow-hidden` frame, or omit it for full-screen `fixed inset-0` preloading.",
      "4. Keep the high-contrast monochrome zinc default (`bg-zinc-950 dark:bg-zinc-100`) or pass an explicit brand `color` prop—do NOT add gradients or blur shadows.",
      "5. Preserve the deterministic initial SSR shape, 5-phase state machine (`loading` | `pinching` | `exploding` | `fading` | `done`), measured corner-covering `coverScale`, body scroll lock when `!contained`, `role=\"status\"` accessibility, and `useReducedMotion()` fallback.",
    ].join("\n"),
  },
  {
    slug: "scroll-portal",
    title: "ScrollPortal",
    description:
      "A pinned scroll-driven media portal that expands seamlessly from an inset rounded frame to edge-to-edge full screen using GPU-composited clip-path and inverse zoom.",
    category: "Display",
    filePath: "src/registry/components/scroll-portal.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "media",
        type: "React.ReactNode",
        defaultValue: "required",
        description:
          "Background media element expanded by the portal (e.g. `next/image` with `fill`, `<video>`, canvas, or gradient).",
      },
      {
        name: "children",
        type: "React.ReactNode | ((progress: MotionValue<number>) => React.ReactNode)",
        defaultValue: "undefined",
        description:
          "Overlay content. A plain `ReactNode` automatically fades, rises, and sharpens in near full-screen; pass a render function to choreograph custom elements from the smoothed `0..1` progress `MotionValue`.",
      },
      {
        name: "scrollHeight",
        type: "string",
        defaultValue: '"240vh"',
        description:
          "Total height of the outer scroll track controlling how long the sticky pin and expansion last.",
      },
      {
        name: "stickyClassName",
        type: "string",
        defaultValue: '"h-[100dvh]"',
        description:
          "Height classes for the pinned sticky frame; override (e.g. `h-[420px]`) when embedding inside a fixed-height `containerRef`.",
      },
      {
        name: "initialInsetX",
        type: "number",
        defaultValue: "10",
        description:
          "Horizontal percentage inset on left and right edges at rest before scrolling.",
      },
      {
        name: "initialInsetY",
        type: "number",
        defaultValue: "14",
        description:
          "Vertical percentage inset on top and bottom edges at rest before scrolling.",
      },
      {
        name: "initialRadius",
        type: "number",
        defaultValue: "28",
        description:
          "Initial corner radius in pixels at rest; animates smoothly to `0` at full-screen.",
      },
      {
        name: "mediaScale",
        type: "number",
        defaultValue: "1.12",
        description:
          "Initial inverse zoom scale applied to `media`; eases smoothly down to `1` during expansion for subtle depth.",
      },
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        defaultValue: "undefined",
        description:
          "Optional scrollable container ref passed to `useScroll({ container })`. Defaults to tracking `window` scroll.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Selects the high-damping scroll-smoothing spring derived from `SPRINGS[feel]` so mouse-wheel scrolling glides without bounce.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Classes merged onto the outer scroll track `<section>` via cn().",
      },
      {
        name: "contentClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Classes merged onto the centered overlay wrapper when `children` is a plain `ReactNode`.",
      },
    ],
    agentPrompt: [
      "Integrate ScrollPortal from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/scroll-portal.tsx` unchanged.",
      "3. Mount `<ScrollPortal>` at full width (`w-full`) without any ancestor `overflow-hidden` or `overflow-x-hidden` (use `overflow-x-clip` if horizontal clipping is needed) so `position: sticky` pins cleanly.",
      "4. Pass an image/video via `media`, and either plain JSX `children` (auto-reveals across progress 0.48–0.78) or a render prop `children={(progress) => ...}` (putting `useTransform` hooks inside a child component).",
      "5. Preserve GPU-composited `clip-path: inset(...)` expansion over `[0, 0.72]`, full-screen hold `[0.72, 1]`, inverse `mediaScale`, `pointerEvents` gating while hidden, and the `useReducedMotion()` static fallback.",
    ].join("\n"),
  },
  {
    slug: "chroma-wall",
    title: "ChromaWall",
    description:
      "Packed, infinitely drifting vertical columns of monochrome images that bloom into color on hover, softly dim surroundings, brake the column's drift, and cushion-squish neighboring tiles.",
    category: "Display",
    filePath: "src/registry/components/chroma-wall.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "images",
        type: "ChromaWallImage[]",
        defaultValue: "required",
        description:
          "Array of `{ src, alt, aspectRatio? }` image items distributed round-robin across columns. Returns `null` if empty.",
      },
      {
        name: "columns",
        type: "number",
        defaultValue: "4",
        description:
          "Desktop column count (clamped `2`–`6`). Automatically scales down to `2` on mobile and `3` on `sm` screens.",
      },
      {
        name: "speed",
        type: "number",
        defaultValue: "28",
        description:
          "Vertical drift speed in pixels per second with alternating column directions. Set to `0` to disable drifting.",
      },
      {
        name: "gap",
        type: "number",
        defaultValue: "14",
        description: "Pixel gap between columns and stacked tiles.",
      },
      {
        name: "radius",
        type: "number",
        defaultValue: "16",
        description: "Border radius in pixels applied to each image tile.",
      },
      {
        name: "pauseOnHover",
        type: "boolean",
        defaultValue: "true",
        description:
          "Smoothly brakes the hovered column's drift speed to `0` using exponential damping and resumes on leave.",
      },
      {
        name: "dimOthers",
        type: "boolean",
        defaultValue: "true",
        description:
          "Softly dims all non-hovered tiles to `opacity: 0.45` while one tile is focused or hovered.",
      },
      {
        name: "squish",
        type: "boolean",
        defaultValue: "true",
        description:
          "Enables neighbor cushion-squish above and below the hovered tile plus volume-preserving press micro-squash.",
      },
      {
        name: "masked",
        type: "boolean",
        defaultValue: "true",
        description:
          "Applies a vertical top/bottom linear gradient mask so drifting columns fade cleanly into the page.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Spring preset from `SPRINGS[feel]` controlling hover bloom and neighbor cushion-squish physics.",
      },
      {
        name: "onImageClick",
        type: "(image: ChromaWallImage, index: number) => void",
        defaultValue: "undefined",
        description:
          "Optional callback invoked when a tile is clicked or activated via keyboard (`Enter` / `Space`), passing the image and its original index.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Utility classes merged onto the outer wall container via cn() (set height here, e.g. `h-[520px]`).",
      },
    ],
    agentPrompt: [
      "Integrate ChromaWall from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/chroma-wall.tsx` unchanged.",
      "3. Render `<ChromaWall images={images} className=\"h-[520px] w-full\" />` with an explicit container height; replace placeholder URLs with your own local WebP assets or CDN URLs.",
      "4. Preserve native `<img>` rendering (no Next.js `remotePatterns` required), ResizeObserver stride wrapping, exponential pulley braking on hover, seam-safe neighbor squish, `aria-hidden=\"true\"` on duplicate loop copies, and `useReducedMotion()` static fallback.",
    ].join("\n"),
  },
  {
    slug: "shift-card",
    title: "ShiftCard",
    description:
      "A sticky scroll-driven split-reveal card that pins dead-center, glides smoothly left or right with subtle velocity-driven stretch and lean, reveals secondary content beside it, and unpins back to normal scroll.",
    category: "Display",
    filePath: "src/registry/components/shift-card.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        defaultValue: "required",
        description:
          "The card's main content. Stays visible throughout the entire scroll when `intro` is omitted, or crossfades in as the card shifts.",
      },
      {
        name: "intro",
        type: "React.ReactNode",
        defaultValue: "undefined",
        description:
          "Optional initial content displayed centered inside the card while pinned; crossfades smoothly into `children` with subtle vertical rise and blur during the shift.",
      },
      {
        name: "aside",
        type: "React.ReactNode",
        defaultValue: "required",
        description:
          "Secondary text or content that fades and sharpens in beside the card on desktop, or underneath on mobile.",
      },
      {
        name: "direction",
        type: '"left" | "right"',
        defaultValue: '"left"',
        description:
          "Side the card shifts toward on desktop; `aside` automatically reveals in the opposite column.",
      },
      {
        name: "scrollHeight",
        type: "string",
        defaultValue: '"240vh"',
        description:
          "Total height of the outer scroll track controlling how long the sticky pin, shift, and hold phases last.",
      },
      {
        name: "stickyClassName",
        type: "string",
        defaultValue: '"h-[100dvh]"',
        description:
          "Height classes for the pinned viewport frame; override (e.g. `h-[440px]`) when embedding inside a fixed-height `containerRef`.",
      },
      {
        name: "squish",
        type: "boolean",
        defaultValue: "true",
        description:
          "Enables subtle velocity-driven horizontal stretch and lean while the card glides on desktop.",
      },
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        defaultValue: "undefined",
        description:
          "Optional scrollable container ref passed to `useScroll({ container })`. Defaults to tracking `window` scroll.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Selects the high-damping scroll-smoothing spring derived from `SPRINGS[feel]` (`damping >= 36`) so mouse-wheel scrolling glides cleanly without bounce.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional classes merged onto the outer scroll track `<section>` via cn(). Avoid `overflow-hidden` here so `position: sticky` pins reliably.",
      },
      {
        name: "cardClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged into the monochrome zinc card surface.",
      },
      {
        name: "asideClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged into the `aside` reveal container.",
      },
    ],
    usage: `import { ShiftCard } from "@/components/ui/shift-card";

export function FeatureStory() {
  return (
    <ShiftCard
      direction="left"
      intro={
        <div className="py-6 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Pinned Stage
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">
            Start dead center.
          </h3>
        </div>
      }
      aside={
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Split Reveal
          </p>
          <h3 className="text-3xl font-semibold tracking-tight">
            Reveal the story in motion.
          </h3>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Scroll-driven choreography pins the card at center, glides it aside
            with subtle velocity stretch, and holds a balanced layout before
            releasing back to normal scroll.
          </p>
        </div>
      }
    >
      <div className="space-y-2">
        <p className="text-3xl font-semibold tracking-tight">60 fps</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Zero layout reflow with ResizeObserver centering and GPU transforms.
        </p>
      </div>
    </ShiftCard>
  );
}`,
    agentPrompt: [
      "Integrate ShiftCard from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/shift-card.tsx` unchanged.",
      "3. Mount `<ShiftCard>` without any ancestor `overflow-hidden` or `overflow-x-hidden` (use `overflow-x-clip` if horizontal clipping is needed) so `position: sticky` pins cleanly. Omit `containerRef` to track `window` scroll, or pass `containerRef` with matching `stickyClassName` inside a scrollable frame.",
      "4. Pass required `children` and `aside`, plus optional `intro` (crossfades cleanly into `children` during the shift), `direction` (`left` | `right`), `squish`, and `feel`.",
      "5. Preserve pixel-exact `ResizeObserver` + `matchMedia(\"(min-width: 768px)\")` dead-center offsets, high-damping `useSpring` scroll smoothing, clamped `useVelocity` stretch/lean, `pointerEvents` gating, and the `useReducedMotion()` static 2-column split fallback.",
    ].join("\n"),
  },
  {
    slug: "scroll-ribbon",
    title: "ScrollRibbon",
    description:
      "A scroll-driven variable-width calligraphy ribbon that draws itself naturally as you scroll past it, with flat-nib thickness modulation, velocity-driven nib pressure, and optional editorial overlay.",
    category: "Display",
    filePath: "src/registry/components/scroll-ribbon.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "preset",
        type: '"loop" | "wave" | "arc"',
        defaultValue: '"loop"',
        description:
          "Built-in right-to-left centerline curve (`loop` loop-de-loop, `wave` double S-curve, or `arc` sweeping diagonal). Overridden when `path` is supplied.",
      },
      {
        name: "path",
        type: "string",
        defaultValue: "undefined",
        description:
          "Optional custom SVG centerline `d` attribute string overriding `preset`.",
      },
      {
        name: "viewBox",
        type: "string",
        defaultValue: '"0 0 1200 320" (by preset)',
        description:
          "Optional custom SVG `viewBox`; defaults to `" +
          "0 0 1200 320" +
          "` for `loop`, `" +
          "0 0 1200 260" +
          "` for `wave`, and `" +
          "0 0 1200 220" +
          "` for `arc`.",
      },
      {
        name: "reverse",
        type: "boolean",
        defaultValue: "false",
        description:
          "Reverses the sampled centerline points so the ribbon draws from left to right instead of right to left.",
      },
      {
        name: "minWidth",
        type: "number",
        defaultValue: "4",
        description:
          "Minimum ribbon stroke thickness on sharp vertical twists, in SVG units.",
      },
      {
        name: "maxWidth",
        type: "number",
        defaultValue: "28",
        description:
          "Maximum ribbon stroke thickness on broad horizontal sweeps, in SVG units.",
      },
      {
        name: "nibAngle",
        type: "number",
        defaultValue: "28",
        description:
          "Virtual flat calligraphy nib angle in degrees controlling where the ribbon pinches thin versus flares thick.",
      },
      {
        name: "tone",
        type: '"mono" | "accent"',
        defaultValue: '"mono"',
        description:
          "`mono` uses `currentColor` for crisp black-on-light / white-on-dark ink; `accent` uses a scoped warm gold (`#D4AF37`) to deep cobalt (`#3B82F6`) SVG gradient.",
      },
      {
        name: "squish",
        type: "boolean",
        defaultValue: "true",
        description:
          "Enables subtle velocity-driven nib pressure that swells ribbon thickness during fast scrolls and relaxes smoothly at rest.",
      },
      {
        name: "offset",
        type: 'NonNullable<Parameters<typeof useScroll>[0]>["offset"]',
        defaultValue: '["start 85%", "end 35%"]',
        description:
          "`useScroll` target/viewport intersection offsets controlling when the ribbon begins and completes drawing.",
      },
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        defaultValue: "undefined",
        description:
          "Optional scrollable container ref passed to `useScroll({ container })`. Defaults to tracking `window` scroll.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Selects the high-damping scroll-smoothing spring derived from `SPRINGS[feel]` (`damping >= 36`) so mouse-wheel scrolling glides cleanly.",
      },
      {
        name: "children",
        type: "React.ReactNode | ((progress: MotionValue<number>) => React.ReactNode)",
        defaultValue: "undefined",
        description:
          "Optional overlay layered over the ribbon. Plain JSX gently fades and rises in across progress `0.22–0.60`; a render function receives `smoothProgress`.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the outer wrapper `<div>` via cn().",
      },
      {
        name: "svgClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the `<svg>` element.",
      },
    ],
    usage: `import { ScrollRibbon } from "@/components/ui/scroll-ribbon";

// 1. Standalone section divider
export function RibbonDivider() {
  return <ScrollRibbon preset="loop" tone="mono" />;
}

// 2. Woven behind an editorial headline
export function EditorialRibbon() {
  return (
    <ScrollRibbon preset="loop" tone="accent" maxWidth={32}>
      <h2 className="text-3xl font-semibold tracking-tight">
        Built to flow between sections.
      </h2>
    </ScrollRibbon>
  );
}`,
    agentPrompt: [
      "Integrate ScrollRibbon from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/scroll-ribbon.tsx` unchanged.",
      "3. Render `<ScrollRibbon />` directly in normal document flow (not sticky/pinned) as a divider, or pass `children` to layer an editorial overlay that fades and rises in as the ribbon draws.",
      "4. Use `preset` (`loop` | `wave` | `arc`) or a custom `path` + `viewBox`, plus `tone` (`mono` | `accent`), `reverse`, `minWidth`, `maxWidth`, `nibAngle`, and `squish`.",
      "5. Preserve pre-sampled flat-nib polygon ribbon construction from `0` to `progress` (zero self-intersection bleed, zero per-frame React re-renders), `useId()`-scoped accent gradient, high-damping `useSpring`, and `useReducedMotion()` static completed ribbon fallback.",
    ].join("\n"),
  },
  {
    slug: "invert-walls",
    title: "InvertWalls",
    description:
      "A sticky scroll-driven reveal where two opposing walls sweep inward horizontally or vertically to invert the colors of whatever content sits inside them at 60fps with zero DOM duplication.",
    category: "Display",
    filePath: "src/registry/components/invert-walls.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        defaultValue: "required",
        description:
          "Centered stage content that gets cleanly inverted as the two walls sweep across it. Stays fully interactive with zero DOM duplication.",
      },
      {
        name: "axis",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description:
          "Direction the opposing walls slide: `horizontal` sweeps in from left and right; `vertical` sweeps in from top and bottom.",
      },
      {
        name: "reverse",
        type: "boolean",
        defaultValue: "false",
        description:
          "Starts fully inverted/closed and pulls the two walls apart as you scroll instead of closing them.",
      },
      {
        name: "scrollHeight",
        type: "string",
        defaultValue: '"220vh"',
        description:
          "Total height of the outer scroll track controlling how long the sticky pin and sweep last.",
      },
      {
        name: "stickyClassName",
        type: "string",
        defaultValue: '"h-[100dvh]"',
        description:
          "Height classes for the pinned viewport frame; override (e.g. `h-[440px]`) when embedding inside a fixed-height `containerRef`.",
      },
      {
        name: "squish",
        type: "boolean",
        defaultValue: "true",
        description:
          "Applies subtle velocity-driven compression along the active axis plus a tactile settle pulse as the walls meet at center.",
      },
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        defaultValue: "undefined",
        description:
          "Optional scrollable container ref passed to `useScroll({ container })`. Defaults to tracking `window` scroll.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Selects the high-damping scroll-smoothing spring derived from `SPRINGS[feel]` (`damping >= 36`) so discrete wheel scrolling glides cleanly without seam jitter.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional classes merged onto the outer scroll track `<section>` via cn(). Avoid `overflow-hidden` here so `position: sticky` pins reliably.",
      },
      {
        name: "contentClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged into the centered content wrapper.",
      },
    ],
    usage: `import { InvertWalls } from "@/components/ui/invert-walls";

// Zero DOM duplication — children stay fully interactive under mix-blend-mode: difference.
export function ContrastSection() {
  return (
    <InvertWalls axis="horizontal" scrollHeight="220vh">
      <div className="max-w-lg rounded-2xl border-2 border-zinc-950 bg-white p-10 text-center dark:border-white dark:bg-zinc-950">
        <h2 className="text-4xl font-bold tracking-tight">
          Flip the entire canvas.
        </h2>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          Walls sweep inward to invert borders, text, and buttons at 60fps.
        </p>
      </div>
    </InvertWalls>
  );
}`,
    agentPrompt: [
      "Integrate InvertWalls from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/invert-walls.tsx` unchanged.",
      "3. Mount `<InvertWalls>` without any ancestor `overflow-hidden` or `overflow-x-hidden` (use `overflow-x-clip` if needed) so `position: sticky` pins cleanly. Omit `containerRef` to track `window` scroll, or pass `containerRef` with matching `stickyClassName` inside a scrollable frame.",
      "4. Keep high-contrast monochrome surfaces inside `children` so `mix-blend-difference` produces crisp inversion; children remain fully clickable (`pointer-events-none` on the wall overlay).",
      "5. Preserve `isolate` on the opaque sticky stage, the unified `mix-blend-difference` wall wrapper (prevents double-inversion on the 1px overlap seam), high-damping `useSpring`, velocity/impact `squish`, `aria-hidden=\"true\"` on decorative walls, and `useReducedMotion()` static fallback.",
    ].join("\n"),
  },
  {
    slug: "bouncy-text",
    title: "BouncyText",
    description:
      "Per-character kinetic typography with gravity drop or pop entrances and interactive letter squash-and-hop physics.",
    category: "Text",
    filePath: "src/registry/components/bouncy-text.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "text",
        type: "string",
        defaultValue: "required",
        description:
          "Plain text string tokenized into words and per-character animated spans.",
      },
      {
        name: "as",
        type: '"h1" | "h2" | "h3" | "p" | "span"',
        defaultValue: '"span"',
        description: "Semantic HTML tag rendered as the outer wrapper element.",
      },
      {
        name: "entrance",
        type: '"drop" | "pop" | "none"',
        defaultValue: '"drop"',
        description:
          "Selects baseline gravity drop-and-squash, spring scale pop, or no entrance motion.",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "true",
        description:
          "Enables per-letter hover hop and tap squash interactions.",
      },
      {
        name: "stagger",
        type: "number",
        defaultValue: "0.035",
        description:
          "Delay interval in seconds between consecutive character entrances.",
      },
      {
        name: "delay",
        type: "number",
        defaultValue: "0",
        description:
          "Initial delay in seconds before the first character begins entering.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Scales drop height, impact squash, hover hop height, and spring settle.",
      },
      {
        name: "washColors",
        type: "string[]",
        defaultValue: "undefined",
        description:
          "Optional color stops swept across each letter in a staggered wave before settling back to native text color.",
      },
      {
        name: "washDuration",
        type: "number",
        defaultValue: "0.9",
        description:
          "Duration in seconds for each letter's color wave sweep when washColors is provided.",
      },
      {
        name: "washDelay",
        type: "number",
        defaultValue: "delay",
        description:
          "Initial delay in seconds before the staggered color wave starts.",
      },
      {
        name: "washBaseColor",
        type: "string",
        defaultValue: "zinc-950 / white",
        description:
          "Optional CSS start and end color for the wash wave (defaults to zinc-950 in light mode and white in dark mode).",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Typography and layout classes merged onto the outer wrapper with cn().",
      },
    ],
    agentPrompt: [
      "Integrate BouncyText from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/bouncy-text.tsx` unchanged.",
      "3. Render `<BouncyText as=\"h1\" text=\"Squash UI\" feel=\"playful\" />` and control `entrance` (`drop` | `pop` | `none`), `interactive`, `stagger`, and `delay`.",
      "4. Keep typography monochrome zinc with no gradient text fills or endless idle wobble loops.",
      "5. Preserve `aria-label={text}` on the outer wrapper, `aria-hidden=\"true\"` on letter spans, word-safe wrapping, and `useReducedMotion()` fallback.",
    ].join("\n"),
  },
  {
    slug: "wash-text",
    title: "WashText",
    description:
      "Smooth diagonal color-wave text animation clipped directly to typography that glides across once and settles into crisp solid text.",
    category: "Text",
    filePath: "src/registry/components/wash-text.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: [],
    props: [
      {
        name: "as",
        type: '"h1" | "h2" | "h3" | "p" | "span"',
        defaultValue: '"span"',
        description: "Semantic HTML element rendered as the wrapper.",
      },
      {
        name: "colors",
        type: "string[]",
        defaultValue: '["#a1a1aa", "#52525b", "#d4d4d8"]',
        description:
          "Array of 2–4 CSS color stops forming the diagonal wave band.",
      },
      {
        name: "baseColor",
        type: "string",
        defaultValue: "zinc-950 / white",
        description:
          "Optional CSS color the text starts and settles on. Automatically adapts via --wash-base to zinc-950 (light) and white (dark) when omitted.",
      },
      {
        name: "angle",
        type: "number",
        defaultValue: "125",
        description: "Diagonal linear-gradient sweep angle in degrees.",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "1.65",
        description: "Duration in seconds for the color wave to glide across.",
      },
      {
        name: "delay",
        type: "number",
        defaultValue: "0.05",
        description: "Delay in seconds before the sweep starts.",
      },
      {
        name: "trigger",
        type: '"mount" | "inView"',
        defaultValue: '"mount"',
        description:
          "Runs immediately on mount or once when scrolled into view via useInView.",
      },
      {
        name: "onComplete",
        type: "() => void",
        defaultValue: "undefined",
        description:
          "Callback invoked once after the wave settles into native solid text.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        defaultValue: "required",
        description: "Single-line or multi-line text content to animate.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Typography and spacing classes merged onto the wrapper with cn().",
      },
    ],
    agentPrompt: [
      "Integrate WashText from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts` and `src/registry/components/wash-text.tsx` unchanged (no `springs.ts` dependency required).",
      "3. Wrap headlines or key copy with `<WashText as=\"h2\" trigger=\"inView\">...</WashText>` for below-the-fold scroll reveals, or keep the default `trigger=\"mount\"` for above-the-fold text.",
      "4. Keep the monochrome zinc sheen by default, or pass a 2–4 stop `colors` array (and optional `baseColor`) for custom brand palettes—never loop the wave.",
      "5. Preserve automatic settle to native solid text on completion, `pb-1` descender clearance, and `useReducedMotion()` immediate static fallback.",
    ].join("\n"),
  },
  {
    slug: "squash-swap",
    title: "SquashSwap",
    description:
      "An inline rotating-word pill that cycles through words with a bottom-anchored vertical squash-and-stretch transition and smooth spring width sizing.",
    category: "Text",
    filePath: "src/registry/components/squash-swap.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "words",
        type: "string[]",
        defaultValue: "required",
        description:
          "Ordered list of words to cycle through. Returns null when empty and renders statically with no timer when given a single word.",
      },
      {
        name: "interval",
        type: "number",
        defaultValue: "2500",
        description:
          "Duration in milliseconds between word swaps while visible and not paused.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Selects the spring rebound preset and volume-preserving squeeze intensity.",
      },
      {
        name: "pauseOnHover",
        type: "boolean",
        defaultValue: "true",
        description:
          "Pauses automatic cycling while the pointer hovers over the pill.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind classes merged onto the rounded pill container with cn() for customizing padding, radius, or colors.",
      },
      {
        name: "textClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Optional Tailwind classes applied directly to the rendered word span.",
      },
    ],
    agentPrompt: [
      "Integrate SquashSwap from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/squash-swap.tsx` unchanged.",
      "3. Place `<SquashSwap words={[\"Components\", \"UI\", \"Motion\", \"Interfaces\"]} feel=\"playful\" />` inline inside a heading or sentence, and customize `interval`, `pauseOnHover`, `className`, or `textClassName`.",
      "4. Keep the monochrome zinc pill palette with dark: support—do NOT add purple/neon gradients, heavy shadows, or `aria-live=\"polite\"` on the auto-cycling pill.",
      "5. Preserve the two-layer width/squash separation, hidden ResizeObserver sizer, `origin-bottom` anchor, visibility pause, and `useReducedMotion()` opacity crossfade.",
    ].join("\n"),
  },
  {
    slug: "chase-text",
    title: "ChaseText",
    description:
      "A staggered letter-by-letter text reveal with a traveling two-letter color highlight trail and a restrained physical pop that settles back to the base text color.",
    category: "Text",
    filePath: "src/registry/components/chase-text.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "text",
        type: "string",
        defaultValue: "required",
        description:
          "Plain text string split safely by words and Unicode characters (`Array.from`) with running non-space indexing.",
      },
      {
        name: "color",
        type: "string | string[]",
        defaultValue: '"#D4AF37"',
        description:
          "Highlight trail color (warm gold by default). Pass a `string[]` to cycle per visible non-space character; empty arrays safely fall back to `#D4AF37`.",
      },
      {
        name: "stagger",
        type: "number",
        defaultValue: "0.055",
        description:
          "Stagger interval in seconds between consecutive non-space characters.",
      },
      {
        name: "delay",
        type: "number",
        defaultValue: "0",
        description:
          "Initial delay in seconds before the first character begins revealing.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"snappy"',
        description:
          "Selects the restrained spring preset derived from `SPRINGS[feel]` for the per-letter pop.",
      },
      {
        name: "loop",
        type: "boolean",
        defaultValue: "false",
        description:
          "When `true`, smoothly re-runs the traveling color highlight and micro-pop while scrolled into view.",
      },
      {
        name: "loopDelay",
        type: "number",
        defaultValue: "1800",
        description:
          "Pause duration in milliseconds between completed sweep cycles when `loop` is enabled.",
      },
      {
        name: "as",
        type: '"span" | "p" | "h1" | "h2" | "h3" | "h4" | "div"',
        defaultValue: '"span"',
        description: "Semantic HTML element rendered as the root wrapper.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Typography and color classes merged onto the root wrapper with cn().",
      },
    ],
    agentPrompt: [
      "Integrate ChaseText from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/chase-text.tsx` unchanged.",
      "3. Render `<ChaseText as=\"h1\" text=\"Squash UI\" color=\"#D4AF37\" />` for a single-color gold chase, or pass a `string[]` palette (e.g. `color={[\"#EAB308\", \"#3B82F6\", \"#10B981\", \"#F43F5E\"]}`) with optional `loop` and `feel`.",
      "4. Preserve base text color inheritance via `currentColor` and the overlaid highlight span (zero `currentColor` interpolation glitches).",
      "5. Keep `<span className=\"sr-only\">{text}</span>`, `aria-hidden=\"true\"` on animated characters, word-safe wrapping, `useInView` triggering, and `useReducedMotion()` plain-text fallback.",
    ].join("\n"),
  },
  {
    slug: "morph-text",
    title: "MorphText",
    description:
      "Smooth liquid-melt typography that morphs between words using an SVG alpha-threshold filter and inverse blur curves while keeping settled text razor-sharp.",
    category: "Text",
    filePath: "src/registry/components/morph-text.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    registryDependencies: [],
    props: [
      {
        name: "texts",
        type: "string[]",
        defaultValue: "required",
        description:
          "Ordered array of words or phrases to morph between. Returns null if empty, or renders statically if length is 1.",
      },
      {
        name: "morphTime",
        type: "number",
        defaultValue: "1",
        description:
          "Duration in seconds of each liquid-melt transition between consecutive words.",
      },
      {
        name: "cooldownTime",
        type: "number",
        defaultValue: "1.8",
        description:
          "Pause duration in seconds between morphs while the SVG filter is stripped so settled text stays razor-sharp.",
      },
      {
        name: "as",
        type: '"span" | "p" | "h1" | "h2" | "h3" | "h4" | "div"',
        defaultValue: '"span"',
        description: "Semantic HTML tag rendered as the root wrapper.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Typography and color classes merged onto the root wrapper via cn(). Bold weights (font-bold) produce the sharpest liquid fusion.",
      },
    ],
    agentPrompt: [
      "Integrate MorphText from Squash UI into this project:",
      "1. Ensure `clsx` and `tailwind-merge` are installed (no `motion` required).",
      "2. Add `src/lib/utils.ts` and `src/registry/components/morph-text.tsx` unchanged.",
      "3. Render `<MorphText as=\"h1\" texts={[\"Tactile\", \"Liquid\", \"Seamless\", \"Squash\"]} className=\"text-5xl font-bold tracking-tight\" />` using bold typography so the SVG threshold filter fuses strokes cleanly.",
      "4. Preserve unique `useId()` SVG filter IDs, expanded filter bounds (`x=\"-15%\" y=\"-25%\" width=\"130%\" height=\"150%\"`), filter stripping during cooldown, IntersectionObserver off-screen pausing, `aria-live=\"polite\"` sr-only text, and the `prefers-reduced-motion: reduce` fallback.",
    ].join("\n"),
  },
  {
    slug: "velocity-text",
    title: "VelocityText",
    description:
      "An infinite horizontal marquee that drifts calmly at rest, accelerates and skews smoothly with scroll velocity, and reverses direction when scrolling up.",
    category: "Text",
    filePath: "src/registry/components/velocity-text.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "texts",
        type: "string[]",
        defaultValue: "required",
        description:
          "Array of strings rendered as infinite scrolling rows; even and odd rows automatically drift in opposing directions.",
      },
      {
        name: "baseVelocity",
        type: "number",
        defaultValue: "48",
        description:
          "Base horizontal drift speed in pixels per second at rest. Set to `0` so text moves only while scrolling.",
      },
      {
        name: "velocityFactor",
        type: "number",
        defaultValue: "4",
        description:
          "Multiplier controlling how strongly scroll speed boosts marquee travel speed.",
      },
      {
        name: "skew",
        type: "number",
        defaultValue: "6",
        description:
          "Maximum subtle `skewX` angle in degrees during fast scrolls. Set to `0` to disable velocity skew.",
      },
      {
        name: "separator",
        type: "string",
        defaultValue: "undefined",
        description:
          'Optional subtle separator rendered between repeated copies (e.g. `" · "` or `" — "`).',
      },
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        defaultValue: "undefined",
        description:
          "Optional scrollable container ref passed to `useScroll({ container })`. Defaults to tracking `window` scroll.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"snappy"',
        description:
          "Selects the critically damped velocity smoothing spring derived from `SPRINGS[feel]`.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Utility classes merged onto the outer wrapper containing all marquee rows.",
      },
      {
        name: "rowClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Typography classes applied to each scrolling row (font size, weight, tracking, color).",
      },
    ],
    agentPrompt: [
      "Integrate VelocityText from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/velocity-text.tsx` unchanged.",
      "3. For full-page scroll tracking, render `<VelocityText texts={[\"Squash UI\", \"Tactile Motion\"]} separator=\" · \" rowClassName=\"text-5xl font-bold tracking-tight\" />`; pass `containerRef={scrollRef}` inside nested scrollable containers.",
      "4. Preserve ResizeObserver dynamic copy measurement, pixel-exact modulo wrapping via `useMotionValue`/`useTransform`, critically damped scroll-velocity smoothing, `useInView` off-screen pausing, single `sr-only` text with `aria-hidden=\"true\"` marquee tracks, and `useReducedMotion()` static fallback.",
    ].join("\n"),
  },
  {
    slug: "peel-text",
    title: "PeelText",
    description:
      "Deck-of-cards kinetic typography where each letter unfolds from behind its neighbor while shifting through accent colors and settling seamlessly into base text.",
    category: "Text",
    filePath: "src/registry/components/peel-text.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "text",
        type: "string",
        defaultValue: "required",
        description:
          "Plain text string split safely by words and Unicode characters (`Array.from`) with running non-space indexing.",
      },
      {
        name: "colors",
        type: "string[]",
        defaultValue: '["#D4AF37", "#3B82F6", "#F43F5E"]',
        description:
          "Array of 1–3+ hex accent colors each character shifts through during its glide before revealing base text. Empty arrays fall back to the default triad.",
      },
      {
        name: "stagger",
        type: "number",
        defaultValue: "0.045",
        description:
          "Stagger interval in seconds between consecutive non-space characters.",
      },
      {
        name: "delay",
        type: "number",
        defaultValue: "0",
        description:
          "Initial delay in seconds before the first character starts peeling.",
      },
      {
        name: "direction",
        type: '"left" | "right"',
        defaultValue: '"left"',
        description:
          'Side each character unfolds from. `"left"` slides letters out from behind their left neighbor; `"right"` unfolds right-to-left.',
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"snappy"',
        description:
          "Selects the smooth damped spring preset derived from `SPRINGS[feel]` for each letter's horizontal glide.",
      },
      {
        name: "as",
        type: '"span" | "p" | "h1" | "h2" | "h3" | "h4" | "div"',
        defaultValue: '"span"',
        description: "Semantic HTML element rendered as the root wrapper.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Typography and color classes merged onto the root wrapper via cn().",
      },
    ],
    agentPrompt: [
      "Integrate PeelText from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/peel-text.tsx` unchanged.",
      "3. Render `<PeelText as=\"h1\" text=\"Built to feel tactile.\" colors={[\"#D4AF37\", \"#3B82F6\", \"#F43F5E\"]} className=\"text-5xl font-bold tracking-tight\" />`, or pass a 2-color array and `direction=\"right\"`.",
      "4. Preserve proportional `em` slide offsets, stacking `zIndex`, hex-only color interpolation on the overlay span with zero `currentColor` bleed, `useInView` triggering, `<span className=\"sr-only\">{text}</span>`, and `useReducedMotion()` plain-text fallback.",
    ].join("\n"),
  },
  {
    slug: "reactive-dot-grid",
    title: "ReactiveDotGrid",
    description:
      "A lightweight HTML5 canvas dot-matrix background whose dots subtly repel from the cursor with damped spring physics and automatic idle-sleep.",
    category: "Backgrounds",
    filePath: "src/registry/components/reactive-dot-grid.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    registryDependencies: [],
    props: [
      {
        name: "spacing",
        type: "number",
        defaultValue: "26",
        description: "Distance in pixels between adjacent dot centers.",
      },
      {
        name: "radius",
        type: "number",
        defaultValue: "1.15",
        description: "Base radius in pixels of each dot at rest.",
      },
      {
        name: "interactionRadius",
        type: "number",
        defaultValue: "150",
        description:
          "Cursor influence radius in pixels within which dots repel and brighten.",
      },
      {
        name: "maxOffset",
        type: "number",
        defaultValue: "7",
        description:
          "Maximum radial displacement in pixels when pushed away from the cursor.",
      },
      {
        name: "masked",
        type: "boolean",
        defaultValue: "true",
        description:
          "Applies a soft radial CSS mask that fades the dot grid smoothly toward the container edges.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional utility classes merged onto the outer wrapper via cn().",
      },
    ],
    agentPrompt: [
      "Integrate ReactiveDotGrid from Squash UI into this project:",
      "1. Ensure `clsx` and `tailwind-merge` are installed (no `motion` required).",
      "2. Add `src/lib/utils.ts` and `src/registry/components/reactive-dot-grid.tsx` unchanged.",
      "3. Place `<ReactiveDotGrid className=\"-z-10\" />` inside a `relative isolate overflow-hidden` container (such as a hero section or feature card).",
      "4. Preserve DPR capping at 2, ResizeObserver, light/dark MutationObserver detection, `pointer-events-none`, `aria-hidden=\"true\"`, `prefers-reduced-motion: reduce` static fallback, and the idle-sleep `requestAnimationFrame` loop.",
    ].join("\n"),
  },
  {
    slug: "elastic-grid",
    title: "ElasticGrid",
    description:
      "A lightweight HTML5 canvas line grid that bends radially around the cursor like a taut rubber mesh and rebounds smoothly back to crisp straight lines.",
    category: "Backgrounds",
    filePath: "src/registry/components/elastic-grid.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    registryDependencies: [],
    props: [
      {
        name: "cellSize",
        type: "number",
        defaultValue: "40",
        description: "Spacing in pixels between horizontal and vertical grid lines.",
      },
      {
        name: "lineWidth",
        type: "number",
        defaultValue: "1",
        description: "Stroke width in pixels for rendered grid lines.",
      },
      {
        name: "interactionRadius",
        type: "number",
        defaultValue: "170",
        description:
          "Cursor influence radius in pixels within which mesh vertices bend and segments brighten.",
      },
      {
        name: "strength",
        type: "number",
        defaultValue: "16",
        description:
          "Maximum radial vertex displacement in pixels around the cursor.",
      },
      {
        name: "masked",
        type: "boolean",
        defaultValue: "true",
        description:
          "Applies a soft radial CSS mask that fades the line grid smoothly toward the container edges.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional utility classes merged onto the canvas element via cn().",
      },
    ],
    agentPrompt: [
      "Integrate ElasticGrid from Squash UI into this project:",
      "1. Ensure `clsx` and `tailwind-merge` are installed (no `motion` required).",
      "2. Add `src/lib/utils.ts` and `src/registry/components/elastic-grid.tsx` unchanged.",
      "3. Place `<ElasticGrid className=\"-z-10\" />` inside a `relative isolate overflow-hidden` container so the mesh stretches behind your content.",
      "4. Preserve the 1-cell overscan perimeter, damped spring rebound, batched rest-line rendering with local cursor brightening, DPR capping at 2, ResizeObserver, `prefers-reduced-motion: reduce` static grid fallback, and idle-sleep `requestAnimationFrame` loop.",
    ].join("\n"),
  },
  {
    slug: "warp-grid",
    title: "WarpGrid",
    description:
      "A lightweight HTML5 canvas line grid that physically bends, stretches, and bows with scroll velocity before springing smoothly back to flat straight lines.",
    category: "Backgrounds",
    filePath: "src/registry/components/warp-grid.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    registryDependencies: [],
    props: [
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        defaultValue: "undefined",
        description:
          "Optional scrollable element ref. Defaults to tracking `window.scrollY`; pass a ref to track `containerRef.current.scrollTop` inside nested scrollable containers.",
      },
      {
        name: "cellSize",
        type: "number",
        defaultValue: "44",
        description:
          "Spacing in pixels between horizontal and vertical grid lines at rest.",
      },
      {
        name: "lineWidth",
        type: "number",
        defaultValue: "1",
        description: "Stroke width in pixels for rendered grid lines.",
      },
      {
        name: "strength",
        type: "number",
        defaultValue: "28",
        description:
          "Maximum vertical quadratic bow displacement in pixels during fast scrolling.",
      },
      {
        name: "masked",
        type: "boolean",
        defaultValue: "true",
        description:
          "Applies a soft radial CSS mask that fades the line grid smoothly toward the container edges.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional utility classes merged onto the canvas element via cn().",
      },
    ],
    agentPrompt: [
      "Integrate WarpGrid from Squash UI into this project:",
      "1. Ensure `clsx` and `tailwind-merge` are installed (no `motion` required).",
      "2. Add `src/lib/utils.ts` and `src/registry/components/warp-grid.tsx` unchanged.",
      "3. For full-page backgrounds tracking `window.scrollY`, mount `<WarpGrid className=\"fixed inset-0 -z-10\" />`; for nested scrollable containers, pass `containerRef={scrollRef}` inside a sticky backdrop layer.",
      "4. Preserve DPR capping at 2, ResizeObserver, light/dark MutationObserver detection, `prefers-reduced-motion: reduce` static fallback, overscan rows, and the idle-sleep `requestAnimationFrame` loop.",
    ].join("\n"),
  },
  {
    slug: "domino-text",
    title: "DominoText",
    description:
      "3D kinetic typography where letters smoothly topple into the next font like falling dominos across cycling 2D directions with zero horizontal layout jitter.",
    category: "Text",
    filePath: "src/registry/components/domino-text.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "text",
        type: "string",
        defaultValue: "required",
        description:
          "Plain text string split by words and Unicode characters with per-character ghost locking.",
      },
      {
        name: "fonts",
        type: "Array<string | DominoFont>",
        defaultValue: "4 CSS-safe stacks",
        description:
          "Contrasting font families (or `{ family, weight, style, scale }` objects) cycled across waves.",
      },
      {
        name: "directions",
        type: "DominoDirection[]",
        defaultValue: '["ltr", "rtl", "bl-tr", "tr-bl", "tl-br", "br-tl"]',
        description:
          "Ordered 2D unit-vector wave directions cycled across consecutive transitions.",
      },
      {
        name: "interval",
        type: "number",
        defaultValue: "2600",
        description:
          "Milliseconds between automatic domino waves when `trigger` is set to `'auto'`.",
      },
      {
        name: "stagger",
        type: "number",
        defaultValue: "0.045",
        description:
          "Stagger delay in seconds between adjacent characters projected along the active wave vector.",
      },
      {
        name: "trigger",
        type: '"auto" | "hover" | "click"',
        defaultValue: '"auto"',
        description:
          "Drives font waves automatically in view, on pointer hover, or on click.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"snappy"',
        description:
          "Shared spring preset controlling the incoming domino upright settle and subtle squash.",
      },
      {
        name: "as",
        type: '"span" | "p" | "h1" | "h2" | "h3" | "h4" | "div"',
        defaultValue: '"span"',
        description: "Semantic HTML tag rendered as the root wrapper.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional Tailwind typography and color utilities merged via cn().",
      },
    ],
    usage: `import { DominoText, type DominoFont } from "@/components/ui/domino-text";

const FONTS: DominoFont[] = [
  { family: "var(--font-syne), sans-serif", weight: 800, scale: 0.96 },
  { family: "var(--font-fraunces), Georgia, serif", style: "italic", weight: 600, scale: 1.04 },
  { family: "var(--font-pixelify-sans), ui-monospace, monospace", weight: 700, scale: 1.02 },
  { family: "var(--font-bebas-neue), Impact, sans-serif", weight: 400, scale: 1.16 },
];

export function DisplayHeadline() {
  return (
    <DominoText
      as="h1"
      text="Domino Effect"
      fonts={FONTS}
      interval={2600}
      stagger={0.045}
      feel="snappy"
      className="text-6xl font-semibold tracking-tight"
    />
  );
}`,
    agentPrompt: [
      "Integrate DominoText from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/domino-text.tsx` unchanged.",
      "3. Import `{ DominoText, type DominoFont }` from `@/registry/components/domino-text` and pass `text` plus an optional `fonts` array of strings or `{ family, weight, style, scale }` entries, `directions`, `interval`, `stagger`, `trigger`, and `feel`.",
      "4. Preserve per-character invisible ghost spans (for zero layout jitter), `ResizeObserver` + `document.fonts.ready` center measurement, `AnimatePresence` `custom` wave vectors, `sr-only` text for screen readers, and `useReducedMotion()` static fallback.",
    ].join("\n"),
  },
  {
    slug: "depth-text",
    title: "DepthText",
    description:
      "A sticky scroll-driven 3D rack-focus word sequence that cycles floating words along a vertical depth arc with subtle velocity squish and a tapered comet-tail progress bar.",
    category: "Text",
    filePath: "src/registry/components/depth-text.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: ["springs"],
    props: [
      {
        name: "words",
        type: "string[]",
        defaultValue: "required",
        description:
          "Ordered words that cycle through the 3D rack-focus depth arc as you scroll. Returns `null` if empty.",
      },
      {
        name: "scrollHeight",
        type: "string",
        defaultValue: "`${Math.max(180, words.length * 90)}vh`",
        description:
          "Total height of the outer scroll track controlling scroll room per word; override (e.g. `1450px`) inside fixed-height `containerRef` frames.",
      },
      {
        name: "stickyClassName",
        type: "string",
        defaultValue: '"h-[100dvh]"',
        description:
          "Height classes for the pinned viewport frame; match the container height when using `containerRef`.",
      },
      {
        name: "spread",
        type: "number",
        defaultValue: "150",
        description:
          "Vertical pixel spacing per word step along the 3D wheel arc.",
      },
      {
        name: "maxBlur",
        type: "number",
        defaultValue: "12",
        description:
          "Maximum Gaussian blur in pixels applied to off-focus words before they fade out.",
      },
      {
        name: "perspective",
        type: "number",
        defaultValue: "1000",
        description:
          "CSS 3D perspective distance in pixels applied to the word stage.",
      },
      {
        name: "squish",
        type: "boolean",
        defaultValue: "true",
        description:
          "Enables subtle velocity-driven vertical stretch and horizontal squeeze during fast scroll flicks.",
      },
      {
        name: "showProgress",
        type: "boolean",
        defaultValue: "true",
        description:
          "Displays the tapered comet-tail progress bar with word anchor ticks along the side of the pinned frame.",
      },
      {
        name: "progressPosition",
        type: '"left" | "right"',
        defaultValue: '"right"',
        description:
          "Side edge where the vertical comet-tail progress bar is anchored.",
      },
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        defaultValue: "undefined",
        description:
          "Optional scrollable container ref passed to `useScroll({ container })`. Defaults to tracking `window` scroll.",
      },
      {
        name: "feel",
        type: '"snappy" | "playful" | "bouncy"',
        defaultValue: '"playful"',
        description:
          "Selects the high-damping scroll-smoothing spring derived from `SPRINGS[feel]` (`damping >= 36`) so mouse-wheel scrolling glides cleanly without bounce.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Classes merged onto the outer scroll track `<section>` via cn(). Avoid `overflow-hidden` here so `position: sticky` pins reliably.",
      },
      {
        name: "wordClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Typography classes applied to each floating word (font size, weight, tracking, color).",
      },
    ],
    usage: `import * as React from "react";
import { DepthText } from "@/components/ui/depth-text";

const WORDS = ["Lightweight", "Copy-Paste", "Spring-Driven", "Zero Lock-In"];

// 1. Default window scroll
export function WindowDepthSequence() {
  return (
    <DepthText
      words={WORDS}
      wordClassName="text-5xl sm:text-7xl font-semibold tracking-tight"
    />
  );
}

// 2. Scoped inside a scrollable containerRef
export function FramedDepthSequence() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="h-[440px] w-full overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
    >
      <DepthText
        containerRef={scrollRef}
        scrollHeight="1450px"
        stickyClassName="h-[440px]"
        words={WORDS}
        wordClassName="text-4xl sm:text-6xl font-semibold tracking-tight"
      />
    </div>
  );
}`,
    agentPrompt: [
      "Integrate DepthText from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts`, `src/registry/lib/springs.ts`, and `src/registry/components/depth-text.tsx` unchanged.",
      "3. Mount `<DepthText words={...} />` without any ancestor `overflow-hidden` or `overflow-x-hidden` (use `overflow-x-clip` if horizontal clipping is needed) so `position: sticky` pins cleanly. Omit `containerRef` to track `window` scroll, or pass `containerRef` with matching `stickyClassName` inside a scrollable box.",
      "4. Customize `spread`, `maxBlur`, `perspective`, `squish`, `showProgress`, `progressPosition`, `feel`, and `wordClassName` while preserving the minimalist monochrome zinc aesthetic.",
      "5. Keep the internal `DepthWord` subcomponent (no hooks in loops), clamped `[0.08, 0.92]` scroll-to-index mapping, high-damping `useSpring`, tapered comet-tail `DepthProgress`, and `useReducedMotion()` static vertical stack fallback.",
    ].join("\n"),
  },
  {
    slug: "focal-stack",
    title: "FocalStack",
    description:
      "An infinite vertical kinetic typography background with container-query scaling and a 60fps optical center blur band that keeps foreground content legible.",
    category: "Backgrounds",
    filePath: "src/registry/components/focal-stack.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    registryDependencies: [],
    props: [
      {
        name: "words",
        type: "string[]",
        defaultValue: "required",
        description:
          "Ordered list of words stacked vertically into a continuous, seamlessly looping editorial column.",
      },
      {
        name: "speed",
        type: "number",
        defaultValue: "18",
        description:
          "Seconds per full vertical loop of the word list (lower is faster; 0 pauses scrolling). Scales naturally with container size.",
      },
      {
        name: "direction",
        type: '"up" | "down"',
        defaultValue: '"up"',
        description: "Vertical scroll direction of the stacked typography.",
      },
      {
        name: "align",
        type: '"left" | "center"',
        defaultValue: '"left"',
        description:
          "Inner text alignment within the centered intrinsic-width word column. Defaults to left-aligned for a sharp vertical Swiss edge.",
      },
      {
        name: "blurAmount",
        type: "number",
        defaultValue: "10",
        description:
          "Gaussian blur radius in pixels applied to the typography as it passes through the center optical band (0 disables blur).",
      },
      {
        name: "bandHeight",
        type: "number",
        defaultValue: "24",
        description:
          "Height of the center blur/dissolve band as a percentage of the container height (0 disables the band).",
      },
      {
        name: "offsetX",
        type: "string | number",
        defaultValue: "undefined",
        description:
          'Optional horizontal left offset override. When omitted, the intrinsic-width column is centered horizontally. Numbers are treated as percentages (e.g. `28` -> `"28%"`); strings accept any CSS length.',
      },
      {
        name: "pauseOnHover",
        type: "boolean",
        defaultValue: "false",
        description:
          "Smoothly brakes the vertical scroll to a stop while the pointer hovers over the container.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        defaultValue: "undefined",
        description:
          "Optional centered foreground overlay rendered above the optical blur band (for example, a brand wordmark or focal headline).",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional classes merged onto the outer `@container` wrapper via cn(). Pass background color and height here.",
      },
      {
        name: "textClassName",
        type: "string",
        defaultValue: "undefined",
        description:
          "Typography classes merged onto each stacked word (color, font size, weight, tracking, or leading).",
      },
    ],
    usage: `import { FocalStack } from "@/components/ui/focal-stack";

const WORDS = [
  "Clarity",
  "Layout",
  "Motion",
  "Speed",
  "Story",
  "Search",
  "Booking",
  "Photos",
  "Launch",
  "Care",
  "Design",
];

export function EditorialHero() {
  return (
    <FocalStack
      words={WORDS}
      speed={18}
      blurAmount={10}
      bandHeight={24}
      pauseOnHover
      className="h-[520px] w-full rounded-xl bg-[#0047FF]"
      textClassName="text-[#050505]"
    >
      <span className="text-3xl font-semibold tracking-tight text-white">
        Squash UI
      </span>
    </FocalStack>
  );
}`,
    agentPrompt: [
      "Integrate FocalStack from Squash UI into this project:",
      "1. Ensure `motion`, `clsx`, and `tailwind-merge` are installed.",
      "2. Add `src/lib/utils.ts` and `src/registry/components/focal-stack.tsx` unchanged.",
      "3. Mount `<FocalStack words={[...]} className=\"h-[520px] w-full bg-[#0047FF]\" textClassName=\"text-[#050505]\">...</FocalStack>` — keep the primitive theme-agnostic by supplying background and text colors via `className` and `textClassName`.",
      "4. Keep the `@container` wrapper with `cqw`-based `clamp(...)` typography scaling so the stacked column stays architectural across 9:16, 16:9, and preview card containers.",
      "5. Preserve the full-bleed progressive multi-step `backdrop-filter` blur stack with smootherstep-eased `mask-image` gradients, `useInView` offscreen pause, and `useReducedMotion()` static fallback.",
    ].join("\n"),
  },
];

export function getComponentsByCategory(): ComponentCategoryGroup[] {
  return COMPONENT_CATEGORIES.map((category) => ({
    category,
    components: COMPONENTS.filter(
      (component) => component.category === category
    ).sort((a, b) => a.title.localeCompare(b.title)),
  })).filter((group) => group.components.length > 0);
}

export function getComponentBySlug(slug: string): ComponentDoc | undefined {
  return COMPONENTS.find((component) => component.slug === slug);
}
