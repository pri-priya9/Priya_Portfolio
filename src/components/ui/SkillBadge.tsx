import type { CSSProperties } from "react";
import { tint } from "@/lib/color";

export type SkillBadgeData = { label: string; short: string; color: string };

/** Puffy clay badge with a skill's short text (e.g. "JS", "Py"). */
export function SkillBadge({ s, size }: { s: SkillBadgeData; size: string }) {
  return (
    <span
      className="skill-badge relative flex items-center justify-center rounded-full font-display font-bold text-cocoa"
      style={
        {
          width: size,
          height: size,
          fontSize: s.short.length > 2 ? "calc(" + size + " * .3)" : "calc(" + size + " * .38)",
          background: `radial-gradient(circle at 32% 26%, ${tint(s.color, 0.65)} 0%, ${s.color} 48%, ${tint(s.color, -0.22)} 100%)`,
          boxShadow:
            "6px 10px 18px rgba(190,120,90,.28), inset 4px 4px 8px rgba(255,255,255,.85), inset -5px -6px 10px rgba(150,90,66,.2)",
        } as CSSProperties
      }
    >
      <span className="absolute left-[18%] top-[12%] h-[22%] w-[34%] rounded-full bg-white/60" aria-hidden="true" />
      <span className="relative">{s.short}</span>
    </span>
  );
}
