"use client";
import { useCallback, type CSSProperties, type ElementType } from "react";
import { gsap } from "@/lib/gsap";
import { qualityStore } from "@/lib/tier";
import { deepLetters } from "@/lib/color";
import { cn } from "@/lib/cn";

/**
 * Puffy clay letters: each glyph is its own inline-block with its own colour.
 * The real text is exposed once to assistive tech; the letters are decorative.
 */
export function ClayLetters({
  words,
  as = "span",
  className,
  colors = deepLetters,
  offset = 0,
  letterClassName,
}: {
  words: readonly string[];
  as?: ElementType;
  className?: string;
  colors?: readonly string[];
  offset?: number;
  letterClassName?: string;
}) {
  const Tag = as;
  const wobble = useCallback((el: HTMLElement) => {
    if (qualityStore.get().reduced || gsap.isTweening(el)) return;
    gsap
      .timeline()
      .to(el, { scaleX: 1.25, scaleY: 0.78, y: 4, duration: 0.09, ease: "power2.out" })
      .to(el, { scaleX: 0.9, scaleY: 1.15, y: -10, rotate: gsap.utils.random(-10, 10), duration: 0.14, ease: "power2.out" })
      .to(el, { scaleX: 1, scaleY: 1, y: 0, rotate: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
  }, []);

  let n = offset;
  const label = words.join(" ");
  return (
    <Tag className={cn("relative", className)} aria-label={label}>
      {words.map((w, wi) => (
        <span key={`${w}-${wi}`} aria-hidden="true" className="inline-block whitespace-nowrap">
          {Array.from(w).map((ch, ci) => {
            const color = colors[n++ % colors.length];
            return (
              <span
                key={ci}
                data-clay-letter=""
                className={cn("clay-letter", letterClassName)}
                style={{ "--lc": color } as CSSProperties}
                onPointerEnter={(e) => e.pointerType === "mouse" && wobble(e.currentTarget)}
                onPointerDown={(e) => wobble(e.currentTarget)}
              >
                {ch}
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block w-[0.28em]" />}
        </span>
      ))}
    </Tag>
  );
}
