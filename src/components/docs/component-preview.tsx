"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";

import {
  PreviewContext,
  type PreviewStageTheme,
} from "@/components/docs/preview-context";
import { cn } from "@/lib/utils";

export interface ComponentPreviewProps {
  children: React.ReactNode;
  codeNode: React.ReactNode;
  className?: string;
}

export function ComponentPreview({
  children,
  codeNode,
  className,
}: ComponentPreviewProps) {
  const [activeTab, setActiveTab] = React.useState<"preview" | "code">(
    "preview"
  );
  const [stageTheme, setStageTheme] =
    React.useState<PreviewStageTheme>("dark");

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
      </div>

      {activeTab === "preview" ? (
        <PreviewContext.Provider value={stageTheme}>
          {children}
        </PreviewContext.Provider>
      ) : (
        <div className="[&>div]:rounded-none [&>div]:border-0">{codeNode}</div>
      )}
    </div>
  );
}
