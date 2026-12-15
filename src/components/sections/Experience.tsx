"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { FixoLinks } from "@/components/ui/FixoLinks";
import { EditraaLinks } from "@/components/ui/EditraaLinks";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { site, type ExperienceItem } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { ClayIcon } from "@/components/clay/icons";
import { useQualityTier } from "@/hooks/useQuality";
import { toneHex, tint } from "@/lib/color";
import { getLenis } from "@/lib/scroll";
import { cn } from "@/lib/cn";

const ex = site.experience;
const loadingDetail = () => <div role="status" aria-label="Loading venture details" className="space-y-4 p-4"><div className="skeleton h-12 w-2/3 rounded-2xl" /><div className="skeleton h-56 rounded-3xl" /></div>;
const FixoDetail = dynamic(() => import("@/components/sections/VentureDetails").then(module => module.FixoDetail), { loading: loadingDetail });
const EditraaDetail = dynamic(() => import("@/components/sections/VentureDetails").then(module => module.EditraaDetail), { loading: loadingDetail });
const chipTones = ["tone-sky", "tone-mint", "tone-butter", "tone-lavender", "tone-pink", "tone-peach"];

/** Company logo: uploaded logo if provided, otherwise a clay monogram badge. */
function Logo({ it, size = 64 }: { it: ExperienceItem; size?: number }) {
  const c = toneHex[it.tone];
  return (
    <span
      className="relative flex shrink-0 items-center justify-center rounded-[34%] font-display font-bold text-cocoa"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.34,
        background: `radial-gradient(circle at 30% 24%, ${tint(c, 0.6)} 0%, ${c} 50%, ${tint(c, -0.25)} 100%)`,
        boxShadow: "6px 10px 18px rgba(190,120,90,.28), inset 4px 4px 8px rgba(255,255,255,.85), inset -5px -6px 10px rgba(150,90,66,.2)",
      }}
    >
      {it.logo ? (
        <PortfolioImage src={it.logo} alt={`${it.name} logo`} fill sizes={`${size}px`} className="rounded-[34%] object-contain p-2" />
      ) : (
        <>
          <span className="absolute left-[16%] top-[12%] h-[20%] w-[36%] rounded-full bg-white/60" aria-hidden="true" />
          <span className="relative">{it.monogram}</span>
          <span className="absolute -bottom-2 -right-2 flex h-[52%] w-[52%] items-center justify-center rounded-full bg-white" style={{ boxShadow: "2px 4px 8px rgba(190,120,90,.3)" }}>
            <ClayIcon name={it.icon} size={size * 0.42} />
          </span>
        </>
      )}
    </span>
  );
}

function TypeBadge({ it }: { it: ExperienceItem }) {
  const founder = it.group === "founder";
  return (
    <span className={cn("clay clay--pill inline-flex items-center gap-1.5 px-3 py-1 font-display text-xs font-bold", founder ? "tone-coral" : "tone-sky")}>
      <ClayIcon name={founder ? "star" : "briefcase"} size={16} />
      {founder ? ex.labels.founder : ex.labels.industry}
    </span>
  );
}

