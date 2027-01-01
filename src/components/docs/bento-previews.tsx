"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Check, Copy, LogOut, Pencil, RotateCcw, Share2 } from "lucide-react";

import { SITE_WASH_COLORS } from "@/lib/site";
import { AnticipationToggle } from "@/registry/components/anticipation-toggle";
import { BlobLoader } from "@/registry/components/blob-loader";
import { BouncyText } from "@/registry/components/bouncy-text";
import { ChaseText } from "@/registry/components/chase-text";
import {
  ChromaWall,
  type ChromaWallImage,
} from "@/registry/components/chroma-wall";
import { DepthText } from "@/registry/components/depth-text";
import {
  DominoText,
  type DominoFont,
} from "@/registry/components/domino-text";
import { DotMenu, type DotMenuItem } from "@/registry/components/dot-menu";
import { DropBadge } from "@/registry/components/drop-badge";
import { ElasticGrid } from "@/registry/components/elastic-grid";
import { FocalStack } from "@/registry/components/focal-stack";
import { HoldButton } from "@/registry/components/hold-button";
import { HopTabs, type HopTabItem } from "@/registry/components/hop-tabs";
import {
  MorphStepper,
  type MorphStepperStep,
} from "@/registry/components/morph-stepper";
import { MorphText } from "@/registry/components/morph-text";
import { PeelText } from "@/registry/components/peel-text";
import { PopCopyButton } from "@/registry/components/pop-copy-button";
import { ReactiveDotGrid } from "@/registry/components/reactive-dot-grid";
import { ScrollPortal } from "@/registry/components/scroll-portal";
import { ScrollRibbon } from "@/registry/components/scroll-ribbon";
import { SquashButton } from "@/registry/components/squash-button";
import { SquashSwap } from "@/registry/components/squash-swap";
import { TiltCard } from "@/registry/components/tilt-card";
import { VelocityText } from "@/registry/components/velocity-text";
import { WarpGrid } from "@/registry/components/warp-grid";
import { WashText } from "@/registry/components/wash-text";
import { WipeMenu, type WipeMenuItem } from "@/registry/components/wipe-menu";
import { SPRINGS } from "@/registry/lib/springs";

export interface BentoPreviewProps {
  slug: string;
  title: string;
  isLive: boolean;
}

const BENTO_DOMINO_FONTS: DominoFont[] = [
  {
    family: "var(--font-syne), sans-serif",
    weight: 800,
    scale: 0.96,
  },
  {
    family: "var(--font-fraunces), Georgia, serif",
    style: "italic",
    weight: 600,
    scale: 1.04,
  },
  {
    family: "var(--font-pixelify-sans), ui-monospace, monospace",
    weight: 700,
    scale: 1.02,
  },
  {
    family: "var(--font-bebas-neue), Impact, sans-serif",
    weight: 400,
    scale: 1.16,
  },
];

const MINI_CHROMA_IMAGES: ChromaWallImage[] = [
  {
    src: "https://picsum.photos/seed/squash-1/600/800",
    alt: "",
    aspectRatio: "portrait",
  },
  {
    src: "https://picsum.photos/seed/squash-2/600/600",
    alt: "",
    aspectRatio: "square",
  },
  {
    src: "https://picsum.photos/seed/squash-3/800/600",
    alt: "",
    aspectRatio: "landscape",
  },
  {
    src: "https://picsum.photos/seed/squash-4/600/800",
    alt: "",
    aspectRatio: "portrait",
  },
  {
    src: "https://picsum.photos/seed/squash-5/800/600",
    alt: "",
    aspectRatio: "landscape",
  },
  {
    src: "https://picsum.photos/seed/squash-6/600/600",
    alt: "",
    aspectRatio: "square",
  },
  {
    src: "https://picsum.photos/seed/squash-7/600/800",
    alt: "",
    aspectRatio: "portrait",
  },
  {
    src: "https://picsum.photos/seed/squash-9/600/600",
    alt: "",
    aspectRatio: "square",
  },
];

const HOP_DEMO_TABS: HopTabItem[] = [
  { value: "design", label: "Design" },
  { value: "motion", label: "Motion" },
  { value: "code", label: "Code" },
];

const DOT_MENU_ITEMS: DotMenuItem[] = [
  { id: "edit", label: "Edit", icon: <Pencil /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "reset", label: "Reset", icon: <RotateCcw /> },
];

const WIPE_MENU_ITEMS: WipeMenuItem[] = [
  { id: "overview", label: "Overview", color: "#D4AF37" },
  { id: "physics", label: "Physics", color: "#3B82F6" },
  { id: "tokens", label: "Tokens", color: "#F43F5E" },
];

