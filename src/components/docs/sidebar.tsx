"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { DOCS_NAVIGATION } from "@/content/navigation";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-zinc-800 md:block">
      <nav
        aria-label="Documentation"
        className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto px-4 py-8"
      >
        {DOCS_NAVIGATION.map((section, index) => {
          const prevSection = DOCS_NAVIGATION[index - 1];
          const isFirstComponentGroup =
            section.kind === "component" && prevSection?.kind === "guide";

          return (
            <div
              key={section.title}
              className={cn(
                "space-y-2",
                index > 0 &&
                  (isFirstComponentGroup
                    ? "mt-6 border-t border-zinc-800/80 pt-6"
                    : "mt-5")
              )}
            >
              <p className="px-2.5 text-xs font-medium uppercase tracking-wider text-zinc-500">
                {section.title}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "block rounded-md px-2.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100",
                          isActive
                            ? "bg-zinc-900 font-medium text-zinc-100"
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
          );
        })}
      </nav>
    </aside>
  );
}
