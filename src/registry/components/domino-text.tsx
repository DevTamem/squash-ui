"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type Transition,
  type Variants,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type DominoDirection =
  | "ltr"
  | "rtl"
  | "ttb"
  | "btt"
  | "bl-tr"
  | "tr-bl"
  | "tl-br"
  | "br-tl";

export type DominoTrigger = "auto" | "hover" | "click";

export type DominoTextTag = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "div";

export interface DominoFont {
  /** CSS font-family stack or CSS variable (e.g. "var(--font-instrument-serif)"). */
  family: string;
  /** Optional CSS font-weight. */
  weight?: number | string;
  /** Optional font style. */
  style?: "normal" | "italic";
  /** Optional optical height multiplier in em (default 1). */
  scale?: number;
}

export interface DominoTextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Plain text string split safely by words and Unicode characters. */
  text: string;
  /** Font definitions cycled on each domino wave. Strings normalize to `{ family }`. */
  fonts?: Array<string | DominoFont>;
  /** Ordered 2D wave directions cycled across consecutive transitions. */
  directions?: DominoDirection[];
  /** Milliseconds between automatic waves when `trigger === "auto"`. */
  interval?: number;
  /** Seconds between adjacent characters across the wave. */
  stagger?: number;
  /** Interaction mode driving font waves. */
  trigger?: DominoTrigger;
  /** Shared spring preset controlling incoming domino settle physics. */
  feel?: SpringFeel;
  /** Semantic HTML tag rendered as the root wrapper. */
  as?: DominoTextTag;
  /** Typography and color classes merged onto the root wrapper. */
  className?: string;
}

interface CharToken {
  char: string;
  charIndex: number;
}

type TextToken =
  | { type: "word"; chars: CharToken[]; key: string }
  | { type: "space"; text: string; key: string };

interface DominoWaveCustom {
  dx: number;
  dy: number;
  delay: number;
  spring: Transition;
}

const DEFAULT_FONTS: DominoFont[] = [
  { family: "inherit" },
  { family: "Georgia, 'Times New Roman', serif", style: "italic" },
  { family: "ui-monospace, SFMono-Regular, Menlo, monospace", scale: 0.94 },
  { family: "system-ui, -apple-system, sans-serif", weight: 800 },
];

const DEFAULT_DIRECTIONS: DominoDirection[] = [
  "ltr",
  "rtl",
  "bl-tr",
  "tr-bl",
  "tl-br",
  "br-tl",
];

const DIRECTION_VECTORS: Record<DominoDirection, { dx: number; dy: number }> = {
  ltr: { dx: 1, dy: 0 },
  rtl: { dx: -1, dy: 0 },
  ttb: { dx: 0, dy: 1 },
  btt: { dx: 0, dy: -1 },
  "bl-tr": { dx: 0.7071, dy: -0.7071 },
  "tr-bl": { dx: -0.7071, dy: 0.7071 },
  "tl-br": { dx: 0.7071, dy: 0.7071 },
  "br-tl": { dx: -0.7071, dy: -0.7071 },
};

const DOMINO_SPRINGS: Record<SpringFeel, Transition> = {
  snappy: { ...SPRINGS.snappy, stiffness: 420, damping: 28, mass: 0.78 },
  playful: { ...SPRINGS.playful, stiffness: 320, damping: 21, mass: 0.85 },
  bouncy: { ...SPRINGS.bouncy, stiffness: 270, damping: 15, mass: 0.9 },
};

