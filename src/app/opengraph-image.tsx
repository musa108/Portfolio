import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Musa Umaru - A room in my head";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", background: "#ede8dc", color: "#292823" }}><div style={{ fontSize: 22, letterSpacing: 4 }}>MUSA / LAGOS, NIGERIA</div><div style={{ fontFamily: "serif", fontSize: 128, lineHeight: .82, letterSpacing: -8 }}>Musa<br />Umaru.</div><div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}><span>Quiet guy. Loud imagination.</span><span>It&apos;s possible.</span></div></div>, size);
}
