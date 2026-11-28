"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { qualityStore } from "@/lib/tier";
import { cn } from "@/lib/cn";

/** Number that "inflates" like a balloon while counting up when it scrolls into view. */
export function Counter({
  value,
  suffix = "",
  className,
  style,
  immediate = false,
}: {
  value: number;
  suffix?: string;
  className?: string;
  style?: CSSProperties;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const q = qualityStore.get();
    if (q.reduced || q.tier === "low") return;
    const num = el.querySelector("[data-num]");
    if (!num) return;
    const obj = { v: 0 };
    num.textContent = "0";
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(el, { scale: 0.5 }, { scale: 1.22, duration: 1.1, ease: "power1.inOut" }, 0)
        .to(obj, { v: value, duration: 1.1, ease: "power2.out", onUpdate: () => void (num.textContent = String(Math.round(obj.v))) }, 0)
        .to(el, { scale: 1, duration: 0.8, ease: "elastic.out(1.2, 0.35)" });
      if (immediate) tl.delay(0.4).play();
      else ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => void tl.play() });
    }, el);
    return () => {
      ctx.revert();
      num.textContent = String(value);
    };
  }, [value, immediate]);
  return (
    <span ref={ref} className={cn("inline-block origin-bottom font-display font-bold tabular-nums", className)} style={style}>
      <span data-num>{value}</span>
      {suffix}
    </span>
  );
}