const DOMINO_VARIANTS: Variants = {
  initial: (custom: DominoWaveCustom) => ({
    rotateY: -custom.dx * 88,
    rotateX: custom.dy * 88,
    rotateZ: -custom.dx * 8,
    opacity: 0,
    scaleX: 1.06,
    scaleY: 0.88,
    filter: "blur(2px)",
  }),
  animate: (custom: DominoWaveCustom) => ({
    rotateY: 0,
    rotateX: 0,
    rotateZ: 0,
    opacity: 1,
    scaleX: 1,
    scaleY: 1,
    filter: "blur(0px)",
    transition: {
      ...custom.spring,
      delay: custom.delay + 0.08,
      opacity: { duration: 0.18, delay: custom.delay + 0.08 },
      filter: { duration: 0.22, delay: custom.delay + 0.08 },
    },
  }),
  exit: (custom: DominoWaveCustom) => ({
    rotateY: custom.dx * 88,
    rotateX: -custom.dy * 88,
    rotateZ: custom.dx * 10,
    opacity: 0,
    scale: 0.9,
    filter: "blur(2px)",
    transition: {
      duration: 0.24,
      ease: [0.4, 0, 0.8, 0.4] as const,
      delay: custom.delay,
    },
  }),
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function fontToStyle(font: DominoFont): React.CSSProperties {
  return {
    fontFamily: font.family,
    fontWeight: font.weight,
    fontStyle: font.style,
    fontSize:
      font.scale !== undefined && font.scale !== 1
        ? `${font.scale}em`
        : undefined,
  };
}

export function DominoText({
  text,
  fonts,
  directions,
  interval = 2600,
  stagger = 0.045,
  trigger = "auto",
  feel = "snappy",
  as: Tag = "span",
  className,
  onMouseEnter,
  onClick,
  ...props
}: DominoTextProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const rootRef = React.useRef<HTMLElement | null>(null);
  const slotRefs = React.useRef<Array<HTMLSpanElement | null>>([]);
  const lastHoverRef = React.useRef(0);

  const isInView = useInView(rootRef, { amount: "some" });
  const [step, setStep] = React.useState(0);
  const [centers, setCenters] = React.useState<Array<{ x: number; y: number }>>(
    []
  );

  const normalizedFonts = React.useMemo<DominoFont[]>(() => {
    if (!fonts || fonts.length === 0) return DEFAULT_FONTS;

    const valid = fonts
      .map((entry): DominoFont | null => {
        if (typeof entry === "string") {
          const trimmed = entry.trim();
          return trimmed.length > 0 ? { family: trimmed } : null;
        }
        if (entry && typeof entry.family === "string" && entry.family.trim()) {
          return {
            family: entry.family.trim(),
            weight: entry.weight,
            style: entry.style,
            scale: entry.scale,
          };
        }
        return null;
      })
      .filter((entry): entry is DominoFont => entry !== null);

    return valid.length > 0 ? valid : DEFAULT_FONTS;
  }, [fonts]);

  const safeDirections = React.useMemo<DominoDirection[]>(() => {
    return directions && directions.length > 0
      ? directions
      : DEFAULT_DIRECTIONS;
  }, [directions]);

  const { tokens, totalChars } = React.useMemo(() => {
    const parts = text.split(/(\s+)/).filter((part) => part.length > 0);
    let runningCharIndex = 0;

    const parsed: TextToken[] = parts.map((part, partIndex) => {
      if (/^\s+$/.test(part)) {
        return {
          type: "space",
          text: part,
          key: `space-${partIndex}`,
        };
      }

      const glyphs = Array.from(part);
      const chars: CharToken[] = glyphs.map((char) => ({
        char,
        charIndex: runningCharIndex++,
      }));

      return {
        type: "word",
        chars,
        key: `word-${partIndex}`,
      };
    });

    return { tokens: parsed, totalChars: runningCharIndex };
  }, [text]);

  useIsomorphicLayoutEffect(() => {
    slotRefs.current.length = totalChars;

    if (prefersReducedMotion || totalChars === 0) return;

    const measure = () => {
      const root = rootRef.current;
      if (!root) return;

      const rootRect = root.getBoundingClientRect();
      const nextCenters: Array<{ x: number; y: number }> = [];

      for (let i = 0; i < totalChars; i++) {
        const el = slotRefs.current[i];
        if (!el) return;
        const rect = el.getBoundingClientRect();
        nextCenters.push({
          x: Math.round((rect.left - rootRect.left + rect.width / 2) * 2) / 2,
          y: Math.round((rect.top - rootRect.top + rect.height / 2) * 2) / 2,
        });
      }

      setCenters((prev) => {
        if (
          prev.length === nextCenters.length &&
          prev.every(
            (point, idx) =>
              point.x === nextCenters[idx].x && point.y === nextCenters[idx].y
          )
        ) {
          return prev;
        }
        return nextCenters;
      });
    };

    measure();

    const root = rootRef.current;
    let observer: ResizeObserver | null = null;
    if (root && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measure);
      observer.observe(root);
    }

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [text, totalChars, normalizedFonts, prefersReducedMotion]);

  React.useEffect(() => {
    if (
      prefersReducedMotion ||
      trigger !== "auto" ||
      !isInView ||
      normalizedFonts.length <= 1
    ) {
      return;
    }

    const safeInterval = Math.max(400, interval);
    const id = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, safeInterval);

    return () => window.clearInterval(id);
  }, [prefersReducedMotion, trigger, isInView, interval, normalizedFonts.length]);

  const activeFontIndex = step % normalizedFonts.length;
  const activeFont = normalizedFonts[activeFontIndex] ?? normalizedFonts[0];
  const activeDirection =
    step === 0
      ? safeDirections[0]
      : safeDirections[(step - 1) % safeDirections.length];

  const { dx, dy } = DIRECTION_VECTORS[activeDirection];
  const spring = DOMINO_SPRINGS[feel];

  const charDelays = React.useMemo(() => {
    if (totalChars <= 1) return [0];

    if (centers.length === totalChars) {
      const projections = centers.map((c) => c.x * dx + c.y * dy);
      const minP = Math.min(...projections);
      const maxP = Math.max(...projections);
      const span = maxP - minP;

      if (span > 0.5) {
        return projections.map(
          (p) => ((p - minP) / span) * (totalChars - 1) * stagger
        );
      }

      return new Array<number>(totalChars).fill(0);
    }

    return Array.from({ length: totalChars }, (_, idx) =>
      dx < 0 ? (totalChars - 1 - idx) * stagger : idx * stagger
    );
  }, [centers, totalChars, dx, dy, stagger]);

  const handleMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
    onMouseEnter?.(event);
    if (
      prefersReducedMotion ||
      trigger !== "hover" ||
      normalizedFonts.length <= 1
    ) {
      return;
    }

    const now = performance.now();
    if (now - lastHoverRef.current < 320) return;
    lastHoverRef.current = now;
    setStep((prev) => prev + 1);
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    onClick?.(event);
    if (
      prefersReducedMotion ||
      trigger !== "click" ||
      normalizedFonts.length <= 1
    ) {
      return;
    }
    setStep((prev) => prev + 1);
  };

  const activeStyle = fontToStyle(activeFont);

  return (
    <Tag
      ref={rootRef as React.Ref<never>}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      className={cn(
        "inline-block",
        trigger === "click" && "cursor-pointer select-none",
        className
      )}
      {...props}
    >
      <span className="sr-only">{text}</span>

      {prefersReducedMotion ? (
        <span aria-hidden="true" style={fontToStyle(normalizedFonts[0])}>
          {text}
        </span>
      ) : (
        <span aria-hidden="true">
          {tokens.map((token) => {
            if (token.type === "space") {
              return <React.Fragment key={token.key}>{token.text}</React.Fragment>;
            }

            return (
              <span key={token.key} className="inline-block whitespace-nowrap">
                {token.chars.map(({ char, charIndex }) => {
                  const waveCustom: DominoWaveCustom = {
                    dx,
                    dy,
                    delay: charDelays[charIndex] ?? 0,
                    spring,
                  };

                  return (
                    <span
                      key={charIndex}
                      ref={(el) => {
                        slotRefs.current[charIndex] = el;
                      }}
                      className="relative inline-grid items-baseline justify-items-center"
                      style={{ perspective: "700px" }}
                    >
                      {normalizedFonts.map((font, fontIdx) => (
                        <span
                          key={fontIdx}
                          aria-hidden="true"
                          className="col-start-1 row-start-1 invisible pointer-events-none select-none"
                          style={fontToStyle(font)}
                        >
                          {char}
                        </span>
                      ))}

                      <AnimatePresence
                        mode="popLayout"
                        initial={false}
                        custom={waveCustom}
                      >
                        <motion.span
                          key={step}
                          custom={waveCustom}
                          variants={DOMINO_VARIANTS}
                          initial="initial"
                          animate="animate"
                          exit="exit"
                          className="col-start-1 row-start-1 inline-block will-change-transform"
                          style={{
                            ...activeStyle,
                            transformStyle: "preserve-3d",
                            backfaceVisibility: "hidden",
                          }}
                        >
                          {char}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  );
                })}
              </span>
            );
          })}
        </span>
      )}
    </Tag>
  );
}
