"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useTransform, type MotionValue } from "motion/react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { ScrollPortal } from "@/registry/components/scroll-portal";

function RenderPropOverlay({ progress }: { progress: MotionValue<number> }) {
  const hintOpacity = useTransform(progress, [0, 0.2], [1, 0]);
  const titleOpacity = useTransform(progress, [0.4, 0.72], [0, 1]);
  const titleY = useTransform(progress, [0.4, 0.72], [24, 0]);
  const barScaleX = useTransform(progress, [0, 1], [0, 1]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
      <motion.span
        style={{ opacity: hintOpacity }}
        className="pointer-events-none absolute bottom-6 font-mono text-[11px] uppercase tracking-widest text-white/75"
      >
        Scroll to scrub progress
      </motion.span>

      <motion.div
        style={{ opacity: titleOpacity, y: titleY }}
        className="max-w-xs space-y-2"
      >
        <p className="font-mono text-[10px] uppercase tracking-widest text-white/75">
          Render-Prop Choreography
        </p>
        <h3 className="text-2xl font-semibold tracking-tight text-white">
          Driven by smooth progress.
        </h3>
      </motion.div>

      <div className="absolute right-6 bottom-3 left-6 h-0.5 overflow-hidden rounded-full bg-white/20">
        <motion.div
          style={{ scaleX: barScaleX }}
          className="h-full w-full origin-left bg-white"
        />
      </div>
    </div>
  );
}

// Omit `containerRef` and `stickyClassName` to pin edge-to-edge on full-page `window` scroll:
//   <ScrollPortal media={<Image src="/showcase-bg.jpg" alt="" fill className="object-cover" />}>
//     {(progress) => <CustomOverlay progress={progress} />}
//   </ScrollPortal>
export function ScrollPortalVariantsDemo() {
  const feel = usePreviewFeel();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div
        ref={scrollRef}
        className="relative h-full w-full overflow-y-auto overscroll-contain"
      >
        <ScrollPortal
          containerRef={scrollRef}
          scrollHeight="900px"
          stickyClassName="h-[320px]"
          initialInsetX={8}
          initialInsetY={12}
          initialRadius={24}
          feel={feel}
          media={
            <>
              <Image
                src="/showcase-bg.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="pointer-events-none select-none object-cover opacity-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-black/15"
              />
            </>
          }
        >
          {(progress) => <RenderPropOverlay progress={progress} />}
        </ScrollPortal>
      </div>
    </div>
  );
}
