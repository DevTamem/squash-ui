import type { Transition } from "motion/react";

export type SpringFeel = "snappy" | "playful" | "bouncy";

export const SPRINGS: Record<SpringFeel, Transition> = {
  snappy: { type: "spring", stiffness: 600, damping: 32, mass: 0.7 },
  playful: { type: "spring", stiffness: 450, damping: 18, mass: 0.8 },
  bouncy: { type: "spring", stiffness: 380, damping: 11, mass: 0.9 },
};
