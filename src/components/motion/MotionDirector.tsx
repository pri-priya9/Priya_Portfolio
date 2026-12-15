"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { useQualityTier } from "@/hooks/useQuality";
import { startQuality, downgrade, qualityStore } from "@/lib/tier";
import { startPointer } from "@/lib/pointer";
import { watchIdleRoots, watchSections } from "@/lib/sections";
import { bus } from "@/lib/bus";
import { play } from "@/lib/sound";
import { spawnCrumbs } from "@/lib/crumbs";
import { goTo, setLenis } from "@/lib/scroll";

/** Wires global motion: quality tier, Lenis, pop-in reveals, jelly taps, crumbs, sounds and anchor wipes. */
export function MotionDirector() {
  const q = useQualityTier();

  // one-time global setup
  useEffect(() => {
    const stopQ = startQuality();
    const stopP = startPointer();
    const stopS = watchSections();
    const stopI = watchIdleRoots();
    const offSection = bus.on("section:change", () => play("boing"));

    const onDown = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;
      const interactive = t.closest("a, button, [role='button'], [data-jelly]");
      if (interactive) play("pop");
      const jelly = t.closest<HTMLElement>("[data-jelly]");
      if (jelly && !qualityStore.get().reduced) {
        jelly.classList.remove("is-jelly");
        void jelly.offsetWidth;
        jelly.classList.add("is-jelly");
        jelly.addEventListener("animationend", () => jelly.classList.remove("is-jelly"), { once: true });
      }
      if (e.pointerType !== "mouse" && interactive) spawnCrumbs(e.clientX, e.clientY, 9);
    };
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href^='#']") : null;
      if (!a) return;
      const id = a.getAttribute("href")?.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      history.replaceState(null, "", id === "home" ? location.pathname : `#${id}`);
      goTo(id, e.detail === 0 ? undefined : { x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      stopQ();
      stopP();
      stopS();
      stopI();
      offSection();
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // smooth scroll (desktop, high tier only)
  useEffect(() => {
    if (!q.ready || q.reduced || q.tier !== "high" || !q.desktop) return;
    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, [q.ready, q.reduced, q.tier, q.desktop]);

  // pop-in choreography for every [data-pop-group]
  useEffect(() => {
    if (!q.ready) return;
    const still = q.reduced || q.tier === "low";
    let ctx: gsap.Context | null = null;
    const splits: SplitText[] = [];
    const off = bus.afterIntro(() => {
      ctx = gsap.context(() => {
        if (still) return;
        document.querySelectorAll<HTMLElement>("[data-pop-group]").forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>("[data-pop]");
          if (!items.length) return;
          gsap.set(items, { opacity: 0, y: 46, scale: 0.82 });
          ScrollTrigger.create({
            trigger: group,
            start: "top 85%",
            once: true,
            onEnter: () =>
              gsap.to(items, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: "back.out(1.7)",
                stagger: { each: 0.09, from: "start" },
                clearProps: "transform,opacity",
              }),
          });
        });
        if (q.tier !== "high") return;
        document.querySelectorAll<HTMLElement>("[data-split]").forEach((h) => {
          const split = SplitText.create(h, { type: "words", wordsClass: "inline-block" });
          splits.push(split);
          gsap.from(split.words, {
            yPercent: 80,
            scaleY: 0.6,
            opacity: 0,
            rotate: () => gsap.utils.random(-8, 8),
            duration: 0.9,
            ease: "elastic.out(1, 0.55)",
            stagger: 0.06,
            scrollTrigger: { trigger: h, start: "top 88%", once: true },
          });
        });
      });
      requestAnimationFrame(() => ScrollTrigger.refresh());
      void document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });
    return () => {
      off();
      ctx?.revert();
      splits.forEach((s) => s.revert());
    };
  }, [q.ready, q.reduced, q.tier]);

  return <AdaptiveMotion />;
}

/** Short, infrequent frame-budget checks. No counter, React updates or permanent sampling loop. */
function AdaptiveMotion() {
  const q = useQualityTier();
  useEffect(() => {
    if (!q.ready || q.reduced || q.tier === "low") return;
    let slow = 0;
    let raf = 0;
    let timer = 0;
    const sample = () => {
      if (document.hidden) return;
      let frames = 0;
      let first = 0;
      const loop = (now: number) => {
        if (!first) first = now;
        frames++;
        const elapsed = now - first;
        if (elapsed < 1200) { raf = requestAnimationFrame(loop); return; }
        slow = ((frames - 1) * 1000 / elapsed) < 40 ? slow + 1 : 0;
        if (slow >= 2) { downgrade(); return; }
        timer = window.setTimeout(sample, slow ? 1500 : 15000);
      };
      raf = requestAnimationFrame(loop);
    };
    const visibility = () => { cancelAnimationFrame(raf); clearTimeout(timer); if (!document.hidden) timer = window.setTimeout(sample, 4000); };
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); document.removeEventListener("visibilitychange", visibility); };
  }, [q.ready, q.reduced, q.tier]);
  return null;
}
