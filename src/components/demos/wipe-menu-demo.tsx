"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundStage,
  PlaygroundSwatches,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { cn } from "@/lib/utils";
import {
  WipeMenu,
  type WipeMenuItem,
  type WipeMenuSide,
} from "@/registry/components/wipe-menu";
import type { SpringFeel } from "@/registry/lib/springs";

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
      "Toggle side, accent color, or contained mode below to test scoped vs full-viewport wipes.",
  },
];

const SIDE_OPTIONS: readonly { value: WipeMenuSide; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
];

const ACCENT_OPTIONS = [
  { value: "#D4AF37", label: "Gold", swatches: ["#D4AF37"] },
  { value: "#3B82F6", label: "Blue", swatches: ["#3B82F6"] },
  { value: "#10B981", label: "Emerald", swatches: ["#10B981"] },
  { value: "#F43F5E", label: "Rose", swatches: ["#F43F5E"] },
] as const;

type AccentColor = (typeof ACCENT_OPTIONS)[number]["value"];

const DEFAULTS = {
  feel: "snappy" as SpringFeel,
  side: "left" as WipeMenuSide,
  accentColor: "#D4AF37" as AccentColor,
  contained: true,
};

export function WipeMenuDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [side, setSide] = React.useState<WipeMenuSide>(DEFAULTS.side);
  const [accentColor, setAccentColor] = React.useState<AccentColor>(
    DEFAULTS.accentColor
  );
  const [contained, setContained] = React.useState(DEFAULTS.contained);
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

  const isDirty =
    feel !== DEFAULTS.feel ||
    side !== DEFAULTS.side ||
    accentColor !== DEFAULTS.accentColor ||
    contained !== DEFAULTS.contained;

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setSide(DEFAULTS.side);
    setAccentColor(DEFAULTS.accentColor);
    setContained(DEFAULTS.contained);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="relative h-[420px] w-full max-w-2xl overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div
            className={cn(
              "flex items-center justify-between border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800/80",
              side === "right" && "flex-row-reverse"
            )}
          >
            <WipeMenu
              items={items}
              side={side}
              accentColor={accentColor}
              feel={feel}
              contained={contained}
              drawerWidth={contained ? 280 : 380}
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
      </PlaygroundStage>

      <PlaygroundControls onReset={handleReset} isDirty={isDirty}>
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSegmented
          label="side"
          value={side}
          onChange={setSide}
          options={SIDE_OPTIONS}
        />
        <PlaygroundSwitch
          label="contained"
          checked={contained}
          onCheckedChange={setContained}
          trueLabel="Frame"
          falseLabel="Full viewport"
        />
        <PlaygroundSwatches
          label="accentColor"
          value={accentColor}
          onChange={setAccentColor}
          options={ACCENT_OPTIONS}
          className="sm:col-span-2 lg:col-span-3"
        />
      </PlaygroundControls>
    </>
  );
}
