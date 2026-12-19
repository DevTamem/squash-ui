import Link from "next/link";

import { GITHUB_URL, SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:px-6">
        <p>
          <span className="font-medium text-zinc-300">{SITE_NAME}</span> — Open
          source tactile UI primitives for React.
        </p>

        <nav aria-label="Footer" className="flex items-center gap-5">
          <Link
            href="/docs/introduction"
            className="transition-colors hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 rounded-sm"
          >
            Docs
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 rounded-sm"
          >
            GitHub
          </a>
          <a
            href={`${GITHUB_URL}/blob/main/LICENSE`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 rounded-sm"
          >
            MIT License
          </a>
        </nav>
      </div>
    </footer>
  );
}
