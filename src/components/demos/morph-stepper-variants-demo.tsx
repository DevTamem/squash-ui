"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import {
  MorphStepper,
  type MorphStepperStep,
} from "@/registry/components/morph-stepper";

export function MorphStepperVariantsDemo() {
  const feel = usePreviewFeel();
  const [step, setStep] = React.useState(0);
  const [status, setStatus] = React.useState("Ready");

  const steps: MorphStepperStep[] = [
    {
      id: "verify",
      title: "Async validation hook",
      description:
        "Returns a Promise from onBeforeNext—button shows a subtle spinner and blocks duplicate clicks.",
      content: (
        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          Status: {status}
        </p>
      ),
    },
    {
      id: "confirmed",
      title: "Verified & ready",
      description: "Click Back or the progress indicator to revisit step 1.",
      content: (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Async check passed smoothly without height flicker.
        </p>
      ),
    },
  ];

  async function handleAsyncNext(currentStep: number) {
    if (currentStep === 0) {
      setStatus("Validating...");
      await new Promise((resolve) => window.setTimeout(resolve, 650));
      setStatus("Validated");
    }
    return true;
  }

  return (
    <div className="w-full max-w-md">
      <MorphStepper
        steps={steps}
        step={step}
        onStepChange={setStep}
        onBeforeNext={handleAsyncNext}
        onComplete={() => {
          setStep(0);
          setStatus("Completed & reset");
        }}
        indicator="bar"
        allowStepClick
        feel={feel}
        nextLabel="Verify & continue"
        completeLabel="Finish"
      />
    </div>
  );
}
