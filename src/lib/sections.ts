import { createStore } from "./store";
import { bus } from "./bus";
import { site } from "@/content/site";

export const activeSection = createStore<string>("home");
/** Same as activeSection, but always one of the navbar's items (extra sections count as the nav item above them). */
export const activeNav = createStore<string>("home");

let lockId: string | null = null;
let lockTimer = 0;
let recompute: () => void = () => undefined;

/** Highlight a section right away (used when a nav link is clicked) until the scroll settles or the user scrolls. */
export function lockNav(id: string): void {
  lockId = id;
  activeNav.set(id);
  if (id !== activeSection.get()) {
    activeSection.set(id);
    bus.emit("section:change", id);
  }
  window.clearTimeout(lockTimer);
  lockTimer = window.setTimeout(() => {
    lockId = null;
    recompute();
  }, 1600);
}

/**
 * Tracks which section is in view while scrolling: the last section whose top has passed
 * 40% of the viewport (or the final section at the very bottom of the page).
 */
export function watchSections(): () => void {
  const els = Array.from(document.querySelectorAll<HTMLElement>("section[data-section]"));
  const navIds = new Set<string>(site.nav.map((n) => n.id));
  let raf = 0;

  const compute = () => {
    raf = 0;
    if (!els.length || lockId) return;
    const line = window.innerHeight * 0.55;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 6;
    let idx = 0;
    if (atBottom) idx = els.length - 1;
    else if (window.scrollY > 4) {
      for (let i = 0; i < els.length; i++) {
        if (els[i].getBoundingClientRect().top <= line) idx = i;
      }
    }
    const id = els[idx].dataset.section ?? "home";
    // nav highlight: the section itself, or the closest nav item above it
    let navId = "home";
    for (let i = idx; i >= 0; i--) {
      const sid = els[i].dataset.section ?? "";
      if (navIds.has(sid)) {
        navId = sid;
        break;
      }
    }
    if (navId !== activeNav.get()) activeNav.set(navId);
    if (id !== activeSection.get()) {
      activeSection.set(id);
      bus.emit("section:change", id);
    }
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(compute);
  };

  recompute = compute;
  // the user took over the scroll: stop holding the clicked link
  const release = () => {
    if (!lockId) return;
    lockId = null;
    window.clearTimeout(lockTimer);
    schedule();
  };
  compute();
  window.addEventListener("wheel", release, { passive: true });
  window.addEventListener("touchmove", release, { passive: true });
  window.addEventListener("keydown", release);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  // layout can change as fonts/images load or cards expand
  const ro = new ResizeObserver(schedule);
  ro.observe(document.body);
  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("wheel", release);
    window.removeEventListener("touchmove", release);
    window.removeEventListener("keydown", release);
    window.clearTimeout(lockTimer);
    lockId = null;
    recompute = () => undefined;
    ro.disconnect();
    if (raf) cancelAnimationFrame(raf);
  };
}

/** Marks [data-idle-root] elements with data-inview so CSS idle loops only run on-screen. */
export function watchIdleRoots(): () => void {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-idle-root]"));
  const visible = new Set<Element>();
  const apply = () => els.forEach(el => { el.dataset.inview = !document.hidden && visible.has(el) ? "true" : "false"; });
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); }
      apply();
    },
    { rootMargin: "80px 0px" },
  );
  els.forEach((el) => io.observe(el));
  document.addEventListener("visibilitychange", apply);
  return () => { io.disconnect(); document.removeEventListener("visibilitychange", apply); };
}
