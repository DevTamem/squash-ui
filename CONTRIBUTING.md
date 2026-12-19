# Contributing to Squash UI

Thank you for your interest in contributing to **Squash UI**! This guide covers local development, git conventions, and component standards.

## Local Setup

Requires Node.js 22+ and npm.

```bash
git clone https://github.com/DevTamem/squash-ui.git
cd squash-ui
npm ci
npm run dev
```

Before opening a pull request, verify everything passes locally:

```bash
npm run check:registry
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
```

## Branching & Commits

- Always branch from an up-to-date `main` branch (e.g., `feat/squash-toggle`, `fix/button-focus-ring`, `docs/readme-update`, `chore/ci-tweaks`).
- Use [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat:` — new components, variants, or animation capabilities
  - `fix:` — bug fixes
  - `docs:` — documentation-only changes
  - `chore:` — tooling, CI, or repository maintenance

## Adding Components to `src/registry/components/`

Every component under `src/registry/` is designed to be copied directly into user projects. Follow these rules strictly:

1. **TypeScript**: Write strict TypeScript with exported prop interfaces and JSDoc comments documenting public props.
2. **Refs & Naming**: Wrap DOM-rendering components with `React.forwardRef` and set an explicit `displayName`.
3. **Class Merging**: Merge caller-supplied `className` values using `cn()` from `@/lib/utils`.
4. **Spring Physics**: Support the `feel?: SpringFeel` prop and consume `SPRINGS` from `@/registry/lib/springs`.
5. **Accessibility & Reduced Motion**: Use `useReducedMotion()` from `motion/react` to disable spring transforms and fall back to minimal transitions when reduced motion is enabled. Keep clean `focus-visible` rings and keyboard accessibility intact.
6. **Self-Contained Imports**: Files in `src/registry/` may only import from `react`, `motion/react`, `@/lib/utils`, `lucide-react` (when needed), and `@/registry/*`. Never import from `src/app/` or docs-only modules.
7. **Styling**: Stick to the minimalist monochrome `zinc` palette with `dark:` support—avoid decorative gradients or heavy shadows.

## Rebuilding the Registry

After adding or editing any file under `src/registry/`, regenerate the shadcn-compatible manifests in `public/r/` and verify they are up to date before committing:

```bash
npm run build:registry
npm run check:registry
```

CI runs `npm run check:registry` on every pull request to verify registry isolation (no imports from docs/app code) and ensure `public/r/*.json` stays in sync with `src/registry/`.
