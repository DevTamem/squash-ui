"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";

import { CommandMenu } from "@/components/docs/command-menu";
import { MobileNav } from "@/components/docs/mobile-nav";
import { GITHUB_URL, SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

export interface HeaderProps {
  showSearch?: boolean;
  fullWidth?: boolean;
}

const KEYCAP_CLASS =
  "inline-flex h-5 min-w-5 items-center justify-center rounded-[5px] border border-zinc-700/60 bg-zinc-800/80 px-1.5 font-sans text-[11px] font-medium leading-none text-zinc-400";

const subscribeNoop = () => () => {};

function getIsMacServerSnapshot(): boolean {
  return false;
}

function getIsMacSnapshot(): boolean {
  const nav = navigator as Navigator & {
    userAgentData?: { platform?: string };
  };
  const platform = nav.userAgentData?.platform ?? navigator.platform ?? "";
  return (
    /mac|iphone|ipad|ipod/i.test(platform) ||
    /Mac OS X/i.test(navigator.userAgent)
  );
}

export function Header({
  showSearch = true,
  fullWidth = false,
}: HeaderProps) {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = React.useState<string | null>(null);
  const [commandOpen, setCommandOpen] = React.useState(false);
  const isMac = React.useSyncExternalStore(
    subscribeNoop,
    getIsMacSnapshot,
    getIsMacServerSnapshot
  );
  const mobileMenuOpen = openForPath === pathname;

  return (
    <>
      <header className="sticky top-0 z-40 h-14 w-full border-b border-zinc-800 bg-zinc-950/85 backdrop-blur-md">
        <div
          className={cn(
            "mx-auto flex h-full w-full items-center justify-between gap-4 px-4 sm:px-6",
            fullWidth ? "max-w-none" : "max-w-6xl"
          )}
        >
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setOpenForPath(pathname)}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 md:hidden cursor-pointer"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>

              <Link
                href="/"
                className="rounded-sm text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100"
              >
                {SITE_NAME}
              </Link>
            </div>

            <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
              <Link
                href="/docs/introduction"
                className={cn(
                  "rounded-sm text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100",
                  pathname.startsWith("/docs") &&
                    !pathname.startsWith("/docs/components")
                    ? "font-medium text-zinc-100"
                    : "text-zinc-400 hover:text-zinc-100"
                )}
              >
                Docs
              </Link>
              <Link
                href="/components"
                className={cn(
                  "rounded-sm text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100",
                  pathname.startsWith("/components") ||
                    pathname.startsWith("/docs/components")
                    ? "font-medium text-zinc-100"
                    : "text-zinc-400 hover:text-zinc-100"
                )}
              >
                Components
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            {showSearch ? (
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label="Search documentation"
                className="inline-flex h-8 items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/60 px-2.5 text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 cursor-pointer sm:w-52 sm:justify-between"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Search...</span>
                </span>
                <span
                  className="hidden sm:inline-flex items-center gap-1"
                  aria-hidden="true"
                >
                  <kbd className={KEYCAP_CLASS}>{isMac ? "⌘" : "Ctrl"}</kbd>
                  <kbd className={KEYCAP_CLASS}>K</kbd>
                </span>
              </button>
            ) : null}

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="inline-flex h-8 items-center gap-2 rounded-md border border-zinc-800 px-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-current"
                aria-hidden="true"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <MobileNav open={mobileMenuOpen} onClose={() => setOpenForPath(null)} />
      {showSearch ? (
        <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />
      ) : null}
    </>
  );
}
