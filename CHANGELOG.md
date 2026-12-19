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
- Interactive documentation shell and component showcase routes under `src/app/docs/`.
- Minimal playground landing page in `src/app/page.tsx`.
- Open-source repository standards: MIT `LICENSE`, GitHub Actions CI workflow, PR and issue templates, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `AGENTS.md`, and `README.md`.
