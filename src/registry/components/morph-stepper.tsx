"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion,
  type Transition,
  type Variants,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface MorphStepperStep {
  id?: string;
  title: string;
  description?: string;
  content: React.ReactNode;
}

export type MorphStepperIndicator = "bar" | "dots" | "numbers";

export interface MorphStepperProps {
  steps: MorphStepperStep[];
  step?: number;
  onStepChange?: (index: number) => void;
  initialStep?: number;
  onBeforeNext?: (
    currentStep: number
  ) => boolean | void | Promise<boolean | void>;
  onComplete?: () => void;
  indicator?: MorphStepperIndicator;
  allowStepClick?: boolean;
  feel?: SpringFeel;
  backLabel?: string;
  nextLabel?: string;
  completeLabel?: string;
  className?: string;
  contentClassName?: string;
  hideFooter?: boolean;
}

const DISSOLVE_ENTER_EASE = [0.4, 0, 0.2, 1] as const;
const DISSOLVE_EXIT_EASE = [0.4, 0, 1, 1] as const;

const DISSOLVE_TIMING: Record<
  SpringFeel,
  { enter: number; exit: number; delay: number; height: number }
> = {
  snappy: { enter: 0.34, exit: 0.26, delay: 0.07, height: 0.34 },
  playful: { enter: 0.38, exit: 0.28, delay: 0.08, height: 0.36 },
  bouncy: { enter: 0.44, exit: 0.32, delay: 0.09, height: 0.4 },
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function clampStep(index: number, count: number): number {
  if (count <= 0) return 0;
  return Math.max(0, Math.min(index, count - 1));
}

interface MorphStepPanelProps {
  step: MorphStepperStep;
  direction: number;
  variants: Variants;
  prefersReducedMotion: boolean;
  contentClassName?: string;
  onMeasure: (height: number) => void;
}

function MorphStepPanel({
  step,
  direction,
  variants,
  prefersReducedMotion,
  contentClassName,
  onMeasure,
}: MorphStepPanelProps) {
  const isPresent = useIsPresent();
  const innerRef = React.useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!isPresent) return;
    const node = innerRef.current;
    if (!node) return;

    const report = () => {
      const nextHeight = Math.ceil(node.offsetHeight);
      if (nextHeight > 0) {
        onMeasure(nextHeight);
      }
    };

    const observer = new ResizeObserver(report);
    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [isPresent, onMeasure]);

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      style={
        prefersReducedMotion
          ? undefined
          : { willChange: "transform, opacity, filter" }
      }
      className={cn(
        "col-start-1 row-start-1 w-full",
        !isPresent && "pointer-events-none"
      )}
    >
      <div
        ref={innerRef}
        className={cn("space-y-4 p-6", contentClassName)}
      >
        <div className="space-y-1">
          <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
            {step.title}
          </h3>
          {step.description ? (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {step.description}
            </p>
          ) : null}
        </div>

        <div>{step.content}</div>
      </div>
    </motion.div>
  );
}

