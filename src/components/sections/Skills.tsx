"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { Mascot } from "@/components/mascot/Mascot";
import { useQualityTier } from "@/hooks/useQuality";
import { play } from "@/lib/sound";
import { useMedia } from "@/hooks/useMedia";

const items = site.skills.items;
const STEP = (Math.PI * 2) / items.length;
const FRONT = Math.PI / 2; // angle where a skill sits at the very front

/** 3D orbit: skills circle around the clay girl; the one in front pops up big. */
function Orbit() {
  const small = useMedia("(max-width: 639px)", false);
  const stage = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = stage.current;
    const cap = caption.current;
    if (!el || !cap) return;
    const nodes = Array.from(el.querySelectorAll<HTMLButtonElement>("[data-orb]"));
    const labels = nodes.map((n) => n.querySelector<HTMLElement>("[data-orb-label]"));
    const st = { base: FRONT, vel: 0, dragging: false, hover: false, lastX: 0, lastT: 0, visible: false };
    let front = -1;
    let tween: gsap.core.Tween | null = null;

    const render = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const small = w < 640;
      const rx = w * (small ? 0.43 : 0.42);
      const ry = h * (small ? 0.2 : 0.17);
      const cx = w / 2;
      const cy = h * (small ? 0.6 : 0.56);
      const labelFrom = small ? 2 : 0.35; // phones: only the big caption below shows the name
      let best = -2;
      let bestI = 0;
      nodes.forEach((n, i) => {
        const th = st.base + i * STEP;
        const s = Math.sin(th);
        const c = Math.cos(th);
        const depth = (s + 1) / 2; // 0 back … 1 front
        const pop = Math.max(0, (s - 0.86) / 0.14); // extra pop near the front
        const scale = (small ? 0.5 : 0.55) + depth * (small ? 0.5 : 0.6) + pop * 0.45;
        n.style.transform = `translate3d(${cx + c * rx}px, ${cy + s * ry}px, 0) translate(-50%, -50%) scale(${scale})`;
        n.style.opacity = String(0.4 + depth * 0.6);
        n.style.zIndex = String(s > -0.05 ? 40 + Math.round(depth * 20) : Math.round(depth * 10));
        n.style.filter = s < -0.3 ? "saturate(.7)" : "";
        const l = labels[i];
        if (l) l.style.opacity = String(Math.max(0, (s - labelFrom) / (1 - labelFrom)));
        if (s > best) {
          best = s;
          bestI = i;
        }
      });
      if (bestI !== front) {
        if (front >= 0) nodes[front].dataset.front = "false";
        front = bestI;
        nodes[front].dataset.front = "true";
        cap.textContent = items[front].label;
        gsap.fromTo(cap, { scale: 0.6, y: 10 }, { scale: 1, y: 0, duration: 0.6, ease: "elastic.out(1, 0.45)" });
      }
    };

    const tick = (_t: number, dt: number) => {
      if (!st.visible) return;
      if (!st.dragging && !tween) {
        st.vel *= 0.94;
        const auto = st.hover ? 0 : 0.00028 * dt;
        st.base -= auto + st.vel;
      }
      render();
    };

    const bringToFront = (i: number) => {
      const target = FRONT - i * STEP;
      // nearest equivalent angle
      const diff = Math.atan2(Math.sin(target - st.base), Math.cos(target - st.base));
      tween?.kill();
      st.vel = 0;
      tween = gsap.to(st, { base: st.base + diff, duration: 0.9, ease: "back.out(1.4)", onUpdate: render, onComplete: () => void (tween = null) });
      play("pop");
    };

    const clicks = nodes.map((n, i) => {
      const fn = () => bringToFront(i);
      const enter = () => (st.hover = true);
      const leave = () => (st.hover = false);
      n.addEventListener("click", fn);
      n.addEventListener("pointerenter", enter);
      n.addEventListener("pointerleave", leave);
      return () => {
        n.removeEventListener("click", fn);
        n.removeEventListener("pointerenter", enter);
        n.removeEventListener("pointerleave", leave);
      };
    });

    let moved = 0;
    const down = (e: PointerEvent) => {
      st.dragging = true;
      st.lastX = e.clientX;
      moved = 0;
      tween?.kill();
      tween = null;
    };
    const move = (e: PointerEvent) => {
      if (!st.dragging) return;
      const dx = e.clientX - st.lastX;
      st.lastX = e.clientX;
      moved += Math.abs(dx);
      st.base -= dx * 0.006;
      st.vel = dx * 0.006;
      if (moved > 6 && !el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
    };
    const up = (e: PointerEvent) => {
      st.dragging = false;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    // swallow the click after a real drag so it doesn't also "bring to front"
    const clickCapture = (e: MouseEvent) => {
      if (moved > 6) {
        e.stopPropagation();
        e.preventDefault();
      }
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", clickCapture, true);

    const io = new IntersectionObserver(([e]) => (st.visible = e.isIntersecting), { rootMargin: "100px 0px" });
    io.observe(el);
    const ro = new ResizeObserver(render);
    ro.observe(el);
    render();
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      ro.disconnect();
      tween?.kill();
      clicks.forEach((c) => c());
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("click", clickCapture, true);
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl">
      <div
        ref={stage}
        data-cursor="drag"
        className="relative mx-auto h-[440px] w-full touch-pan-y select-none sm:h-[520px] md:h-[600px]"
        role="group"
        aria-label="My code stack, spinning around me"
      >
        {/* orbit track */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <ellipse cx="50" cy={small ? 60 : 56} rx={small ? 43 : 41} ry={small ? 20 : 17} fill="none" stroke="#FFD6C2" strokeWidth="10" vectorEffect="non-scaling-stroke" opacity=".7" />
          <ellipse cx="50" cy={small ? 60 : 56} rx={small ? 43 : 41} ry={small ? 20 : 17} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* clay girl on a pedestal */}
        <div className="pointer-events-none absolute left-1/2 top-[10%] z-[30] w-[40%] max-w-[290px] -translate-x-1/2 sm:top-[8%] sm:w-[34%]">
          <div className="idle-float">
            <Mascot pose="wave" className="pointer-events-auto w-full" />
          </div>
          <div
            aria-hidden="true"
            className="mx-auto -mt-3 h-8 w-[115%] -translate-x-[6.5%] rounded-[50%]"
            style={{
              background: "radial-gradient(70% 90% at 35% 25%, #fff 0%, #D3C2F2 45%, #A893DB 100%)",
              boxShadow: "0 14px 24px rgba(138,111,209,.35), inset 0 -6px 10px rgba(110,82,190,.25)",
            }}
          />
        </div>

        {items.map((s) => (
          <button
            key={s.label}
            type="button"
            data-orb
            aria-label={`Show ${s.label}`}
            className="group absolute left-0 top-0 flex flex-col items-center gap-1.5 will-change-transform"
            style={{ transform: "translate3d(-999px,-999px,0)" }}
          >
            <SkillBadge s={s} size="clamp(46px, 7vw, 78px)" />
            <span
              data-orb-label
              className="clay clay--pill tone-white whitespace-nowrap px-3 py-0.5 font-display text-sm font-bold opacity-0"
            >
              {s.label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-2 flex justify-center" aria-live="polite">
        <span className="clay clay--pill tone-butter inline-flex items-center gap-2 px-7 py-3 font-display text-2xl font-bold md:text-3xl">
          <span aria-hidden="true">✿</span>
          <span ref={caption}>{items[0].label}</span>
        </span>
      </div>
    </div>
  );
}

/** Static fallback (reduced motion / low-power devices). */
function StackGrid() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto w-40 md:w-52">
        <Mascot pose="wave" />
      </div>
      <ul className="clay clay--card tone-white mt-6 grid grid-cols-3 gap-4 p-5 sm:grid-cols-4 md:grid-cols-7 md:p-8" aria-label="My code stack">
        {items.map((s) => (
          <li key={s.label} data-pop data-jelly className="flex flex-col items-center gap-2 text-center">
            <SkillBadge s={s} size="64px" />
            <span className="font-display text-sm font-bold">{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  const q = useQualityTier();
  const motion = q.ready && !q.reduced && q.tier !== "low";
  const sk = site.skills;
  return (
    <Section id="skills" labelledBy="skills-title" className="overflow-x-clip">
      <div className="mx-auto max-w-6xl" data-pop-group>
        <div className="mb-6 text-center">
          <h2 id="skills-title" data-split className="text-[2.6rem] md:text-6xl">
            {sk.titleStart} <span className="text-[#3E6DB0]">{sk.titleHighlight}</span>
          </h2>
          <span
            data-pop
            aria-hidden="true"
            className="mx-auto mt-4 block h-3 w-24 rounded-full"
            style={{ background: "linear-gradient(180deg,#e3eefc,#BFD6F5 50%,#8fb2e6)", boxShadow: "2px 3px 6px rgba(62,109,176,.3), inset 1px 1px 2px rgba(255,255,255,.9)" }}
          />
          {motion && (
            <p data-pop className="mt-4 text-cocoa-soft">
              {sk.intro}
            </p>
          )}
        </div>
        {motion ? <Orbit /> : <StackGrid />}
      </div>
    </Section>
  );
}
