import type { Tone } from "@/content/site";

export const toneHex: Record<Tone, string> = {
  cream: "#FFF5EA",
  peach: "#FFD6C2",
  coral: "#F28B6B",
  mint: "#BFE5D3",
  sage: "#6FB597",
  butter: "#FFE49E",
  sky: "#BFD6F5",
  lavender: "#D3C2F2",
  grape: "#8A6FD1",
  pink: "#F9BCC8",
  white: "#FFFDF9",
};

export const COCOA = "#4A3426";
export const deepLetters = ["#C4573A", "#6E52BE", "#3D8A66", "#3E6DB0", "#C2476A", "#B07A12"];

function parse(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}
function toHex(rgb: number[]): string {
  return "#" + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
}
/** Mix a colour with white (amt > 0) or warm shade (amt < 0). */
export function tint(hex: string, amt: number): string {
  const c = parse(hex);
  const target = amt >= 0 ? [255, 255, 255] : [150, 90, 66];
  const a = Math.abs(amt);
  return toHex(c.map((v, i) => v + (target[i] - v) * a));
}
