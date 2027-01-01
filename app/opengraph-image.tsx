import { ImageResponse } from "next/og";

export const alt = "Zevron Studio — Technology & AI Engineering";
export const size = { width: 1200, height: 630 };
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
          padding: "72px 80px",
          backgroundColor: "#000000",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
          border: "1px solid #292929",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ width: "12px", height: "12px", backgroundColor: "#ea6506" }} />
          <span style={{ fontSize: "20px", letterSpacing: "0.24em", color: "#9299a1", textTransform: "uppercase" }}>
            Zevron Studio
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", gap: "20px", fontSize: "84px", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.95 }}>
            <span>Build what</span>
            <span style={{ color: "#ea6506" }}>comes next.</span>
          </div>
          <div style={{ fontSize: "28px", color: "#c7cdd4", maxWidth: "820px", lineHeight: 1.35 }}>
            Independent technology and AI engineering studio — Web Architecture, Custom Software, Agentic Systems &amp; AI Automation.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #292929",
            paddingTop: "28px",
            fontSize: "20px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#9299a1",
          }}
        >
          <span>Speed. Structure. Scale.</span>
          <span style={{ color: "#ea6506" }}>www.zevronstudio.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
