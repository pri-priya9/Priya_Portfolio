"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { qualityStore } from "@/lib/tier";
import { site } from "@/content/site";
import { Eyebrow } from "@/components/ui/Section";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { FixoLinks } from "@/components/ui/FixoLinks";
import { EditraaLinks } from "@/components/ui/EditraaLinks";
import projectImages from "@/content/project-images.json";
import { ClayIcon } from "@/components/clay/icons";
import { ClayLetters } from "@/components/clay/ClayLetters";
import { Mascot } from "@/components/mascot/Mascot";
import { cn } from "@/lib/cn";

/* ───────────────────────── FIXO ───────────────────────── */

/** A concise venture overview, with Priya's business role and official FIXO channels. */
export function FixoDetail() {
  const f = site.fixo;
  const preview = projectImages.fixo[0];
  return (
    <div data-inview="true" className="px-5 pb-6 pt-14 sm:px-8 md:px-10">
      <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="min-w-0">
          <Eyebrow tone="white"><ClayIcon name="handshake" size={20} /> Co-Founder &middot; Current</Eyebrow>
          <h3 id="exp-modal-title" className="mt-4 font-display text-5xl font-bold sm:text-6xl">{f.title}</h3>
          <p className="mt-2 font-display text-xl font-semibold sm:text-2xl">{f.tagline}</p>
          <p className="mt-3 text-cocoa-soft">{f.description}</p>
          <ul aria-label="Service areas" className="mt-4 flex flex-wrap gap-2">
            {f.cities.map(city => <li key={city} className="clay clay--pill tone-white inline-flex items-center gap-1.5 px-3 py-1 text-sm font-semibold"><ClayIcon name="pin" size={17} />{city}</li>)}
          </ul>
          <div className="mt-5"><FixoLinks /></div>
        </div>
        <figure className="clay clay--tile tone-white min-w-0 p-3">
          <div className="relative overflow-hidden rounded-2xl bg-[#f8f5f0]">
            <PortfolioImage src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} sizes="(max-width: 1024px) 90vw, 540px" quality={85} className="h-auto w-full object-contain" />
          </div>
          <figcaption className="px-1 pb-1 pt-3 text-sm font-semibold text-cocoa-soft">FIXO platform &middot; Concept preview</figcaption>
        </figure>
      </div>

      <section aria-labelledby="fixo-role-title" className="clay clay--tile tone-white mt-6 p-5 sm:p-6">
        <p className="text-sm font-bold uppercase tracking-wide text-cocoa-soft">My contribution</p>
        <h4 id="fixo-role-title" className="mt-1 font-display text-2xl font-bold">Business Operations & Development</h4>
        <p className="mt-2 max-w-4xl text-cocoa-soft">{f.role}</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {f.responsibilities.map(responsibility => (
            <li key={responsibility.title} className="flex items-start gap-3 rounded-2xl bg-[#f3f8f2] p-4">
              <span className="clay clay--blob tone-mint flex h-11 w-11 shrink-0 items-center justify-center"><ClayIcon name={responsibility.icon} size={27} /></span>
              <div className="min-w-0">
                <h5 className="font-display text-lg font-bold leading-snug">{responsibility.title}</h5>
                <p className="mt-1 text-base text-cocoa-soft">{responsibility.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="fixo-service-title" className="mt-6 grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <div className="clay clay--tile tone-cream p-5 sm:p-6">
          <h4 id="fixo-service-title" className="font-display text-xl font-bold">Making everyday home help simpler</h4>
          <p className="mt-2 text-cocoa-soft">{f.booking}</p>
          <ul aria-label="Example home services" className="mt-4 flex flex-wrap gap-2">
            {f.services.map(service => <li key={service} className="rounded-full bg-white/75 px-3 py-1.5 text-sm font-semibold">{service}</li>)}
          </ul>
        </div>
        <div className="clay clay--tile tone-sky flex flex-col justify-center p-5 sm:p-6">
          <ClayIcon name="phone" size={32} />
          <h4 className="mt-3 font-display text-xl font-bold">Building the next chapter</h4>
          <p className="mt-2 text-cocoa-soft">{f.appStatus}</p>
          <p className="mt-2 text-sm font-semibold">Bookings are currently available through WhatsApp.</p>
        </div>
      </section>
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
          <div className="mt-6"><EditraaLinks /></div>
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
