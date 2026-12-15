"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { spawnCrumbs } from "@/lib/crumbs";
import { useQualityTier } from "@/hooks/useQuality";
import { ClayIcon } from "@/components/clay/icons";

type Mode = "default" | "heart" | "star" | "copy" | "text" | "native";

function modeFor(t: EventTarget | null): Mode {
  if (!(t instanceof Element)) return "default";
  const tagged = t.closest<HTMLElement>("[data-cursor]");
  if (tagged?.dataset.cursor === "drag") return "default";
  if (tagged?.dataset.cursor) return tagged.dataset.cursor as Mode;
  if (t.closest("input, textarea, select, [contenteditable='true']")) return "native";
  if (t.closest("a, button, [role='button'], label, summary")) return "heart";
  if (t.closest("[data-jelly]")) return "star";
  if (t.closest("p, li, h1, h2, h3, h4, blockquote")) return "text";
  return "default";
}

/** Gooey clay cursor follower (the native mouse pointer stays visible). Desktop only. */
export function ClayCursor() {
  const q = useQualityTier();
  const enabled = q.ready && q.finePointer && q.tier === "high" && !q.reduced;
  const simple = q.reduced || q.tier === "low";
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const el = wrap.current;
    if (!el) return;
    const main = el.querySelector<SVGGElement>("[data-c='main']");
    const shine = el.querySelector<SVGGElement>("[data-c='shine']");
    const t1 = el.querySelector<SVGGElement>("[data-c='t1']");
    const t2 = el.querySelector<SVGGElement>("[data-c='t2']");
    const morph = el.querySelector<HTMLDivElement>("[data-c='morph']");
    const shapes = Array.from(el.querySelectorAll<HTMLElement>("[data-shape]"));

    const s = { x: -100, y: -100, vx: 0, vy: 0, tx: -100, ty: -100 };
    const a = { x: -100, y: -100 };
    const b = { x: -100, y: -100 };
    let down = false;
    let mode: Mode = "default";
    let scale = 1;
    let ticking = false;
    const wake = () => { if (!ticking && !document.hidden) { ticking = true; gsap.ticker.add(tick); } };

    const setMode = (m: Mode) => {
      if (m === mode) return;
      mode = m;
      shapes.forEach((sh) => (sh.style.opacity = sh.dataset.shape === m ? "1" : "0"));
      const morphOn = m !== "default" && m !== "native";
      if (morph) {
        morph.style.transform = `translate(-50%,-50%) scale(${morphOn ? 1 : 0.2})`;
        morph.style.opacity = morphOn ? "1" : "0";
      }
      el.style.opacity = m === "native" ? "0" : "1";
      wake();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      s.tx = e.clientX;
      s.ty = e.clientY;
      if (s.x < -50) {
        s.x = a.x = b.x = s.tx;
        s.y = a.y = b.y = s.ty;
      }
      wake();
    };
    const onOver = (e: PointerEvent) => setMode(modeFor(e.target));
    const onDown = () => { down = true; wake(); };
    const onUp = (e: PointerEvent) => {
      down = false;
      wake();
      if (e.pointerType === "mouse") spawnCrumbs(e.clientX, e.clientY, 10);
    };
    const onLeave = () => { el.style.opacity = "0"; gsap.ticker.remove(tick); ticking = false; };
    const onEnter = () => { el.style.opacity = mode === "native" ? "0" : "1"; wake(); };
    const onVisibility = () => { if (document.hidden) onLeave(); else onEnter(); };

    const tick = () => {
      if (simple) {
        s.x = s.tx;
        s.y = s.ty;
      } else {
        s.vx += (s.tx - s.x) * 0.26;
        s.vy += (s.ty - s.y) * 0.26;
        s.vx *= 0.6;
        s.vy *= 0.6;
        s.x += s.vx;
        s.y += s.vy;
        a.x += (s.x - a.x) * 0.3;
        a.y += (s.y - a.y) * 0.3;
        b.x += (a.x - b.x) * 0.24;
        b.y += (a.y - b.y) * 0.24;
      }
      const speed = Math.hypot(s.vx, s.vy);
      const stretch = simple ? 0 : Math.min(speed / 40, 0.45);
      const ang = (Math.atan2(s.vy, s.vx) * 180) / Math.PI;
      const targetScale = (down ? 0.7 : 1) * (mode === "default" ? 1 : 0.001);
      scale += (targetScale - scale) * 0.3;
      main?.setAttribute(
        "transform",
        `translate(${s.x} ${s.y}) rotate(${ang}) scale(${(1 + stretch) * scale} ${(1 - stretch * 0.5) * scale})`,
      );
      shine?.setAttribute("transform", `translate(${s.x - 4 * scale} ${s.y - 4 * scale}) scale(${scale})`);
      const trailScale = mode === "default" ? 1 : 0.6;
      t1?.setAttribute("transform", `translate(${a.x} ${a.y}) scale(${trailScale})`);
      t2?.setAttribute("transform", `translate(${b.x} ${b.y}) scale(${trailScale})`);
      if (morph) {
        morph.style.translate = `${s.x}px ${s.y}px`;
      }
      if (Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) + Math.abs(b.x - s.x) + Math.abs(b.y - s.y) + speed < 0.08 && Math.abs(targetScale - scale) < 0.001) { gsap.ticker.remove(tick); ticking = false; }
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    return () => {
      gsap.ticker.remove(tick);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, simple]);

  if (!enabled) return null;
  return (
    <div ref={wrap} className="pointer-events-none fixed inset-0 z-[140]" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <filter id="clay-goo" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9" result="g" />
            <feComposite in="SourceGraphic" in2="g" operator="atop" />
          </filter>
        </defs>
        <g filter={simple ? undefined : "url(#clay-goo)"}>
          {!simple && (
            <>
              <g data-c="t2">
                <circle r="6" fill="#FFE49E" />
              </g>
              <g data-c="t1">
                <circle r="8" fill="#BFE5D3" />
              </g>
            </>
          )}
          <g data-c="main">
            <circle r="11" fill="#F28B6B" />
          </g>
        </g>
        <g data-c="shine">
          <ellipse rx="3.5" ry="2.4" fill="#fff" opacity=".75" />
        </g>
      </svg>
      <div
        data-c="morph"
        className="absolute left-0 top-0 h-12 w-12"
        style={{ transform: "translate(-50%,-50%) scale(.2)", opacity: 0, transition: "transform .4s var(--spring), opacity .15s" }}
      >
        <div data-shape="heart" className="absolute inset-0 opacity-0 transition-opacity">
          <ClayIcon name="heart" size={48} />
        </div>
        <div data-shape="star" className="absolute inset-0 opacity-0 transition-opacity">
          <ClayIcon name="star" size={48} />
        </div>
        <div data-shape="copy" className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity">
          <span className="clay clay--pill tone-mint whitespace-nowrap px-3 py-1 font-display text-sm font-bold">copy</span>
        </div>
        <div data-shape="text" className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity">
          <span className="block h-7 w-[7px] rounded-full" style={{ background: "radial-gradient(circle at 30% 20%, #ffd9cc, #F28B6B 60%)", boxShadow: "1px 2px 4px rgba(190,120,90,.35)" }} />
        </div>
      </div>
    </div>
  );
}
