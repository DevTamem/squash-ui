"use client";

import * as React from "react";

import type { SpringFeel } from "@/registry/lib/springs";

export const PreviewContext = React.createContext<SpringFeel>("playful");

export function usePreviewFeel(): SpringFeel {
  return React.useContext(PreviewContext);
}
