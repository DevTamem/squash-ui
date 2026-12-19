import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 6,
          backgroundColor: "#09090b",
          borderRadius: 8,
          border: "1px solid #27272a",
        }}
      >
        <div
          style={{
            width: 18,
            height: 11,
            borderRadius: 999,
            backgroundColor: "#f4f4f5",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
