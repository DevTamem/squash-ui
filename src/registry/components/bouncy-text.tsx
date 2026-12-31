"use client";

import * as React from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type BouncyTextTag = "h1" | "h2" | "h3" | "p" | "span";
export type BouncyTextEntrance = "drop" | "pop" | "none";

export interface BouncyTextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Text string split into per-character kinetic spans. */
  text: string;
  /** Semantic HTML element rendered as the outer wrapper. */
  as?: BouncyTextTag;
  /** Entrance choreography applied to each character on mount. */
  entrance?: BouncyTextEntrance;
  /** Enables per-letter hover and tap squash-and-hop physics. */
  interactive?: boolean;
  /** Stagger interval in seconds between consecutive characters. */
  stagger?: number;
  /** Initial delay in seconds before the first character enters. */
  delay?: number;
  /** Spring preset controlling drop weight, squash impact, and letter hop. */
  feel?: SpringFeel;
  /** Optional color stops swept across each letter in a staggered wave before settling to base text color. */
  washColors?: string[];
  /** Duration in seconds for each letter's color wave sweep. */
  washDuration?: number;
  /** Initial delay in seconds before the color wave begins (defaults to `delay`). */
  washDelay?: number;
  /** Optional CSS color the wash wave starts and settles on (defaults to zinc-950 in light / white in dark). */
  washBaseColor?: string;
}

