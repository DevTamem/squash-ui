"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";

import { COMPONENTS } from "@/content/components";
import { DOCS_GUIDE_SECTIONS } from "@/content/navigation";
import { cn } from "@/lib/utils";
import { SPRINGS } from "@/registry/lib/springs";

export interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const isComponentsActive =
    pathname.startsWith("/components") ||
    pathname.startsWith("/docs/components");

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.16 }}
            className="fixed inset-0 bg-zinc-950/75 backdrop-blur-xs"
          />

          <motion.aside
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "-100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "-100%" }}
            transition={
              prefersReducedMotion ? { duration: 0.1 } : SPRINGS.snappy
            }
            className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-zinc-800 bg-zinc-950 p-5"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <Link
                href="/"
                onClick={onClose}
                className="text-sm font-semibold tracking-tight text-zinc-100"
              >
                Squash UI
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-5 flex-1 space-y-6 overflow-y-auto pb-4">
              {DOCS_GUIDE_SECTIONS.map((section) => (
                <div key={section.title} className="space-y-1.5">
                  <p className="px-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    {section.title}
                  </p>

                  <ul className="space-y-0.5">
                    {section.items.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={onClose}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "relative block rounded-md px-2.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100",
                              isActive
                                ? "bg-zinc-900 font-medium text-zinc-100 before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-zinc-100"
                                : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100"
                            )}
                          >
                            {item.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

              <div className="space-y-1.5 border-t border-zinc-800/80 pt-6">
                <p className="px-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                  Components
                </p>
                <Link
                  href="/components"
                  onClick={onClose}
                  aria-current={isComponentsActive ? "page" : undefined}
                  className={cn(
                    "relative flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100",
                    isComponentsActive
                      ? "bg-zinc-900 font-medium text-zinc-100 before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-zinc-100"
                      : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100"
                  )}
                >
                  <span>Browse Components</span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {COMPONENTS.length}
                  </span>
                </Link>
              </div>
            </nav>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
