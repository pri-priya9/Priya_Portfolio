"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "@/lib/gsap";
import { site, type IconName } from "@/content/site";
import { useStore } from "@/hooks/useStore";
import { useQualityTier } from "@/hooks/useQuality";
import { activeNav } from "@/lib/sections";
import { soundOn, setSound } from "@/lib/sound";
import { toastStore } from "@/lib/toast";
import { ClayIcon } from "@/components/clay/icons";
import { cn } from "@/lib/cn";

const spring = { type: "spring", stiffness: 260, damping: 18 } as const;

export function LogoBlob({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      aria-label="Priya Yadav, back to top"
      className={cn("clay clay--blob clay--button tone-coral flex h-12 w-14 items-center justify-center", className)}
    >
      <span className="font-display text-xl font-bold text-cocoa">PY</span>
    </a>
  );
}

export function SoundToggle({ className }: { className?: string }) {
  const on = useStore(soundOn, false);
  return (
    <button
      type="button"
      onClick={() => setSound(!on)}
      aria-pressed={on}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      className={cn("clay clay--button flex h-12 w-12 items-center justify-center", on ? "tone-mint" : "tone-white", className)}
    >
      <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
        <path d="M6 12h5l7-6v20l-7-6H6a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" fill="#F28B6B" stroke="#F28B6B" strokeWidth="2" strokeLinejoin="round" />
        {on ? (
          <path d="M22 11q3 5 0 10M25 8q5 8 0 16" stroke="#4A3426" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M22 12l6 8M28 12l-6 8" stroke="#4A3426" strokeWidth="2.6" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}

/** Desktop: floating clay pill navigation that squashes while scrolling. */
export function Navbar() {
  const current = useStore(activeNav, "home");
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let t = 0;
    let squashed = false;
    const onScroll = () => {
      if (!squashed) {
        squashed = true;
        gsap.to(el, { scaleY: 0.92, scaleX: 1.02, duration: 0.18, ease: "power2.out" });
      }
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        squashed = false;
        gsap.to(el, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" });
      }, 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
    };
  }, []);
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden px-3 pt-3 lg:block">
      <nav
        ref={bar}
        aria-label="Main"
        className="clay clay--pill tone-white pointer-events-auto flex w-full origin-top items-center justify-between gap-4 py-2 pl-2 pr-8 xl:pr-10"
      >
        <LogoBlob className="h-11 w-12 shrink-0" />
        <ul className="flex flex-1 items-center justify-center gap-0.5 xl:gap-2">
          {site.nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={current === n.id ? "true" : undefined}
                className={cn(
                  "relative block whitespace-nowrap rounded-full px-3 py-2 font-display text-[15px] font-semibold transition-transform duration-300 [transition-timing-function:var(--spring)] hover:-translate-y-0.5 xl:px-4 xl:text-base",
                  current === n.id && "clay clay--pill tone-peach",
                )}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <SoundToggle className="h-11 w-11" />
          <a href="#contact" className="clay clay--button tone-coral whitespace-nowrap px-5 py-2.5 font-display font-bold">
            Get in touch
          </a>
        </div>
      </nav>
    </header>
  );
}

const dockItems: { id: string; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "heart" },
  { id: "projects", label: "Projects", icon: "bulb" },
  { id: "experience", label: "Experience", icon: "briefcase" },
];

function DockItem({ it, active, reduced }: { it: (typeof dockItems)[number]; active: boolean; reduced: boolean }) {
  return (
    <a
      href={`#${it.id}`}
      aria-label={it.label}
      aria-current={active ? "true" : undefined}
      className="flex h-12 min-w-11 flex-1 flex-col items-center justify-center"
    >
      <motion.span
        className={cn("flex h-11 w-11 items-center justify-center rounded-full", active && "clay clay--pill tone-peach")}
        animate={active && !reduced ? { y: -10, rotate: [0, -10, 8, -4, 0], scale: 1.08 } : { y: 0, rotate: 0, scale: 1 }}
        transition={{ ...spring, rotate: { type: "tween", duration: 0.6, ease: "easeOut" } }}
      >
        <ClayIcon name={it.icon} size={28} />
      </motion.span>
    </a>
  );
}

/** Mobile: floating clay dock at the bottom + top-left PY blob + bouncy "more" sheet. */
export function MobileDock() {
  const current = useStore(activeNav, "home");
  const q = useQualityTier();
  const [open, setOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    sheet?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && sheet) {
        const f = Array.from(sheet.querySelectorAll<HTMLElement>("a,button"));
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const trigger = moreRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const left = dockItems.slice(0, 2);
  const right = dockItems.slice(2);
  return (
    <>
      <div className="fixed left-4 z-50 lg:hidden" style={{ top: "calc(var(--safe-t) + 16px)" }}>
        <LogoBlob />
      </div>
      <div className="fixed right-4 z-50 lg:hidden" style={{ top: "calc(var(--safe-t) + 16px)" }}>
        <SoundToggle />
      </div>
      <nav
        aria-label="Main"
        className="fixed inset-x-3 z-50 lg:hidden"
        style={{ bottom: "calc(var(--safe-b) + 10px)" }}
      >
        <div className="clay clay--dock tone-white mx-auto flex h-[var(--dock-h)] max-w-md items-center justify-between gap-0.5 px-2">
          {left.map((it) => (
            <DockItem key={it.id} it={it} active={current === it.id} reduced={q.reduced} />
          ))}
          <a
            href="#contact"
            aria-label="Say hi: contact"
            className="clay clay--button tone-coral -mt-9 flex h-[68px] w-[68px] shrink-0 flex-col items-center justify-center rounded-full"
          >
            <ClayIcon name="envelope" size={34} />
            <span className="-mt-0.5 font-display text-[11px] font-bold leading-none">Say hi</span>
          </a>
          {right.map((it) => (
            <DockItem key={it.id} it={it} active={current === it.id} reduced={q.reduced} />
          ))}
          <button
            ref={moreRef}
            type="button"
            aria-label="More sections"
            aria-expanded={open}
            aria-controls="more-sheet"
            onClick={() => setOpen(true)}
            className="flex h-12 min-w-11 flex-1 items-center justify-center"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full">
              <ClayIcon name="dots" size={28} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-[80] bg-cocoa/25 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="sheet"
              id="more-sheet"
              ref={sheetRef}
              role="dialog"
              aria-modal="true"
              aria-label="All sections"
              className="clay clay--sheet tone-cream fixed inset-x-0 bottom-0 z-[90] px-5 pt-3 lg:hidden"
              style={{ paddingBottom: "calc(var(--safe-b) + 24px)" }}
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              exit={{ y: "105%" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.05, bottom: 0.6 }}
              onDragEnd={(_, info) => info.offset.y > 90 && setOpen(false)}
            >
              <div className="mx-auto mb-4 h-2 w-14 rounded-full" style={{ boxShadow: "var(--clay-groove)" }} aria-hidden="true" />
              <ul className="grid grid-cols-2 gap-3">
                {site.nav.map((n, i) => (
                  <motion.li
                    key={n.id}
                    initial={{ opacity: 0, y: 30, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ ...spring, delay: 0.04 * i }}
                  >
                    <a
                      href={`#${n.id}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "clay clay--button flex min-h-14 items-center gap-3 px-4 py-3 font-display text-lg font-bold",
                        `tone-${site.sectionTones[n.id]}`,
                      )}
                    >
                      <ClayIcon name={n.icon} size={30} />
                      {n.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="clay clay--button tone-white mx-auto mt-5 block px-6 py-3 font-display font-bold"
              >
                Close
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/** Clay speech-bubble toasts. */
export function Toasts() {
  const items = useStore(toastStore, []);
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 z-[115] flex flex-col items-center gap-2"
      style={{ bottom: "calc(var(--safe-b) + var(--dock-h) + 40px)" }}
    >
      <AnimatePresence>
        {items.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 30, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 380, damping: 16 }}
            className="clay clay--pill tone-mint relative px-6 py-3 font-display text-lg font-bold"
          >
            {t.text}
            <span
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 h-5 w-5 -translate-x-1/2 rotate-45 rounded-[6px] bg-mint"
              style={{ zIndex: -2 }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
