"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { bus } from "@/lib/bus";

/** Clay ball drops, bounces, splats into the "PY" monogram, then a blob wipe reveals the page. Once per session. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el || html.dataset.intro === "skip") {
      bus.emit("intro:done", undefined);
      return;
    }
    try {
      sessionStorage.setItem("py-intro", "1");
    } catch {
      /* ignore */
    }
    html.style.overflow = "hidden";
    const ball = el.querySelector("[data-ball]");
    const mono = el.querySelector("[data-mono]");
    const worm = el.querySelector("[data-worm]");
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      html.style.overflow = "";
      el.style.display = "none";
      html.dataset.intro = "skip";
      bus.emit("intro:done", undefined);
    };

    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(worm, { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power1.inOut" }, 0)
      .fromTo(ball, { y: -260 }, { y: 0, duration: 0.32, ease: "power2.in" }, 0)
      .to(ball, { scaleX: 1.4, scaleY: 0.66, duration: 0.05, transformOrigin: "50% 100%" })
      .to(ball, { scaleX: 0.9, scaleY: 1.12, y: -90, duration: 0.2, ease: "power2.out" })
      .to(ball, { scaleX: 1, scaleY: 1, y: 0, duration: 0.18, ease: "power2.in" })
      .to(ball, { scaleX: 1.3, scaleY: 0.74, duration: 0.05 })
      .to(ball, { scaleX: 0.95, scaleY: 1.06, y: -36, duration: 0.13, ease: "power2.out" })
      .to(ball, { scaleX: 1, scaleY: 1, y: 0, duration: 0.12, ease: "power2.in" })
      .to(ball, { scaleX: 2.3, scaleY: 0.3, duration: 0.09, ease: "power2.out" })
      .to(ball, { opacity: 0, duration: 0.08 })
      .fromTo(mono, { scale: 0.2, opacity: 0, rotate: -12 }, { scale: 1, opacity: 1, rotate: 0, duration: 0.45, ease: "elastic.out(1, 0.45)" }, "<-0.05")
      .to(el, { clipPath: "circle(0% at 50% 50%)", duration: 0.5, ease: "power3.inOut" }, "+=0.12");

    const skip = () => tl.progress(1);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") skip();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      tl.kill();
      html.style.overflow = "";
    };
  }, []);

  return (
    <div
      id="preloader"
      ref={root}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-10 bg-cream"
      style={{ clipPath: "circle(150% at 50% 50%)" }}
      role="status"
      aria-label="Loading Priya's portfolio"
    >
      <div className="relative flex h-40 w-40 items-end justify-center" aria-hidden="true">
        <div
          data-ball
          className="absolute bottom-0 h-16 w-16 rounded-full"
          style={{
            background: "radial-gradient(circle at 32% 28%, #ffe2d6 0%, #F28B6B 48%, #c96a4d 100%)",
            boxShadow: "inset 5px 5px 10px rgba(255,255,255,.7), inset -6px -8px 12px rgba(150,70,40,.25), 6px 12px 20px rgba(190,120,90,.3)",
          }}
        />
        <div data-mono className="clay clay--blob tone-coral absolute inset-0 flex items-center justify-center opacity-0">
          <span className="font-display text-6xl font-bold text-cocoa">PY</span>
        </div>
      </div>
      <div className="clay clay--groove tone-peach h-5 w-52 overflow-hidden rounded-full p-1" aria-hidden="true">
        <div
          data-worm
          className="h-full w-full origin-left rounded-full"
          style={{ background: "linear-gradient(90deg,#BFE5D3,#FFE49E,#F9BCC8,#D3C2F2)", boxShadow: "inset 2px 2px 4px rgba(255,255,255,.8)" }}
        />
      </div>
      <button
        type="button"
        className="clay clay--button tone-white px-5 py-2 text-sm font-bold"
        onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }))}
      >
        Skip intro
      </button>
    </div>
  );
}
