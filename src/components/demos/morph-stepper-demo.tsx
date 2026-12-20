"use client";

import * as React from "react";

import {
  FEEL_OPTIONS,
  PlaygroundControls,
  PlaygroundSegmented,
  PlaygroundStage,
  PlaygroundSwitch,
} from "@/components/docs/playground-controls";
import { cn } from "@/lib/utils";
import {
  MorphStepper,
  type MorphStepperIndicator,
  type MorphStepperStep,
} from "@/registry/components/morph-stepper";
import { SquashButton } from "@/registry/components/squash-button";
import type { SpringFeel } from "@/registry/lib/springs";

const INDICATOR_OPTIONS: readonly {
  value: MorphStepperIndicator;
  label: string;
}[] = [
  { value: "numbers", label: "Numbers" },
  { value: "bar", label: "Bar" },
  { value: "dots", label: "Dots" },
];

const ROLE_OPTIONS = [
  {
    id: "design-engineer",
    title: "Design Engineer",
    detail: "Bridge motion systems, components, and UI craft.",
  },
  {
    id: "frontend-dev",
    title: "Frontend Developer",
    detail: "Ship responsive React apps with clean primitives.",
  },
  {
    id: "product-designer",
    title: "Product Designer",
    detail: "Prototype tactile interactions directly in code.",
  },
] as const;

const DEFAULTS = {
  feel: "snappy" as SpringFeel,
  indicator: "numbers" as MorphStepperIndicator,
  allowStepClick: true,
  asyncValidation: false,
};

export function MorphStepperDemo() {
  const [feel, setFeel] = React.useState<SpringFeel>(DEFAULTS.feel);
  const [indicator, setIndicator] = React.useState<MorphStepperIndicator>(
    DEFAULTS.indicator
  );
  const [allowStepClick, setAllowStepClick] = React.useState(
    DEFAULTS.allowStepClick
  );
  const [asyncValidation, setAsyncValidation] = React.useState(
    DEFAULTS.asyncValidation
  );
  const [step, setStep] = React.useState(0);
  const [name, setName] = React.useState("");
  const [nameError, setNameError] = React.useState<string | null>(null);
  const [role, setRole] = React.useState<string>(ROLE_OPTIONS[0].id);
  const [completed, setCompleted] = React.useState(false);

  const selectedRole =
    ROLE_OPTIONS.find((item) => item.id === role) ?? ROLE_OPTIONS[0];

  const isDirty =
    feel !== DEFAULTS.feel ||
    indicator !== DEFAULTS.indicator ||
    allowStepClick !== DEFAULTS.allowStepClick ||
    asyncValidation !== DEFAULTS.asyncValidation;

  const steps: MorphStepperStep[] = [
    {
      id: "account",
      title: "Create your account",
      description: "Enter a display name to personalize your workspace.",
      content: (
        <div className="space-y-2 text-left">
          <label
            htmlFor="morph-stepper-name"
            className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            Display name
          </label>
          <input
            id="morph-stepper-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (nameError) setNameError(null);
            }}
            placeholder="Ada Lovelace"
            aria-invalid={nameError ? true : undefined}
            className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:bg-zinc-900"
          />
          {nameError ? (
            <p
              role="alert"
              className="text-xs font-medium text-red-600 dark:text-red-400"
            >
              {nameError}
            </p>
          ) : (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {asyncValidation
                ? "Async validation simulates a 500ms check before advancing."
                : "Try clicking Continue empty to see onBeforeNext block progression."}
            </p>
          )}
        </div>
      ),
    },
    {
      id: "preferences",
      title: "Choose your focus",
      description:
        "We tailor defaults and templates around how you build—notice the card smoothly resize.",
      content: (
        <div className="space-y-2 text-left">
          {ROLE_OPTIONS.map((option) => {
            const selected = option.id === role;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setRole(option.id)}
                className={cn(
                  "flex w-full flex-col gap-0.5 rounded-xl border px-3.5 py-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100",
                  selected
                    ? "border-zinc-900 bg-zinc-900/5 dark:border-zinc-100 dark:bg-zinc-100/10"
                    : "border-zinc-200 bg-transparent hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/50"
                )}
              >
                <span className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                  {option.title}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {option.detail}
                </span>
              </button>
            );
          })}
        </div>
      ),
    },
    {
      id: "review",
      title: "Ready to launch",
      description: "Double-check your details before completing setup.",
      content: (
        <dl className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 text-left text-sm dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-zinc-500 dark:text-zinc-400">Name</dt>
            <dd className="font-medium text-zinc-950 dark:text-zinc-100">
              {name.trim() || "Ada Lovelace"}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-zinc-500 dark:text-zinc-400">Focus</dt>
            <dd className="font-medium text-zinc-950 dark:text-zinc-100">
              {selectedRole.title}
            </dd>
          </div>
        </dl>
      ),
    },
  ];

  async function handleBeforeNext(currentStep: number) {
    if (asyncValidation) {
      await new Promise((resolve) => window.setTimeout(resolve, 500));
    }
    if (currentStep === 0 && name.trim().length === 0) {
      setNameError("Please enter your name to continue.");
      return false;
    }
    setNameError(null);
    return true;
  }

  function handleReplayFlow() {
    setCompleted(false);
    setStep(0);
    setName("");
    setNameError(null);
    setRole(ROLE_OPTIONS[0].id);
  }

  function handleReset() {
    setFeel(DEFAULTS.feel);
    setIndicator(DEFAULTS.indicator);
    setAllowStepClick(DEFAULTS.allowStepClick);
    setAsyncValidation(DEFAULTS.asyncValidation);
  }

  return (
    <>
      <PlaygroundStage>
        <div className="w-full max-w-md">
          {completed ? (
            <div className="flex w-full flex-col items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-6 py-10 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 6.25L4.85 8.5L9.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div className="space-y-1">
                <p className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                  Welcome, {name.trim() || "Ada"}
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Workspace configured for {selectedRole.title}.
                </p>
              </div>
              <SquashButton
                size="sm"
                variant="secondary"
                feel={feel}
                onClick={handleReplayFlow}
              >
                Start over
              </SquashButton>
            </div>
          ) : (
            <MorphStepper
              steps={steps}
              step={step}
              onStepChange={setStep}
              onBeforeNext={handleBeforeNext}
              onComplete={() => setCompleted(true)}
              indicator={indicator}
              allowStepClick={allowStepClick}
              feel={feel}
            />
          )}
        </div>
      </PlaygroundStage>

      <PlaygroundControls
        onReset={handleReset}
        isDirty={isDirty}
        onReplay={handleReplayFlow}
        replayLabel="Restart"
      >
        <PlaygroundSegmented
          label="feel"
          value={feel}
          onChange={setFeel}
          options={FEEL_OPTIONS}
        />
        <PlaygroundSegmented
          label="indicator"
          value={indicator}
          onChange={setIndicator}
          options={INDICATOR_OPTIONS}
        />
        <PlaygroundSwitch
          label="allowStepClick"
          checked={allowStepClick}
          onCheckedChange={setAllowStepClick}
        />
        <PlaygroundSwitch
          label="async validation"
          checked={asyncValidation}
          onCheckedChange={setAsyncValidation}
          trueLabel="500ms hook"
          falseLabel="Sync"
        />
      </PlaygroundControls>
    </>
  );
}
