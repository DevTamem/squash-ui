"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";

import { triggerScreenWipe } from "@/components/screen-wipe-transition";
import { GITHUB_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { BlobLoader } from "@/registry/components/blob-loader";
import {
  MorphStepper,
  type MorphStepperStep,
} from "@/registry/components/morph-stepper";
import { SquashButton } from "@/registry/components/squash-button";
import { WipeMenu, type WipeMenuItem } from "@/registry/components/wipe-menu";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

const FRAMEWORKS = ["Next.js", "Vite", "Remix", "Astro"] as const;
type Framework = (typeof FRAMEWORKS)[number];

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const FEEL_OPTIONS: {
  value: SpringFeel;
  label: string;
  spec: string;
}[] = [
  { value: "snappy", label: "Snappy", spec: "600 / 32" },
  { value: "playful", label: "Playful", spec: "450 / 18" },
  { value: "bouncy", label: "Bouncy", spec: "380 / 11" },
];

export function LandingGlassShowcase() {
  const router = useRouter();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [step, setStep] = React.useState(0);
  const [projectName, setProjectName] = React.useState("kinetic-studio");
  const [framework, setFramework] = React.useState<Framework>("Next.js");
  const [feel, setFeel] = React.useState<SpringFeel>("playful");

  const [isBlobLoading, setIsBlobLoading] = React.useState(false);
  const [launched, setLaunched] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [wipeMenuKey, setWipeMenuKey] = React.useState(0);

  const launchTimerRef = React.useRef<number | null>(null);

  // Reset WipeMenu cleanly if Next.js <Activity> hides `/` on navigation.
  useIsomorphicLayoutEffect(() => {
    return () => {
      setMenuOpen(false);
      setWipeMenuKey((k) => k + 1);
    };
  }, []);

  React.useEffect(() => {
    router.prefetch("/docs/components/morph-stepper");
    return () => {
      if (launchTimerRef.current !== null) {
        window.clearTimeout(launchTimerRef.current);
      }
    };
  }, [router]);

  const handleLaunch = React.useCallback(() => {
    if (isBlobLoading) return;
    if (launchTimerRef.current !== null) {
      window.clearTimeout(launchTimerRef.current);
    }
    setLaunched(false);
    setIsBlobLoading(true);

    // Swap to the completion state behind BlobLoader's opaque backdrop,
    // then clear isLoading so the radial portal bursts open to reveal it.
    launchTimerRef.current = window.setTimeout(() => {
      setLaunched(true);
      setIsBlobLoading(false);
    }, 1450);
  }, [isBlobLoading]);

  const handleReset = React.useCallback(() => {
    if (launchTimerRef.current !== null) {
      window.clearTimeout(launchTimerRef.current);
      launchTimerRef.current = null;
    }
    setIsBlobLoading(false);
    setLaunched(false);
    setStep(0);
    setProjectName("kinetic-studio");
    setFramework("Next.js");
    setFeel("playful");
  }, []);

  const handleShowcaseClickCapture = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement | null;
      const button = target?.closest("button");
      if (!button) return;
      if (!button.closest('[role="dialog"]')) return;
      if (button.textContent?.trim() !== "Components") return;

      // Intercept Components selection so the drawer stays contained in the card
      // while the route transition wipes smoothly across the entire screen.
      event.stopPropagation();
      setMenuOpen(false);
      triggerScreenWipe({
        href: "/docs/components/morph-stepper",
        color: "#fb7185",
        feel,
        side: "right",
      });
    },
    [feel]
  );

  const wipeMenuItems: WipeMenuItem[] = React.useMemo(
    () => [
      {
        id: "reset",
        label: "Reset demo",
        color: "#f59e0b",
        onSelect: handleReset,
      },
      {
        id: "components",
        label: "Components",
        color: "#fb7185",
        onSelect: () => {
          triggerScreenWipe({
            href: "/docs/components/morph-stepper",
            color: "#fb7185",
            feel,
            side: "right",
          });
        },
      },
      {
        id: "github",
        label: "GitHub",
        color: "#60a5fa",
        onSelect: () => {
          window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
        },
      },
    ],
    [feel, handleReset]
  );

  const activeFeelMeta =
    FEEL_OPTIONS.find((item) => item.value === feel) ?? FEEL_OPTIONS[1];
  const resolvedProjectName = projectName.trim() || "kinetic-studio";

  const stepperSteps: MorphStepperStep[] = [
    {
      id: "setup",
      title: "Welcome & Setup",
      description: "Name your project and pick a framework.",
      content: (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="showcase-project-name"
              className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
            >
              Project Name
            </label>
            <input
              id="showcase-project-name"
              type="text"
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="kinetic-studio"
              className="h-9 w-full rounded-lg border border-white/15 bg-zinc-900/75 px-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FRAMEWORKS.map((item) => {
              const isSelected = item === framework;
              return (
                <motion.button
                  key={item}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFramework(item)}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                  transition={
                    prefersReducedMotion ? { duration: 0.08 } : SPRINGS[feel]
                  }
                  className={cn(
                    "inline-flex h-8 items-center rounded-lg border px-2.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
                    isSelected
                      ? "border-zinc-100 bg-zinc-100 text-zinc-950"
                      : "border-white/15 bg-zinc-900/60 text-zinc-300 hover:border-white/25 hover:bg-zinc-800/70 hover:text-white"
                  )}
                >
                  {item}
                </motion.button>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      id: "physics",
      title: "Physics Feel",
      description: "Pick a spring curve for transitions and buttons.",
      content: (
        <div className="grid grid-cols-3 gap-2">
          {FEEL_OPTIONS.map((option) => {
            const isSelected = option.value === feel;
            return (
              <motion.button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setFeel(option.value)}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.08 }
                    : SPRINGS[option.value]
                }
                className={cn(
                  "flex flex-col items-start gap-1 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
                  isSelected
                    ? "border-zinc-100 bg-zinc-100 text-zinc-950"
                    : "border-white/15 bg-zinc-900/60 text-zinc-100 hover:border-white/25 hover:bg-zinc-800/75"
                )}
              >
                <span className="text-xs font-semibold">{option.label}</span>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    isSelected ? "text-zinc-600" : "text-zinc-400"
                  )}
                >
                  {option.spec}
                </span>
              </motion.button>
            );
          })}
        </div>
      ),
    },
    {
      id: "launch",
      title: "Ready to Launch",
      description: "Review your setup and launch the workspace.",
      content: (
        <dl className="divide-y divide-white/10 rounded-xl border border-white/10 bg-zinc-900/55 px-3.5 text-xs">
          <div className="flex items-center justify-between gap-3 py-2.5">
            <dt className="font-mono text-[11px] text-zinc-400">Project</dt>
            <dd className="truncate font-medium text-zinc-100">
              {resolvedProjectName}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2.5">
            <dt className="font-mono text-[11px] text-zinc-400">Framework</dt>
            <dd className="font-medium text-zinc-100">{framework}</dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2.5">
            <dt className="font-mono text-[11px] text-zinc-400">Feel</dt>
            <dd className="font-medium text-zinc-100">
              {activeFeelMeta.label}{" "}
              <span className="font-mono text-[11px] text-zinc-400">
                ({activeFeelMeta.spec})
              </span>
            </dd>
          </div>
        </dl>
      ),
    },
  ];

  return (
    <section
      aria-label="Interactive component showcase"
      className="mx-auto mt-12 mb-24 w-full max-w-5xl px-4 sm:mt-16 sm:px-6"
    >
      <div
        onClickCapture={handleShowcaseClickCapture}
        className="relative flex w-full items-center justify-center overflow-hidden rounded-3xl px-6 py-14 ring-1 ring-inset ring-white/15 sm:px-12 sm:py-20 lg:py-24"
      >
        {/* Full-bleed atmospheric wallpaper at full opacity with no extra blur */}
        <Image
          src="/showcase-bg.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="pointer-events-none select-none object-cover opacity-100"
        />

        {/* Faint edge depth vignette while keeping wallpaper colors vibrant */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10"
        />

        {/* Contained WipeMenu opens inside the card; picking Components triggers full-screen wipe */}
        <WipeMenu
          key={wipeMenuKey}
          contained
          open={menuOpen}
          onOpenChange={setMenuOpen}
          side="right"
          feel={feel}
          drawerWidth={360}
          accentColor="#f59e0b"
          items={wipeMenuItems}
          className="absolute top-5 right-5 z-20 border-white/20 bg-zinc-950/55 text-zinc-100 backdrop-blur-md hover:bg-zinc-950/75 dark:border-white/20 dark:bg-zinc-950/55 dark:text-zinc-100 dark:hover:bg-zinc-950/75"
        />

        {/* Single centered frosted-glass MorphStepper card */}
        <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
          {launched ? (
            <motion.div
              key="showcase-complete"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 6 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={
                prefersReducedMotion ? { duration: 0.15 } : SPRINGS[feel]
              }
              className="flex min-h-[300px] flex-col items-center justify-center gap-4 rounded-2xl border border-white/15 bg-zinc-950/75 p-8 text-center backdrop-blur-2xl"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-950">
                <Check className="h-5 w-5" aria-hidden="true" />
              </span>

              <div className="space-y-1">
                <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
                  {resolvedProjectName} is ready
                </h3>
                <p className="text-sm text-zinc-300">
                  {framework} · {activeFeelMeta.label} springs
                </p>
              </div>

              <SquashButton
                feel={feel}
                variant="primary"
                size="sm"
                onClick={handleReset}
                className="mt-1"
              >
                Reset
              </SquashButton>
            </motion.div>
          ) : (
            <MorphStepper
              steps={stepperSteps}
              step={step}
              onStepChange={setStep}
              onComplete={handleLaunch}
              indicator="numbers"
              allowStepClick
              feel={feel}
              backLabel="Back"
              nextLabel="Continue"
              completeLabel="Launch"
              className="border-white/15 bg-zinc-950/75 backdrop-blur-2xl shadow-none dark:border-white/15 dark:bg-zinc-950/75"
            />
          )}

          {/* Contained BlobLoader triggered only on Step 3 Launch */}
          <BlobLoader
            isLoading={isBlobLoading}
            contained
            feel={feel}
            size={72}
            minDuration={1350}
            label={[
              `Packing ${resolvedProjectName}...`,
              `Tuning ${feel} springs...`,
              "Ready",
            ]}
            labelInterval={500}
            className="rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
