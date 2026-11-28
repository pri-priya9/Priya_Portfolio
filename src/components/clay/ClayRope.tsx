import { useId } from "react";
import { toneHex } from "@/lib/color";
import type { Tone } from "@/content/site";

/** Soft wavy divider that looks like a rolled clay rope. */
export function ClayRope({ tone = "peach", className }: { tone?: Tone; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = toneHex[tone];
  const d = "M4 12 Q 25 2 50 12 T 100 12 T 150 12 T 200 12 T 250 12 T 300 12 T 350 12 T 396 12";
  return (
    <svg aria-hidden="true" viewBox="0 0 400 24" preserveAspectRatio="none" className={className ?? "clay-rope"}>
      <defs>
        <linearGradient id={`r${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={d} stroke="rgba(190,120,90,.22)" strokeWidth="12" fill="none" strokeLinecap="round" transform="translate(2 4)" vectorEffect="non-scaling-stroke" />
      <path d={d} stroke={c} strokeWidth="12" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={d} stroke={`url(#r${id})`} strokeWidth="4" fill="none" strokeLinecap="round" opacity=".7" transform="translate(-1 -2.5)" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
