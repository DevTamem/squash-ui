import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { getPagerForHref } from "@/content/navigation";

export interface DocsPagerProps {
  href: string;
}

export function DocsPager({ href }: DocsPagerProps) {
  const { prev, next } = getPagerForHref(href);

  if (!prev && !next) {
    return null;
  }

  return (
    <nav
      aria-label="Pagination"
      className="mt-14 flex items-center justify-between gap-4 border-t border-zinc-800 pt-6"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col gap-1 rounded-lg border border-zinc-800 px-4 py-3 text-left transition-colors hover:border-zinc-700 hover:bg-zinc-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100"
        >
          <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous
          </span>
          <span className="text-sm font-medium text-zinc-200 group-hover:text-zinc-100">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col items-end gap-1 rounded-lg border border-zinc-800 px-4 py-3 text-right transition-colors hover:border-zinc-700 hover:bg-zinc-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100"
        >
          <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
            Next
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium text-zinc-200 group-hover:text-zinc-100">
            {next.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
