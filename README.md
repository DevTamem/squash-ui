# Squash UI

Copy-paste React components with playful, physics-based animations built with Tailwind CSS and Motion.

**Live site:** [https://squash-ui.vercel.app](https://squash-ui.vercel.app)

## Quick Install (shadcn CLI)

Add any component directly to your project using `DevTamem/squash-ui/<component>`—required spring presets and npm dependencies are installed automatically. For example, to add `SquashButton`:

```bash
npx shadcn@latest add DevTamem/squash-ui/squash-button
```

## Components (9 Primitives)

- **SquashButton** — Bottom-anchored button with volume-preserving squash-and-stretch spring physics.
- **HopTabs** — Segmented tab bar whose active pill arcs in a parabola with takeoff and landing squash.
- **AnticipationToggle** — Switch with opposite-direction pullback anticipation, mid-flight stretch, and spring settle.
- **DropBadge** — Gravity drop-in badge and compact status dot with baseline impact squash and wobble.
- **HoldButton** — Hold-to-confirm button with monochrome progress fill, anticipation squash, and completion pop.
- **BouncyText** — Per-character kinetic typography with drop/pop entrances and interactive letter hop.
- **TiltCard** — Spring-smoothed 3D cursor-tracking card with subtle physical press thud.
- **PopCopyButton** — Clipboard button morphing Copy to Check with rotational spring overshoot.
- **WashText** — Diagonal color-wave text animation clipped to typography that glides across once and settles into solid text.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 (`clsx` + `tailwind-merge`)
- **Animation:** Motion (`motion/react`)
- **Icons:** Lucide React

## Local Development

Requires Node.js 22+ and npm.

```bash
git clone https://github.com/DevTamem/squash-ui.git
cd squash-ui
npm ci
npm run dev
```

Open `http://localhost:3000` to view the landing page, live playground, and docs.

### Registry & Verification Commands

```bash
npm run build:registry
npm run check:registry
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
```

## Documentation & Links

- [Contributing Guide](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)
- [Security Policy](./SECURITY.md)
- [License (MIT)](./LICENSE)
