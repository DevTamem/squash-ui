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

export type ChaseTextTag = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "div";

export interface ChaseTextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "color"> {
  text: string;
  color?: string | string[];
  stagger?: number;
  delay?: number;
  feel?: SpringFeel;
  loop?: boolean;
  loopDelay?: number;
  as?: ChaseTextTag;
  className?: string;
}

interface CharToken {
  char: string;
  charIndex: number;
}

type TextToken =
  | { type: "word"; chars: CharToken[]; key: string }
  | { type: "space"; text: string; key: string };

const DEFAULT_COLOR = "#D4AF37";

const RESTRAINED_SPRINGS: Record<SpringFeel, Transition> = {
  snappy: { ...SPRINGS.snappy, stiffness: 520, damping: 34, mass: 0.7 },
  playful: { ...SPRINGS.playful, stiffness: 420, damping: 24, mass: 0.8 },
  bouncy: { ...SPRINGS.bouncy, stiffness: 360, damping: 16, mass: 0.85 },
};

export function ChaseText({
  text,
  color = DEFAULT_COLOR,
  stagger = 0.055,
  delay = 0,
  feel = "snappy",
  loop = false,
  loopDelay = 1800,
  as: Tag = "span",
  className,
  ...props
}: ChaseTextProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = React.useRef<HTMLElement | null>(null);
  const isInView = useInView(containerRef, { once: !loop, amount: "some" });
  const [cycle, setCycle] = React.useState(0);

  const palette = React.useMemo(() => {
    if (Array.isArray(color)) {
      return color.length > 0 ? color : [DEFAULT_COLOR];
    }
    return color ? [color] : [DEFAULT_COLOR];
  }, [color]);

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

      const chars: CharToken[] = Array.from(part).map((char) => ({
        char,
        charIndex: runningCharIndex++,
      }));

      return {
        type: "word",
        chars,
        key: `word-${partIndex}`,
      };
    });

    return { tokens: built, totalChars: runningCharIndex };
  }, [text]);

  const trailDuration = Math.max(0.18, stagger * 3.2);

  React.useEffect(() => {
    if (!loop || !isInView || prefersReducedMotion || totalChars === 0) {
      return;
    }

    const cycleDelaySec = cycle === 0 ? delay : 0;
    const sweepSeconds =
      cycleDelaySec + Math.max(0, totalChars - 1) * stagger + trailDuration;
    const nextRunMs = Math.round(sweepSeconds * 1000) + Math.max(0, loopDelay);

    const timerId = window.setTimeout(() => {
      setCycle((prev) => prev + 1);
    }, nextRunMs);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [
    loop,
    isInView,
    prefersReducedMotion,
    totalChars,
    cycle,
    delay,
    stagger,
    trailDuration,
    loopDelay,
  ]);

  const popSpring = RESTRAINED_SPRINGS[feel];
  const baseDelay = cycle === 0 ? delay : 0;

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
            return <React.Fragment key={token.key}>{token.text}</React.Fragment>;
          }

          return (
            <span
              key={token.key}
              className="inline-block whitespace-nowrap"
            >
              {token.chars.map(({ char, charIndex }) => {
                const resolvedColor = palette[charIndex % palette.length];
                const charDelay = baseDelay + charIndex * stagger;

                return (
                  <motion.span
                    key={`${charIndex}-${cycle}`}
                    initial={
                      cycle === 0
                        ? { opacity: 0, y: 5, scaleY: 0.9, scaleX: 1.04 }
                        : { opacity: 1, y: 0, scaleY: 1, scaleX: 1 }
                    }
                    animate={
                      isInView
                        ? cycle === 0
                          ? {
                              opacity: 1,
                              y: 0,
                              scaleY: 1,
                              scaleX: 1,
                              transition: {
                                opacity: {
                                  duration: 0.16,
                                  delay: charDelay,
                                  ease: "easeOut",
                                },
                                y: { ...popSpring, delay: charDelay },
                                scaleY: { ...popSpring, delay: charDelay },
                                scaleX: { ...popSpring, delay: charDelay },
                              },
                            }
                          : {
                              opacity: 1,
                              y: [0, -2.5, 0],
                              scaleY: [1, 1.04, 1],
                              scaleX: [1, 0.98, 1],
                              transition: {
                                duration: Math.max(0.24, trailDuration * 0.9),
                                delay: charDelay,
                                ease: "easeOut",
                              },
                            }
                        : { opacity: 0, y: 5, scaleY: 0.9, scaleX: 1.04 }
                    }
                    className="relative inline-block origin-bottom"
                  >
                    {char}
                    <motion.span
                      aria-hidden="true"
                      style={{ color: resolvedColor }}
                      initial={{ opacity: 0 }}
                      animate={
                        isInView
                          ? { opacity: [0, 1, 0.45, 0] }
                          : { opacity: 0 }
                      }
                      transition={{
                        times: [0, 0.18, 0.52, 1],
                        duration: trailDuration,
                        delay: charDelay,
                        ease: "easeOut",
                      }}
                      className="pointer-events-none absolute inset-0 select-none"
                    >
                      {char}
                    </motion.span>
                  </motion.span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
