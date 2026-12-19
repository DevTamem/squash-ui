import Link from "next/link";

import { SITE_WASH_COLORS } from "@/lib/site";
import { WashText } from "@/registry/components/wash-text";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-950 px-6 py-24 text-zinc-100">
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-400">
          404
        </span>
        <div className="space-y-2">
          <WashText
            as="h1"
            colors={SITE_WASH_COLORS}
            className="text-2xl font-semibold tracking-tight text-zinc-100"
          >
            Page not found
          </WashText>
          <p className="text-sm leading-relaxed text-zinc-400">
            The page or component you are looking for does not exist or has been
            moved.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            Go home
          </Link>
          <Link
            href="/docs"
            className="inline-flex h-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 px-4 text-sm font-medium text-zinc-100 transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            Browse docs
          </Link>
        </div>
      </div>
    </main>
  );
}
