"use client";
import { useEffect } from "react";
import { startQuality } from "@/lib/tier";

/** Shared press/release feedback, using scale independently of orbit and scroll transforms. */
export function ButtonEffects() {
  useEffect(() => {
    const stopQuality = startQuality();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<HTMLElement, Animation>();
    const pressed = new Set<HTMLElement>();
    const find = (source: EventTarget | null) => {
      if (!(source instanceof Element)) return null;
      const control = source.closest<HTMLElement>("button, a.clay, [role='button'], [data-button-pop], .skill-badge");
      if (!control || control.closest(":disabled, [aria-disabled='true'], [inert], [data-button-pop='off']")) return null;
      return control.querySelector<HTMLElement>(".skill-badge") ?? control;
    };
    const animate = (element: HTMLElement, frames: Keyframe[], duration: number, hold = false) => {
      animations.get(element)?.cancel();
      const animation = element.animate(frames, { duration, easing: "ease-out", fill: hold ? "forwards" : "none" });
      animations.set(element, animation);
      if (!hold) animation.onfinish = () => {
        if (animations.get(element) === animation) animations.delete(element);
      };
    };
    const press = (element: HTMLElement) => {
      if (reduced.matches) return;
      const current = getComputedStyle(element).scale;
      pressed.add(element);
      animate(element, [{ scale: current === "none" ? "1" : current }, { scale: "0.94" }], 90, true);
    };
    const release = () => {
      pressed.forEach(element => {
        if (reduced.matches) { animations.get(element)?.cancel(); animations.delete(element); return; }
        const current = getComputedStyle(element).scale;
        animate(element, [
          { scale: current === "none" ? "1" : current, offset: 0 },
          { scale: "1.09", offset: 0.4 },
          { scale: "0.985", offset: 0.7 },
          { scale: "1", offset: 1 },
        ], 380);
      });
      pressed.clear();
    };
    const onOver = (event: PointerEvent) => {
      const element = find(event.target);
      if (!element || reduced.matches || event.pointerType !== "mouse" || pressed.has(element)) return;
      const hoverArea = element.closest("[data-orb]") ?? element;
      if (event.relatedTarget instanceof Node && hoverArea.contains(event.relatedTarget)) return;
      animate(element, [{ scale: "1" }, { scale: "1.08", offset: 0.45 }, { scale: "0.99", offset: 0.75 }, { scale: "1" }], 420);
    };
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const element = find(event.target);
      if (element) press(element);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return;
      const element = find(event.target);
      if (element) press(element);
    };
    const stop = () => { animations.forEach(animation => animation.cancel()); animations.clear(); pressed.clear(); };
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointercancel", release, { passive: true });
    document.addEventListener("keydown", onKey);
    document.addEventListener("keyup", release);
    window.addEventListener("blur", release);
    reduced.addEventListener("change", stop);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("keyup", release);
      window.removeEventListener("blur", release);
      reduced.removeEventListener("change", stop);
      stop();
      stopQuality();
    };
  }, []);
  return null;
}
