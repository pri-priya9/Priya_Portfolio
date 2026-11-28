import type Lenis from "lenis";
import { gsap } from "./gsap";
import { qualityStore } from "./tier";
import { site, type SectionId } from "@/content/site";
import { toneHex } from "./color";
import { lockNav } from "./sections";

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null): void => {
  lenis = l;
};
export const getLenis = (): Lenis | null => lenis;

export function scrollToY(y: number, immediate = false): void {
  if (lenis) lenis.scrollTo(y, { immediate, duration: 1.1 });
  else window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
}

function targetY(id: string): number {
  const el = document.getElementById(id);
  if (!el) return 0;
  return id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - 16;
}

let wiping = false;
/** Navigate to a section with a pastel clay blob wipe (falls back to instant/smooth jump). */
export function goTo(id: string, origin?: { x: number; y: number }): void {
  const q = qualityStore.get();
  const el = document.getElementById(id);
  if (!el) return;
  lockNav(id);
  const focusTarget = () => {
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  };
  if (q.reduced || q.tier === "low" || wiping) {
    scrollToY(targetY(id), q.reduced);
    focusTarget();
    return;
  }
  const wipe = document.getElementById("blob-wipe");
  if (!wipe) {
    scrollToY(targetY(id));
    return;
  }
  wiping = true;
  const tone = site.sectionTones[id as SectionId] ?? "peach";
  const ox = origin?.x ?? window.innerWidth / 2;
  const oy = origin?.y ?? window.innerHeight / 2;
  const r = Math.hypot(Math.max(ox, window.innerWidth - ox), Math.max(oy, window.innerHeight - oy)) + 60;
  wipe.style.background = `radial-gradient(circle at 30% 25%, #fff 0%, ${toneHex[tone]} 40%, ${toneHex[tone]} 100%)`;
  gsap
    .timeline({ onComplete: () => void (wiping = false) })
    .set(wipe, { display: "block", clipPath: `circle(0px at ${ox}px ${oy}px)` })
    .to(wipe, { clipPath: `circle(${r}px at ${ox}px ${oy}px)`, duration: 0.5, ease: "power3.in" })
    .add(() => {
      scrollToY(targetY(id), true);
      focusTarget();
    })
    .to(wipe, {
      clipPath: `circle(0px at ${window.innerWidth / 2}px ${window.innerHeight + 80}px)`,
      duration: 0.6,
      ease: "power3.inOut",
      delay: 0.08,
    })
    .set(wipe, { display: "none" });
}
