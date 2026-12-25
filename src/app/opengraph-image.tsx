import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Spearhead — Technology Company & Software Studio";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0d0f0a",
          padding: 80,
        }}
      >
        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            color: "#f1f3e8",
            letterSpacing: "-0.02em",
          }}
        >
          spearhead.
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 600,
            color: "#f1f3e8",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            maxWidth: 940,
          }}
        >
          Technology that moves business forward.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 48, height: 14, backgroundColor: "#A3E635" }} />
          <div style={{ fontSize: 28, color: "#a4aa97" }}>
            Technology Company &amp; Software Studio
          </div>
        </div>
      </div>
    ),
    size
  );
}