const MINI_STEPPER_STEPS: MorphStepperStep[] = [
  {
    id: "setup",
    title: "Project Setup",
    content: (
      <div className="flex items-center gap-2">
        <span className="h-7 flex-1 rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 text-xs leading-7 text-zinc-300">
          kinetic-studio
        </span>
        <span className="rounded-md bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-950">
          Next.js
        </span>
      </div>
    ),
  },
  {
    id: "feel",
    title: "Spring Physics",
    content: (
      <div className="grid grid-cols-3 gap-1.5">
        <span className="rounded-md border border-zinc-800 bg-zinc-900/70 py-1.5 text-center font-mono text-[10px] text-zinc-400">
          Snappy
        </span>
        <span className="rounded-md border border-zinc-100 bg-zinc-100 py-1.5 text-center font-mono text-[10px] font-medium text-zinc-950">
          Playful
        </span>
        <span className="rounded-md border border-zinc-800 bg-zinc-900/70 py-1.5 text-center font-mono text-[10px] text-zinc-400">
          Bouncy
        </span>
      </div>
    ),
  },
  {
    id: "ready",
    title: "Ready to Ship",
    content: (
      <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 font-mono text-[11px] text-zinc-300">
        <span>3 primitives bundled</span>
        <span className="text-zinc-100">60fps</span>
      </div>
    ),
  },
];

/* -------------------------------------------------------------------------- */
/*  Live-on-Hover Helpers (mounted ONLY for the single active hovered card)   */
/* -------------------------------------------------------------------------- */

function LiveWarpGridPreview() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const maxScroll = Math.max(1, node.scrollHeight - node.clientHeight);
      const wave = (1 - Math.cos(t * 2.1)) * 0.5;
      node.scrollTop = wave * maxScroll;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div ref={scrollRef} className="h-full w-full overflow-hidden">
      <div className="relative h-[900px] w-full">
        <div className="sticky top-0 h-[220px] w-full">
          <WarpGrid
            containerRef={scrollRef}
            cellSize={32}
            strength={22}
            masked
          />
        </div>
      </div>
    </div>
  );
}

function LiveScrollPortalPreview() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / 1100, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const maxScroll = Math.max(1, node.scrollHeight - node.clientHeight);
      node.scrollTop = eased * maxScroll * 0.82;
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div ref={scrollRef} className="relative h-full w-full overflow-hidden">
      <ScrollPortal
        containerRef={scrollRef}
        scrollHeight="520px"
        stickyClassName="h-[220px]"
        initialInsetX={14}
        initialInsetY={16}
        initialRadius={18}
        feel="snappy"
        media={
          <>
            <Image
              src="/showcase-bg.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />
          </>
        }
      >
        <p className="text-lg font-semibold tracking-tight text-white">
          Motion with weight.
        </p>
      </ScrollPortal>
    </div>
  );
}

function LiveMorphStepperPreview() {
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % MINI_STEPPER_STEPS.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full max-w-[340px] px-4">
      <MorphStepper
        steps={MINI_STEPPER_STEPS}
        step={step}
        onStepChange={setStep}
        indicator="numbers"
        hideFooter
        feel="snappy"
        contentClassName="space-y-2.5 p-4"
        className="border-zinc-800/90 bg-zinc-950/90"
      />
    </div>
  );
}

function LiveAnticipationTogglePreview() {
  const [checked, setChecked] = React.useState(false);

  React.useEffect(() => {
    const first = window.setTimeout(() => setChecked(true), 180);
    const loop = window.setInterval(() => setChecked((prev) => !prev), 1500);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(loop);
    };
  }, []);

  return (
    <AnticipationToggle
      checked={checked}
      onCheckedChange={setChecked}
      feel="playful"
      size="lg"
      aria-label="Toggle preview"
    />
  );
}

function LiveHopTabsPreview() {
  const [value, setValue] = React.useState("design");

  React.useEffect(() => {
    const order = ["motion", "code", "design"];
    let idx = 0;
    const first = window.setTimeout(() => {
      setValue(order[idx++ % order.length]);
    }, 200);
    const loop = window.setInterval(() => {
      setValue(order[idx++ % order.length]);
    }, 1350);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(loop);
    };
  }, []);

  return (
    <HopTabs
      tabs={HOP_DEMO_TABS}
      value={value}
      onValueChange={setValue}
      feel="playful"
      size="sm"
      aria-label="Tabs preview"
    />
  );
}

function LiveDotMenuPreview() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="flex h-full w-full items-start justify-center pt-5">
      <DotMenu
        items={DOT_MENU_ITEMS}
        open={open}
        onOpenChange={setOpen}
        side="right"
        feel="playful"
      />
    </div>
  );
}

function LiveWaveOutButtonPreview() {
  const chars = ["c", "y", "a"];

  return (
    <div className="relative flex h-11 items-center justify-center">
      <motion.span
        initial={{ scaleX: 1, scaleY: 1, opacity: 1, filter: "blur(0px)" }}
        animate={{
          scaleX: [1, 1.1, 0.45],
          scaleY: [1, 0.88, 0.7],
          opacity: [1, 0.85, 0],
          filter: ["blur(0px)", "blur(2px)", "blur(8px)"],
        }}
        transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-red-700/20 bg-red-600 px-5 text-sm font-medium text-white shadow-sm"
      >
        <span>Sign out</span>
        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
      </motion.span>

      <span className="pointer-events-none absolute inline-flex items-baseline text-lg font-semibold tracking-tight text-red-400">
        {chars.map((char, index) => (
          <motion.span
            key={`${index}-${char}`}
            initial={{
              opacity: 0,
              y: 10,
              scaleX: 1.2,
              scaleY: 0.65,
              filter: "blur(8px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              filter: "blur(0px)",
            }}
            transition={{
              ...SPRINGS.playful,
              delay: 0.14 + index * 0.05,
              opacity: { duration: 0.2, delay: 0.14 + index * 0.05 },
              filter: { duration: 0.22, delay: 0.14 + index * 0.05 },
            }}
            className="inline-block origin-bottom"
          >
            {char}
          </motion.span>
        ))}
      </span>
    </div>
  );
}

