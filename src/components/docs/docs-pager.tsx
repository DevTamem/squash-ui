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
      className="mt-12 flex items-center justify-between gap-4 border-t border-zinc-800 pt-6"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group inline-flex flex-col items-start gap-1 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100"
        >
          <span className="text-xs text-zinc-500">Previous</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 transition-colors group-hover:text-white">
            <ChevronLeft
              className="h-4 w-4 text-zinc-500 transition-[color,transform] group-hover:-translate-x-0.5 group-hover:text-zinc-200 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
            {prev.title}
          </span>
        </Link>
      ) : null}

      {next ? (
        <Link
          href={next.href}
          className="group ml-auto inline-flex flex-col items-end gap-1 rounded-sm text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100"
        >
          <span className="text-xs text-zinc-500">Next</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 transition-colors group-hover:text-white">
            {next.title}
            <ChevronRight
              className="h-4 w-4 text-zinc-500 transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-zinc-200 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
