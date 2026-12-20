"use client";

import * as React from "react";

export type PreviewStageTheme = "dark" | "light";

export const PreviewContext = React.createContext<PreviewStageTheme>("dark");

export function usePreviewStageTheme(): PreviewStageTheme {
  return React.useContext(PreviewContext);
}