const WIPE_PREVIEW_SCALE = 0.6;

function StaticWipeMenuTrigger() {
  return (
    <span className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 text-xs font-medium text-zinc-100">
      <span className="flex flex-col gap-1">
        <span className="h-[1.5px] w-3 rounded-full bg-zinc-200" />
        <span className="h-[1.5px] w-3 rounded-full bg-zinc-200" />
      </span>
      <span>Menu</span>
    </span>
  );
}

function LiveWipeMenuPreview() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <StaticWipeMenuTrigger />

      {/* Scaled virtual viewport keeps WipeMenu's editorial typography and
          padding proportional inside the shorter bento stage without clipping. */}
      <div
        style={{
          width: `${100 / WIPE_PREVIEW_SCALE}%`,
          height: `${100 / WIPE_PREVIEW_SCALE}%`,
          transform: `scale(${WIPE_PREVIEW_SCALE})`,
        }}
        className="absolute top-0 left-0 origin-top-left"
      >
        <WipeMenu
          contained
          open={open}
          onOpenChange={setOpen}
          side="left"
          drawerWidth="100%"
          accentColor="#D4AF37"
          feel="snappy"
          trigger={null}
          items={WIPE_MENU_ITEMS}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Static Rest Thumbnails (zero canvas, zero rAF, zero running Motion loops) */
/* -------------------------------------------------------------------------- */

function StaticBackgroundDots() {
  return (
    <div
      className="h-full w-full [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_80%)]"
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(255,255,255,0.22) 1.15px, transparent 1.15px)",
        backgroundSize: "20px 20px",
      }}
    />
  );
}

