"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { bus } from "@/lib/bus";
import { site } from "@/content/site";
import "./welcome-intro.css";

/** A short welcome on the first visit of a session, then the existing homepage entrance. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el || html.dataset.intro === "skip") {
      if (el) el.style.display = "none";
      bus.emit("intro:done", undefined);
      return;
    }
    try { sessionStorage.setItem("py-intro", "1"); } catch { /* The welcome also works without storage. */ }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    let finished = false;
    let timeline: gsap.core.Timeline | null = null;
    let safetyTimer: number | undefined;
    let reducedTimer: number | undefined;
    const finish = () => {
      if (finished) return;
      finished = true;
      timeline?.kill();
      window.clearTimeout(safetyTimer);
      window.clearTimeout(reducedTimer);
      html.style.overflow = previousOverflow;
      el.style.display = "none";
      html.dataset.intro = "skip";
      bus.emit("intro:done", undefined);
    };
    const onKey = (event: KeyboardEvent) => {
      if (["Escape", "Enter", " ", "Tab"].includes(event.key)) finish();
    };
    window.addEventListener("keydown", onKey);
    if (reduced) {
      reducedTimer = window.setTimeout(finish, 2800);
    } else {
      timeline = gsap.timeline({ onComplete: finish });
      timeline
        .fromTo(el.querySelector("[data-welcome-content]"), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 0)
        .fromTo(el.querySelector("[data-welcome-emoji]"), { rotate: -10 }, { rotate: 12, duration: 0.25, repeat: 3, yoyo: true, ease: "sine.inOut" }, 0.2)
        .fromTo(el.querySelector("[data-welcome-progress]"), { scaleX: 0 }, { scaleX: 1, duration: 2.6, ease: "power1.inOut" }, 0)
        .to(el, { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 2.8);
    }
    safetyTimer = window.setTimeout(finish, 4500);
    return () => {
      timeline?.kill();
      window.clearTimeout(safetyTimer);
      window.clearTimeout(reducedTimer);
      window.removeEventListener("keydown", onKey);
      if (!finished) html.style.overflow = previousOverflow;
    };
  }, []);

  return <div id="preloader" ref={root} className="welcome-intro" role="status" aria-live="polite">
    <div className="welcome-intro-content" data-welcome-content>
      <span className="welcome-intro-emoji" aria-hidden="true"><span data-welcome-emoji>{site.intro.emoji}</span></span>
      <h2>{site.intro.heading}</h2>
      <span className="welcome-intro-track" aria-hidden="true"><span data-welcome-progress /></span>
    </div>
  </div>;
}
