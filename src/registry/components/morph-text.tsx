"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type MorphTextTag = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "div";

export interface MorphTextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Ordered array of words or phrases to morph between. */
  texts: string[];
  /** Duration of each liquid morph transition in seconds. */
  morphTime?: number;
  /** Pause duration between morphs in seconds. */
  cooldownTime?: number;
  /** Semantic HTML tag rendered as the root wrapper. */
  as?: MorphTextTag;
  /** Additional utility classes merged onto the root wrapper. */
  className?: string;
}

const MAX_DT_SECONDS = 0.1;

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function MorphText({
  texts,
  morphTime = 1,
  cooldownTime = 1.8,
  as: Tag = "span",
  className,
  ...props
}: MorphTextProps) {
  const rawId = React.useId();
  const filterId = `morph-threshold-${rawId.replace(/:/g, "")}`;

  const rootRef = React.useRef<HTMLElement | null>(null);
  const wrapperRef = React.useRef<HTMLSpanElement | null>(null);
  const text1Ref = React.useRef<HTMLSpanElement | null>(null);
  const text2Ref = React.useRef<HTMLSpanElement | null>(null);

  const textsKey = texts.join("\u0000");
  const textsRef = React.useRef(texts);
  const morphTimeRef = React.useRef(Math.max(0.15, morphTime));
  const cooldownTimeRef = React.useRef(Math.max(0, cooldownTime));

  const textIndexRef = React.useRef(0);
  const morphRef = React.useRef(0);
  const cooldownRef = React.useRef(Math.max(0, cooldownTime));

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [reducedFadeOut, setReducedFadeOut] = React.useState(false);
  const reducedMotion = React.useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  React.useEffect(() => {
    textsRef.current = texts;
  }, [texts, textsKey]);

  React.useEffect(() => {
    morphTimeRef.current = Math.max(0.15, morphTime);
  }, [morphTime]);

  React.useEffect(() => {
    const nextCooldown = Math.max(0, cooldownTime);
    cooldownTimeRef.current = nextCooldown;
    if (cooldownRef.current > nextCooldown) {
      cooldownRef.current = nextCooldown;
    }
  }, [cooldownTime]);

  const longestText = React.useMemo(() => {
    if (texts.length === 0) return "";
    return texts.reduce(
      (longest, current) =>
        current.length > longest.length ? current : longest,
      texts[0]
    );
  }, [texts]);

  // Reduced-motion mode: clean CSS opacity crossfade on an interval with no SVG filter or blur loop.
  React.useEffect(() => {
    if (!reducedMotion || texts.length <= 1) return;

    const root = rootRef.current;
    let isVisible = true;
    let intervalId: number | null = null;
    let swapTimerId: number | null = null;

    const clearTimers = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      if (swapTimerId !== null) {
        window.clearTimeout(swapTimerId);
        swapTimerId = null;
      }
    };

    const startInterval = () => {
      if (intervalId !== null || !isVisible) return;
      const cycleMs = Math.max(
        600,
        Math.round((morphTimeRef.current + cooldownTimeRef.current) * 1000)
      );

      intervalId = window.setInterval(() => {
        if (!isVisible || document.visibilityState === "hidden") return;
        setReducedFadeOut(true);
        swapTimerId = window.setTimeout(() => {
          const list = textsRef.current;
          if (list.length > 0) {
            textIndexRef.current = (textIndexRef.current + 1) % list.length;
            setActiveIndex(textIndexRef.current);
          }
          setReducedFadeOut(false);
        }, 180);
      }, cycleMs);
    };

    let observer: IntersectionObserver | null = null;
    if (root && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible) {
            startInterval();
          } else {
            clearTimers();
            setReducedFadeOut(false);
          }
        },
        { threshold: 0 }
      );
      observer.observe(root);
    } else {
      startInterval();
    }

    return () => {
      clearTimers();
      observer?.disconnect();
    };
  }, [reducedMotion, texts.length, textsKey]);

  // Liquid-melt 60fps rAF loop using direct DOM refs (zero per-frame setState).
  React.useEffect(() => {
    if (reducedMotion || texts.length <= 1) return;

    const root = rootRef.current;
    const wrapper = wrapperRef.current;
    const text1 = text1Ref.current;
    const text2 = text2Ref.current;
    if (!root || !wrapper || !text1 || !text2) return;

    textIndexRef.current = 0;
    morphRef.current = 0;
    cooldownRef.current = cooldownTimeRef.current;

    let inCooldown = true;
    let isVisible = true;
    let rafId: number | null = null;
    let lastTime = performance.now();

    const applyCooldownStyles = () => {
      wrapper.style.filter = "none";
      text2.style.filter = "none";
      text2.style.opacity = "1";
      text1.style.filter = "none";
      text1.style.opacity = "0";
    };

    const list = textsRef.current;
    text1.textContent = list[1 % list.length] ?? "";
    text2.textContent = list[0] ?? "";
    applyCooldownStyles();

    const setMorphStyles = (fraction: number) => {
      const safeFrac = Math.max(fraction, 0.001);
      const inv = Math.max(1 - fraction, 0.001);

      const blur2 = Math.min(8 / safeFrac - 8, 100);
      const blur1 = Math.min(8 / inv - 8, 100);

      text2.style.filter = `blur(${blur2.toFixed(2)}px)`;
      text2.style.opacity = String(Math.pow(fraction, 0.4));

      text1.style.filter = `blur(${blur1.toFixed(2)}px)`;
      text1.style.opacity = String(Math.pow(1 - fraction, 0.4));
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now: number) => {
      rafId = null;
      if (!isVisible || document.visibilityState === "hidden") return;

      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), MAX_DT_SECONDS);
      lastTime = now;

      const currentTexts = textsRef.current;
      const count = currentTexts.length;
      if (count <= 1) return;

      if (inCooldown) {
        cooldownRef.current -= dt;
        if (cooldownRef.current <= 0) {
          inCooldown = false;
          morphRef.current = Math.abs(cooldownRef.current);
          cooldownRef.current = 0;

          const currentIdx = textIndexRef.current % count;
          const nextIdx = (currentIdx + 1) % count;

          text1.textContent = currentTexts[currentIdx];
          text2.textContent = currentTexts[nextIdx];
          wrapper.style.filter = `url(#${filterId})`;

          const fraction = Math.min(
            morphRef.current / morphTimeRef.current,
            1
          );
          setMorphStyles(fraction);
        } else {
          applyCooldownStyles();
        }
      } else {
        morphRef.current += dt;
        const fraction = Math.min(morphRef.current / morphTimeRef.current, 1);

        if (fraction >= 1) {
          const nextIdx = (textIndexRef.current + 1) % count;
          textIndexRef.current = nextIdx;
          morphRef.current = 0;
          cooldownRef.current = cooldownTimeRef.current;
          inCooldown = true;

          text2.textContent = currentTexts[nextIdx];
          applyCooldownStyles();
          setActiveIndex(nextIdx);
        } else {
          wrapper.style.filter = `url(#${filterId})`;
          setMorphStyles(fraction);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (
        !isVisible ||
        document.visibilityState === "hidden" ||
        rafId !== null
      ) {
        return;
      }
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0 }
      );
      observer.observe(root);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [filterId, reducedMotion, texts.length, textsKey]);

  const setRootRef = React.useCallback((node: HTMLElement | null) => {
    rootRef.current = node;
  }, []);

  if (texts.length === 0) {
    return null;
  }

  if (texts.length === 1) {
    return (
      <Tag
        ref={setRootRef as React.Ref<never>}
        className={cn(Tag === "span" && "inline-block", className)}
        {...props}
      >
        {texts[0]}
      </Tag>
    );
  }

  const safeActiveIndex = activeIndex % texts.length;
  const activeText = texts[safeActiveIndex] ?? texts[0];

  if (reducedMotion) {
    return (
      <Tag
        ref={setRootRef as React.Ref<never>}
        className={cn(Tag === "span" && "inline-block", className)}
        {...props}
      >
        <span className="sr-only" aria-live="polite">
          {activeText}
        </span>
        <span
          aria-hidden="true"
          className="inline-grid items-center justify-items-center"
        >
          <span className="pointer-events-none invisible col-start-1 row-start-1 select-none whitespace-nowrap">
            {longestText}
          </span>
          <span
            className={cn(
              "col-start-1 row-start-1 whitespace-nowrap transition-opacity duration-200",
              reducedFadeOut ? "opacity-0" : "opacity-100"
            )}
          >
            {activeText}
          </span>
        </span>
      </Tag>
    );
  }

  return (
    <Tag
      ref={setRootRef as React.Ref<never>}
      className={cn(Tag === "span" && "inline-block", className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0"
        focusable="false"
      >
        <defs>
          <filter id={filterId} x="-15%" y="-25%" width="130%" height="150%">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>

      <span className="sr-only" aria-live="polite">
        {activeText}
      </span>

      <span
        ref={wrapperRef}
        aria-hidden="true"
        style={{ filter: "none" }}
        className="inline-grid items-center justify-items-center"
      >
        <span className="pointer-events-none invisible col-start-1 row-start-1 select-none whitespace-nowrap">
          {longestText}
        </span>
        <span
          ref={text1Ref}
          style={{ opacity: 0, filter: "none" }}
          className="col-start-1 row-start-1 whitespace-nowrap"
        >
          {texts[1]}
        </span>
        <span
          ref={text2Ref}
          style={{ opacity: 1, filter: "none" }}
          className="col-start-1 row-start-1 whitespace-nowrap"
        >
          {texts[0]}
        </span>
      </span>
    </Tag>
  );
}
