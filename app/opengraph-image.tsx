import { ImageResponse } from "next/og";

export const alt = "YouTube to MP3 Converter – free online MP3 converter";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const bars = Array.from({ length: 48 }, (_, i) => 20 + Math.round(Math.abs(Math.sin(i * 0.7) * Math.sin(i * 0.23)) * 110));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg, #542719 0%, #71351F 55%, #C65B24 100%)", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 84, height: 64, borderRadius: 18, background: "#D9793D", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 0, height: 0, borderTop: "16px solid transparent", borderBottom: "16px solid transparent", borderLeft: "26px solid #fff", marginLeft: 6 }} />
          </div>
          <div style={{ fontSize: 36, fontWeight: 700 }}>YouTube to MP3</div>
        </div>
        <div style={{ fontSize: 80, fontWeight: 800, marginTop: 36, lineHeight: 1.05 }}>YouTube to MP3 Converter</div>
        <div style={{ fontSize: 32, marginTop: 20, color: "#FCE8D8" }}>Convert your own video & audio files to high-quality MP3 — free, private, in your browser.</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 44 }}>
          {bars.map((h, i) => (
            <div key={i} style={{ width: 12, height: h, borderRadius: 6, background: "#F0A06A" }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
