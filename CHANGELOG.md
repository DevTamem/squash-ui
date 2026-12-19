# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Core utility helper `cn()` in `src/lib/utils.ts` using `clsx` and `tailwind-merge`.
- Spring physics presets (`SPRINGS` and `SpringFeel`) in `src/registry/lib/springs.ts` for `snappy`, `playful`, and `bouncy` feels.
- `SquashButton` component in `src/registry/components/squash-button.tsx` with volume-preserving squash-and-stretch transforms and `prefers-reduced-motion` support.
- `HopTabs` component in `src/registry/components/hop-tabs.tsx` with parabolic pill hop arcs, takeoff/landing squash-and-stretch, and arrow-key navigation.
- `AnticipationToggle` component in `src/registry/components/anticipation-toggle.tsx` with anticipation pullback, mid-flight stretch, and explicit pixel travel math.
- `DropBadge` component in `src/registry/components/drop-badge.tsx` with gravity drop-in, bottom-anchored impact squash, spring wobble, and dot mode.
- `HoldButton` component in `src/registry/components/hold-button.tsx` with pointer/keyboard hold-to-confirm progress fill, anticipation squash, and completion spring pop.
- `BouncyText` component in `src/registry/components/bouncy-text.tsx` with per-character drop/pop entrances, interactive letter squash-and-hop physics, and optional staggered `washColors` wave support.
- `TiltCard` component in `src/registry/components/tilt-card.tsx` with spring-smoothed 3D pointer tilt and subtle press thud.
- `PopCopyButton` component in `src/registry/components/pop-copy-button.tsx` with rotational spring Copy-to-Check icon morph and clipboard state handling.
- `WashText` component in `src/registry/components/wash-text.tsx` with diagonal gradient wave clipped to text, `mount` / `inView` triggers, automatic solid-text settle, and shared `SITE_WASH_COLORS` heading animations across the landing page, docs pages, and 404 page.
- Interactive landing page in `src/app/page.tsx` with `BouncyText` hero wordmark, live bento playground with global `HopTabs` feel control, philosophy section, and monochrome footer.
- `Cmd+K` / `Ctrl+K` command palette (`src/components/docs/command-menu.tsx`) searching all guides and components with full keyboard navigation.
- Zero-dependency shadcn-compatible registry builder (`scripts/build-registry.mjs`), generated `public/r/*.json` manifests, CI `check:registry` validation, and CLI / Manual install tabs across docs.
- SEO, dynamic favicon (`src/app/icon.tsx`), OpenGraph image (`src/app/opengraph-image.tsx`), `robots.ts`, `sitemap.ts`, and centralized `src/lib/site.ts` configuration.
- Interactive documentation shell and component showcase routes under `src/app/docs/`.
- Minimal playground landing page in `src/app/page.tsx`.
- Open-source repository standards: MIT `LICENSE`, GitHub Actions CI workflow, PR and issue templates, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `AGENTS.md`, and `README.md`.
