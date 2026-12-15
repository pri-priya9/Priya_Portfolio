"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useQualityTier } from "@/hooks/useQuality";
import { useStore } from "@/hooks/useStore";
import { activeSection } from "@/lib/sections";
import { goTo, scrollToY } from "@/lib/scroll";
import { site, type SectionId } from "@/content/site";
import { toneHex, tint } from "@/lib/color";

type Dot = { id: SectionId; label: string; p: number };
const BALL = 28;
const MBALL = 14;

/** Custom clay scrollbar: groove rail + rolling clay ball + coloured trail. */
export function ClayScrollbar() {
  const q = useQualityTier();
  const desktop = q.ready && q.desktop && q.finePointer;
  const section = useStore(activeSection, "home") as SectionId;
  const color = toneHex[site.sectionTones[section] ?? "peach"];
  const rail = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement>(null);
  const [dots, setDots] = useState<Dot[]>([]);

  // positions of section dots
  useEffect(() => {
    if (!q.ready) return;
    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setDots(
        site.nav.map((n) => {
          const el = document.getElementById(n.id);
          const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
          return { id: n.id, label: n.label, p: Math.min(1, Math.max(0, top / max)) };
        }),
      );
    };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [q.ready]);

  // ball + trail follow scroll
  useEffect(() => {
    if (!q.ready) return;
    const r = rail.current;
    const bl = ball.current;
    const tr = trail.current;
    if (!r || !bl || !tr) return;
    let last = -1;
    let frame = 0;
    let idleT = 0;
    const size = desktop ? BALL : MBALL;
    const tick = () => {
      frame = 0;
      if (document.hidden) return;
      const y = window.scrollY;
      if (y === last) return;
      last = y;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, y / max));
      const len = (desktop ? r.clientHeight : r.clientWidth) - size;
      const pos = p * len;
      const rot = (pos / (Math.PI * size)) * 360;
      if (desktop) {
        bl.style.transform = `translate3d(0, ${pos}px, 0)`;
        tr.style.transform = `scaleY(${(pos + size / 2) / r.clientHeight})`;
      } else {
        bl.style.transform = `translate3d(${pos}px, 0, 0)`;
        tr.style.transform = `scaleX(${(pos + size / 2) / r.clientWidth})`;
        r.style.opacity = "1";
        window.clearTimeout(idleT);
        idleT = window.setTimeout(() => (r.style.opacity = "0.4"), 1200);
      }
      const inner = bl.firstElementChild as HTMLElement | null;
      if (inner) inner.style.transform = `rotate(${rot}deg)`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const resize = () => { last = -1; schedule(); };
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      window.clearTimeout(idleT);
    };
  }, [q.ready, desktop]);

  // squash on section change
  useEffect(() => {
    const bl = ball.current?.querySelector("[data-squash]");
    if (!bl || q.reduced) return;
    gsap.fromTo(bl, { scaleX: 1.35, scaleY: 0.7 }, { scaleX: 1, scaleY: 1, duration: 0.7, ease: "elastic.out(1, 0.35)" });
  }, [section, q.reduced]);

  // drag the ball / click the groove (desktop)
  useEffect(() => {
    if (!desktop) return;
    const r = rail.current;
    const bl = ball.current;
    if (!r || !bl) return;
    let dragging = false;
    const toY = (clientY: number) => {
      const rect = r.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (clientY - rect.top - BALL / 2) / (rect.height - BALL)));
      return p * (document.documentElement.scrollHeight - window.innerHeight);
    };
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest("[data-dot]")) return;
      e.preventDefault();
      if (e.target instanceof Node && bl.contains(e.target)) {
        dragging = true;
        r.setPointerCapture(e.pointerId);
        bl.dataset.pressed = "true";
      } else {
        scrollToY(toY(e.clientY));
      }
    };
    const move = (e: PointerEvent) => {
      if (dragging) scrollToY(toY(e.clientY), true);
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      bl.dataset.pressed = "false";
      if (r.hasPointerCapture(e.pointerId)) r.releasePointerCapture(e.pointerId);
    };
    r.addEventListener("pointerdown", down);
    r.addEventListener("pointermove", move);
    r.addEventListener("pointerup", up);
    r.addEventListener("pointercancel", up);
    return () => {
      r.removeEventListener("pointerdown", down);
      r.removeEventListener("pointermove", move);
      r.removeEventListener("pointerup", up);
      r.removeEventListener("pointercancel", up);
    };
  }, [desktop]);

  if (!q.ready) return null;

  const ballStyle = {
    background: `radial-gradient(circle at 32% 28%, #fff 0%, ${tint(color, 0.2)} 30%, ${tint(color, -0.25)} 100%)`,
    boxShadow: "inset 3px 3px 6px rgba(255,255,255,.8), inset -4px -5px 8px rgba(150,80,50,.22), 3px 6px 10px rgba(190,120,90,.3)",
  };

  if (!desktop) {
    return (
      <div
        ref={rail}
        aria-hidden="true"
        className="pointer-events-none fixed left-3 right-3 z-[70] h-[6px] rounded-full transition-opacity duration-500"
        style={{ top: "calc(var(--safe-t) + 4px)", boxShadow: "var(--clay-groove)", background: "rgba(255,214,194,.6)" }}
      >
        <div ref={trail} className="absolute inset-0 origin-left rounded-full" style={{ background: color, transform: "scaleX(0)" }} />
        <div ref={ball} className="absolute -top-1 left-0 h-[14px] w-[14px]">
          <div className="h-full w-full">
            <div data-squash className="relative h-full w-full rounded-full" style={ballStyle}>
              <span className="absolute left-[3px] top-[3px] h-1 w-1 rounded-full bg-white/90" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={rail}
      className="fixed bottom-4 right-2 top-[84px] z-[70] w-[14px] touch-none rounded-full"
      style={{ boxShadow: "var(--clay-groove)", background: "rgba(255,214,194,.55)" }}
      data-cursor="drag"
      aria-hidden="true"
    >
      <div ref={trail} className="absolute inset-0 origin-top rounded-full" style={{ background: color, transform: "scaleY(0)", opacity: 0.85, transition: "background .4s" }} />
      {dots.map((d) => (
        <button
          key={d.id}
          type="button"
          data-dot
          tabIndex={-1}
          onClick={(e) => goTo(d.id, { x: e.clientX, y: e.clientY })}
          className="group absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full"
          style={{
            top: `calc(${d.p} * (100% - ${BALL}px) + ${BALL / 2 - 6}px)`,
            background: d.id === section ? "#fff" : "rgba(255,255,255,.7)",
            boxShadow: "1px 2px 3px rgba(190,120,90,.35), inset -1px -1px 2px rgba(190,120,90,.25)",
          }}
          data-cursor="heart"
        >
          <span className="clay clay--pill tone-white pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 scale-50 whitespace-nowrap px-3 py-1 font-display text-sm font-bold opacity-0 transition-all duration-300 [transition-timing-function:var(--spring)] group-hover:scale-100 group-hover:opacity-100">
            {d.label}
          </span>
        </button>
      ))}
      <div ref={ball} className="absolute -left-[7px] top-0 h-7 w-7" style={{ willChange: "transform" }}>
        <div className="h-full w-full">
          <div data-squash className="relative h-full w-full rounded-full" style={ballStyle}>
            <span className="absolute left-[6px] top-[5px] h-2 w-2 rounded-full bg-white/90" />
            <span className="absolute bottom-[6px] right-[7px] h-1.5 w-1.5 rounded-full bg-white/50" />
          </div>
        </div>
      </div>
    </div>
  );
}
