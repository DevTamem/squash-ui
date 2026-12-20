"use client";

import * as React from "react";

import { MorphText } from "@/registry/components/morph-text";

const WORDS = ["Tactile", "Liquid", "Seamless", "Squash"];

export function MorphTextDemo() {
  const [morphTime, setMorphTime] = React.useState(1);
  const [cooldownTime, setCooldownTime] = React.useState(1.8);

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex min-h-[160px] w-full flex-col items-center justify-center gap-3 text-center">
        <MorphText
          as="h2"
          texts={WORDS}
          morphTime={morphTime}
          cooldownTime={cooldownTime}
          className="text-5xl font-bold tracking-tight text-zinc-950 sm:text-7xl dark:text-zinc-100"
        />
        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          SVG alpha-threshold melt · Filter stripped at rest
        </p>
      </div>

      <div className="grid w-full max-w-md grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/40">
        <label className="flex flex-col gap-1.5">
          <span className="flex items-center justify-between font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            <span>morphTime</span>
            <span className="text-zinc-900 dark:text-zinc-100">
              {morphTime.toFixed(1)}s
            </span>
          </span>
          <input
            type="range"
            min={0.6}
            max={1.6}
            step={0.1}
            value={morphTime}
            onChange={(event) => setMorphTime(Number(event.target.value))}
            className="h-1.5 w-full cursor-pointer accent-zinc-900 dark:accent-zinc-100"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="flex items-center justify-between font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            <span>cooldownTime</span>
            <span className="text-zinc-900 dark:text-zinc-100">
              {cooldownTime.toFixed(1)}s
            </span>
          </span>
          <input
            type="range"
            min={0.8}
            max={3}
            step={0.2}
            value={cooldownTime}
            onChange={(event) => setCooldownTime(Number(event.target.value))}
            className="h-1.5 w-full cursor-pointer accent-zinc-900 dark:accent-zinc-100"
          />
        </label>
      </div>
    </div>
  );
}
