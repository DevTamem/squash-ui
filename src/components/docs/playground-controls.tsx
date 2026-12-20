"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { RotateCcw, SlidersHorizontal, Undo2 } from "lucide-react";

import { usePreviewStageTheme } from "@/components/docs/preview-context";
import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export const FEEL_OPTIONS: readonly { value: SpringFeel; label: string }[] = [
  { value: "snappy", label: "Snappy" },
  { value: "playful", label: "Playful" },
  { value: "bouncy", label: "Bouncy" },
];

export interface PlaygroundStageProps {
  children: React.ReactNode;
  replayKey?: number;
  className?: string;
}

export function PlaygroundStage({
  children,
  replayKey = 0,
  className,
}: PlaygroundStageProps) {
  const stageTheme = usePreviewStageTheme();

  return (
    <div
      className={cn(
        "bg-grid flex min-h-[360px] w-full items-center justify-center p-8 transition-colors sm:min-h-[400px] sm:p-12",
        stageTheme === "light"
          ? "light bg-zinc-50 text-zinc-950"
          : "dark bg-zinc-950 text-zinc-100",
        className
      )}
    >
      <div
        key={replayKey}
        className="flex w-full items-center justify-center"
      >
        {children}
      </div>
    </div>
  );
}

export interface PlaygroundControlsProps {
  title?: string;
  onReset?: () => void;
  isDirty?: boolean;
  onReplay?: () => void;
  replayLabel?: string;
  children: React.ReactNode;
  className?: string;
}

export function PlaygroundControls({
  title = "Customize",
  onReset,
  isDirty = true,
  onReplay,
  replayLabel = "Replay",
  children,
  className,
}: PlaygroundControlsProps) {
  return (
    <div
      className={cn(
        "border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200/80 px-4 py-2.5 sm:px-5 dark:border-zinc-800/80">
        <div className="inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {onReplay ? (
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{replayLabel}</span>
            </button>
          ) : null}

          {onReset ? (
            <button
              type="button"
              onClick={onReset}
              disabled={!isDirty}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                isDirty
                  ? "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-950 cursor-pointer dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                  : "border-zinc-200/70 bg-transparent text-zinc-400 opacity-50 cursor-default dark:border-zinc-800/70 dark:text-zinc-600"
              )}
            >
              <Undo2 className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
        {children}
      </div>
    </div>
  );
}

export interface PlaygroundSegmentedOption<T extends string | number> {
  value: T;
  label: string;
}

export interface PlaygroundSegmentedProps<T extends string | number> {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly PlaygroundSegmentedOption<T>[];
  className?: string;
}

export function PlaygroundSegmented<T extends string | number>({
  label,
  value,
  onChange,
  options,
  className,
}: PlaygroundSegmentedProps<T>) {
  const prefersReducedMotion = useReducedMotion();
  const groupId = React.useId();

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
        {label}
      </span>
      <div
        role="group"
        aria-label={label}
        className="inline-flex h-8 w-full items-center rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
      >
        {options.map((option) => {
          const isActive = option.value === value;
          return (
            <button
              key={String(option.value)}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option.value)}
              className={cn(
                "relative flex h-full flex-1 items-center justify-center rounded-md px-2 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                isActive
                  ? "text-zinc-50 dark:text-zinc-950"
                  : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId={groupId}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.08 }
                      : SPRINGS.snappy
                  }
                  className="absolute inset-0 rounded-[5px] bg-zinc-900 dark:bg-zinc-100"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10 truncate">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface PlaygroundSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  formatValue?: (value: number) => string;
  className?: string;
}

export function PlaygroundSlider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = "",
  formatValue,
  className,
}: PlaygroundSliderProps) {
  const inputId = React.useId();
  const displayValue = formatValue ? formatValue(value) : `${value}${unit}`;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={inputId}
        className="flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400"
      >
        <span>{label}</span>
        <span className="font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
          {displayValue}
        </span>
      </label>
      <div className="flex h-8 items-center rounded-lg border border-zinc-200 bg-white px-2.5 dark:border-zinc-800 dark:bg-zinc-950">
        <input
          id={inputId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="h-1.5 w-full cursor-pointer accent-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:accent-zinc-100 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
        />
      </div>
    </div>
  );
}

export interface PlaygroundSwitchProps {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  trueLabel?: string;
  falseLabel?: string;
  className?: string;
}

export function PlaygroundSwitch({
  label,
  checked,
  onCheckedChange,
  trueLabel = "true",
  falseLabel = "false",
  className,
}: PlaygroundSwitchProps) {
  const prefersReducedMotion = useReducedMotion();
  const switchId = React.useId();

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={switchId}
        className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400"
      >
        {label}
      </label>
      <div className="flex h-8 items-center justify-between rounded-lg border border-zinc-200 bg-white px-2.5 dark:border-zinc-800 dark:bg-zinc-950">
        <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
          {checked ? trueLabel : falseLabel}
        </span>
        <button
          id={switchId}
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onCheckedChange(!checked)}
          className={cn(
            "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border p-0.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950",
            checked
              ? "border-zinc-900 bg-zinc-900 dark:border-zinc-100 dark:bg-zinc-100"
              : "border-zinc-300 bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800"
          )}
        >
          <motion.span
            aria-hidden="true"
            animate={{ x: checked ? 16 : 0 }}
            transition={
              prefersReducedMotion ? { duration: 0.08 } : SPRINGS.snappy
            }
            className={cn(
              "block h-3.5 w-3.5 rounded-full shadow-xs",
              checked
                ? "bg-white dark:bg-zinc-950"
                : "bg-white dark:bg-zinc-300"
            )}
          />
        </button>
      </div>
    </div>
  );
}

export interface PlaygroundSwatchOption<T extends string> {
  value: T;
  label: string;
  swatches: readonly (string | null)[];
}

export interface PlaygroundSwatchesProps<T extends string> {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly PlaygroundSwatchOption<T>[];
  className?: string;
}

export function PlaygroundSwatches<T extends string>({
  label,
  value,
  onChange,
  options,
  className,
}: PlaygroundSwatchesProps<T>) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
        {label}
      </span>
      <div
        role="group"
        aria-label={label}
        className="flex flex-wrap items-center gap-1.5"
      >
        {options.map((option) => {
          const isActive = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option.value)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                isActive
                  ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                  : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
              )}
            >
              <span
                className="inline-flex items-center -space-x-0.5"
                aria-hidden="true"
              >
                {option.swatches.map((hex, index) => (
                  <span
                    key={`${option.value}-${index}`}
                    className={cn(
                      "h-2.5 w-2.5 rounded-full ring-1 ring-black/15 dark:ring-white/20",
                      hex === null &&
                        (isActive
                          ? "bg-zinc-100 dark:bg-zinc-950"
                          : "bg-zinc-950 dark:bg-zinc-100")
                    )}
                    style={hex ? { backgroundColor: hex } : undefined}
                  />
                ))}
              </span>
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
