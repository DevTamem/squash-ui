<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Squash UI Architecture Rules

- **Brand naming**: Always write the display name as `Squash UI` in UI copy, metadata, and documentation; reserve `squash-ui` strictly for the repo name, package name, URLs, and paths.
- **Keep `src/registry/` strictly self-contained**: Files under `src/registry/` may only import from `react`, `motion/react`, `@/lib/utils`, `lucide-react` (only when necessary), and `@/registry/*`. Never import from `src/app/` or docs-specific code.
- **Minimalist monochrome zinc aesthetic**: Use Tailwind's `zinc` palette with `dark:` support and clean `focus-visible` rings. Do not add generic purple/neon gradients or heavy decorative shadows.
- **Motion carries the personality**: Use shared spring presets (`SPRINGS` and `SpringFeel`) from `@/registry/lib/springs` for tactile physics, and always respect `useReducedMotion()` from `motion/react` (disable spring transforms and fall back to minimal transitions when reduced motion is enabled).
- **Verification before finishing**: Always run `npx tsc --noEmit` and `npm run lint` before completing changes. Never leave dev servers (`npm run dev`) running in the background.
