"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site, type IconName } from "@/content/site";
import { useStore } from "@/hooks/useStore";
import { useQualityTier } from "@/hooks/useQuality";
import { activeNav } from "@/lib/sections";
import { toastStore } from "@/lib/toast";
import { cn } from "@/lib/cn";
import { NavSymbol } from "@/components/ui/NavSymbol";
import "./navigation.css";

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

/** Reference-led glass/clay capsule with section icons and a shared orange active pill. */
export function Navbar() {
  const q = useQualityTier();
  const current = useStore(activeNav, "home");
  const still = q.reduced || q.tier === "low";
  return (
    <header className="portfolio-nav-header">
      <nav aria-label="Main" className="portfolio-navbar">
        <ul className="portfolio-nav-list">
          {site.nav.map(item => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={current === item.id ? "location" : undefined} className="portfolio-nav-link" data-button-pop="off">
                {current === item.id && <motion.span
                  layoutId={still ? undefined : "portfolio-main-navigation-active"}
                  className="portfolio-nav-active"
                  aria-hidden="true"
                  initial={false}
                  transition={still ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                />}
                <span className="portfolio-nav-icon"><NavSymbol section={item.id} /></span>
                <span className="portfolio-nav-label">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="portfolio-nav-ornaments" aria-hidden="true">
          <svg className="portfolio-nav-star" viewBox="0 0 32 32" fill="none">
            <defs><linearGradient id="portfolio-nav-gold" x2="1" y2="1"><stop stopColor="#fff8b5" /><stop offset=".45" stopColor="#ffe16b" /><stop offset="1" stopColor="#f3b934" /></linearGradient></defs>
            <path d="m16 2 4.1 8.4 9.3 1.4-6.7 6.5 1.6 9.3-8.3-4.4-8.3 4.4 1.6-9.3-6.7-6.5 9.3-1.4Z" fill="url(#portfolio-nav-gold)" stroke="#fff5b4" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="m15 6-3 6-6 1" stroke="#fffcd9" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="portfolio-nav-bead portfolio-nav-bead-top" />
          <span className="portfolio-nav-bead portfolio-nav-bead-bottom" />
          <span className="portfolio-nav-bead portfolio-nav-bead-purple" />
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
        className={cn("flex h-11 w-11 items-center justify-center rounded-full", active && "clay clay--pill tone-peach portfolio-dock-active")}
        animate={active && !reduced ? { y: -10, rotate: [0, -10, 8, -4, 0], scale: 1.08 } : { y: 0, rotate: 0, scale: 1 }}
        transition={{ ...spring, rotate: { type: "tween", duration: 0.6, ease: "easeOut" } }}
      >
        <NavSymbol section={it.id} />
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
      <nav
        aria-label="Main"
        className="fixed inset-x-3 z-50 lg:hidden"
        style={{ bottom: "calc(var(--safe-b) + 10px)" }}
      >
        <div className="portfolio-mobile-dock clay clay--dock tone-white mx-auto flex h-[var(--dock-h)] max-w-md items-center justify-between gap-0.5 px-2">
          {left.map((it) => (
            <DockItem key={it.id} it={it} active={current === it.id} reduced={q.reduced} />
          ))}
          <a
            href="#contact"
            aria-label="Say hi: contact"
            className="portfolio-dock-contact clay clay--button tone-coral -mt-9 flex h-[68px] w-[68px] shrink-0 flex-col items-center justify-center rounded-full"
          >
            <NavSymbol section="contact" />
            <span className="mt-1 font-display text-[11px] font-bold leading-none">Say hi</span>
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
              <NavSymbol section="more" />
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
                      <NavSymbol section={n.id} />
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
