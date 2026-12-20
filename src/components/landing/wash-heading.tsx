"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { WashText, type WashTextProps } from "@/registry/components/wash-text";

export type WashHeadingProps = Omit<WashTextProps, "trigger">;

interface WordToken {
  text: string;
  chars: { char: string; index: number }[];
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const CHAR_STAGGER = 0.032;
const LETTER_FADE_DURATION = 0.45;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

function tokenizeWords(text: string): {
  words: WordToken[];
  lastCharIndex: number;
} {
  const rawWords = text.trim().split(/\s+/).filter(Boolean);
  const words: WordToken[] = [];
  let charIndex = 0;
  let lastCharIndex = -1;

  for (const word of rawWords) {
    const chars = Array.from(word).map((char) => {
      const entry = { char, index: charIndex };
      lastCharIndex = charIndex;
      charIndex += 1;
      return entry;
    });
    words.push({ text: word, chars });
    // Leave a single stagger beat for the space between words.
    charIndex += 1;
  }

  return { words, lastCharIndex };
}

export function WashHeading({
  as = "h2",
  colors,
  baseColor,
  angle,
  duration = 3,
  delay = 0,
  onComplete,
  id,
  style,
  className,
  children,
  ...props
}: WashHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const headingRef = React.useRef<HTMLElement | null>(null);
  const [isRevealed, setIsRevealed] = React.useState(false);
  const [runKey, setRunKey] = React.useState(0);

  // Reset state whenever Next.js <Activity> hides the landing page on navigation,
  // ensuring the heading reveal and WashText sweep replay every time you return.
  useIsomorphicLayoutEffect(() => {
    return () => {
      setIsRevealed(false);
      setRunKey((k) => k + 1);
    };
  }, []);

  // Also reset when restored from browser bfcache (e.g. Back from an external site).
  React.useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setIsRevealed(false);
        setRunKey((k) => k + 1);
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);

  // Wait until the heading scrolls up to the middle of the viewport (with a
  // near-bottom fallback so headings close to the footer still reveal on tall screens).
  React.useEffect(() => {
    if (prefersReducedMotion || isRevealed) return;

    let observer: IntersectionObserver | null = null;
    let scrollAttached = false;

    const revealIfNearBottom = () => {
      const node = headingRef.current;
      if (!node || node.getClientRects().length === 0) return;

      const rect = node.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const isVisibleInViewport =
        rect.top < viewportHeight && rect.bottom > 0;
      const remainingScroll =
        document.documentElement.scrollHeight -
        (window.scrollY + viewportHeight);

      if (isVisibleInViewport && remainingScroll <= 48) {
        setIsRevealed(true);
      }
    };

    // Wait one animation frame after mount / Activity re-show so Next.js
    // finishes resetting or restoring scroll position before measuring.
    const frameId = window.requestAnimationFrame(() => {
      const node = headingRef.current;
      if (!node || node.getClientRects().length === 0) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setIsRevealed(true);
              observer?.disconnect();
              break;
            }
          }
        },
        { rootMargin: "0px 0px -45% 0px", threshold: 0 }
      );
      observer.observe(node);

      revealIfNearBottom();
      window.addEventListener("scroll", revealIfNearBottom, { passive: true });
      window.addEventListener("resize", revealIfNearBottom, { passive: true });
      scrollAttached = true;
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
      if (scrollAttached) {
        window.removeEventListener("scroll", revealIfNearBottom);
        window.removeEventListener("resize", revealIfNearBottom);
      }
    };
  }, [isRevealed, prefersReducedMotion, runKey]);

  const text = typeof children === "string" ? children : null;
  const tokenized = React.useMemo(
    () => (text !== null ? tokenizeWords(text) : null),
    [text]
  );

  if (prefersReducedMotion || tokenized === null) {
    return (
      <WashText
        key={runKey}
        as={as}
        id={id}
        trigger="mount"
        colors={colors}
        baseColor={baseColor}
        angle={angle}
        duration={duration}
        delay={delay}
        onComplete={onComplete}
        style={style}
        className={className}
        {...props}
      >
        {children}
      </WashText>
    );
  }

  const Tag = as as React.ElementType;
  const displayClass = as === "span" ? "inline-block" : "block";
  const letterWashDuration = Math.max(1.2, Number((duration * 0.6).toFixed(2)));

  return (
    <Tag
      ref={headingRef}
      id={id}
      aria-label={text ?? undefined}
      style={style}
      className={cn(displayClass, className)}
      {...props}
    >
      {tokenized.words.map((word, wordIndex) => (
        <React.Fragment key={`${wordIndex}-${word.text}`}>
          {wordIndex > 0 ? " " : null}
          <span aria-hidden="true" className="inline-flex whitespace-nowrap">
            {word.chars.map((item) => {
              const itemDelay = delay + item.index * CHAR_STAGGER;

              return isRevealed ? (
                <motion.span
                  key={`${runKey}-${item.index}`}
                  initial={{ opacity: 0, x: -6, y: 6 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{
                    duration: LETTER_FADE_DURATION,
                    delay: itemDelay,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="inline-block"
                >
                  <WashText
                    as="span"
                    trigger="mount"
                    colors={colors}
                    baseColor={baseColor}
                    angle={angle}
                    duration={letterWashDuration}
                    delay={itemDelay}
                    onComplete={
                      item.index === tokenized.lastCharIndex
                        ? onComplete
                        : undefined
                    }
                  >
                    {item.char}
                  </WashText>
                </motion.span>
              ) : (
                <span
                  key={`placeholder-${item.index}`}
                  className="inline-block pb-1 opacity-0"
                >
                  {item.char}
                </span>
              );
            })}
          </span>
        </React.Fragment>
      ))}
    </Tag>
  );
}
