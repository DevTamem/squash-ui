"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export interface DotMenuItem {
  id?: string;
  label: string;
  icon?: React.ReactNode;
  onSelect?: () => void;
  href?: string;
  disabled?: boolean;
  destructive?: boolean;
}

export type DotMenuSide = "right" | "left";

export interface DotMenuProps {
  items: DotMenuItem[];
  side?: DotMenuSide;
  feel?: SpringFeel;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  triggerClassName?: string;
  label?: string;
}

const ITEM_STRIDE = 44; // 36px pill height (h-9) + 8px vertical gap (gap-2)
const DOT_SIZE = 10;
const DOT_CENTER_OFFSET = 13; // (36px trigger - 10px dot) / 2
const DROP_STAGGER = 0.045;
const STRETCH_BASE_DELAY = 0.12;
const LABEL_BASE_DELAY = 0.16;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

interface DotMenuPillProps {
  item: DotMenuItem;
  index: number;
  total: number;
  side: DotMenuSide;
  feel: SpringFeel;
  prefersReducedMotion: boolean;
  itemRef: (node: HTMLButtonElement | HTMLAnchorElement | null) => void;
  onSelect: (item: DotMenuItem) => void;
}

function DotMenuPill({
  item,
  index,
  total,
  side,
  feel,
  prefersReducedMotion,
  itemRef,
  onSelect,
}: DotMenuPillProps) {
  const contentRef = React.useRef<HTMLSpanElement>(null);
  const [measuredWidth, setMeasuredWidth] = React.useState<number | null>(null);

  useIsomorphicLayoutEffect(() => {
    const contentEl = contentRef.current;
    if (!contentEl) return;

    const measure = () => {
      // Add 2px for the 1px left + 1px right border on the outer pill shell
      const nextWidth = Math.ceil(contentEl.getBoundingClientRect().width) + 2;
      if (nextWidth > DOT_SIZE) {
        setMeasuredWidth((prev) => (prev === nextWidth ? prev : nextWidth));
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(contentEl);
    return () => observer.disconnect();
  }, [item.label, item.icon]);

  const spring = SPRINGS[feel];
  const sizeSpring = { ...spring, restDelta: 0.5, restSpeed: 4 };
  const dotX = side === "right" ? DOT_CENTER_OFFSET : -DOT_CENTER_OFFSET;
  const labelShiftX = side === "right" ? -6 : 6;
  const dropOffset = -((index + 1) * ITEM_STRIDE);
  const reverseIndex = total - 1 - index;
  const dropDelay = index * DROP_STAGGER;
  const stretchDelay = STRETCH_BASE_DELAY + index * DROP_STAGGER;
  const labelDelay = LABEL_BASE_DELAY + index * DROP_STAGGER;

  const pillClasses = cn(
    "inline-flex items-center overflow-hidden whitespace-nowrap rounded-full border p-0 text-sm font-medium shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950",
    side === "right"
      ? "origin-left justify-start"
      : "origin-right justify-end",
    prefersReducedMotion && "h-9",
    item.destructive
      ? "border-zinc-200 bg-white text-red-600 hover:bg-red-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-red-400 dark:hover:bg-red-950/50"
      : "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800",
    item.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
  );

  const pillInitial = prefersReducedMotion
    ? false
    : {
        width: DOT_SIZE,
        height: DOT_SIZE,
        x: dotX,
      };

  const pillAnimate = prefersReducedMotion
    ? { opacity: 1 }
    : measuredWidth === null
      ? {
          width: DOT_SIZE,
          height: DOT_SIZE,
          x: dotX,
        }
      : {
          width: measuredWidth,
          height: 36,
          x: 0,
          transition: {
            width: { ...sizeSpring, delay: stretchDelay },
            height: { ...sizeSpring, delay: stretchDelay },
            x: { ...sizeSpring, delay: stretchDelay },
          },
        };

  const pillExit = prefersReducedMotion
    ? { opacity: 0, transition: { duration: 0.1 } }
    : {
        width: DOT_SIZE,
        height: DOT_SIZE,
        x: dotX,
        transition: {
          duration: 0.11,
          ease: [0.4, 0, 1, 1] as const,
          delay: 0.04,
        },
      };

  const contentNode = (
    <motion.span
      ref={contentRef}
      initial={prefersReducedMotion ? false : { opacity: 0, x: labelShiftX }}
      animate={
        prefersReducedMotion
          ? { opacity: 1 }
          : {
              opacity: 1,
              x: 0,
              transition: {
                duration: 0.15,
                ease: "easeOut",
                delay: labelDelay,
              },
            }
      }
      exit={
        prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.08 } }
          : {
              opacity: 0,
              x: labelShiftX * 0.65,
              transition: { duration: 0.07, ease: "easeIn" },
            }
      }
      className="inline-flex h-9 w-max shrink-0 items-center gap-2 whitespace-nowrap px-3.5"
    >
      {item.icon ? (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center [&>svg]:h-3.5 [&>svg]:w-3.5"
        >
          {item.icon}
        </span>
      ) : null}
      <span>{item.label}</span>
    </motion.span>
  );

  return (
    <motion.div
      initial={
        prefersReducedMotion ? { opacity: 0 } : { y: dropOffset, opacity: 0 }
      }
      animate={
        prefersReducedMotion
          ? { opacity: 1, transition: { duration: 0.12 } }
          : {
              y: 0,
              opacity: 1,
              transition: {
                y: { ...spring, delay: dropDelay },
                opacity: { duration: 0.08, delay: dropDelay },
              },
            }
      }
      exit={
        prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.1 } }
          : {
              y: dropOffset,
              opacity: 0,
              transition: {
                y: {
                  duration: 0.15,
                  ease: [0.4, 0, 1, 1],
                  delay: 0.13 + reverseIndex * 0.02,
                },
                opacity: {
                  duration: 0.09,
                  delay: 0.19 + reverseIndex * 0.02,
                },
              },
            }
      }
      className={cn(
        "flex h-9 items-center",
        side === "right" ? "justify-start" : "justify-end"
      )}
    >
      {item.href && !item.disabled ? (
        <motion.a
          ref={itemRef}
          href={item.href}
          role="menuitem"
          tabIndex={0}
          onClick={() => onSelect(item)}
          initial={pillInitial}
          animate={pillAnimate}
          exit={pillExit}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className={pillClasses}
        >
          {contentNode}
        </motion.a>
      ) : (
        <motion.button
          ref={itemRef}
          type="button"
          role="menuitem"
          disabled={item.disabled}
          aria-disabled={item.disabled || undefined}
          tabIndex={item.disabled ? -1 : 0}
          onClick={() => onSelect(item)}
          initial={pillInitial}
          animate={pillAnimate}
          exit={pillExit}
          whileTap={
            prefersReducedMotion || item.disabled ? undefined : { scale: 0.96 }
          }
          className={pillClasses}
        >
          {contentNode}
        </motion.button>
      )}
    </motion.div>
  );
}

