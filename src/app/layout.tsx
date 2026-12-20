import * as React from "react";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  Bebas_Neue,
  Fraunces,
  Geist,
  Geist_Mono,
  Pixelify_Sans,
  Syne,
} from "next/font/google";

import { ScreenWipeTransition } from "@/components/screen-wipe-transition";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  weight: ["700", "800"],
  variable: "--font-syne",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  weight: ["500", "600"],
  style: ["italic"],
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const pixelifySans = Pixelify_Sans({
  weight: ["600", "700"],
  variable: "--font-pixelify-sans",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${fraunces.variable} ${pixelifySans.variable} ${bebasNeue.variable} dark h-full`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 font-sans text-zinc-100 antialiased selection:bg-zinc-800 selection:text-zinc-100">
        {children}
        <React.Suspense fallback={null}>
          <ScreenWipeTransition />
          <Analytics />
        </React.Suspense>
      </body>
    </html>
  );
}
