"use client";

import * as React from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Transition,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type PeelTextTag = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "div";
export type PeelTextDirection = "left" | "right";

export interface PeelTextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Plain text string split safely by words and Unicode characters. */
  text: string;
  /** Hex accent colors each character shifts through while sliding into place. */
  colors?: string[];
  /** Stagger interval in seconds between consecutive characters. */
  stagger?: number;
  /** Initial delay in seconds before the first character begins peeling. */
  delay?: number;
  /** Direction each letter unfolds from ("left" cascades left-to-right; "right" right-to-left). */
  direction?: PeelTextDirection;
  /** Spring preset controlling slide glide physics. */
  feel?: SpringFeel;
  /** Semantic HTML tag rendered as the root wrapper. */
  as?: PeelTextTag;
  /** Typography and color classes merged onto the root wrapper. */
  className?: string;
}

interface CharToken {
  char: string;
  charIndex: number;
  wordCharIndex: number;
  wordLength: number;
}

type TextToken =
  | { type: "word"; chars: CharToken[]; key: string }
  | { type: "space"; text: string; key: string };

const DEFAULT_COLORS = ["#D4AF37", "#3B82F6", "#F43F5E"];

const PEEL_SPRINGS: Record<SpringFeel, Transition> = {
  snappy: { ...SPRINGS.snappy, stiffness: 420, damping: 34, mass: 0.75 },
  playful: { ...SPRINGS.playful, stiffness: 320, damping: 24, mass: 0.82 },
  bouncy: { ...SPRINGS.bouncy, stiffness: 280, damping: 18, mass: 0.88 },
};

export function PeelText({
  text,
  colors = DEFAULT_COLORS,
  stagger = 0.045,
  delay = 0,
  direction = "left",
  feel = "snappy",
  as: Tag = "span",
  className,
  ...props
}: PeelTextProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = React.useRef<HTMLElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });

  const palette = React.useMemo(() => {
    const valid = (colors ?? []).filter(
      (color) => typeof color === "string" && color.trim().length > 0
    );
    return valid.length > 0 ? valid : DEFAULT_COLORS;
  }, [colors]);

  const { colorKeyframes, colorTimes } = React.useMemo(() => {
    if (palette.length === 1) {
      return {
        colorKeyframes: [palette[0], palette[0]],
        colorTimes: [0, 1],
      };
    }

    const lastIndex = palette.length - 1;
    return {
      colorKeyframes: [...palette, palette[lastIndex]],
      colorTimes: [
        ...palette.map((_, index) =>
          Number(((index / lastIndex) * 0.72).toFixed(4))
        ),
        1,
      ],
    };
  }, [palette]);

  const { tokens, totalChars } = React.useMemo(() => {
    const parts = text.split(/(\s+)/).filter((part) => part.length > 0);
    let runningCharIndex = 0;

    const built: TextToken[] = parts.map((part, partIndex) => {
      if (/^\s+$/.test(part)) {
        return {
          type: "space",
          text: part,
          key: `space-${partIndex}`,
        };
      }

      const rawChars = Array.from(part);
      const wordLength = rawChars.length;
      const chars: CharToken[] = rawChars.map((char, wordCharIndex) => ({
        char,
        charIndex: runningCharIndex++,
        wordCharIndex,
        wordLength,
      }));

      return {
        type: "word",
        chars,
        key: `word-${partIndex}`,
      };
    });

    return { tokens: built, totalChars: runningCharIndex };
  }, [text]);

  const setContainerRef = React.useCallback((node: HTMLElement | null) => {
    containerRef.current = node;
  }, []);

  if (prefersReducedMotion) {
    return (
      <Tag
        ref={setContainerRef as React.Ref<never>}
        className={cn(Tag === "span" && "inline-block", className)}
        {...props}
      >
        {text}
      </Tag>
    );
  }

  const slideSpring = PEEL_SPRINGS[feel];
  const colorDuration = Math.max(0.36, stagger * 7.5);

  return (
    <Tag
      ref={setContainerRef as React.Ref<never>}
      className={cn(Tag === "span" && "inline-block", className)}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokens.map((token) => {
          if (token.type === "space") {
            return (
              <React.Fragment key={token.key}>{token.text}</React.Fragment>
            );
          }

          return (
            <span
              key={token.key}
              className="inline-block whitespace-nowrap"
            >
              {token.chars.map(
                ({ char, charIndex, wordCharIndex, wordLength }) => {
                  const isLeft = direction === "left";
                  const orderIndex = isLeft
                    ? charIndex
                    : totalChars - 1 - charIndex;
                  const charDelay = delay + orderIndex * stagger;
                  const zIndex = isLeft
                    ? totalChars - charIndex
                    : charIndex + 1;
                  const isLeadingChar = isLeft
                    ? wordCharIndex === 0
                    : wordCharIndex === wordLength - 1;
                  const initialX = isLeft
                    ? isLeadingChar
                      ? "-0.2em"
                      : "-0.55em"
                    : isLeadingChar
                      ? "0.2em"
                      : "0.55em";

                  return (
                    <motion.span
                      key={charIndex}
                      style={{ zIndex }}
                      initial={{ opacity: 0, x: initialX }}
                      animate={
                        isInView
                          ? { opacity: 1, x: "0em" }
                          : { opacity: 0, x: initialX }
                      }
                      transition={{
                        opacity: {
                          duration: 0.16,
                          delay: charDelay,
                          ease: "easeOut",
                        },
                        x: {
                          ...slideSpring,
                          delay: charDelay,
                        },
                      }}
                      className="relative inline-block"
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={
                          isInView
                            ? { opacity: [0, 0, 1] }
                            : { opacity: 0 }
                        }
                        transition={{
                          duration: colorDuration,
                          delay: charDelay,
                          times: [0, 0.65, 1],
                          ease: "easeOut",
                        }}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                      <motion.span
                        aria-hidden="true"
                        initial={{ color: palette[0], opacity: 1 }}
                        animate={
                          isInView
                            ? {
                                color: colorKeyframes,
                                opacity: [1, 1, 0],
                              }
                            : { color: palette[0], opacity: 1 }
                        }
                        transition={{
                          color: {
                            duration: colorDuration,
                            delay: charDelay,
                            times: colorTimes,
                            ease: "easeOut",
                          },
                          opacity: {
                            duration: colorDuration,
                            delay: charDelay,
                            times: [0, 0.7, 1],
                            ease: "easeOut",
                          },
                        }}
                        className="pointer-events-none absolute inset-0 select-none"
                      >
                        {char}
                      </motion.span>
                    </motion.span>
                  );
                }
              )}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