export function DotMenu({
  items,
  side = "right",
  feel = "playful",
  open: controlledOpen,
  onOpenChange,
  className,
  triggerClassName,
  label = "Open menu",
}: DotMenuProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const menuId = React.useId();

  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const itemRefs = React.useRef<
    Array<HTMLButtonElement | HTMLAnchorElement | null>
  >([]);
  const pendingFocusRef = React.useRef<"first" | "last" | null>(null);

  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const enabledIndices = React.useMemo(
    () =>
      items.reduce<number[]>((acc, item, index) => {
        if (!item.disabled) acc.push(index);
        return acc;
      }, []),
    [items]
  );

  const focusItemAt = React.useCallback((index: number) => {
    itemRefs.current[index]?.focus();
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setOpen]);

  React.useEffect(() => {
    if (!isOpen || !pendingFocusRef.current || enabledIndices.length === 0) {
      return;
    }

    const target = pendingFocusRef.current;
    pendingFocusRef.current = null;
    const targetIndex =
      target === "first"
        ? enabledIndices[0]
        : enabledIndices[enabledIndices.length - 1];

    const frame = window.requestAnimationFrame(() => {
      focusItemAt(targetIndex);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [isOpen, enabledIndices, focusItemAt]);

  function handleTriggerKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        pendingFocusRef.current = event.key === "ArrowDown" ? "first" : "last";
        setOpen(true);
      } else if (enabledIndices.length > 0) {
        focusItemAt(
          event.key === "ArrowDown"
            ? enabledIndices[0]
            : enabledIndices[enabledIndices.length - 1]
        );
      }
    }
  }

  function handleMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }

    if (enabledIndices.length === 0) return;

    const activeElement = document.activeElement;
    const currentItemIndex = itemRefs.current.findIndex(
      (node) => node === activeElement
    );
    const currentEnabledPos = enabledIndices.indexOf(currentItemIndex);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextPos =
        currentEnabledPos === -1
          ? 0
          : (currentEnabledPos + 1) % enabledIndices.length;
      focusItemAt(enabledIndices[nextPos]);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prevPos =
        currentEnabledPos === -1
          ? enabledIndices.length - 1
          : (currentEnabledPos - 1 + enabledIndices.length) %
            enabledIndices.length;
      focusItemAt(enabledIndices[prevPos]);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusItemAt(enabledIndices[0]);
    } else if (event.key === "End") {
      event.preventDefault();
      focusItemAt(enabledIndices[enabledIndices.length - 1]);
    }
  }

  const handleSelect = React.useCallback(
    (item: DotMenuItem) => {
      if (item.disabled) return;
      item.onSelect?.();
      setOpen(false);
    },
    [setOpen]
  );

  const spring = SPRINGS[feel];

  return (
    <div ref={wrapperRef} className={cn("relative inline-block", className)}>
      <motion.button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        aria-label={isOpen ? "Close menu" : label}
        onClick={() => setOpen(!isOpen)}
        onKeyDown={handleTriggerKeyDown}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        transition={prefersReducedMotion ? { duration: 0.08 } : spring}
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950",
          isOpen
            ? "border-dashed border-zinc-300 bg-zinc-100/70 text-zinc-500 hover:border-zinc-400 dark:border-zinc-700/80 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-600"
            : "border-zinc-200 bg-white text-zinc-900 shadow-xs hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800",
          triggerClassName
        )}
      >
        <span
          aria-hidden="true"
          className="flex flex-col items-center justify-center gap-[3px]"
        >
          {[0, 1, 2].map((dotIndex) => (
            <motion.span
              key={dotIndex}
              initial={false}
              animate={
                isOpen ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.08 }
                  : isOpen
                    ? { duration: 0.08 }
                    : { ...spring, delay: 0.14 }
              }
              className="h-[3.5px] w-[3.5px] rounded-full bg-current"
            />
          ))}
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="dot-menu-list"
            id={menuId}
            role="menu"
            aria-label={label}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            onKeyDown={handleMenuKeyDown}
            className={cn(
              "absolute top-full z-50 mt-2 flex flex-col gap-2",
              side === "right" ? "left-0 items-start" : "right-0 items-end"
            )}
          >
            {items.map((item, index) => (
              <DotMenuPill
                key={item.id ?? `${item.label}-${index}`}
                item={item}
                index={index}
                total={items.length}
                side={side}
                feel={feel}
                prefersReducedMotion={prefersReducedMotion}
                itemRef={(node) => {
                  itemRefs.current[index] = node;
                }}
                onSelect={handleSelect}
              />
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
