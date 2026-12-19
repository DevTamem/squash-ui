# Squash UI

Copy-paste React components with playful, physics-based animations built with Tailwind CSS and Motion.

> **Status:** Early development (`v0.1` in progress). APIs, component props, and registry tooling are actively evolving.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 (`clsx` + `tailwind-merge`)
- **Animation:** Motion (`motion/react`)
- **Icons:** Lucide React

## Local Setup

Requires Node.js 22+ and npm.

```bash
git clone https://github.com/DevTamem/squash-ui.git
cd squash-ui
npm ci
npm run dev
```

Open `http://localhost:3000` to view the local playground.

### Verification Commands

```bash
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
```

## Documentation & Links

- [Contributing Guide](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)
- [License (MIT)](./LICENSE)
