"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { WashText, type WashTextProps } from "@/registry/components/wash-text";

export type WashHeadingProps = Omit<WashTextProps, "trigger">;

export function WashHeading({
  as = "h2",
  duration = 3,
  delay = 0.1,
  className,
  children,
  ...props
}: WashHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const isInMiddleViewport = useInView(containerRef, {
    once: true,
    margin: "0px 0px -45% 0px",
  });
  const [nearBottomReached, setNearBottomReached] = React.useState(false);

  const isRevealed = Boolean(
    prefersReducedMotion || isInMiddleViewport || nearBottomReached
  );

  React.useEffect(() => {
    if (isRevealed) return;

    const checkNearBottom = () => {
      const node = containerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const isVisibleInViewport = rect.top < viewportHeight && rect.bottom > 0;
      const remainingScroll =
        document.documentElement.scrollHeight -
        (window.scrollY + viewportHeight);

      if (isVisibleInViewport && remainingScroll <= 48) {
        setNearBottomReached(true);
      }
    };

    checkNearBottom();
    window.addEventListener("scroll", checkNearBottom, { passive: true });
    window.addEventListener("resize", checkNearBottom, { passive: true });

    return () => {
      window.removeEventListener("scroll", checkNearBottom);
      window.removeEventListener("resize", checkNearBottom);
    };
  }, [isRevealed]);

  if (prefersReducedMotion) {
    return (
      <WashText
        as={as}
        trigger="mount"
        duration={duration}
        delay={delay}
        className={className}
        {...props}
      >
        {children}
      </WashText>
    );
  }

  const PlaceholderTag = as as React.ElementType;
  const displayClass = as === "span" ? "inline-block" : "block";

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 12 }}
      animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {isRevealed ? (
        <WashText
          as={as}
          trigger="mount"
          duration={duration}
          delay={delay}
          className={className}
          {...props}
        >
          {children}
        </WashText>
      ) : (
        <PlaceholderTag
          id={props.id}
          style={props.style}
          className={cn(displayClass, "pb-1", className)}
        >
          {children}
        </PlaceholderTag>
      )}
    </motion.div>
  );
}
