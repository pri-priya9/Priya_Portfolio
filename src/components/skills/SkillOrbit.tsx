"use client";
import { useEffect, useId, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/content/site";
import { skillsArt } from "@/content/skills-art";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { SkillOrb } from "./SkillOrb";

const items = site.skills.items;
const STEP = Math.PI * 2 / items.length;
const FRONT = Math.PI / 2;
const INITIAL = FRONT - STEP * 2.5;
const AUTO_SPEED = 0.00028; // Original orbit speed: one skill reaches the front about every 1.6 seconds.

function scaleAt(sine: number, small = false) {
  const depth = (sine + 1) / 2;
  const pop = Math.max(0, (sine - 0.8) / 0.2);
  return small ? 0.54 + depth * 0.43 + pop * 0.08 : 0.54 + depth * 0.64 + pop * 0.18;
}

/** Retains the existing elliptical orbit, inertia and tap-to-front interaction. No WebGL required. */
export function SkillOrbit({ animate, reduced }: { animate: boolean; reduced: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLSpanElement>(null);
  const rotation = useRef(INITIAL);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll<HTMLButtonElement>("[data-orb]"));
    const labels = nodes.map(node => node.querySelector<HTMLElement>("[data-orb-label]"));
    const emphases = nodes.map(node => node.querySelector<HTMLElement>(".skills-orb-emphasis")!);
    const bursts = new Map<HTMLElement, gsap.core.Timeline>();
    const st = { base: rotation.current, vel: 0, dragging: false, visible: false, lastX: 0 };
    let width = el.clientWidth;
    let height = el.clientHeight;
    let front = -1;
    let moved = 0;
    let tween: gsap.core.Tween | null = null;
    let lastPop = { index: -1, time: 0 };
    nodes.forEach(node => { node.style.left = "0"; node.style.top = "0"; });

    const resetFront = (index: number) => {
      const target = emphases[index];
      bursts.get(target)?.kill(); bursts.delete(target);
      gsap.killTweensOf(target);
      if (reduced) gsap.set(target, { clearProps: "transform" });
      else gsap.to(target, { scale: 1, y: 0, duration: 0.28, ease: "power2.out" });
    };
    const popFront = (index: number) => {
      if (index < 0 || reduced || !st.visible || document.hidden) return;
      const now = performance.now();
      if (lastPop.index === index && now - lastPop.time < 180) return;
      lastPop = { index, time: now };
      const target = emphases[index];
      bursts.get(target)?.kill();
      gsap.killTweensOf(target);
      const small = width < 640;
      const burst = gsap.timeline({ onComplete: () => { bursts.delete(target); } })
        .to(target, { scale: small ? 1.14 : 1.22, y: small ? -8 : -15, duration: 0.2, ease: "power2.out" })
        .to(target, { scale: small ? 1.07 : 1.12, y: small ? -4 : -7, duration: 0.5, ease: "elastic.out(1,.55)" });
      bursts.set(target, burst);
    };
    const render = () => {
      const small = width < 640;
      const rx = width * (small ? 0.4 : 0.44);
      const ry = height * 0.145;
      const cx = width / 2;
      const cy = height * 0.62;
      let best = -2;
      let next = 0;
      nodes.forEach((node, index) => {
        const angle = st.base + index * STEP;
        const sine = Math.sin(angle);
        const depth = (sine + 1) / 2;
        node.style.transform = `translate3d(${cx + Math.cos(angle) * rx}px,${cy + sine * ry}px,0) translate(-50%,-50%) scale(${scaleAt(sine, small)})`;
        node.style.opacity = String(0.84 + depth * 0.16);
        node.style.zIndex = String(sine > -0.02 ? 40 + Math.round(depth * 20) : 10 + Math.round(depth * 10));
        const back = String(sine < 0.05);
        if (node.dataset.back !== back) node.dataset.back = back;
        const label = labels[index];
        if (label) label.style.opacity = String(gsap.utils.clamp(0, 1, (sine - 0.12) / 0.35));
        if (sine > best) { best = sine; next = index; }
      });
      rotation.current = st.base;
      if (next !== front) {
        if (front >= 0) {
          resetFront(front);
          nodes[front].dataset.front = "false";
          nodes[front].setAttribute("aria-pressed", "false");
        }
        front = next;
        nodes[front].dataset.front = "true";
        nodes[front].setAttribute("aria-pressed", "true");
        el.dataset.frontSkill = items[front].label;
        if (!st.dragging && !tween) popFront(front);
      }
      nodes[front].style.zIndex = "65";
    };
    const tick = (_time: number, elapsed: number) => {
      if (tween) return;
      const dt = Math.min(elapsed, 48);
      st.vel *= Math.pow(0.94, dt / 16.67);
      st.base -= AUTO_SPEED * dt + st.vel * dt / 16.67;
      render();
    };
    const syncTicker = () => {
      gsap.ticker.remove(tick);
      const visible = st.visible && !document.hidden;
      const running = visible && animate && !st.dragging;
      el.dataset.moving = String(visible && animate);
      el.dataset.running = String(running);
      if (running) gsap.ticker.add(tick);
      if (tween) visible ? tween.resume() : tween.pause();
      bursts.forEach(burst => { if (visible) burst.resume(); else burst.pause(); });
    };
    const bringToFront = (index: number, announce = true) => {
      const target = FRONT - index * STEP;
      const diff = Math.atan2(Math.sin(target - st.base), Math.cos(target - st.base));
      tween?.kill();
      tween = null;
      st.vel = 0;
      if (announce && caption.current) caption.current.textContent = `${items[index].label} selected`;
      if (reduced) { st.base += diff; render(); return; }
      if (Math.abs(diff) < 0.025) { st.base += diff; render(); popFront(index); return; }
      tween = gsap.to(st, {
        base: st.base + diff, duration: 0.85, ease: "power3.inOut", onUpdate: render,
        onComplete: () => { tween = null; popFront(index); syncTicker(); },
      });
    };
    const listeners = nodes.map((node, index) => {
      const click = () => bringToFront(index);
      const focus = () => bringToFront(index, false);
      node.addEventListener("click", click);
      node.addEventListener("focus", focus);
      return () => { node.removeEventListener("click", click); node.removeEventListener("focus", focus); };
    });
    const down = (event: PointerEvent) => {
      if (event.button !== 0 || !event.isPrimary) return;
      st.dragging = true;
      st.lastX = event.clientX;
      moved = 0;
      st.vel = 0;
      tween?.kill(); tween = null;
      syncTicker();
    };
    const move = (event: PointerEvent) => {
      if (!st.dragging) return;
      const dx = event.clientX - st.lastX;
      st.lastX = event.clientX;
      moved += Math.abs(dx);
      st.base -= dx * 0.006;
      st.vel = animate ? dx * 0.004 : 0;
      if (moved > 7 && !el.hasPointerCapture(event.pointerId)) el.setPointerCapture(event.pointerId);
      render();
    };
    const up = (event: PointerEvent) => {
      if (!st.dragging) return;
      st.dragging = false;
      if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      if (moved > 7) popFront(front);
      syncTicker();
    };
    const captureClick = (event: MouseEvent) => {
      if (event.detail !== 0 && moved > 7) { event.preventDefault(); event.stopPropagation(); }
    };
    const key = (event: KeyboardEvent) => {
      let index: number;
      if (event.key === "ArrowRight") index = (front + 1) % nodes.length;
      else if (event.key === "ArrowLeft") index = (front - 1 + nodes.length) % nodes.length;
      else if (event.key === "Home") index = 0;
      else if (event.key === "End") index = nodes.length - 1;
      else return;
      event.preventDefault();
      if (document.activeElement === nodes[index]) bringToFront(index);
      else nodes[index].focus({ preventScroll: true });
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    el.addEventListener("click", captureClick, true);
    el.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", syncTicker);
    const io = new IntersectionObserver(([entry]) => { st.visible = entry.isIntersecting; syncTicker(); }, { rootMargin: "80px 0px" });
    io.observe(el);
    const ro = new ResizeObserver(() => { width = el.clientWidth; height = el.clientHeight; render(); });
    ro.observe(el);
    render();
    return () => {
      gsap.ticker.remove(tick);
      tween?.kill();
      bursts.forEach(burst => burst.kill()); bursts.clear();
      gsap.killTweensOf(emphases);
      gsap.set(emphases, { clearProps: "transform" });
      io.disconnect(); ro.disconnect(); listeners.forEach(remove => remove());
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      el.removeEventListener("click", captureClick, true);
      el.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", syncTicker);
    };
  }, [animate, reduced]);

  return <div ref={stage} className="skills-stage" role="group" aria-label="Interactive skill orbit" aria-describedby="skills-instructions" data-cursor="drag" data-moving="false">
    <svg className="skills-orbit-ring skills-orbit-back" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f3c0ff" /><stop offset=".32" stopColor="#ffcaad" /><stop offset=".65" stopColor="#bdcaff" /><stop offset="1" stopColor="#c47cf2" /></linearGradient>
      </defs>
      <ellipse cx="500" cy="382" rx="440" ry="87" className="skills-ring-shadow" />
      <ellipse cx="500" cy="372" rx="440" ry="87" stroke={`url(#${id}-ring)`} strokeWidth="14" fill="none" />
      <ellipse cx="500" cy="369" rx="426" ry="82" stroke="#fffdf8" strokeWidth="3" fill="none" />
    </svg>
    <div className="skills-character" aria-hidden="true"><div className="skills-character-inner">
      <PortfolioImage src={skillsArt.character} alt="" sizes="(max-width: 639px) 200px, (max-width: 1023px) 290px, 380px" className="skills-character-image" />
    </div><span className="skills-character-rays"><i /><i /><i /></span></div>
    <svg className="skills-orbit-ring skills-orbit-front" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
      <path d="M60 372A440 87 0 0 0 940 372" stroke={`url(#${id}-ring)`} strokeWidth="14" fill="none" />
      <path d="M74 369A426 82 0 0 0 926 369" stroke="#fffdf8" strokeWidth="3" fill="none" />
    </svg>
    <span className="skills-ground-halo" aria-hidden="true" />
    {items.map((skill, index) => {
      const angle = INITIAL + index * STEP;
      const sine = Math.sin(angle);
      return <SkillOrb key={skill.label} skill={skill} back={sine < 0.05} style={{
        left: `${50 + Math.cos(angle) * 44}%`, top: `${62 + sine * 14.5}%`,
        transform: `translate(-50%,-50%) scale(${scaleAt(sine)})`,
        zIndex: sine > -0.02 ? 50 : 15,
      }} />;
    })}
    <span ref={caption} className="sr-only" role="status" aria-live="polite" />
  </div>;
}
