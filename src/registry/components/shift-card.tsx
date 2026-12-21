"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface ShiftCardProps {
  /** The card's main content. Stays visible throughout the scroll when `intro` is omitted. */
  children: React.ReactNode;
  /** Optional initial content displayed centered inside the card before it begins shifting. */
  intro?: React.ReactNode;
  /** Secondary content that reveals beside the card on desktop (or underneath on mobile). */
  aside: React.ReactNode;
  /** Side the card shifts toward on desktop; `aside` appears on the opposite side. */
  direction?: "left" | "right";
  /** Total height of the outer scroll track controlling pin and shift duration. */
  scrollHeight?: string;
  /** Height classes for the pinned viewport frame; override when using `containerRef` inside a fixed-height box. */
  stickyClassName?: string;
  /** Enables subtle velocity-driven horizontal stretch and lean while the card glides on desktop. */
  squish?: boolean;
  /** Optional scrollable container ref passed to `useScroll({ container })`. Defaults to `window` scroll. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Spring preset controlling scroll-progress smoothing (derived with high damping >= 36 for silky glide). */
  feel?: SpringFeel;
  /** Classes applied to the outer scroll track `<section>`. */
  className?: string;
  /** Classes merged into the styled card surface. */
  cardClassName?: string;
  /** Classes merged into the `aside` wrapper. */
  asideClassName?: string;
}

