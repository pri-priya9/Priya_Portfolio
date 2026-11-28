"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { qualityStore } from "@/lib/tier";
import { site, type Tone } from "@/content/site";
import { cn } from "@/lib/cn";

const tones: Tone[] = ["peach", "mint", "butter", "sky", "lavender", "pink"];

function Row({ reverse }: { reverse?: boolean }) {
  const words = [...site.marquee, ...site.marquee];
  return (
    <div data-row={reverse ? "rev" : "fwd"} className="flex w-max gap-4 py-3 will-change-transform">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex gap-4" aria-hidden={copy === 1 ? true : undefined}>
          {words.map((w, i) => (
            <span
              key={`${w}-${i}`}
              className={cn(
                "clay clay--pill whitespace-nowrap px-6 py-2.5 font-display text-xl font-bold md:text-3xl",
                `tone-${tones[(i + (reverse ? 3 : 0)) % tones.length]}`,
              )}
            >
              {w} <span aria-hidden="true">✿</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Tilted clay ribbon, two rows in opposite directions; speed and skew follow scroll velocity. */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = qualityStore.get();
    if (q.reduced || q.tier === "low") return;
    const fwd = el.querySelector("[data-row='fwd']");
    const rev = el.querySelector("[data-row='rev']");
    const ctx = gsap.context(() => {
      const a = gsap.fromTo(fwd, { xPercent: 0 }, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
      const b = gsap.fromTo(rev, { xPercent: -50 }, { xPercent: 0, duration: 44, ease: "none", repeat: -1 });
      const skewA = gsap.quickTo(fwd, "skewX", { duration: 0.4, ease: "power3.out" });
      const skewB = gsap.quickTo(rev, "skewX", { duration: 0.4, ease: "power3.out" });
      let boost = 1;
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) {
            a.play();
            b.play();
          } else {
            a.pause();
            b.pause();
          }
        },
        onUpdate: (self) => {
          const v = self.getVelocity();
          boost = 1 + Math.min(Math.abs(v) / 300, 5);
          const sk = gsap.utils.clamp(-12, 12, v / -120);
          skewA(sk);
          skewB(-sk);
        },
      });
      const decay = () => {
        boost += (1 - boost) * 0.06;
        a.timeScale(boost);
        b.timeScale(boost);
        if (boost < 1.02) {
          skewA(0);
          skewB(0);
        }
      };
      gsap.ticker.add(decay);
      return () => gsap.ticker.remove(decay);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative overflow-x-clip py-10 md:py-16" aria-label="What I do">
      <div className="clay clay--card tone-coral relative -mx-6 -rotate-3 overflow-hidden rounded-[40px] py-2">
        <Row />
      </div>
      <div className="clay clay--card tone-white relative -mx-6 -mt-3 rotate-2 overflow-hidden rounded-[40px] py-2">
        <Row reverse />
      </div>
    </div>
  );
}
