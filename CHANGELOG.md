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
- `BouncyText` component in `src/registry/components/bouncy-text.tsx` with per-character drop/pop entrances and interactive letter squash-and-hop physics.
- `TiltCard` component in `src/registry/components/tilt-card.tsx` with spring-smoothed 3D pointer tilt and subtle press thud.
- `PopCopyButton` component in `src/registry/components/pop-copy-button.tsx` with rotational spring Copy-to-Check icon morph and clipboard state handling.
- Interactive documentation shell and component showcase routes under `src/app/docs/`.
- Minimal playground landing page in `src/app/page.tsx`.
- Open-source repository standards: MIT `LICENSE`, GitHub Actions CI workflow, PR and issue templates, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `AGENTS.md`, and `README.md`.