const CARD_SURFACE_CLASSES =
  "relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/90 p-6 sm:p-8 dark:border-zinc-800/90 dark:bg-zinc-900/70";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function getShiftSpring(feel: SpringFeel) {
  const preset = SPRINGS[feel] as {
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
  const mass = preset.mass ?? 0.8;
  const stiffness = Math.round(
    Math.min(340, Math.max(170, (preset.stiffness ?? 450) * 0.52))
  );
  // Keep damping >= 36 so discrete mouse-wheel scrolling glides cleanly without awkward bounce.
  const criticalDamping = 2 * Math.sqrt(stiffness * mass);
  const damping = Math.max(36, Math.round(criticalDamping * 1.25));

  return { stiffness, damping, mass, restDelta: 0.0005 };
}

function ShiftCardStatic({
  children,
  aside,
  direction = "left",
  className,
  cardClassName,
  asideClassName,
}: ShiftCardProps) {
  const cardColClass =
    direction === "left"
      ? "md:col-start-1 md:row-start-1"
      : "md:col-start-2 md:row-start-1";
  const asideColClass =
    direction === "left"
      ? "md:col-start-2 md:row-start-1"
      : "md:col-start-1 md:row-start-1";

  return (
    <section
      className={cn(
        "relative flex w-full items-center justify-center px-4 py-12 sm:px-6",
        className
      )}
    >
      <div className="relative grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-12">
        <div className={cardColClass}>
          <div className={cn(CARD_SURFACE_CLASSES, cardClassName)}>
            {children}
          </div>
        </div>
        <div className={cn(asideColClass, asideClassName)}>{aside}</div>
      </div>
    </section>
  );
}

function ShiftCardAnimated({
  children,
  intro,
  aside,
  direction = "left",
  scrollHeight = "240vh",
  stickyClassName = "h-[100dvh]",
  squish = true,
  containerRef,
  feel = "playful",
  className,
  cardClassName,
  asideClassName,
}: ShiftCardProps) {
  const trackRef = React.useRef<HTMLElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const cardSlotRef = React.useRef<HTMLDivElement>(null);

  const [layout, setLayout] = React.useState({
    isDesktop: true,
    startX: 0,
    startY: 0,
  });

  useIsomorphicLayoutEffect(() => {
    const stage = stageRef.current;
    const cardSlot = cardSlotRef.current;
    if (!stage || !cardSlot) return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const measure = () => {
      const isDesktop = mediaQuery.matches;
      const stageWidth = stage.offsetWidth;
      const stageHeight = stage.offsetHeight;
      const cardWidth = cardSlot.offsetWidth;
      const cardHeight = cardSlot.offsetHeight;

      let nextStartX = 0;
      let nextStartY = 0;

      if (isDesktop) {
        nextStartX = Math.round(
          stageWidth / 2 - (cardSlot.offsetLeft + cardWidth / 2)
        );
        nextStartY = 0;
      } else {
        const rawStartY = Math.round(
          stageHeight / 2 - (cardSlot.offsetTop + cardHeight / 2)
        );
        const maxShiftY = Math.min(
          180,
          Math.max(0, Math.round((stageHeight - cardHeight) / 2))
        );
        nextStartX = 0;
        nextStartY = Math.max(-maxShiftY, Math.min(maxShiftY, rawStartY));
      }

      setLayout((prev) =>
        prev.isDesktop === isDesktop &&
        prev.startX === nextStartX &&
        prev.startY === nextStartY
          ? prev
          : { isDesktop, startX: nextStartX, startY: nextStartY }
      );
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(cardSlot);

    mediaQuery.addEventListener("change", measure);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", measure);
    };
  }, [direction]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    ...(containerRef ? { container: containerRef } : {}),
    offset: ["start start", "end end"],
  });

  const springConfig = React.useMemo(() => getShiftSpring(feel), [feel]);
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  // Phase 1 (0 -> 0.18): pin dead-center. Phase 2 (0.18 -> 0.66): shift into column.
  const x = useTransform(smoothProgress, [0.18, 0.66], [layout.startX, 0]);
  const y = useTransform(smoothProgress, [0.18, 0.66], [layout.startY, 0]);
  const mobileScale = useTransform(smoothProgress, [0.18, 0.66], [1, 0.96]);

  // Signature velocity-driven volume-preserving stretch and lean during desktop glide.
  const xVelocity = useVelocity(x);
  const speed = useTransform(xVelocity, (v) => Math.min(Math.abs(v), 1800));
  const squishScaleX = useTransform(speed, [0, 1800], [1, 1.045]);
  const squishScaleY = useTransform(speed, [0, 1800], [1, 0.965]);
  const squishRotate = useTransform(
    xVelocity,
    [-1800, 0, 1800],
    [-1.8, 0, 1.8]
  );

  // Optional intro -> children crossfade inside the card.
  const hasIntro = intro !== undefined && intro !== null;
  const introOpacity = useTransform(smoothProgress, [0.16, 0.38], [1, 0]);
  const introY = useTransform(smoothProgress, [0.16, 0.38], [0, -10]);
  const introBlur = useTransform(smoothProgress, [0.16, 0.38], [0, 6]);
  const introFilter = useMotionTemplate`blur(${introBlur}px)`;
  const introPointerEvents = useTransform(smoothProgress, (v) =>
    v < 0.32 ? "auto" : "none"
  );

  const mainOpacity = useTransform(smoothProgress, [0.34, 0.56], [0, 1]);
  const mainY = useTransform(smoothProgress, [0.34, 0.56], [10, 0]);
  const mainBlur = useTransform(smoothProgress, [0.34, 0.56], [6, 0]);
  const mainFilter = useMotionTemplate`blur(${mainBlur}px)`;
  const mainPointerEvents = useTransform(smoothProgress, (v) =>
    v > 0.42 ? "auto" : "none"
  );

  // Phase 3 (0.42 -> 0.74): reveal secondary aside content.
  const asideStartX = layout.isDesktop ? (direction === "left" ? 16 : -16) : 0;
  const asideOpacity = useTransform(smoothProgress, [0.42, 0.74], [0, 1]);
  const asideY = useTransform(smoothProgress, [0.42, 0.74], [24, 0]);
  const asideX = useTransform(smoothProgress, [0.42, 0.74], [asideStartX, 0]);
  const asideBlur = useTransform(smoothProgress, [0.42, 0.74], [8, 0]);
  const asideFilter = useMotionTemplate`blur(${asideBlur}px)`;
  const asidePointerEvents = useTransform(smoothProgress, (v) =>
    v > 0.55 ? "auto" : "none"
  );

  const cardColClass =
    direction === "left"
      ? "md:col-start-1 md:row-start-1"
      : "md:col-start-2 md:row-start-1";
  const asideColClass =
    direction === "left"
      ? "md:col-start-2 md:row-start-1"
      : "md:col-start-1 md:row-start-1";

  const cardScaleX = layout.isDesktop ? (squish ? squishScaleX : 1) : mobileScale;
  const cardScaleY = layout.isDesktop ? (squish ? squishScaleY : 1) : mobileScale;
  const cardRotate = layout.isDesktop && squish ? squishRotate : 0;

  return (
    <section
      ref={trackRef}
      style={{ height: scrollHeight }}
      className={cn("relative w-full", className)}
    >
      <div
        className={cn(
          "sticky top-0 flex w-full items-center justify-center overflow-hidden px-4 sm:px-6",
          stickyClassName
        )}
      >
        <div
          ref={stageRef}
          className="relative grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-12"
        >
          <div ref={cardSlotRef} className={cardColClass}>
            <motion.div
              style={{
                x,
                y,
                scaleX: cardScaleX,
                scaleY: cardScaleY,
                rotate: cardRotate,
              }}
              className={cn(
                CARD_SURFACE_CLASSES,
                "will-change-transform",
                cardClassName
              )}
            >
              {hasIntro ? (
                <div className="relative grid items-center">
                  <motion.div
                    style={{
                      opacity: introOpacity,
                      y: introY,
                      filter: introFilter,
                      pointerEvents: introPointerEvents,
                    }}
                    className="col-start-1 row-start-1"
                  >
                    {intro}
                  </motion.div>
                  <motion.div
                    style={{
                      opacity: mainOpacity,
                      y: mainY,
                      filter: mainFilter,
                      pointerEvents: mainPointerEvents,
                    }}
                    className="col-start-1 row-start-1"
                  >
                    {children}
                  </motion.div>
                </div>
              ) : (
                children
              )}
            </motion.div>
          </div>

          <motion.div
            style={{
              opacity: asideOpacity,
              y: asideY,
              x: asideX,
              filter: asideFilter,
              pointerEvents: asidePointerEvents,
            }}
            className={cn(
              asideColClass,
              "will-change-[transform,opacity,filter]",
              asideClassName
            )}
          >
            {aside}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ShiftCard(props: ShiftCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (prefersReducedMotion) {
    return <ShiftCardStatic {...props} />;
  }

  return <ShiftCardAnimated {...props} />;
}
