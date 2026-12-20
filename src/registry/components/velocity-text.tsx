"use client";

import * as React from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface VelocityTextProps {
  /** Strings to render as infinite scrolling rows; adjacent rows drift in opposite directions. */
  texts: string[];
  /** Base drift speed in pixels per second at rest (0 moves only while scrolling). */
  baseVelocity?: number;
  /** Multiplier controlling how strongly scroll speed accelerates the marquee. */
  velocityFactor?: number;
  /** Maximum subtle skewX angle in degrees during fast scrolls (0 disables skew). */
  skew?: number;
  /** Optional separator rendered subtly between repeated copies (e.g. " · " or " — "). */
  separator?: string;
  /** Optional scrollable container ref; defaults to tracking window scroll. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Spring preset controlling scroll-velocity smoothing. */
  feel?: SpringFeel;
  /** Classes applied to the outer wrapper containing all rows. */
  className?: string;
  /** Typography classes applied to each scrolling text row. */
  rowClassName?: string;
}

const INITIAL_COPY_COUNT = 4;
const MAX_DELTA_MS = 50;
const MAX_VELOCITY_BOOST = 12;

function wrap(min: number, max: number, v: number): number {
  const range = max - min;
  if (range === 0) return min;
  return ((((v - min) % range) + range) % range) + min;
}

function getVelocitySpring(feel: SpringFeel) {
  const preset = SPRINGS[feel] as {
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
  const mass = preset.mass ?? 0.8;
  const stiffness = Math.round(
    Math.min(460, Math.max(320, (preset.stiffness ?? 450) * 0.78))
  );
  // Keep damping critically/over-damped so stopping a scroll glides smoothly without backward wobble.
  const criticalDamping = 2 * Math.sqrt(stiffness * mass);
  const damping = Math.max(44, Math.round(criticalDamping * 1.15));

  return { stiffness, damping, mass };
}

interface VelocityRowProps {
  text: string;
  rowIndex: number;
  baseVelocity: number;
  velocityFactor: number;
  skew: number;
  separator?: string;
  smoothVelocity: MotionValue<number>;
  rowClassName?: string;
}

function VelocityRow({
  text,
  rowIndex,
  baseVelocity,
  velocityFactor,
  skew,
  separator,
  smoothVelocity,
  rowClassName,
}: VelocityRowProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const firstCopyRef = React.useRef<HTMLSpanElement>(null);

  const isInView = useInView(wrapperRef, { amount: "some" });
  const [numCopies, setNumCopies] = React.useState(INITIAL_COPY_COUNT);
  const copyWidthRef = React.useRef(0);

  const initialDirection = rowIndex % 2 === 0 ? -1 : 1;
  const directionFactor = React.useRef(initialDirection);

  const baseX = useMotionValue(0);

  const x = useTransform(baseX, (v) => {
    const width = copyWidthRef.current;
    return width > 0 ? wrap(-width, 0, v) : 0;
  });

  const velocityBoost = useTransform(
    smoothVelocity,
    [0, 1000],
    [0, velocityFactor],
    { clamp: false }
  );

  const safeSkew = Math.max(0, skew);
  const skewX = useTransform(
    smoothVelocity,
    [-2000, 0, 2000],
    [-safeSkew * initialDirection, 0, safeSkew * initialDirection]
  );

  React.useEffect(() => {
    const wrapper = wrapperRef.current;
    const firstCopy = firstCopyRef.current;
    if (!wrapper || !firstCopy) return;

    const measure = () => {
      const containerWidth = wrapper.offsetWidth;
      // offsetWidth ignores CSS skewX transforms so layout width stays rock-solid during fast scroll.
      const nextCopyWidth = firstCopy.offsetWidth;
      if (nextCopyWidth <= 0) return;

      copyWidthRef.current = nextCopyWidth;
      baseX.set(wrap(-nextCopyWidth, 0, baseX.get()));

      const needed = Math.max(
        INITIAL_COPY_COUNT,
        Math.ceil(containerWidth / nextCopyWidth) + 2
      );
      setNumCopies((prev) => (prev === needed ? prev : needed));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wrapper);
    observer.observe(firstCopy);

    return () => {
      observer.disconnect();
    };
  }, [baseX, text, separator, rowClassName]);

  useAnimationFrame((_, delta) => {
    if (!isInView) return;
    const width = copyWidthRef.current;
    if (width <= 0) return;

    const dt = Math.min(delta, MAX_DELTA_MS) / 1000;
    const boost = Math.max(
      -MAX_VELOCITY_BOOST,
      Math.min(MAX_VELOCITY_BOOST, velocityBoost.get())
    );

    if (boost < -0.05) {
      directionFactor.current = -initialDirection;
    } else if (boost > 0.05) {
      directionFactor.current = initialDirection;
    }

    let moveBy: number;
    if (baseVelocity === 0) {
      moveBy = boost * 120 * dt * initialDirection;
    } else {
      moveBy = directionFactor.current * baseVelocity * dt;
      moveBy +=
        directionFactor.current * Math.abs(boost) * baseVelocity * dt;
    }

    if (moveBy !== 0) {
      baseX.set(baseX.get() + moveBy);
    }
  });

  const copies = React.useMemo(
    () => Array.from({ length: numCopies }, (_, index) => index),
    [numCopies]
  );

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="w-full overflow-hidden py-1 select-none"
    >
      <motion.div
        style={{ x, skewX: safeSkew > 0 ? skewX : 0 }}
        className={cn(
          "flex w-max flex-nowrap whitespace-nowrap will-change-transform",
          rowClassName
        )}
      >
        {copies.map((copyIndex) => (
          <span
            key={copyIndex}
            ref={copyIndex === 0 ? firstCopyRef : undefined}
            className="inline-flex shrink-0 items-center whitespace-nowrap"
          >
            {separator !== undefined ? (
              <>
                <span>{text}</span>
                <span className="whitespace-pre opacity-35">{separator}</span>
              </>
            ) : (
              <span className="pr-8">{text}</span>
            )}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function VelocityTextTrack({
  texts,
  baseVelocity = 48,
  velocityFactor = 4,
  skew = 6,
  separator,
  containerRef,
  feel = "snappy",
  className,
  rowClassName,
}: VelocityTextProps) {
  const { scrollY } = useScroll(
    containerRef ? { container: containerRef } : undefined
  );
  const scrollVelocity = useVelocity(scrollY);
  const springConfig = React.useMemo(() => getVelocitySpring(feel), [feel]);
  const smoothVelocity = useSpring(scrollVelocity, springConfig);

  return (
    <div className={cn("flex w-full flex-col gap-1 overflow-hidden", className)}>
      <span className="sr-only">{texts.join(" ")}</span>
      {texts.map((text, rowIndex) => (
        <VelocityRow
          key={`${rowIndex}-${text}`}
          text={text}
          rowIndex={rowIndex}
          baseVelocity={baseVelocity}
          velocityFactor={velocityFactor}
          skew={skew}
          separator={separator}
          smoothVelocity={smoothVelocity}
          rowClassName={rowClassName}
        />
      ))}
    </div>
  );
}

export function VelocityText(props: VelocityTextProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (props.texts.length === 0) {
    return null;
  }

  if (prefersReducedMotion) {
    return (
      <div
        className={cn(
          "flex w-full flex-col items-center gap-1 overflow-hidden text-center",
          props.className
        )}
      >
        {props.texts.map((text, index) => (
          <p key={`${index}-${text}`} className={cn("py-1", props.rowClassName)}>
            {text}
          </p>
        ))}
      </div>
    );
  }

  return <VelocityTextTrack {...props} />;
}
