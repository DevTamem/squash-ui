"use client";

import * as React from "react";

import { usePreviewFeel } from "@/components/docs/preview-context";
import { HoldButton } from "@/registry/components/hold-button";

export function HoldButtonDemo() {
  const feel = usePreviewFeel();
  const [confirmations, setConfirmations] = React.useState(0);

  return (
    <div className="flex flex-col items-center gap-4">
      <HoldButton
        feel={feel}
        completedLabel="Confirmed"
        onComplete={() => setConfirmations((count) => count + 1)}
      >
        Hold to confirm
      </HoldButton>
      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
        Confirmed:{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          {confirmations}
        </span>{" "}
        {confirmations === 1 ? "time" : "times"}
      </p>
    </div>
  );
}