export function MorphStepper({
  steps,
  step: controlledStep,
  onStepChange,
  initialStep = 0,
  onBeforeNext,
  onComplete,
  indicator = "numbers",
  allowStepClick = false,
  feel = "snappy",
  backLabel = "Back",
  nextLabel = "Continue",
  completeLabel = "Complete",
  className,
  contentClassName,
  hideFooter = false,
}: MorphStepperProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isValidatingRef = React.useRef(false);
  const isMountedRef = React.useRef(true);
  const hasMeasuredRef = React.useRef(false);

  const stepCount = steps.length;
  const isControlled = controlledStep !== undefined;

  const [uncontrolledStep, setUncontrolledStep] = React.useState(() =>
    clampStep(initialStep, stepCount)
  );
  const activeStep = clampStep(
    isControlled ? controlledStep : uncontrolledStep,
    stepCount
  );

  const [dirTracker, setDirTracker] = React.useState(() => ({
    prevStep: activeStep,
    direction: 1,
  }));

  if (dirTracker.prevStep !== activeStep) {
    setDirTracker({
      prevStep: activeStep,
      direction: activeStep >= dirTracker.prevStep ? 1 : -1,
    });
  }

  const direction = dirTracker.direction;

  const [isValidating, setIsValidating] = React.useState(false);
  const [heightState, setHeightState] = React.useState<{
    value: number | "auto";
    animate: boolean;
  }>({ value: "auto", animate: false });

  React.useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const handleMeasure = React.useCallback((nextHeight: number) => {
    const shouldAnimate = hasMeasuredRef.current;
    hasMeasuredRef.current = true;

    setHeightState((prev) =>
      prev.value === nextHeight && prev.animate === shouldAnimate
        ? prev
        : { value: nextHeight, animate: shouldAnimate }
    );
  }, []);

  if (stepCount === 0) {
    return null;
  }

  const currentStep = steps[activeStep];
  const isFirstStep = activeStep === 0;
  const isLastStep = activeStep === stepCount - 1;
  const spring = SPRINGS[feel];
  const timing = DISSOLVE_TIMING[feel];

  const heightTransition: Transition =
    prefersReducedMotion || !heightState.animate
      ? { duration: 0 }
      : { duration: timing.height, ease: DISSOLVE_ENTER_EASE };

  const stepVariants: Variants = prefersReducedMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1, transition: { duration: 0.15 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        enter: (dir: number) => ({
          opacity: 0,
          filter: "blur(10px)",
          scale: dir > 0 ? 1.03 : 0.96,
          y: dir > 0 ? 10 : -10,
        }),
        center: {
          opacity: 1,
          filter: "blur(0px)",
          scale: 1,
          y: 0,
          transition: {
            duration: timing.enter,
            delay: timing.delay,
            ease: DISSOLVE_ENTER_EASE,
          },
          transitionEnd: {
            filter: "none",
            willChange: "auto",
          },
        },
        exit: (dir: number) => ({
          opacity: 0,
          filter: "blur(10px)",
          scale: dir > 0 ? 0.96 : 1.03,
          y: dir > 0 ? -8 : 8,
          transition: {
            duration: timing.exit,
            ease: DISSOLVE_EXIT_EASE,
          },
        }),
      };

  function goToStep(nextIndex: number) {
    const clamped = clampStep(nextIndex, stepCount);
    if (clamped === activeStep) return;

    setDirTracker({
      prevStep: clamped,
      direction: clamped >= activeStep ? 1 : -1,
    });
    if (!isControlled) {
      setUncontrolledStep(clamped);
    }
    onStepChange?.(clamped);
  }

  function handleBack() {
    if (isFirstStep || isValidatingRef.current) return;
    goToStep(activeStep - 1);
  }

  async function handleNext() {
    if (isValidatingRef.current) return;

    if (onBeforeNext) {
      const result = onBeforeNext(activeStep);

      if (
        result !== undefined &&
        result !== null &&
        typeof (result as Promise<boolean | void>).then === "function"
      ) {
        isValidatingRef.current = true;
        setIsValidating(true);
        try {
          const allowed = await result;
          if (!isMountedRef.current) return;
          if (allowed === false) return;
        } finally {
          isValidatingRef.current = false;
          if (isMountedRef.current) {
            setIsValidating(false);
          }
        }
      } else if (result === false) {
        return;
      }
    }

    if (isLastStep) {
      onComplete?.();
    } else {
      goToStep(activeStep + 1);
    }
  }

  const progressFraction = (activeStep + 1) / stepCount;

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white text-zinc-950 shadow-xs dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100",
        className
      )}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Step {activeStep + 1} of {stepCount}: {currentStep.title}
      </div>

      {/* Header & Step Indicator */}
      <div className="flex flex-col gap-3 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800/80">
        <div className="flex items-center justify-between gap-4">
          {indicator === "numbers" ? (
            <ol
              aria-label="Progress"
              className="flex flex-1 items-center gap-2"
            >
              {steps.map((item, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;
                const canClick =
                  allowStepClick && isCompleted && !isValidating;

                const badgeContent = isCompleted ? (
                  <motion.svg
                    key="check"
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { scale: 0.5, opacity: 0 }
                    }
                    animate={{ scale: 1, opacity: 1 }}
                    transition={
                      prefersReducedMotion ? { duration: 0.08 } : spring
                    }
                  >
                    <path
                      d="M2.5 6.25L4.85 8.5L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                ) : (
                  <span className="font-mono text-[11px] font-medium">
                    {index + 1}
                  </span>
                );

                const badgeClasses = cn(
                  "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isActive || isCompleted
                    ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-zinc-200 bg-white text-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-500",
                  canClick &&
                    "cursor-pointer hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
                );

                return (
                  <li
                    key={item.id ?? `${item.title}-${index}`}
                    aria-current={isActive ? "step" : undefined}
                    className={cn(
                      "flex items-center",
                      index < stepCount - 1 && "flex-1 gap-2"
                    )}
                  >
                    {canClick ? (
                      <button
                        type="button"
                        onClick={() => goToStep(index)}
                        aria-label={`Go back to step ${index + 1}: ${item.title}`}
                        className={badgeClasses}
                      >
                        {badgeContent}
                      </button>
                    ) : (
                      <span className={badgeClasses}>{badgeContent}</span>
                    )}

                    {index < stepCount - 1 ? (
                      <span
                        aria-hidden="true"
                        className="relative h-px flex-1 overflow-hidden bg-zinc-200 dark:bg-zinc-800"
                      >
                        <motion.span
                          initial={false}
                          animate={{ scaleX: isCompleted ? 1 : 0 }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.1 }
                              : { ...spring, restDelta: 0.005 }
                          }
                          className="absolute inset-0 origin-left bg-zinc-900 dark:bg-zinc-100"
                        />
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          ) : indicator === "dots" ? (
            <div
              role="group"
              aria-label="Progress"
              className="flex items-center gap-1.5"
            >
              {steps.map((item, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;
                const canClick =
                  allowStepClick && isCompleted && !isValidating;

                const dotNode = (
                  <motion.span
                    initial={false}
                    animate={{ width: isActive ? 24 : 8 }}
                    transition={
                      prefersReducedMotion ? { duration: 0.1 } : spring
                    }
                    className={cn(
                      "block h-2 rounded-full transition-colors",
                      isActive
                        ? "bg-zinc-900 dark:bg-zinc-100"
                        : isCompleted
                          ? "bg-zinc-500 dark:bg-zinc-400"
                          : "bg-zinc-200 dark:bg-zinc-800"
                    )}
                  />
                );

                return canClick ? (
                  <button
                    key={item.id ?? `${item.title}-${index}`}
                    type="button"
                    onClick={() => goToStep(index)}
                    aria-label={`Go back to step ${index + 1}: ${item.title}`}
                    className="rounded-full p-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-100"
                  >
                    {dotNode}
                  </button>
                ) : (
                  <span
                    key={item.id ?? `${item.title}-${index}`}
                    aria-current={isActive ? "step" : undefined}
                    className="p-0.5"
                  >
                    {dotNode}
                  </span>
                );
              })}
            </div>
          ) : (
            <div
              role="progressbar"
              aria-label="Step progress"
              aria-valuemin={1}
              aria-valuemax={stepCount}
              aria-valuenow={activeStep + 1}
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900"
            >
              <motion.div
                initial={false}
                animate={{ scaleX: progressFraction }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.1 }
                    : { ...spring, restDelta: 0.005 }
                }
                className="h-full w-full origin-left rounded-full bg-zinc-900 dark:bg-zinc-100"
              />
            </div>
          )}

          <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Step {activeStep + 1} of {stepCount}
          </span>
        </div>
      </div>

      {/* Smooth Height Wrapper + Overlapping Grid Optical Blur-Morph */}
      <motion.div
        initial={false}
        animate={prefersReducedMotion ? undefined : { height: heightState.value }}
        transition={heightTransition}
        className="overflow-hidden"
      >
        <div className="grid grid-cols-1">
          <AnimatePresence initial={false} custom={direction}>
            <MorphStepPanel
              key={currentStep.id ?? activeStep}
              step={currentStep}
              direction={direction}
              variants={stepVariants}
              prefersReducedMotion={prefersReducedMotion}
              contentClassName={contentClassName}
              onMeasure={handleMeasure}
            />
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Footer Navigation */}
      {!hideFooter ? (
        <div className="flex items-center justify-between gap-3 border-t border-zinc-200 px-6 py-4 dark:border-zinc-800/80">
          <button
            type="button"
            disabled={isFirstStep || isValidating}
            onClick={handleBack}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-zinc-200 bg-transparent px-3.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-40 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
          >
            {backLabel}
          </button>

          <motion.button
            type="button"
            disabled={isValidating}
            aria-busy={isValidating || undefined}
            onClick={handleNext}
            whileTap={
              prefersReducedMotion || isValidating ? undefined : { scale: 0.97 }
            }
            transition={prefersReducedMotion ? { duration: 0.08 } : spring}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-zinc-900 bg-zinc-900 px-4 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-60 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950"
          >
            {isValidating ? (
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
              />
            ) : null}
            <span>{isLastStep ? completeLabel : nextLabel}</span>
          </motion.button>
        </div>
      ) : null}
    </div>
  );
}