function Chips({ items, small }: { items: string[]; small?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t, i) => (
        <li
          key={t}
          className={cn(
            "clay clay--pill font-display font-semibold",
            small ? "tone-white px-3 py-0.5 text-[13px]" : cn(chipTones[i % chipTones.length], "px-3.5 py-1 text-sm"),
          )}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ───────────── Card with 3D tilt ───────────── */

function ExperienceCard({ it, onOpen, still }: { it: ExperienceItem; onOpen: () => void; still: boolean }) {
  const tilt = useRef<HTMLDivElement>(null);
  const founder = it.group === "founder";
  const c = toneHex[it.tone];

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse" || !tilt.current) return;
    const r = tilt.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    tilt.current.style.transform = `rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 10}deg) translateZ(10px)`;
    tilt.current.style.setProperty("--gx", `${x * 100}%`);
    tilt.current.style.setProperty("--gy", `${y * 100}%`);
    tilt.current.style.setProperty("--go", "1");
  };
  const onLeave = () => {
    if (!tilt.current) return;
    tilt.current.style.transform = "";
    tilt.current.style.setProperty("--go", "0");
  };

  return (
    <li data-pop className="h-full" style={{ perspective: "1200px" }}>
      <div
        ref={tilt}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={onOpen}
        data-cursor="star"
        className="clay clay--card tone-white relative flex h-full cursor-pointer flex-col gap-4 overflow-hidden p-6 transition-transform duration-300 ease-out md:p-8"
        style={{ transformStyle: "preserve-3d", ["--go" as string]: "0" } as CSSProperties}
      >
        {/* coloured top band */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24"
          style={{ background: `linear-gradient(180deg, ${tint(c, 0.15)} 0%, ${tint(c, 0.6)} 60%, transparent 100%)`, zIndex: -1 }}
        />
        {/* glare */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ opacity: "var(--go)", background: "radial-gradient(420px circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.55), transparent 45%)" }}
        />
        {/* big number */}
        <span aria-hidden="true" className="absolute right-5 top-3 font-display text-6xl font-bold md:text-7xl" style={{ color: tint(c, -0.15), opacity: 0.55 }}>
          {it.no}
        </span>

        <div className="flex items-center gap-4" style={{ transform: "translateZ(30px)" }}>
          <span className={cn(!still && "idle-bob")}>
            <Logo it={it} />
          </span>
          <div className="min-w-0 pr-14">
            <h4 className="text-2xl md:text-3xl">{it.name}</h4>
            <p className="font-display font-semibold text-cocoa-soft">{it.role}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2" style={{ transform: "translateZ(20px)" }}>
          <TypeBadge it={it} />
          {it.period && <span className="clay clay--pill tone-white px-3 py-1 text-xs font-bold">{it.period}</span>}
        </div>

        <p className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="clay clay--pill tone-white flex h-8 w-8 items-center justify-center">
            <ClayIcon name="bulb" size={20} />
          </span>
          {it.focus}
        </p>

        <p className="text-cocoa-soft">{it.description}</p>

        {it.detail === "fixo" && (
          <div className="rounded-2xl bg-mint/25 p-4">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-cocoa-soft">
              <ClayIcon name="pin" size={18} /> {site.fixo.cities.join(" · ")}
            </p>
            <FixoLinks compact />
          </div>
        )}

        {it.detail === "editraa" && (
          <div className="rounded-2xl bg-lavender/25 p-4">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-cocoa-soft">
              <ClayIcon name="clapper" size={18} /> Creative video editing
            </p>
            <EditraaLinks compact />
          </div>
        )}

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-cocoa-soft">{ex.labels.categories}</p>
          <Chips items={it.categories} />
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-cocoa-soft">{ex.labels.skills}</p>
          <Chips items={it.skills} small />
        </div>

        <div className="mt-auto pt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
            className={cn("clay clay--button inline-flex min-h-12 items-center gap-2 px-6 py-2.5 font-display font-bold", founder ? "tone-coral" : "tone-lavender")}
            aria-label={`${ex.viewDetails}: ${it.name}`}
          >
            {ex.viewDetails}
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" stroke="#4A3426" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </li>
  );
}

/* ───────────── Details popup ───────────── */

function DetailModal({
  it,
  onClose,
  onStep,
  prevName,
  nextName,
  still,
}: {
  it: ExperienceItem;
  onClose: () => void;
  onStep: (dir: number) => void;
  prevName: string;
  nextName: string;
  still: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const c = toneHex[it.tone];
  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.activeElement as HTMLElement | null;
    const dialog = box.current;
    dialog?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "Tab" && dialog) {
        const f = Array.from(dialog.querySelectorAll<HTMLElement>("button, a"));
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
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      prev?.focus({ preventScroll: true });
    };
  }, [onClose, onStep]);

  const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } };

  return (
    <motion.div className="fixed inset-0 z-[125] flex items-end justify-center bg-cocoa/45 p-2 backdrop-blur-md sm:items-center sm:p-5 lg:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exp-modal-title"
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        className={cn("clay clay--card experience-scroll relative max-h-[92svh] w-full touch-pan-y overflow-y-auto overscroll-contain", it.detail ? `max-w-[1240px] tone-${it.tone}` : "max-w-[1060px] tone-white")}
        style={{ perspective: "1200px", scrollbarWidth: "none", msOverflowStyle: "none" }}
        initial={still ? false : { scale: 0.7, y: 80, rotateX: 18, opacity: 0 }}
        animate={{ scale: 1, y: 0, rotateX: 0, opacity: 1 }}
        exit={still ? undefined : { scale: 0.8, y: 50, opacity: 0 }}
        transition={still ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-3 z-20 flex h-0 justify-end pr-3">
          <button type="button" onClick={onClose} aria-label="Close details" className="clay clay--button tone-white flex h-11 w-11 items-center justify-center font-display text-xl font-bold">
            ✕
          </button>
        </div>
        <motion.div key={it.name} initial={still ? false : { opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 300, damping: 28 }}>
        {it.detail === "fixo" ? (
          <FixoDetail />
        ) : it.detail === "editraa" ? (
          <EditraaDetail />
        ) : (
        <>
        <div className="relative px-6 pb-6 pt-8 md:px-10 md:pt-10" style={{ background: `linear-gradient(180deg, ${tint(c, 0.2)} 0%, ${tint(c, 0.7)} 70%, transparent 100%)`, borderRadius: "40px 40px 0 0" }}>
          <div className="flex items-center gap-5 pr-12">
            <Logo it={it} size={80} />
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-cocoa-soft">{it.no}</p>
              <h3 id="exp-modal-title" className="text-3xl md:text-4xl">
                {it.name}
              </h3>
              <div className="mt-2">
                <TypeBadge it={it} />
              </div>
            </div>
          </div>
        </div>

        <motion.div className="grid gap-6 px-6 pb-6 md:px-10" initial={still ? "show" : "hidden"} animate="show" variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}>
          <motion.div variants={item} className="grid gap-4 sm:grid-cols-2">
            <div className="clay clay--tile tone-cream p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-cocoa-soft">{ex.labels.role}</p>
              <p className="mt-1 font-display text-lg font-bold">{it.role}</p>
            </div>
            <div className="clay clay--tile tone-cream p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-cocoa-soft">{ex.labels.focus}</p>
              <p className="mt-1 font-display text-lg font-bold">{it.focus}</p>
            </div>
          </motion.div>
          <motion.div variants={item}>
            <p className="font-display text-xl font-bold">{ex.labels.about}</p>
            <p className="mt-2 text-cocoa-soft">{it.description}</p>
          </motion.div>
          <motion.div variants={item}>
            <p className="font-display text-xl font-bold">{ex.labels.responsibilities}</p>
            <ul className="mt-3 space-y-2.5">
              {it.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 rounded-full" style={{ background: `radial-gradient(circle at 30% 30%, #fff, ${c} 60%, ${tint(c, -0.25)})`, boxShadow: "1px 2px 3px rgba(190,120,90,.35)" }} />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={item}>
            <p className="mb-2 font-display text-xl font-bold">{ex.labels.categories}</p>
            <Chips items={it.categories} />
          </motion.div>
          <motion.div variants={item}>
            <p className="mb-2 font-display text-xl font-bold">{ex.labels.skills}</p>
            <Chips items={it.skills} small />
          </motion.div>
        </motion.div>
        </>
        )}
        </motion.div>

        {/* step between experiences */}
        <div className="flex items-center justify-between gap-3 px-6 pb-7 pt-2 md:px-10 md:pb-9">
          <button
            type="button"
            onClick={() => onStep(-1)}
            className="clay clay--button tone-white inline-flex min-h-12 min-w-0 items-center gap-1.5 px-3 py-2 font-display text-[13px] font-bold sm:gap-2 sm:px-4 sm:text-base"
            aria-label={`${ex.labels.previous}: ${prevName}`}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="shrink-0">
              <path d="M19 12H6M11 6l-6 6 6 6" stroke="#4A3426" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="truncate">{prevName}</span>
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            className="clay clay--button tone-coral inline-flex min-h-12 min-w-0 items-center gap-1.5 px-3 py-2 font-display text-[13px] font-bold sm:gap-2 sm:px-4 sm:text-base"
            aria-label={`${ex.labels.next}: ${nextName}`}
          >
            <span className="truncate">{nextName}</span>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="shrink-0">
              <path d="M5 12h13M13 6l6 6-6 6" stroke="#4A3426" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ───────────── Section ───────────── */

export function Experience() {
  const q = useQualityTier();
  const still = q.reduced || q.tier === "low";
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const close = useCallback(() => setOpenIdx(null), []);
  const n = ex.items.length;
  const step = useCallback((dir: number) => setOpenIdx((i) => (i === null ? i : (i + dir + n) % n)), [n]);

  return (
    <Section id="experience" labelledBy="experience-title" className="lg:pl-8 lg:pr-12 xl:pl-10">
      <div className="mx-auto max-w-[1500px]" data-pop-group>
        <div className="text-center">
          <h2 id="experience-title" data-split className="mx-auto max-w-4xl text-[2.3rem] leading-[1.08] md:text-6xl">
            {ex.titleStart} <span className="whitespace-nowrap text-[#3E6DB0]">{ex.titleHighlight}</span>
          </h2>
          <span
            data-pop
            aria-hidden="true"
            className="mx-auto mt-4 block h-3 w-24 rounded-full"
            style={{ background: "linear-gradient(180deg,#e3eefc,#BFD6F5 50%,#8fb2e6)", boxShadow: "2px 3px 6px rgba(62,109,176,.3), inset 1px 1px 2px rgba(255,255,255,.9)" }}
          />
          <p data-pop className="mx-auto mt-5 max-w-2xl text-lg text-cocoa-soft md:text-xl">
            {ex.subtitle}
          </p>
          <p data-pop className="mt-6">
            <span className="clay clay--pill tone-butter inline-flex items-center gap-2 px-4 py-2 font-display text-[15px] font-semibold">
              <ClayIcon name="star" size={22} /> {ex.hint}
            </span>
          </p>
        </div>

        {ex.groups.map((g) => (
          <div key={g.id} className="mt-14">
            <div data-pop className="mb-6 flex flex-wrap items-center gap-3">
              <span className={cn("clay clay--pill inline-flex items-center gap-2 px-5 py-2 font-display text-lg font-bold md:text-xl", `tone-${g.tone}`)}>
                <ClayIcon name={g.icon} size={26} />
                {g.label}
              </span>
              <span className="text-cocoa-soft">{g.note}</span>
              <span aria-hidden="true" className="ml-2 hidden h-2 flex-1 rounded-full md:block" style={{ boxShadow: "var(--clay-groove)" }} />
            </div>
            <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
              {ex.items
                .filter((it) => it.group === g.id)
                .map((it) => (
                  <ExperienceCard key={it.name} it={it} still={still} onOpen={() => setOpenIdx(ex.items.indexOf(it))} />
                ))}
            </ul>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {openIdx !== null && (
          <DetailModal
            it={ex.items[openIdx]}
            onClose={close}
            onStep={step}
            prevName={ex.items[(openIdx - 1 + n) % n].name}
            nextName={ex.items[(openIdx + 1) % n].name}
            still={still}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
