"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";

import { cn } from "@/lib/utils";
import { SPRINGS, type SpringFeel } from "@/registry/lib/springs";

export type PopCopyButtonVariant = "primary" | "secondary" | "ghost";
export type PopCopyButtonSize = "sm" | "md" | "lg";

export interface PopCopyButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  /** Text string written to the clipboard when clicked. */
  value: string;
  /** Duration in milliseconds before reverting from Check back to Copy. */
  timeout?: number;
  /** Callback invoked after the text is copied to the clipboard. */
  onCopied?: () => void;
  /** Optional visible button label. Omit for a compact square icon button. */
  label?: string;
  /** Label shown while in the copied confirmation state. */
  copiedLabel?: string;
  /** Spring preset controlling icon pop overshoot and press squash. */
  feel?: SpringFeel;
  /** Monochrome surface variant with light and dark mode support. */
  variant?: PopCopyButtonVariant;
  /** Size preset controlling dimensions and icon scale. */
  size?: PopCopyButtonSize;
}

interface CopyPhysics {
  enterRotate: number;
  exitRotate: number;
  tapScaleX: number;
  tapScaleY: number;
}

const COPY_PHYSICS: Record<SpringFeel, CopyPhysics> = {
  snappy: {
    enterRotate: -24,
    exitRotate: 14,
    tapScaleX: 1.04,
    tapScaleY: 0.94,
  },
  playful: {
    enterRotate: -35,
    exitRotate: 20,
    tapScaleX: 1.08,
    tapScaleY: 0.89,
  },
  bouncy: {
    enterRotate: -48,
    exitRotate: 26,
    tapScaleX: 1.13,
    tapScaleY: 0.84,
  },
};

const VARIANT_STYLES: Record<PopCopyButtonVariant, string> = {
  primary:
    "border-zinc-900 bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200",
  secondary:
    "border-zinc-200 bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800",
  ghost:
    "border-transparent bg-transparent text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100",
};

const SIZE_STYLES: Record<
  PopCopyButtonSize,
  { iconOnly: string; labeled: string; icon: string }
> = {
  sm: {
    iconOnly: "h-8 w-8 rounded-md",
    labeled: "h-8 px-3 text-xs rounded-md",
    icon: "h-3.5 w-3.5",
  },
  md: {
    iconOnly: "h-10 w-10 rounded-lg",
    labeled: "h-10 px-4 text-sm rounded-lg",
    icon: "h-4 w-4",
  },
  lg: {
    iconOnly: "h-12 w-12 rounded-lg",
    labeled: "h-12 px-5 text-base rounded-lg",
    icon: "h-4 w-4",
  },
};

export const PopCopyButton = React.forwardRef<
  HTMLButtonElement,
  PopCopyButtonProps
>(
  (
    {
      value,
      timeout = 1800,
      onCopied,
      label,
      copiedLabel = "Copied",
      feel = "playful",
      variant = "secondary",
      size = "md",
      type = "button",
      disabled = false,
      className,
      onClick,
      whileTap,
      transition,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const [copied, setCopied] = React.useState(false);
    const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    React.useEffect(() => {
      return () => {
        if (timerRef.current !== null) {
          clearTimeout(timerRef.current);
        }
      };
    }, []);

    async function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
      onClick?.(event);
      if (event.defaultPrevented || disabled) return;

      try {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        onCopied?.();

        if (timerRef.current !== null) {
          clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
          setCopied(false);
          timerRef.current = null;
        }, timeout);
      } catch {
        setCopied(false);
      }
    }

    const disableMotion = Boolean(disabled || prefersReducedMotion);
    const physics = COPY_PHYSICS[feel];
    const sizeConfig = SIZE_STYLES[size];
    const resolvedAriaLabel =
      ariaLabel ?? (copied ? copiedLabel : (label ?? "Copy to clipboard"));

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={disabled}
        aria-label={resolvedAriaLabel}
        onClick={handleClick}
        whileTap={
          disableMotion
            ? undefined
            : (whileTap ?? {
                scaleX: physics.tapScaleX,
                scaleY: physics.tapScaleY,
              })
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.1 }
            : (transition ?? SPRINGS[feel])
        }
        className={cn(
          "inline-flex origin-bottom items-center justify-center gap-2 border font-medium whitespace-nowrap select-none cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-100 dark:focus-visible:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50",
          VARIANT_STYLES[variant],
          label ? sizeConfig.labeled : sizeConfig.iconOnly,
          className
        )}
        {...props}
      >
        <span className="relative inline-flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.45, rotate: physics.enterRotate }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, rotate: 0 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.5, rotate: physics.exitRotate }
                }
                transition={
                  prefersReducedMotion ? { duration: 0.1 } : SPRINGS[feel]
                }
                className="inline-flex items-center justify-center"
              >
                <Check className={sizeConfig.icon} aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.6, rotate: -15 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, rotate: 0 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.5, rotate: physics.exitRotate }
                }
                transition={
                  prefersReducedMotion ? { duration: 0.1 } : SPRINGS[feel]
                }
                className="inline-flex items-center justify-center"
              >
                <Copy className={sizeConfig.icon} aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>

        {label ? <span>{copied ? copiedLabel : label}</span> : null}
      </motion.button>
    );
  }
);

PopCopyButton.displayName = "PopCopyButton";
