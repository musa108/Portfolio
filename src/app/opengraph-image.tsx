import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Musa Umaru - Software Engineer & Blockchain Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", background: "#090b10", color: "#f8fafc" }}>
      <div style={{ fontSize: 24, letterSpacing: 4, display: "flex" }}>MUSA UMARU / LAGOS, NIGERIA</div>
      <div style={{ fontSize: 150, lineHeight: 0.88, letterSpacing: -6, fontWeight: 800, display: "flex", flexDirection: "column" }}>
        <span>Musa</span><span style={{ color: "#ff5c39" }}>Umaru.</span>
      </div>
      <div style={{ fontSize: 34, display: "flex" }}>Software Engineer &amp; Blockchain Engineer</div>
    </div>,
    size,
  );
}
