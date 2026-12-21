import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "radial-gradient(circle at 20% 10%, rgba(251,191,36,.34), transparent 32%), radial-gradient(circle at 86% 18%, rgba(103,232,249,.25), transparent 30%), #05070d",
          color: "white",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 8, textTransform: "uppercase", color: "#fbbf24", fontWeight: 800 }}>Independent film publication</div>
        <div style={{ marginTop: 22, fontSize: 92, lineHeight: 0.95, fontWeight: 900, letterSpacing: -4, display: "flex", alignItems: "baseline" }}>
          Movies<span style={{ color: "#fbbf24" }}>Marvel</span>
        </div>
        <div style={{ marginTop: 24, fontSize: 34, color: "#d4d4d8", maxWidth: 900 }}>Original reviews, explainers, rankings, and viewing guides.</div>
      </div>
    ),
    size,
  );
}
