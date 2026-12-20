"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight } from "lucide-react";

import { SITE_NAME } from "@/lib/site";
import { ScrollPortal } from "@/registry/components/scroll-portal";

function LandingPortalOverlay({ progress }: { progress: MotionValue<number> }) {
  const captionOpacity = useTransform(progress, [0, 0.16], [1, 0]);
  const captionY = useTransform(progress, [0, 0.16], [0, 10]);

  const copyOpacity = useTransform(progress, [0.45, 0.76], [0, 1]);
  const copyY = useTransform(progress, [0.45, 0.76], [32, 0]);
  const copyBlur = useTransform(progress, [0.45, 0.76], [10, 0]);
  const copyFilter = useMotionTemplate`blur(${copyBlur}px)`;
  const copyPointerEvents = useTransform(progress, (v) =>
    v > 0.6 ? "auto" : "none"
  );

  return (
    <div className="relative flex h-full w-full items-center justify-center px-6">
      <motion.div
        style={{ opacity: captionOpacity, y: captionY }}
        className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center sm:bottom-12"
      >
        <span className="font-mono text-[11px] uppercase tracking-widest text-white/75">
          Scroll to expand
        </span>
      </motion.div>

      <motion.div
        style={{
          opacity: copyOpacity,
          y: copyY,
          filter: copyFilter,
          pointerEvents: copyPointerEvents,
        }}
        className="flex max-w-2xl flex-col items-center text-center"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-white/75">
          {SITE_NAME}
        </p>

        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Motion with weight.
        </h2>

        <p className="mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
          Copy-paste React primitives tuned for 60fps.
        </p>

        <Link
          href="/docs/components/squash-button"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
        >
          <span>Browse components</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </motion.div>
    </div>
  );
}

export function LandingScrollPortal() {
  return (
    <ScrollPortal
      scrollHeight="240vh"
      initialInsetX={8}
      initialInsetY={12}
      initialRadius={28}
      mediaScale={1.12}
      feel="playful"
      media={
        <>
          <Image
            src="/showcase-bg.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="pointer-events-none select-none object-cover opacity-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-black/15"
          />
        </>
      }
    >
      {(progress) => <LandingPortalOverlay progress={progress} />}
    </ScrollPortal>
  );
}