const MOTION_COLOR_RE = /^(#|rgba?\(|hsla?\()/i;

let colorCanvasCtx: CanvasRenderingContext2D | null | undefined;

/**
 * Motion's color interpolator only accepts hex, rgb(a), and hsl(a) strings.
 * Tailwind v4 colors resolve to `lab(...)` / `oklch(...)` via `getComputedStyle`,
 * so we rasterize unsupported CSS color spaces to sRGB on a 1x1 canvas.
 */
function toAnimatableColor(color: string): string {
  const trimmed = color.trim();
  if (!trimmed || MOTION_COLOR_RE.test(trimmed)) {
    return trimmed;
  }

  if (typeof document === "undefined") {
    return trimmed;
  }

  if (colorCanvasCtx === undefined) {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    colorCanvasCtx = canvas.getContext("2d", { willReadFrequently: true });
  }

  if (!colorCanvasCtx) {
    return trimmed;
  }

  colorCanvasCtx.clearRect(0, 0, 1, 1);
  colorCanvasCtx.fillStyle = "#000000";
  colorCanvasCtx.fillStyle = trimmed;
  colorCanvasCtx.fillRect(0, 0, 1, 1);

  const [r, g, b, a] = colorCanvasCtx.getImageData(0, 0, 1, 1).data;
  const alpha = Number((a / 255).toFixed(3));
  return alpha < 1
    ? `rgba(${r}, ${g}, ${b}, ${alpha})`
    : `rgb(${r}, ${g}, ${b})`;
}

interface BouncyPhysics {
  dropHeight: number;
  dropDuration: number;
  impactScaleX: number;
  impactScaleY: number;
  hoverHop: number;
  hoverScaleX: number;
  hoverScaleY: number;
  tapScaleX: number;
  tapScaleY: number;
}

const BOUNCY_PHYSICS: Record<SpringFeel, BouncyPhysics> = {
  snappy: {
    dropHeight: 16,
    dropDuration: 0.14,
    impactScaleX: 1.14,
    impactScaleY: 0.87,
    hoverHop: 4,
    hoverScaleX: 0.96,
    hoverScaleY: 1.07,
    tapScaleX: 1.12,
    tapScaleY: 0.88,
  },
  playful: {
    dropHeight: 26,
    dropDuration: 0.18,
    impactScaleX: 1.24,
    impactScaleY: 0.76,
    hoverHop: 7,
    hoverScaleX: 0.92,
    hoverScaleY: 1.12,
    tapScaleX: 1.2,
    tapScaleY: 0.8,
  },
  bouncy: {
    dropHeight: 36,
    dropDuration: 0.21,
    impactScaleX: 1.34,
    impactScaleY: 0.68,
    hoverHop: 11,
    hoverScaleX: 0.88,
    hoverScaleY: 1.18,
    tapScaleX: 1.28,
    tapScaleY: 0.72,
  },
};

interface BouncyLetterProps {
  char: string;
  entrance: BouncyTextEntrance;
  interactive: boolean;
  charDelay: number;
  feel: SpringFeel;
  washColors?: string[];
  washDuration: number;
  washCharDelay: number;
  washBaseColor?: string;
  washDone: boolean;
  isLastChar: boolean;
  onWashComplete?: () => void;
}

function BouncyLetter({
  char,
  entrance,
  interactive,
  charDelay,
  feel,
  washColors,
  washDuration,
  washCharDelay,
  washBaseColor,
  washDone,
  isLastChar,
  onWashComplete,
}: BouncyLetterProps) {
  const [dropScope, animateDrop] = useAnimate<HTMLSpanElement>();
  const [colorScope, animateColor] = useAnimate<HTMLSpanElement>();
  const physics = BOUNCY_PHYSICS[feel];

  React.useEffect(() => {
    if (entrance !== "drop") return;
    const el = dropScope.current;
    if (!el) return;

    let cancelled = false;

    async function runDrop() {
      if (!el) return;

      await animateDrop(
        el,
        {
          opacity: 0,
          y: -physics.dropHeight,
          scaleX: 0.85,
          scaleY: 1.2,
        },
        { duration: 0 }
      );

      if (cancelled) return;

      await animateDrop(
        el,
        {
          opacity: 1,
          y: 0,
          scaleX: physics.impactScaleX,
          scaleY: physics.impactScaleY,
        },
        {
          duration: physics.dropDuration,
          delay: charDelay,
          ease: [0.55, 0.05, 0.9, 0.25],
        }
      );

      if (cancelled) return;

      await animateDrop(el, { scaleX: 1, scaleY: 1 }, SPRINGS[feel]);
    }

    void runDrop();

    return () => {
      cancelled = true;
    };
  }, [
    animateDrop,
    charDelay,
    dropScope,
    entrance,
    feel,
    physics.dropDuration,
    physics.dropHeight,
    physics.impactScaleX,
    physics.impactScaleY,
  ]);

  React.useEffect(() => {
    const el = colorScope.current;
    if (!el) return;

    if (!washColors || washColors.length === 0 || washDone) {
      el.style.removeProperty("color");
      return;
    }

    let cancelled = false;
    const computedColor = getComputedStyle(el).color;
    const base = toAnimatableColor(
      washBaseColor && !washBaseColor.startsWith("var(")
        ? washBaseColor
        : computedColor
    );
    const normalizedWashColors = washColors.map(toAnimatableColor);

    async function runColorWash() {
      if (!el) return;

      await animateColor(
        el,
        { color: [base, ...normalizedWashColors, base] },
        {
          duration: washDuration,
          delay: washCharDelay,
          ease: [0.22, 1, 0.36, 1],
        }
      );

      if (cancelled) return;
      el.style.removeProperty("color");

      if (isLastChar) {
        onWashComplete?.();
      }
    }

    void runColorWash();

    return () => {
      cancelled = true;
    };
  }, [
    animateColor,
    colorScope,
    isLastChar,
    onWashComplete,
    washBaseColor,
    washCharDelay,
    washColors,
    washDone,
    washDuration,
  ]);

  const interactiveSpan = (
    <motion.span
      ref={colorScope}
      whileHover={
        interactive
          ? {
              y: -physics.hoverHop,
              scaleX: physics.hoverScaleX,
              scaleY: physics.hoverScaleY,
            }
          : undefined
      }
      whileTap={
        interactive
          ? {
              y: 2,
              scaleX: physics.tapScaleX,
              scaleY: physics.tapScaleY,
            }
          : undefined
      }
      transition={SPRINGS[feel]}
      className={cn(
        "inline-block origin-bottom",
        interactive && "cursor-pointer select-none"
      )}
    >
      {char}
    </motion.span>
  );

  if (entrance === "drop") {
    return (
      <motion.span
        ref={dropScope}
        aria-hidden="true"
        initial={{
          opacity: 0,
          y: -physics.dropHeight,
          scaleX: 0.85,
          scaleY: 1.2,
        }}
        className="inline-block origin-bottom"
      >
        {interactiveSpan}
      </motion.span>
    );
  }

  if (entrance === "pop") {
    return (
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...SPRINGS[feel], delay: charDelay }}
        className="inline-block origin-bottom"
      >
        {interactiveSpan}
      </motion.span>
    );
  }

  return (
    <span aria-hidden="true" className="inline-block origin-bottom">
      {interactiveSpan}
    </span>
  );
}