function StaticBackgroundElastic() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full text-zinc-500/35 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_82%)]"
    >
      {[25, 55, 85, 115, 145, 175].map((y) => {
        const bend = Math.abs(y - 100) < 40 ? (y < 100 ? -10 : 10) : 0;
        return (
          <path
            key={`h-${y}`}
            d={`M 0 ${y} Q 160 ${y + bend} 320 ${y}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        );
      })}
      {[40, 80, 120, 160, 200, 240, 280].map((x) => {
        const bend = Math.abs(x - 160) < 50 ? (x < 160 ? -9 : x > 160 ? 9 : 0) : 0;
        return (
          <path
            key={`v-${x}`}
            d={`M ${x} 0 Q ${x + bend} 100 ${x} 200`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}

function StaticBackgroundWarp() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full text-zinc-500/35 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_82%)]"
    >
      {[28, 60, 96, 134, 172].map((y) => (
        <path
          key={`wh-${y}`}
          d={`M 0 ${y} Q 160 ${y - 22} 320 ${y}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
      {[45, 95, 145, 195, 245, 295].map((x) => (
        <line
          key={`wv-${x}`}
          x1={x}
          y1="0"
          x2={x}
          y2="200"
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

function StaticChromaWall() {
  const columns = [
    MINI_CHROMA_IMAGES.slice(0, 2),
    MINI_CHROMA_IMAGES.slice(2, 4),
    MINI_CHROMA_IMAGES.slice(4, 6),
    MINI_CHROMA_IMAGES.slice(6, 8),
  ];

  return (
    <div className="grid h-full w-full grid-cols-4 gap-2.5 px-4 py-2 [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_84%,transparent)]">
      {columns.map((col, colIndex) => (
        <div
          key={colIndex}
          className={`flex flex-col gap-2.5 ${colIndex % 2 === 1 ? "-translate-y-4" : "translate-y-2"}`}
        >
          {col.map((img, idx) => (
            <div
              key={img.src}
              className={`overflow-hidden rounded-lg bg-zinc-900 ring-1 ring-inset ring-white/10 ${
                img.aspectRatio === "portrait"
                  ? "aspect-[3/4]"
                  : img.aspectRatio === "landscape"
                    ? "aspect-[4/3]"
                    : "aspect-square"
              }`}
            >
              {/* Native <img> keeps static preview lightweight without remotePatterns config. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                className={`h-full w-full object-cover ${
                  colIndex === 1 && idx === 0
                    ? "grayscale-0"
                    : "grayscale opacity-65"
                }`}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function LiveDepthTextPreview() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const maxScroll = Math.max(1, node.scrollHeight - node.clientHeight);
      const wave = (1 - Math.cos(t * 1.15)) * 0.5;
      node.scrollTop = wave * maxScroll;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div ref={scrollRef} className="relative h-full w-full overflow-hidden">
      <DepthText
        containerRef={scrollRef}
        scrollHeight="640px"
        stickyClassName="h-[220px]"
        words={["Lightweight", "Spring-Driven", "Zero Lock-In"]}
        spread={64}
        maxBlur={8}
        perspective={750}
        feel="snappy"
        wordClassName="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
      />
    </div>
  );
}

function StaticDepthText() {
  return (
    <div className="relative flex h-full w-full items-center justify-center px-6">
      <div className="flex flex-col items-center justify-center gap-1 select-none">
        <span className="scale-75 text-lg font-semibold tracking-tight text-zinc-400 opacity-35 blur-[2.5px]">
          Lightweight
        </span>
        <span className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
          Spring-Driven
        </span>
        <span className="scale-75 text-lg font-semibold tracking-tight text-zinc-400 opacity-35 blur-[2.5px]">
          Zero Lock-In
        </span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-4 flex h-[44%] w-3 -translate-y-1/2 justify-center text-white"
      >
        <div className="h-full w-[1.5px] rounded-full bg-current/15" />
        <div
          style={{
            height: "54%",
            clipPath: "polygon(42% 0%, 58% 0%, 100% 100%, 0% 100%)",
            background:
              "linear-gradient(to bottom, transparent 0%, color-mix(in srgb, currentColor 25%, transparent) 45%, currentColor 100%)",
          }}
          className="absolute top-0 w-[5px]"
        />
        <span className="absolute top-[54%] left-1/2 h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current shadow-[0_0_8px_currentColor]" />
      </div>
    </div>
  );
}

function LiveShiftCardPreview() {
  return (
    <div className="relative flex h-full w-full items-center justify-center px-6">
      <div className="relative grid w-full max-w-[270px] grid-cols-2 items-center gap-4">
        <motion.div
          initial={{ x: "calc(50% + 8px)", scaleX: 1, scaleY: 1, rotate: 0 }}
          animate={{
            x: 0,
            scaleX: [1, 1.05, 1],
            scaleY: [1, 0.96, 1],
            rotate: [0, -1.6, 0],
          }}
          transition={{
            x: { ...SPRINGS.snappy, stiffness: 260, damping: 28 },
            scaleX: { duration: 0.45, ease: "easeOut" },
            scaleY: { duration: 0.45, ease: "easeOut" },
            rotate: { duration: 0.45, ease: "easeOut" },
          }}
          className="flex h-24 flex-col justify-between rounded-xl border border-zinc-700 bg-zinc-900/95 p-3 will-change-transform"
        >
          <span className="h-1.5 w-8 rounded-full bg-[#D4AF37]" />
          <div className="space-y-1.5">
            <span className="block h-2 w-14 rounded-full bg-zinc-200" />
            <span className="block h-1.5 w-20 rounded-full bg-zinc-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.15, x: 10, y: 6 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{
            delay: 0.12,
            duration: 0.42,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="space-y-2"
        >
          <span className="block h-1.5 w-10 rounded-full bg-zinc-500" />
          <span className="block h-2.5 w-24 rounded-full bg-zinc-100" />
          <span className="block h-1.5 w-full rounded-full bg-zinc-600" />
          <span className="block h-1.5 w-4/5 rounded-full bg-zinc-700" />
        </motion.div>
      </div>
    </div>
  );
}

function StaticShiftCard() {
  return (
    <div className="relative flex h-full w-full items-center justify-center px-6">
      <div className="relative grid w-full max-w-[270px] grid-cols-2 items-center gap-4">
        <div className="col-start-1 row-start-1 translate-x-[calc(50%+8px)] flex h-24 flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/80 p-3">
          <span className="h-1.5 w-8 rounded-full bg-zinc-700" />
          <div className="space-y-1.5">
            <span className="block h-2 w-14 rounded-full bg-zinc-300" />
            <span className="block h-1.5 w-20 rounded-full bg-zinc-700" />
          </div>
        </div>

        <div className="col-start-2 row-start-1 space-y-2 opacity-20">
          <span className="block h-1.5 w-10 rounded-full bg-zinc-600" />
          <span className="block h-2.5 w-24 rounded-full bg-zinc-400" />
          <span className="block h-1.5 w-full rounded-full bg-zinc-600" />
          <span className="block h-1.5 w-4/5 rounded-full bg-zinc-700" />
        </div>
      </div>
    </div>
  );
}

function LiveScrollRibbonPreview() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const maxScroll = Math.max(1, node.scrollHeight - node.clientHeight);
      node.scrollTop = eased * maxScroll;
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div ref={scrollRef} className="relative h-full w-full overflow-hidden">
      <div className="h-[170px]" />
      <div className="px-3">
        <ScrollRibbon
          containerRef={scrollRef}
          offset={["start 85%", "end 68%"]}
          preset="loop"
          tone="mono"
          minWidth={6}
          maxWidth={34}
          feel="snappy"
          svgClassName="text-zinc-100"
        />
      </div>
      <div className="h-[70px]" />
    </div>
  );
}

function StaticScrollRibbon() {
  return (
    <div className="flex h-full w-full items-center justify-center px-3">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 320"
        preserveAspectRatio="xMidYMid meet"
        className="block h-auto w-full text-zinc-200/85"
      >
        <path
          d="M 1220 150 C 1105 170, 1010 228, 920 225 C 830 222, 715 210, 715 165 C 715 120, 755 90, 800 90 C 845 90, 885 165, 830 225 C 775 285, 700 268, 620 255 C 520 238, 465 145, 390 145 C 275 145, 135 235, -20 225"
          fill="none"
          stroke="currentColor"
          strokeWidth="22"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function LiveInvertWallsPreview() {
  return (
    <div className="relative isolate flex h-28 w-48 items-center justify-center overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
      <div className="relative z-10 flex w-36 flex-col items-center gap-2 rounded-lg border border-zinc-200/90 bg-zinc-950 p-3">
        <span className="h-1.5 w-10 rounded-full bg-zinc-500" />
        <span className="h-2.5 w-24 rounded-full bg-white" />
        <span className="mt-1 h-4 w-16 rounded-full bg-white" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 mix-blend-difference"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{
            duration: 2.2,
            times: [0, 0.42, 0.68, 1],
            repeat: Infinity,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="absolute top-0 bottom-0 left-0 w-[calc(50%+1px)] origin-left bg-white"
        />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{
            duration: 2.2,
            times: [0, 0.42, 0.68, 1],
            repeat: Infinity,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="absolute top-0 right-0 bottom-0 w-[calc(50%+1px)] origin-right bg-white"
        />
      </div>
    </div>
  );
}

function StaticInvertWalls() {
  return (
    <div className="relative isolate flex h-28 w-48 items-center justify-center overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
      <div className="relative z-10 flex w-36 flex-col items-center gap-2 rounded-lg border border-zinc-200/90 bg-zinc-950 p-3">
        <span className="h-1.5 w-10 rounded-full bg-zinc-500" />
        <span className="h-2.5 w-24 rounded-full bg-white" />
        <span className="mt-1 h-4 w-16 rounded-full bg-white" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 mix-blend-difference"
      >
        <div className="absolute top-0 bottom-0 left-0 w-1/2 bg-white" />
      </div>
    </div>
  );
}

function StaticScrollPortal() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative h-full w-full max-w-[340px] overflow-hidden rounded-2xl ring-1 ring-inset ring-white/15">
        <Image
          src="/showcase-bg.jpg"
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover opacity-100 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
        <div className="relative z-10 flex h-full items-end justify-center pb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/80">
            Inset → Fullscreen
          </span>
        </div>
      </div>
    </div>
  );
}

function StaticMorphStepper() {
  return (
    <div className="w-full max-w-[340px] px-4">
      <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/85 p-4">
        <div className="flex items-center gap-2 border-b border-zinc-800/80 pb-3">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 text-zinc-950">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
          <span className="h-px flex-1 bg-zinc-100" />
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 font-mono text-[10px] font-medium text-zinc-950">
            2
          </span>
          <span className="h-px flex-1 bg-zinc-800" />
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-zinc-800 font-mono text-[10px] text-zinc-500">
            3
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="h-2.5 w-24 rounded-full bg-zinc-200/90" />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <span className="h-6 rounded-md border border-zinc-800 bg-zinc-900/70" />
            <span className="h-6 rounded-md bg-zinc-100" />
            <span className="h-6 rounded-md border border-zinc-800 bg-zinc-900/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

const FOCAL_STACK_WORDS = [
  "Clarity",
  "Layout",
  "Motion",
  "Speed",
  "Story",
  "Search",
  "Booking",
  "Photos",
  "Launch",
  "Care",
  "Design",
];

const STATIC_FOCAL_BLUR_LAYERS = [
  {
    blur: "0.45px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 4%, rgba(0,0,0,0.03) 8%, rgba(0,0,0,0.16) 13%, rgba(0,0,0,0.41) 18%, rgba(0,0,0,0.68) 23%, rgba(0,0,0,0.9) 27%, rgba(0,0,0,1) 31%, rgba(0,0,0,1) 69%, rgba(0,0,0,0.9) 73%, rgba(0,0,0,0.68) 77%, rgba(0,0,0,0.41) 82%, rgba(0,0,0,0.16) 87%, rgba(0,0,0,0.03) 92%, rgba(0,0,0,0) 96%, rgba(0,0,0,0) 100%)",
  },
  {
    blur: "1px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 12%, rgba(0,0,0,0.03) 16%, rgba(0,0,0,0.16) 20%, rgba(0,0,0,0.41) 24%, rgba(0,0,0,0.68) 28%, rgba(0,0,0,0.9) 31%, rgba(0,0,0,1) 34%, rgba(0,0,0,1) 66%, rgba(0,0,0,0.9) 69%, rgba(0,0,0,0.68) 72%, rgba(0,0,0,0.41) 76%, rgba(0,0,0,0.16) 80%, rgba(0,0,0,0.03) 84%, rgba(0,0,0,0) 88%, rgba(0,0,0,0) 100%)",
  },
  {
    blur: "2px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 19%, rgba(0,0,0,0.03) 22%, rgba(0,0,0,0.16) 26%, rgba(0,0,0,0.41) 29%, rgba(0,0,0,0.68) 32%, rgba(0,0,0,0.9) 35%, rgba(0,0,0,1) 37%, rgba(0,0,0,1) 63%, rgba(0,0,0,0.9) 65%, rgba(0,0,0,0.68) 68%, rgba(0,0,0,0.41) 71%, rgba(0,0,0,0.16) 74%, rgba(0,0,0,0.03) 78%, rgba(0,0,0,0) 81%, rgba(0,0,0,0) 100%)",
  },
  {
    blur: "3.5px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0.03) 29%, rgba(0,0,0,0.16) 31%, rgba(0,0,0,0.41) 34%, rgba(0,0,0,0.68) 36%, rgba(0,0,0,0.9) 38%, rgba(0,0,0,1) 40%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.9) 62%, rgba(0,0,0,0.68) 64%, rgba(0,0,0,0.41) 66%, rgba(0,0,0,0.16) 69%, rgba(0,0,0,0.03) 71%, rgba(0,0,0,0) 74%, rgba(0,0,0,0) 100%)",
  },
  {
    blur: "5.75px",
    mask: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.03) 34%, rgba(0,0,0,0.16) 36%, rgba(0,0,0,0.41) 38%, rgba(0,0,0,0.68) 40%, rgba(0,0,0,0.9) 41%, rgba(0,0,0,1) 42%, rgba(0,0,0,1) 58%, rgba(0,0,0,0.9) 59%, rgba(0,0,0,0.68) 60%, rgba(0,0,0,0.41) 62%, rgba(0,0,0,0.16) 64%, rgba(0,0,0,0.03) 66%, rgba(0,0,0,0) 68%, rgba(0,0,0,0) 100%)",
  },
] as const;

const STATIC_FOCAL_TEXT_MASK =
  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 16%, rgba(0,0,0,0.98) 20%, rgba(0,0,0,0.92) 24%, rgba(0,0,0,0.8) 28%, rgba(0,0,0,0.67) 32%, rgba(0,0,0,0.57) 35%, rgba(0,0,0,0.52) 38%, rgba(0,0,0,0.52) 62%, rgba(0,0,0,0.57) 65%, rgba(0,0,0,0.67) 68%, rgba(0,0,0,0.8) 72%, rgba(0,0,0,0.92) 76%, rgba(0,0,0,0.98) 80%, rgba(0,0,0,1) 84%, rgba(0,0,0,1) 100%)";

function StaticFocalStack() {
  const previewWords = FOCAL_STACK_WORDS.slice(0, 5);

  return (
    <div className="@container relative h-full w-full overflow-hidden bg-[#0047FF] select-none">
      <div
        aria-hidden="true"
        style={{
          maskImage: STATIC_FOCAL_TEXT_MASK,
          WebkitMaskImage: STATIC_FOCAL_TEXT_MASK,
        }}
        className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden"
      >
        <div className="flex w-max shrink-0 flex-col items-start text-left">
          {previewWords.map((word) => (
            <span
              key={word}
              className="block whitespace-nowrap font-bold leading-[0.83] tracking-[-0.045em] text-[#050505] text-[clamp(2rem,17cqw,4.75rem)]"
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {STATIC_FOCAL_BLUR_LAYERS.map((layer, index) => (
        <div
          key={index}
          aria-hidden="true"
          style={{
            backdropFilter: `blur(${layer.blur})`,
            WebkitBackdropFilter: `blur(${layer.blur})`,
            maskImage: layer.mask,
            WebkitMaskImage: layer.mask,
          }}
          className="pointer-events-none absolute inset-0"
        />
      ))}

      <div className="pointer-events-none absolute top-3 left-3.5 z-10 font-mono text-[9px] uppercase tracking-[0.18em] text-[#050505]/80">
        01 / Editorial
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <span className="text-base font-semibold tracking-[-0.03em] text-white sm:text-lg">
          Squash UI
        </span>
      </div>
    </div>
  );
}

function StaticFallback({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <span className="relative text-2xl font-bold tracking-tight text-zinc-200">
        {title}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Bento Preview Switcher                                               */
/* -------------------------------------------------------------------------- */

export function BentoPreview({ slug, title, isLive }: BentoPreviewProps) {
  switch (slug) {
    /* ----------------------------- Backgrounds ---------------------------- */
    case "reactive-dot-grid":
      return isLive ? (
        <ReactiveDotGrid spacing={22} maxOffset={9} masked />
      ) : (
        <StaticBackgroundDots />
      );

    case "elastic-grid":
      return isLive ? (
        <ElasticGrid cellSize={32} strength={18} masked />
      ) : (
        <StaticBackgroundElastic />
      );

    case "warp-grid":
      return isLive ? <LiveWarpGridPreview /> : <StaticBackgroundWarp />;

    case "focal-stack":
      return isLive ? (
        <div className="relative h-full w-full overflow-hidden">
          <FocalStack
            words={FOCAL_STACK_WORDS}
            speed={14}
            blurAmount={7}
            bandHeight={28}
            className="h-full w-full bg-[#0047FF]"
            textClassName="text-[#050505] text-[clamp(2rem,17cqw,4.75rem)]"
          >
            <span className="text-base font-semibold tracking-[-0.03em] text-white sm:text-lg">
              Squash UI
            </span>
          </FocalStack>
          <div className="pointer-events-none absolute top-3 left-3.5 z-10 font-mono text-[9px] uppercase tracking-[0.18em] text-[#050505]/80">
            01 / Editorial
          </div>
        </div>
      ) : (
        <StaticFocalStack />
      );

    /* -------------------------------- Text -------------------------------- */
    case "depth-text":
      return isLive ? <LiveDepthTextPreview /> : <StaticDepthText />;

    case "domino-text":
      return isLive ? (
        <DominoText
          as="p"
          text="Domino"
          fonts={BENTO_DOMINO_FONTS}
          interval={1100}
          stagger={0.045}
          feel="snappy"
          className="py-1 text-3xl font-bold leading-[1.15] tracking-tight text-zinc-100 sm:text-4xl"
        />
      ) : (
        <p
          className="text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl"
          style={{ fontFamily: "var(--font-syne), sans-serif" }}
        >
          Do
          <span
            className="inline-block -rotate-6 font-semibold italic text-zinc-200"
            style={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontSize: "1.06em",
            }}
          >
            m
          </span>
          <span
            className="inline-block font-bold text-zinc-300"
            style={{
              fontFamily: "var(--font-pixelify-sans), ui-monospace, monospace",
              fontSize: "1.04em",
            }}
          >
            i
          </span>
          no
        </p>
      );

    case "wash-text":
      return isLive ? (
        <WashText
          as="p"
          trigger="mount"
          colors={SITE_WASH_COLORS}
          duration={2}
          className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl"
        >
          Diagonal
        </WashText>
      ) : (
        <p className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
          Dia<span className="text-[#D4AF37]">g</span>onal
        </p>
      );

    case "chase-text":
      return isLive ? (
        <ChaseText
          as="p"
          text="Chase"
          color="#D4AF37"
          feel="snappy"
          loop
          loopDelay={850}
          className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl"
        />
      ) : (
        <p className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          Ch<span className="text-[#D4AF37]">as</span>e
        </p>
      );

    case "morph-text":
      return isLive ? (
        <MorphText
          as="p"
          texts={["Liquid", "Tactile", "Squash"]}
          morphTime={0.75}
          cooldownTime={0.85}
          className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl"
        />
      ) : (
        <p className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          Liquid
        </p>
      );

    case "velocity-text":
      return isLive ? (
        <VelocityText
          texts={["Squash UI", "Tactile Motion"]}
          baseVelocity={64}
          skew={0}
          separator=" · "
          rowClassName="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl"
        />
      ) : (
        <div className="flex w-full flex-col gap-1 overflow-hidden select-none">
          <p className="whitespace-nowrap -translate-x-4 text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
            Squash UI <span className="opacity-30">·</span> Squash UI{" "}
            <span className="opacity-30">·</span> Squash UI
          </p>
          <p className="whitespace-nowrap translate-x-6 text-4xl font-bold tracking-tight text-zinc-400 sm:text-5xl">
            Tactile Motion <span className="opacity-30">·</span> Tactile Motion
          </p>
        </div>
      );

    case "peel-text":
      return isLive ? (
        <PeelText
          as="p"
          text="Unfold."
          colors={["#D4AF37", "#3B82F6", "#F43F5E"]}
          feel="snappy"
          className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl"
        />
      ) : (
        <p className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          Unf<span className="text-[#3B82F6]">o</span>
          <span className="text-[#D4AF37]">l</span>d.
        </p>
      );

    case "bouncy-text":
      return isLive ? (
        <BouncyText
          as="p"
          text="Squash"
          entrance="drop"
          feel="playful"
          washColors={SITE_WASH_COLORS}
          className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl"
        />
      ) : (
        <p className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          Squash
        </p>
      );

    case "squash-swap":
      return isLive ? (
        <p className="text-lg font-medium text-zinc-300">
          Feels{" "}
          <SquashSwap
            words={["tactile", "elastic", "physical"]}
            feel="playful"
            interval={1100}
            className="mx-1 text-base font-semibold"
          />
        </p>
      ) : (
        <p className="text-lg font-medium text-zinc-300">
          Feels{" "}
          <span className="mx-1 inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-base font-semibold text-zinc-950">
            tactile
          </span>
        </p>
      );

    /* ------------------------------- Display ------------------------------ */
    case "scroll-portal":
      return isLive ? <LiveScrollPortalPreview /> : <StaticScrollPortal />;

    case "scroll-ribbon":
      return isLive ? <LiveScrollRibbonPreview /> : <StaticScrollRibbon />;

    case "invert-walls":
      return isLive ? <LiveInvertWallsPreview /> : <StaticInvertWalls />;

    case "shift-card":
      return isLive ? <LiveShiftCardPreview /> : <StaticShiftCard />;

    case "chroma-wall":
      return isLive ? (
        <ChromaWall
          images={MINI_CHROMA_IMAGES}
          columns={4}
          speed={32}
          gap={10}
          radius={10}
          pauseOnHover={false}
          dimOthers={false}
          squish={false}
          className="h-full w-full"
        />
      ) : (
        <StaticChromaWall />
      );

    case "blob-loader":
      return isLive ? (
        <BlobLoader isLoading contained size={54} feel="playful" />
      ) : (
        <span
          aria-hidden="true"
          className="inline-block h-12 w-12 rounded-full bg-zinc-100"
        />
      );

    case "drop-badge":
      return isLive ? (
        <div className="flex items-center gap-2.5">
          <DropBadge feel="playful" delay={0}>
            New v1
          </DropBadge>
          <DropBadge feel="playful" variant="secondary" delay={0.08}>
            60fps
          </DropBadge>
          <DropBadge feel="playful" dot delay={0.16} />
        </div>
      ) : (
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-6 items-center rounded-full bg-zinc-100 px-2.5 text-xs font-medium text-zinc-950">
            New v1
          </span>
          <span className="inline-flex h-6 items-center rounded-full border border-zinc-800 bg-zinc-900 px-2.5 text-xs font-medium text-zinc-200">
            60fps
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-100" />
        </div>
      );

    case "tilt-card":
      return isLive ? (
        <motion.div
          initial={{ rotateX: 0, rotateY: 0 }}
          animate={{ rotateX: 8, rotateY: -10 }}
          transition={SPRINGS.playful}
          style={{ perspective: 800 }}
        >
          <TiltCard
            feel="playful"
            className="flex h-28 w-44 flex-col justify-between border-zinc-700 bg-zinc-900/90 p-4"
          >
            <span className="h-2 w-10 rounded-full bg-zinc-700" />
            <div className="space-y-1.5">
              <span className="block h-2.5 w-20 rounded-full bg-zinc-200" />
              <span className="block h-2 w-28 rounded-full bg-zinc-600" />
            </div>
          </TiltCard>
        </motion.div>
      ) : (
        <div className="flex h-28 w-44 flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
          <span className="h-2 w-10 rounded-full bg-zinc-800" />
          <div className="space-y-1.5">
            <span className="block h-2.5 w-20 rounded-full bg-zinc-300" />
            <span className="block h-2 w-28 rounded-full bg-zinc-700" />
          </div>
        </div>
      );

    /* -------------------------- Buttons & Controls ------------------------ */
    case "morph-stepper":
      return isLive ? <LiveMorphStepperPreview /> : <StaticMorphStepper />;

    case "squash-button":
      return isLive ? (
        <motion.div
          initial={{ scaleX: 1.09, scaleY: 0.88 }}
          animate={{ scaleX: 1, scaleY: 1 }}
          transition={SPRINGS.playful}
          className="origin-bottom"
        >
          <SquashButton feel="playful" variant="primary" size="md">
            Press me
          </SquashButton>
        </motion.div>
      ) : (
        <span className="inline-flex h-10 items-center rounded-lg border border-zinc-200 bg-zinc-100 px-4 text-sm font-medium text-zinc-950">
          Press me
        </span>
      );

    case "hold-button":
      return isLive ? (
        <motion.div
          initial={{ scaleX: 1.05, scaleY: 0.94 }}
          animate={{ scaleX: 1, scaleY: 1 }}
          transition={SPRINGS.snappy}
          className="origin-bottom"
        >
          <HoldButton feel="playful" duration={800}>
            Hold to confirm
          </HoldButton>
        </motion.div>
      ) : (
        <span className="relative inline-flex h-10 items-center overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 px-4 text-sm font-medium text-zinc-100">
          <span className="absolute inset-y-0 left-0 w-1/3 bg-zinc-100/15" />
          <span className="relative">Hold to confirm</span>
        </span>
      );

    case "pop-copy-button":
      return isLive ? (
        <PopCopyButton
          value="npx shadcn@latest add @squash/squash-button"
          label="Copy CLI"
          feel="playful"
        />
      ) : (
        <span className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 text-xs font-medium text-zinc-200">
          <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
          <span>Copy CLI</span>
        </span>
      );

    case "wave-out-button":
      return isLive ? (
        <LiveWaveOutButtonPreview />
      ) : (
        <span className="inline-flex h-10 items-center gap-2 rounded-full border border-red-700/20 bg-red-600 px-5 text-sm font-medium text-white shadow-sm">
          <span>Sign out</span>
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      );

    case "anticipation-toggle":
      return isLive ? (
        <LiveAnticipationTogglePreview />
      ) : (
        <span className="inline-flex h-8 w-14 items-center rounded-full border border-zinc-700 bg-zinc-900 p-1">
          <span className="h-6 w-6 rounded-full bg-zinc-200" />
        </span>
      );

    case "hop-tabs":
      return isLive ? (
        <LiveHopTabsPreview />
      ) : (
        <div className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/70 p-1 text-xs">
          <span className="rounded-md bg-zinc-100 px-2.5 py-1 font-medium text-zinc-950">
            Design
          </span>
          <span className="px-2.5 py-1 text-zinc-400">Motion</span>
          <span className="px-2.5 py-1 text-zinc-400">Code</span>
        </div>
      );

    case "dot-menu":
      return isLive ? (
        <LiveDotMenuPreview />
      ) : (
        <div className="flex flex-col items-center gap-2">
          <span className="inline-flex h-9 w-9 flex-col items-center justify-center gap-[3px] rounded-full border border-zinc-800 bg-zinc-900">
            <span className="h-[3.5px] w-[3.5px] rounded-full bg-zinc-200" />
            <span className="h-[3.5px] w-[3.5px] rounded-full bg-zinc-200" />
            <span className="h-[3.5px] w-[3.5px] rounded-full bg-zinc-200" />
          </span>
        </div>
      );

    case "wipe-menu":
      return isLive ? <LiveWipeMenuPreview /> : <StaticWipeMenuTrigger />;

    default:
      return <StaticFallback title={title} />;
  }
}
