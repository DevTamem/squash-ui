"use client";

import { Bell, Inbox } from "lucide-react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { DropBadge } from "@/registry/components/drop-badge";

export function DropBadgeDemo() {
  const feel = usePreviewFeel();

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <DropBadge feel={feel} delay={0}>
          New release
        </DropBadge>
        <DropBadge feel={feel} variant="secondary" delay={0.08}>
          v0.1
        </DropBadge>
        <DropBadge feel={feel} variant="outline" delay={0.16}>
          3 updates
        </DropBadge>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative inline-flex">
          <button
            type="button"
            aria-label="Notifications"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100 cursor-pointer"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
          </button>
          <DropBadge
            feel={feel}
            delay={0.22}
            className="absolute -top-2 -right-2 px-1.5 py-0 text-[10px] leading-4"
          >
            4
          </DropBadge>
        </div>

        <div className="relative inline-flex">
          <button
            type="button"
            aria-label="Inbox"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100 cursor-pointer"
          >
            <Inbox className="h-4 w-4" aria-hidden="true" />
          </button>
          <DropBadge
            feel={feel}
            dot
            delay={0.3}
            aria-label="Unread messages"
            className="absolute -top-1 -right-1"
          />
        </div>
      </div>
    </div>
  );
}