interface WordToken {
  chars: { char: string; index: number }[];
  isSpace: boolean;
}

function tokenizeText(text: string): {
  tokens: WordToken[];
  lastNonSpaceIndex: number;
} {
  const parts = text.split(/(\s+)/);
  const tokens: WordToken[] = [];
  let charIndex = 0;
  let lastNonSpaceIndex = -1;

  for (const part of parts) {
    if (!part) continue;
    const isSpace = /^\s+$/.test(part);
    const chars = Array.from(part).map((rawChar) => {
      const entry = {
        char: isSpace ? "\u00A0" : rawChar,
        index: charIndex,
      };
      if (!isSpace) {
        lastNonSpaceIndex = charIndex;
      }
      charIndex += 1;
      return entry;
    });
    tokens.push({ chars, isSpace });
  }

  return { tokens, lastNonSpaceIndex };
}

export const BouncyText = React.forwardRef<HTMLElement, BouncyTextProps>(
  (
    {
      text,
      as = "span",
      entrance = "drop",
      interactive = true,
      stagger = 0.035,
      delay = 0,
      feel = "playful",
      washColors,
      washDuration = 0.9,
      washDelay,
      washBaseColor,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const { tokens, lastNonSpaceIndex } = React.useMemo(
      () => tokenizeText(text),
      [text]
    );
    const [washDone, setWashDone] = React.useState(false);

    const handleWashComplete = React.useCallback(() => {
      setWashDone(true);
    }, []);

    const Tag = as as React.ElementType;
    const resolvedWashDelay = washDelay ?? delay;
    const hasWash = Boolean(washColors && washColors.length > 0);

    const wrapperStyle:
      | (React.CSSProperties & { "--wash-base"?: string })
      | undefined =
      hasWash && washBaseColor
        ? { "--wash-base": washBaseColor, ...style }
        : style;

    if (prefersReducedMotion) {
      return (
        <Tag
          ref={ref}
          aria-label={text}
          style={wrapperStyle}
          className={cn("inline-flex flex-wrap items-baseline", className)}
          {...props}
        >
          {entrance === "none" ? (
            text
          ) : (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15, delay }}
            >
              {text}
            </motion.span>
          )}
        </Tag>
      );
    }

    return (
      <Tag
        ref={ref}
        aria-label={text}
        style={wrapperStyle}
        className={cn(
          "inline-flex flex-wrap items-baseline",
          hasWash &&
            !washBaseColor &&
            "[--wash-base:var(--color-zinc-950)] dark:[--wash-base:var(--color-white)]",
          className
        )}
        {...props}
      >
        {tokens.map((token, tokenIndex) =>
          token.isSpace ? (
            <span
              key={`space-${tokenIndex}`}
              aria-hidden="true"
              className="inline-block"
            >
              {token.chars.map((item) => item.char).join("")}
            </span>
          ) : (
            <span
              key={`word-${tokenIndex}`}
              aria-hidden="true"
              className="inline-flex whitespace-nowrap"
            >
              {token.chars.map((item) => (
                <BouncyLetter
                  key={`${item.index}-${item.char}`}
                  char={item.char}
                  entrance={entrance}
                  interactive={interactive}
                  charDelay={delay + item.index * stagger}
                  feel={feel}
                  washColors={washColors}
                  washDuration={washDuration}
                  washCharDelay={resolvedWashDelay + item.index * stagger}
                  washBaseColor={washBaseColor}
                  washDone={washDone}
                  isLastChar={item.index === lastNonSpaceIndex}
                  onWashComplete={handleWashComplete}
                />
              ))}
            </span>
          )
        )}
      </Tag>
    );
  }
);

BouncyText.displayName = "BouncyText";
