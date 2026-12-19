"use client";

import * as React from "react";
import { Moon, RotateCcw, Sun } from "lucide-react";

import { cn } from "@/lib/utils";
import type { SpringFeel } from "@/registry/lib/springs";
import { PreviewContext } from "@/components/docs/preview-context";

const FEELS: { value: SpringFeel; label: string }[] = [
  { value: "snappy", label: "Snappy" },
  { value: "playful", label: "Playful" },
  { value: "bouncy", label: "Bouncy" },
];

export interface ComponentPreviewProps {
  children: React.ReactNode;
  codeNode: React.ReactNode;
  showFeelToggle?: boolean;
  className?: string;
}

export function ComponentPreview({
  children,
  codeNode,
  showFeelToggle = true,
  className,
}: ComponentPreviewProps) {
  const [activeTab, setActiveTab] = React.useState<"preview" | "code">(
    "preview"
  );
  const [feel, setFeel] = React.useState<SpringFeel>("playful");
  const [stageTheme, setStageTheme] = React.useState<"dark" | "light">("dark");
  const [replayKey, setReplayKey] = React.useState(0);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/40 px-3.5 py-2.5">
        <div
          role="tablist"
          aria-label="Preview mode"
          className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-950 p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "preview"}
            onClick={() => setActiveTab("preview")}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100",
              activeTab === "preview"
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "code"}
            onClick={() => setActiveTab("code")}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100",
              activeTab === "code"
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            Code
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {showFeelToggle ? (
            <div
              role="group"
              aria-label="Spring feel preset"
              className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-950 p-0.5"
            >
              {FEELS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={feel === item.value}
                  onClick={() => setFeel(item.value)}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100",
                    feel === item.value
                      ? "bg-zinc-100 text-zinc-950"
                      : "text-zinc-400 hover:text-zinc-200"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ) : null}

          <button
            type="button"
            onClick={() =>
              setStageTheme((prev) => (prev === "dark" ? "light" : "dark"))
            }
            aria-label={
              stageTheme === "dark"
                ? "Switch stage to light mode"
                : "Switch stage to dark mode"
            }
            title={
              stageTheme === "dark"
                ? "Switch stage to light mode"
                : "Switch stage to dark mode"
            }
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 cursor-pointer"
          >
            {stageTheme === "dark" ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setReplayKey((prev) => prev + 1)}
            aria-label="Replay component animation"
            title="Replay"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {activeTab === "preview" ? (
        <PreviewContext.Provider value={feel}>
          <div
            className={cn(
              "bg-grid flex min-h-[360px] w-full items-center justify-center p-8 transition-colors sm:min-h-[400px] sm:p-12",
              stageTheme === "light"
                ? "light bg-zinc-50 text-zinc-950"
                : "dark bg-zinc-950 text-zinc-100"
            )}
          >
            <div
              key={replayKey}
              className="flex w-full items-center justify-center"
            >
              {children}
            </div>
          </div>
        </PreviewContext.Provider>
      ) : (
        <div className="[&>div]:rounded-none [&>div]:border-0">{codeNode}</div>
      )}
    </div>
  );
}
