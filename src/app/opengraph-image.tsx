import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: Co-Founder at FIXO, Founder of Editraa`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const letters = ["#C4573A", "#6E52BE", "#3D8A66", "#3E6DB0", "#C2476A", "#B07A12"];

function Blob({ x, y, s, c }: { x: number; y: number; s: number; c: string }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: s,
        height: s,
        borderRadius: "50%",
        background: `radial-gradient(circle at 30% 25%, #ffffff 0%, ${c} 50%, ${c} 100%)`,
        boxShadow: "12px 18px 32px rgba(190,120,90,.25)",
      }}
    />
  );
}

/** Open Graph image: cream background, puffy pastel clay letters, simple clay shapes. */
export default function OgImage() {
  const name = site.name.split("");
  let n = 0;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#FFF5EA", position: "relative" }}>
        <Blob x={70} y={60} s={150} c="#FFD6C2" />
        <Blob x={1000} y={70} s={120} c="#BFE5D3" />
        <Blob x={980} y={430} s={170} c="#D3C2F2" />
        <Blob x={110} y={440} s={110} c="#FFE49E" />
        <Blob x={560} y={500} s={80} c="#F9BCC8" />
        <div style={{ display: "flex", fontSize: 150, fontWeight: 800, letterSpacing: -2 }}>
          {name.map((ch, i) =>
            ch === " " ? (
              <div key={i} style={{ width: 44 }} />
            ) : (
              <div
                key={i}
                style={{
                  color: letters[n++ % letters.length],
                  textShadow: "0 7px 0 rgba(74,52,38,.25), 6px 14px 18px rgba(190,120,90,.35)",
                }}
              >
                {ch}
              </div>
            ),
          )}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 30,
            padding: "18px 40px",
            borderRadius: 999,
            background: "#FFFDF9",
            color: "#4A3426",
            fontSize: 38,
            fontWeight: 700,
            boxShadow: "8px 12px 24px rgba(190,120,90,.25)",
          }}
        >
          Co-Founder · FIXO · Founder · Editraa
        </div>
      </div>
    ),
    size,
  );
}
