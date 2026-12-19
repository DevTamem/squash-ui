import { ImageResponse } from "next/og";

import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — ${SITE_DESCRIPTION}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              border: "1px solid #27272a",
              backgroundColor: "#18181b",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              paddingBottom: 7,
            }}
          >
            <div
              style={{
                width: 20,
                height: 11,
                borderRadius: 999,
                backgroundColor: "#f4f4f5",
              }}
            />
          </div>
          <span
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: "#a1a1aa",
              letterSpacing: "-0.01em",
            }}
          >
            React · Motion · Tailwind CSS
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              color: "#fafafa",
            }}
          >
            {SITE_NAME}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.4,
              color: "#a1a1aa",
              maxWidth: 920,
            }}
          >
            {SITE_DESCRIPTION}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272a",
            paddingTop: 28,
            fontSize: 20,
            color: "#71717a",
          }}
        >
          <span>8 copy-paste physics primitives</span>
          <span>Snappy · Playful · Bouncy</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
