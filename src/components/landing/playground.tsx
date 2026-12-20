"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Bell, RotateCcw } from "lucide-react";

import { FadeIn } from "@/components/landing/fade-in";
import { SITE_WASH_COLORS } from "@/lib/site";
import { AnticipationToggle } from "@/registry/components/anticipation-toggle";
import { DropBadge } from "@/registry/components/drop-badge";
import { HoldButton } from "@/registry/components/hold-button";
import { HopTabs, type HopTabItem } from "@/registry/components/hop-tabs";
import { PopCopyButton } from "@/registry/components/pop-copy-button";
import { SquashButton } from "@/registry/components/squash-button";
import { TiltCard } from "@/registry/components/tilt-card";
import { WashText } from "@/registry/components/wash-text";
import type { SpringFeel } from "@/registry/lib/springs";

const FEEL_TABS: HopTabItem[] = [
  { value: "snappy", label: "Snappy" },
  { value: "playful", label: "Playful" },
  { value: "bouncy", label: "Bouncy" },
];

interface TileHeaderProps {
  title: string;
  href: string;
  action?: React.ReactNode;
}

function TileHeader({ title, href, action }: TileHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <Link
        href={href}
        className="group inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 rounded-sm"
      >
        <span>{title}</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 text-zinc-600 transition-colors group-hover:text-zinc-300"
          aria-hidden="true"
        />
      </Link>
      {action}
    </div>
  );
}

export function LandingPlayground() {
  const [feel, setFeel] = React.useState<SpringFeel>("playful");
  const [toggled, setToggled] = React.useState(true);
  const [badgeReplayKey, setBadgeReplayKey] = React.useState(0);
  const [confirmedCount, setConfirmedCount] = React.useState(0);

  return (
    <section
      aria-labelledby="playground-heading"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <FadeIn delay={0}>
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Interactive Playground
            </p>
            <WashText
              as="h2"
              id="playground-heading"
              trigger="inView"
              colors={SITE_WASH_COLORS}
              duration={3}
              className="text-2xl font-semibold tracking-tight text-zinc-100"
            >
              Feel the springs right here
            </WashText>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-500">Feel</span>
            <HopTabs
              tabs={FEEL_TABS}
              value={feel}
              onValueChange={(next) => setFeel(next as SpringFeel)}
              feel={feel}
              size="sm"
              aria-label="Global spring feel"
            />
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.08}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* SquashButton */}
        <div className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
          <TileHeader
            title="SquashButton"
            href="/docs/components/squash-button"
          />
          <div className="flex flex-1 flex-wrap items-center justify-center gap-3 py-6">
            <SquashButton feel={feel} variant="primary">
              Press me
            </SquashButton>
            <SquashButton feel={feel} variant="secondary">
              Secondary
            </SquashButton>
          </div>
          <p className="font-mono text-[11px] text-zinc-500">
            Bottom-anchored volume squash
          </p>
        </div>

        {/* AnticipationToggle */}
        <div className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
          <TileHeader
            title="AnticipationToggle"
            href="/docs/components/anticipation-toggle"
          />
          <div className="flex flex-1 items-center justify-center gap-3.5 py-6">
            <AnticipationToggle
              id="landing-toggle"
              checked={toggled}
              onCheckedChange={setToggled}
              feel={feel}
              size="lg"
              aria-label="Toggle spring physics preview"
            />
            <label
              htmlFor="landing-toggle"
              className="font-mono text-xs text-zinc-400 select-none cursor-pointer"
            >
              {toggled ? "ACTIVE" : "IDLE"}
            </label>
          </div>
          <p className="font-mono text-[11px] text-zinc-500">
            Pullback anticipation + mid-flight stretch
          </p>
        </div>

        {/* DropBadge */}
        <div className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
          <TileHeader
            title="DropBadge"
            href="/docs/components/drop-badge"
            action={
              <button
                type="button"
                onClick={() => setBadgeReplayKey((k) => k + 1)}
                aria-label="Replay badge drop"
                title="Replay drop"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            }
          />
          <div
            key={badgeReplayKey}
            className="flex flex-1 items-center justify-center gap-4 py-6"
          >
            <DropBadge feel={feel} delay={0}>
              New v1
            </DropBadge>
            <DropBadge feel={feel} variant="secondary" delay={0.08}>
              9 primitives
            </DropBadge>
            <div className="relative inline-flex">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300">
                <Bell className="h-4 w-4" aria-hidden="true" />
              </span>
              <DropBadge
                feel={feel}
                dot
                delay={0.16}
                aria-label="Notification dot"
                className="absolute -top-1 -right-1"
              />
            </div>
          </div>
          <p className="font-mono text-[11px] text-zinc-500">
            Gravity drop with baseline impact squash
          </p>
        </div>

        {/* HoldButton */}
        <div className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
          <TileHeader title="HoldButton" href="/docs/components/hold-button" />
          <div className="flex flex-1 flex-col items-center justify-center gap-3 py-6">
            <HoldButton
              feel={feel}
              duration={800}
              completedLabel="Confirmed"
              onComplete={() => setConfirmedCount((c) => c + 1)}
            >
              Hold to confirm
            </HoldButton>
            {confirmedCount > 0 ? (
              <span className="font-mono text-[11px] text-zinc-400">
                Confirmed ×{confirmedCount}
              </span>
            ) : null}
          </div>
          <p className="font-mono text-[11px] text-zinc-500">
            Hold fill, squash, and completion pop
          </p>
        </div>

        {/* PopCopyButton */}
        <div className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
          <TileHeader
            title="PopCopyButton"
            href="/docs/components/pop-copy-button"
          />
          <div className="flex flex-1 flex-wrap items-center justify-center gap-3 py-6">
            <PopCopyButton
              value="npx shadcn@latest add DevTamem/squash-ui/squash-button"
              feel={feel}
            />
            <PopCopyButton
              value="npx shadcn@latest add DevTamem/squash-ui/squash-button"
              label="Copy CLI"
              copiedLabel="Copied"
              feel={feel}
            />
          </div>
          <p className="font-mono text-[11px] text-zinc-500">
            Rotational spring icon morph
          </p>
        </div>

        {/* TiltCard */}
        <TiltCard
          feel={feel}
          className="flex min-h-[220px] flex-col justify-between bg-zinc-950 p-5 dark:bg-zinc-950"
        >
          <TileHeader title="TiltCard" href="/docs/components/tilt-card" />
          <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
            <p className="text-sm font-medium text-zinc-100">
              Move cursor across &amp; press
            </p>
            <p className="mt-1 max-w-[220px] text-xs text-zinc-500">
              Spring-tracked 3D perspective with zero React re-renders on move.
            </p>
          </div>
          <p className="font-mono text-[11px] text-zinc-500">
            Cursor-tracked 3D tilt + press thud
          </p>
        </TiltCard>
        </div>
      </FadeIn>
    </section>
  );
}
