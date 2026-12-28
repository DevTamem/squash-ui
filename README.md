<div align="center">

# Squash UI

Copy-paste React components with tactile, physics-based motion — built with Tailwind CSS and Motion.

[![Live Site](https://img.shields.io/badge/site-squash--ui.vercel.app-27272a?style=flat-square&labelColor=18181b)](https://squash-ui.vercel.app)
[![Components](https://img.shields.io/badge/components-29_primitives-D4AF37?style=flat-square&labelColor=18181b)](https://squash-ui.vercel.app/components)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-27272a?style=flat-square&labelColor=18181b)](./tsconfig.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-27272a?style=flat-square&labelColor=18181b)](./LICENSE)

[Live Site](https://squash-ui.vercel.app) &middot; [Components](https://squash-ui.vercel.app/components) &middot; [Changelog](./CHANGELOG.md) &middot; [Contributing](./CONTRIBUTING.md)

</div>

<!-- Add a dark-mode hero screenshot or demo GIF here -->

## Highlights

- **Physics-first feel:** Volume-preserving squash-and-stretch powered by shared spring presets (`springs`).
- **Built for 60fps:** GPU-composited transforms, direct DOM/MotionValue updates, and idle-sleep canvas loops.
- **Copy-paste ownership:** Installed directly into your codebase via the `shadcn` CLI with automatic dependency resolution — no opaque npm lock-in.
- **Accessible by default:** Respects `prefers-reduced-motion`, includes screen-reader-safe text alternatives, and supports keyboard focus.

## Quick Start

Requires React, Tailwind CSS, and `shadcn/ui` initialized in your project.

Install any primitive directly from the official `shadcn/ui` registry directory under the `@squash` namespace. Shared spring presets (`lib/springs.ts`) and required npm dependencies are resolved automatically:

```bash
npx shadcn@latest add @squash/squash-button
```

Import and render it directly from your local components directory:

```tsx
import { SquashButton } from "@/components/ui/squash-button";

export function Example() {
  return <SquashButton feel="playful">Press me</SquashButton>;
}
```

Explore every component interactively — with live prop controls and source code — in the [Components browser](https://squash-ui.vercel.app/components).

## Components (29 Primitives)

Install any component below with `npx shadcn@latest add @squash/<slug>`.

### Backgrounds

| Component | Description | Install |
| --- | --- | --- |
| [ElasticGrid](https://squash-ui.vercel.app/components/elastic-grid) | Canvas line mesh that bends radially around the cursor and rebounds to crisp lines. | `elastic-grid` |
| [ReactiveDotGrid](https://squash-ui.vercel.app/components/reactive-dot-grid) | Idle-sleeping canvas dot matrix whose dots repel from the cursor with damped springs. | `reactive-dot-grid` |
| [WarpGrid](https://squash-ui.vercel.app/components/warp-grid) | Canvas line grid that bows and stretches with scroll velocity before springing flat. | `warp-grid` |

### Buttons

| Component | Description | Install |
| --- | --- | --- |
| [HoldButton](https://squash-ui.vercel.app/components/hold-button) | Hold-to-confirm button with monochrome progress fill, press squash, and completion pop. | `hold-button` |
| [PopCopyButton](https://squash-ui.vercel.app/components/pop-copy-button) | Clipboard copy button morphing Copy to Check with rotational spring overshoot. | `pop-copy-button` |
| [SquashButton](https://squash-ui.vercel.app/components/squash-button) | Bottom-anchored button with volume-preserving squash-and-stretch spring physics. | `squash-button` |
| [WaveOutButton](https://squash-ui.vercel.app/components/wave-out-button) | Sign-out button that blur-morphs into a staggered farewell text wave before dissolving away. | `wave-out-button` |

### Controls

| Component | Description | Install |
| --- | --- | --- |
| [AnticipationToggle](https://squash-ui.vercel.app/components/anticipation-toggle) | Switch with opposite pullback anticipation, mid-flight stretch, and spring settle. | `anticipation-toggle` |
| [DotMenu](https://squash-ui.vercel.app/components/dot-menu) | Three-dot trigger whose dots drop into a column and stretch into action pills. | `dot-menu` |
| [HopTabs](https://squash-ui.vercel.app/components/hop-tabs) | Segmented tab bar whose active pill arcs in a parabola with takeoff and landing squash. | `hop-tabs` |
| [MorphStepper](https://squash-ui.vercel.app/components/morph-stepper) | Multi-step container with ResizeObserver height transitions, indicators, and async validation. | `morph-stepper` |
| [WipeMenu](https://squash-ui.vercel.app/components/wipe-menu) | Two-layer curtain drawer that drops from above and sweeps across in the item's accent color. | `wipe-menu` |

### Display

| Component | Description | Install |
| --- | --- | --- |
| [BlobLoader](https://squash-ui.vercel.app/components/blob-loader) | State-driven liquid blob preloader that morphs, pinches inward, and expands to reveal content. | `blob-loader` |
| [ChromaWall](https://squash-ui.vercel.app/components/chroma-wall) | Drifting monochrome photo columns that bloom into color on hover and cushion-squish neighbors. | `chroma-wall` |
| [DropBadge](https://squash-ui.vercel.app/components/drop-badge) | Gravity drop-in badge or status dot with baseline impact squash and wobble settle. | `drop-badge` |
| [InvertWalls](https://squash-ui.vercel.app/components/invert-walls) | Sticky scroll-driven opposing walls that sweep inward to invert content colors at 60fps. | `invert-walls` |
| [ScrollPortal](https://squash-ui.vercel.app/components/scroll-portal) | Pinned scroll-driven portal expanding from an inset frame to full-bleed via GPU clip-path. | `scroll-portal` |
| [ScrollRibbon](https://squash-ui.vercel.app/components/scroll-ribbon) | Scroll-driven variable-width calligraphy ribbon with flat-nib modulation and velocity pressure. | `scroll-ribbon` |
| [ShiftCard](https://squash-ui.vercel.app/components/shift-card) | Sticky scroll-driven split-reveal card that glides aside with velocity lean to reveal content. | `shift-card` |
| [TiltCard](https://squash-ui.vercel.app/components/tilt-card) | Spring-tracked 3D cursor-tilting card container with a subtle physical press thud. | `tilt-card` |

### Text

| Component | Description | Install |
| --- | --- | --- |
| [BouncyText](https://squash-ui.vercel.app/components/bouncy-text) | Per-character kinetic typography with drop/pop entrances and interactive letter squash-and-hop. | `bouncy-text` |
| [ChaseText](https://squash-ui.vercel.app/components/chase-text) | Staggered letter-by-letter reveal with a traveling color highlight trail and restrained pop. | `chase-text` |
| [DepthText](https://squash-ui.vercel.app/components/depth-text) | Sticky scroll-driven 3D rack-focus word sequence with velocity squish and comet-tail progress bar. | `depth-text` |
| [DominoText](https://squash-ui.vercel.app/components/domino-text) | 3D domino font-topple typography cycling across 2D directions with zero layout jitter. | `domino-text` |
| [MorphText](https://squash-ui.vercel.app/components/morph-text) | Liquid-melt word morphing via an SVG alpha-threshold filter that strips cleanly at rest. | `morph-text` |
| [PeelText](https://squash-ui.vercel.app/components/peel-text) | Deck-of-cards kinetic typography unfolding from behind neighbors through accent color shifts. | `peel-text` |
| [SquashSwap](https://squash-ui.vercel.app/components/squash-swap) | Inline rotating-word pill with bottom-anchored vertical squash and spring width sizing. | `squash-swap` |
| [VelocityText](https://squash-ui.vercel.app/components/velocity-text) | Infinite horizontal marquee that accelerates, skews, and reverses smoothly with scroll velocity. | `velocity-text` |
| [WashText](https://squash-ui.vercel.app/components/wash-text) | Diagonal color-wave sweep clipped directly to text that settles cleanly into solid ink. | `wash-text` |

## Tech Stack

| Layer | Package | Version |
| --- | --- | --- |
| Framework | Next.js (App Router) | `16.5.3` |
| UI Runtime | React | `19.3.1` |
| Language | TypeScript (strict) | `^5` |
| Styling | Tailwind CSS (`clsx`, `tailwind-merge`) | `4.3.3` |
| Animation | Motion (`motion/react`) | `^15.0.3` |
| Icons | Lucide React | `^1.94.0` |

## Project Structure

```text
squash-ui/
├── src/
│   ├── registry/               # Self-contained primitives & shared springs
│   ├── content/                # Component catalog, props, and navigation
│   └── app/                    # Landing page, /components browser, and docs
├── public/r/                   # Generated shadcn registry JSON artifacts
└── scripts/build-registry.mjs  # Registry compiler, alias rewriter, and validator
```

## Local Development

Requires Node.js 22+ and npm.

```bash
git clone https://github.com/DevTamem/squash-ui.git
cd squash-ui
npm ci
npm run dev
```

Open `http://localhost:3000` to view the landing page, `/components` browser, and docs.

### Registry & Verification

```bash
npm run build:registry  # Regenerate registry.json and public/r/*.json
npm run check:registry  # Verify registry artifacts match source files
npx next typegen        # Generate Next.js route and layout types
npx tsc --noEmit        # Run strict TypeScript typecheck
npm run lint            # Run ESLint across the codebase
npm run build           # Run full production Next.js build
```

## Documentation & License

- [Contributing Guide](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)
- [Security Policy](./SECURITY.md)
- [MIT License](./LICENSE)

Released under the [MIT License](./LICENSE).
