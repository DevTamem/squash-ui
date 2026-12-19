"use client";

import { useRouter } from "next/navigation";

import { SquashButton } from "@/registry/components/squash-button";

export function HeroActions() {
  const router = useRouter();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <SquashButton
        feel="playful"
        variant="primary"
        size="lg"
        onClick={() => router.push("/docs/components/squash-button")}
      >
        Browse Components
      </SquashButton>
      <SquashButton
        feel="playful"
        variant="secondary"
        size="lg"
        onClick={() => router.push("/docs/introduction")}
      >
        Get Started
      </SquashButton>
    </div>
  );
}
