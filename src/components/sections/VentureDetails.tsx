"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { gsap } from "@/lib/gsap";
import { qualityStore } from "@/lib/tier";
import { site } from "@/content/site";
import { Eyebrow } from "@/components/ui/Section";
import { Counter } from "@/components/ui/Counter";
import { ClayIcon } from "@/components/clay/icons";
import { ClayLetters } from "@/components/clay/ClayLetters";
import { Mascot } from "@/components/mascot/Mascot";
import { cn } from "@/lib/cn";

/* ───────────────────────── FIXO ───────────────────────── */

/** FIXO popup content: mint clay map with bouncing city pins and a self-drawing dotted trail. */
export function FixoDetail() {
  const f = site.fixo;
  const map = useRef<HTMLDivElement>(null);
  const [l, a, p] = f.cities;
  const trail = `M${l.x} ${l.y * 0.7}Q${(l.x + a.x) / 2} ${l.y * 0.7 - 16} ${a.x} ${a.y * 0.7}Q${(a.x + p.x) / 2 + 2} ${a.y * 0.7 + 6} ${p.x} ${p.y * 0.7}`;

  useEffect(() => {
    const el = map.current;
    if (!el) return;
    const q = qualityStore.get();
    if (q.reduced || q.tier === "low") return;
    const pins = el.querySelectorAll("[data-pin]");
    const labels = el.querySelectorAll("[data-pin-label]");
    const mask = el.querySelector("[data-trail-mask]");
    const ctx = gsap.context(() => {
      gsap.set(pins, { y: -160, opacity: 0 });
      gsap.set(labels, { scale: 0, opacity: 0 });
      if (mask) gsap.set(mask, { strokeDashoffset: 1 });
      const tl = gsap.timeline({ delay: 0.45 });
      pins.forEach((pin, i) => {
        const t = i * 0.45;
        tl.to(pin, { y: 0, opacity: 1, duration: 0.45, ease: "power2.in" }, t)
          .to(pin, { scaleY: 0.7, scaleX: 1.25, transformOrigin: "50% 100%", duration: 0.08 }, t + 0.45)
          .to(pin, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" }, t + 0.53)
          .to(labels[i], { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" }, t + 0.5);
      });
      if (mask) tl.to(mask, { strokeDashoffset: 0, duration: 1.4, ease: "power1.inOut" }, 0.5);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div data-inview="true" className="px-5 pb-6 pt-10 sm:px-8 md:px-12 md:pt-12">
      <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
        <div>
          <Eyebrow tone="white">
            <ClayIcon name="pin" size={20} /> Co-Founder · Business Development
          </Eyebrow>
          <h3 id="exp-modal-title" className="mt-4 font-display text-[3.2rem] md:text-7xl">
            {f.title}
          </h3>
          <p className="mt-2 font-display text-2xl font-semibold">{f.tagline}</p>
          <p className="mt-3 max-w-2xl">{f.description}</p>
        </div>
        <div className="mx-auto hidden w-36 lg:block">
          <Mascot pose="holdingPin" />
        </div>
      </div>

      <div className="clay clay--card tone-white mx-auto mt-8 max-w-3xl p-3 md:p-6">
        <div ref={map} className="relative aspect-[10/7] w-full">
          <svg viewBox="0 0 100 70" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id="fixo-land" cx="35%" cy="25%" r="80%">
                <stop offset="0" stopColor="#F4FFF9" />
                <stop offset=".6" stopColor="#DDF3E8" />
                <stop offset="1" stopColor="#B4DECA" />
              </radialGradient>
              <mask id="fixo-mask">
                <path data-trail-mask d={trail} pathLength={1} strokeDasharray="1 1" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
              </mask>
            </defs>
            <path d="M6 30C4 14 22 6 40 9s30-4 44 4 14 22 10 34-16 20-34 18-26 4-40-4S8 46 6 30z" fill="url(#fixo-land)" />
            <path d="M10 52q18-10 34-4t28-2 22-8" stroke="#BFD6F5" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9" />
            <path d="M10 52q18-10 34-4t28-2 22-8" stroke="#fff" strokeWidth=".8" fill="none" strokeLinecap="round" opacity=".8" transform="translate(-.3 -.6)" />
            <ellipse cx="30" cy="20" rx="9" ry="4" fill="#fff" opacity=".5" />
            <circle cx="56" cy="28" r="3" fill="#BFE5D3" />
            <circle cx="74" cy="22" r="2" fill="#BFE5D3" />
            <path d={trail} stroke="#F28B6B" strokeWidth="1.8" strokeDasharray="0.1 3.4" strokeLinecap="round" fill="none" mask="url(#fixo-mask)" />
          </svg>
          {f.cities.map((c, i) => (
            <div key={c.name} className="absolute flex -translate-x-1/2 -translate-y-full flex-col items-center" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
              <div data-pin className="relative">
                <div className={`idle-bob idle-d${i + 1}`}>
                  <ClayIcon name="pin" size={44} className="md:h-14 md:w-14" />
                </div>
              </div>
              <span data-pin-label className="clay clay--pill tone-cream absolute top-full mt-1 whitespace-nowrap px-3 py-1 font-display text-sm font-bold md:text-base">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 md:gap-5">
        {f.stats.map((s) => (
          <div key={s.label} data-jelly className="clay clay--tile tone-white flex flex-col items-center p-3 text-center md:p-5">
            <Counter immediate value={s.value} suffix={s.suffix} className="text-[2rem] leading-none text-cocoa md:text-5xl" />
            <span className="mt-1 text-[13px] font-semibold leading-snug md:text-base">{s.label}</span>
          </div>
        ))}
      </div>

      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {f.bullets.map((b) => (
          <li key={b.text} data-jelly className="clay clay--tile tone-cream flex items-start gap-4 p-5">
            <span className="clay clay--blob tone-mint flex h-14 w-14 shrink-0 items-center justify-center">
              <ClayIcon name={b.icon} size={36} />
            </span>
            <span className="pt-1 font-semibold">{b.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────────────────── EDITRAA ───────────────────────── */

type Format = (typeof site.editraa.formats)[number];
const ratioClass: Record<string, string> = { "9:16": "aspect-[9/16]", "4:5": "aspect-[4/5]", "16:9": "aspect-[16/9]" };

function FormatCard({ f }: { f: Format }) {
  const [playing, setPlaying] = useState(false);
  const [round, setRound] = useState(0);
  const reduced = qualityStore.get().reduced;
  return (
    <motion.figure
      className="clay clay--card tone-white flex h-full flex-col p-3"
      animate={playing && !reduced ? { rotate: [0, -3, 3, -2, 1, 0], scale: [1, 1.04, 0.98, 1.02, 1] } : { rotate: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      data-playing={playing ? "true" : "false"}
    >
      <div className="clay clay--groove tone-lavender relative flex h-[300px] items-center justify-center overflow-hidden rounded-[30px] p-3">
        <div className="absolute left-1/2 top-2 z-10 h-2 w-14 -translate-x-1/2 rounded-full bg-cocoa/20" aria-hidden="true" />
        <div className={cn("pattern-move relative w-full overflow-hidden rounded-[22px]", `pattern-${f.pattern}`, ratioClass[f.ratio], f.ratio === "9:16" && "h-full w-auto")}>
          <button
            type="button"
            onClick={() => {
              setPlaying((p) => !p);
              setRound((r) => r + 1);
            }}
            aria-pressed={playing}
            aria-label={`${playing ? "Pause" : "Play"} ${f.title} preview`}
            className="clay clay--button tone-coral absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              {playing ? (
                <path d="M8 6v12M16 6v12" stroke="#4A3426" strokeWidth="3.6" strokeLinecap="round" />
              ) : (
                <path d="M9 6.5v11l9-5.5z" fill="#4A3426" stroke="#4A3426" strokeWidth="2" strokeLinejoin="round" />
              )}
            </svg>
          </button>
          <div className="absolute inset-x-3 bottom-3 h-2.5 overflow-hidden rounded-full bg-white/60" aria-hidden="true">
            <motion.div
              key={round}
              className="h-full origin-left rounded-full bg-coral"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: playing ? 1 : 0 }}
              transition={{ duration: playing ? 6 : 0.3, ease: "linear" }}
              onAnimationComplete={() => playing && setPlaying(false)}
            />
          </div>
        </div>
      </div>
      <figcaption className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
        <span className="font-display text-lg font-bold">{f.title}</span>
        <span className="clay clay--pill tone-cream px-2.5 py-0.5 text-xs font-bold">{f.ratio}</span>
      </figcaption>
    </motion.figure>
  );
}

/** Editraa popup content: dreamy lavender clay with services, engagements, links and format cards. */
export function EditraaDetail() {
  const e = site.editraa;
  return (
    <div data-inview="true" className="px-5 pb-6 pt-10 sm:px-8 md:px-12 md:pt-12">
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
        <div>
          <Eyebrow tone="white">
            <ClayIcon name="clapper" size={20} /> Founder
          </Eyebrow>
          <h3 id="exp-modal-title" className="mt-4 font-display font-bold" style={{ fontSize: "clamp(3.2rem, 12vw, 6.5rem)" }}>
            <ClayLetters words={[e.title]} colors={["#6E52BE", "#3E6DB0", "#4A3426", "#6E52BE", "#3E6DB0", "#4A3426", "#6E52BE"]} />
          </h3>
          <p className="mt-1 font-display text-2xl font-semibold">{e.tagline}</p>
          <p className="mt-3 max-w-2xl">{e.description}</p>
          <ul className="mt-5 flex flex-wrap gap-3" aria-label="Services">
            {e.services.map((s, i) => (
              <li key={s} data-jelly className={cn("clay clay--pill px-4 py-2 font-display font-semibold", ["tone-pink", "tone-butter", "tone-sky", "tone-mint"][i % 4])}>
                {s}
              </li>
            ))}
          </ul>
          <ul className="mt-3 flex flex-wrap gap-3" aria-label="Ways to work together">
            {e.engagements.map((s) => (
              <li key={s} className="clay clay--pill tone-white flex items-center gap-2 px-4 py-2 font-semibold">
                <span aria-hidden="true">✿</span> {s}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href={e.website.url} target="_blank" rel="noopener noreferrer" className="clay clay--button tone-coral inline-flex min-h-12 items-center gap-2 px-6 py-3 font-display text-lg font-bold">
              Visit {e.website.label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href={e.instagram.url} target="_blank" rel="noopener noreferrer" className="clay clay--button tone-white inline-flex min-h-12 items-center gap-2 px-6 py-3 font-display text-lg font-bold">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="6" fill="none" stroke="#C2476A" strokeWidth="2.6" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="#C2476A" strokeWidth="2.6" />
                <circle cx="17.2" cy="6.8" r="1.4" fill="#C2476A" />
              </svg>
              {e.instagram.label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="mx-auto w-40 md:w-52">
          <Mascot pose="holdingClapper" />
        </div>
      </div>

      <p className="mt-10 text-center font-semibold text-cocoa-soft">{e.formatsNote}</p>
      <div className="clay-scroll -mx-5 mt-3 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
        {e.formats.map((f) => (
          <div key={f.title} className="w-[220px] shrink-0 snap-center sm:w-auto">
            <FormatCard f={f} />
          </div>
        ))}
      </div>
    </div>
  );
}
