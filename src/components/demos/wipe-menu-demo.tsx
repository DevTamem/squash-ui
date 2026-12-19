"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { cn } from "@/lib/utils";
import {
  WipeMenu,
  type WipeMenuItem,
  type WipeMenuSide,
} from "@/registry/components/wipe-menu";

interface MockTab {
  id: string;
  label: string;
  color: string;
  kicker: string;
  headline: string;
  summary: string;
}

const MOCK_TABS: MockTab[] = [
  {
    id: "home",
    label: "Home",
    color: "#EAB308",
    kicker: "01 · Overview",
    headline: "Editorial motion that earns attention.",
    summary:
      "Open the menu and pick a destination to watch the accent curtain shift and wipe across the frame.",
  },
  {
    id: "work",
    label: "Work",
    color: "#3B82F6",
    kicker: "02 · Selected Projects",
    headline: "Tactile interfaces built for the web.",
    summary:
      "Calm monochrome surfaces paired with physical choreography that signals real navigation transitions.",
  },
  {
    id: "studio",
    label: "Studio",
    color: "#10B981",
    kicker: "03 · Practice",
    headline: "Small team, obsessed with interaction detail.",
    summary:
      "Every curve, delay, and anchor flip is tuned so nothing flickers between vertical drop and horizontal wipe.",
  },
  {
    id: "contact",
    label: "Contact",
    color: "#F43F5E",
    kicker: "04 · Inquiries",
    headline: "Let’s build something memorable.",
    summary:
      "Try switching side between left and right or changing the spring feel preset in the toolbar above.",
  },
];

const SIDES: { label: string; value: WipeMenuSide }[] = [
  { label: "side: left", value: "left" },
  { label: "side: right", value: "right" },
];

export function WipeMenuDemo() {
  const feel = usePreviewFeel();
  const [side, setSide] = React.useState<WipeMenuSide>("left");
  const [activeTabId, setActiveTabId] = React.useState<string>("home");

  const activeTab =
    MOCK_TABS.find((tab) => tab.id === activeTabId) ?? MOCK_TABS[0];

  const items: WipeMenuItem[] = React.useMemo(
    () =>
      MOCK_TABS.map((tab) => ({
        id: tab.id,
        label: tab.label,
        color: tab.color,
        onSelect: () => setActiveTabId(tab.id),
      })),
    []
  );

  return (
    <div className="flex w-[min(calc(100vw-5rem),580px)] flex-col items-center gap-4">
      <div
        role="group"
        aria-label="Drawer side"
        className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 dark:border-zinc-800 dark:bg-zinc-900/60"
      >
        {SIDES.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={side === option.value}
            onClick={() => setSide(option.value)}
            className={cn(
              "rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
              side === option.value
                ? "bg-white text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100"
                : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Framed mock viewport using contained={true} */}
      <div className="relative h-[420px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div
          className={cn(
            "flex items-center justify-between border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800/80",
            side === "right" && "flex-row-reverse"
          )}
        >
          <WipeMenu
            items={items}
            side={side}
            feel={feel}
            contained
            drawerWidth={280}
          />
          <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <span
              className="h-2 w-2 rounded-full transition-colors"
              style={{ backgroundColor: activeTab.color }}
              aria-hidden="true"
            />
            <span>{activeTab.label}</span>
          </div>
        </div>

        <div className="flex h-[calc(100%-61px)] flex-col justify-center px-6 py-8 text-left sm:px-10">
          <p
            className="font-mono text-xs uppercase tracking-wider"
            style={{ color: activeTab.color }}
          >
            {activeTab.kicker}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-3xl">
            {activeTab.headline}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {activeTab.summary}
          </p>
        </div>
      </div>
    </div>
  );
}
