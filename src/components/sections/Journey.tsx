"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ScrollTrigger } from "@/lib/gsap";
import { qualityStore } from "@/lib/tier";
import { useMedia } from "@/hooks/useMedia";
import { site } from "@/content/site";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ClayIcon } from "@/components/clay/icons";
import { cn } from "@/lib/cn";

const PATH_DESKTOP =
  "M50 0C50 50 18 70 18 140S82 250 82 330S18 450 18 530S82 650 82 730S30 860 50 1000";
const PATH_MOBILE = "M7 0C7 60 13 90 13 160S3 270 3 340S13 460 13 540S3 660 3 740S9 880 7 1000";

type Role = (typeof site.journey.roles)[number];

function RoleCard({ r, i }: { r: Role; i: number }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const left = i % 2 === 0;
  return (
    <li data-pop className={cn("relative pl-10 md:w-[44%] md:pl-0", left ? "md:mr-auto" : "md:ml-auto")}>
      <motion.div
        className={cn("clay clay--card p-4 md:p-7", `tone-${r.tone}`)}
        initial={false}
        animate={open ? { scaleX: [1, 1.04, 0.98, 1], scaleY: [1, 0.95, 1.03, 1] } : { scaleX: [1, 0.98, 1.01, 1], scaleY: [1, 1.03, 0.99, 1] }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        data-cursor="star"
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center gap-3 rounded-[28px] text-left md:gap-4"
        >
          <span className="clay clay--blob tone-white flex h-12 w-12 shrink-0 items-center justify-center md:h-16 md:w-16">
            <ClayIcon name={r.icon} size={42} className="h-8 w-8 md:h-[42px] md:w-[42px]" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="break-all font-display text-xl font-bold leading-tight sm:break-normal md:text-3xl">{r.org}</span>
              <span className="clay clay--pill tone-white px-2.5 py-0.5 font-display text-xs font-bold">
                {r.current ? "Now" : "Previously"}
              </span>
            </span>
            <span className="mt-1 block text-[15px] font-semibold leading-snug text-cocoa-soft md:text-base">{r.role}</span>
            {r.period && <span className="block text-sm text-cocoa-soft">{r.period}</span>}
          </span>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 14 }}
            className="clay clay--pill tone-white flex h-9 w-9 shrink-0 items-center justify-center font-display text-xl font-bold md:h-11 md:w-11 md:text-2xl"
          >
            +
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="overflow-hidden"
              onAnimationComplete={() => ScrollTrigger.refresh()}
            >
              <ul className="mt-4 space-y-2 pl-1">
                {r.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-3 w-3 shrink-0 rounded-full bg-white" style={{ boxShadow: "1px 2px 3px rgba(190,120,90,.35)" }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </li>
  );
}

/** Winding clay rope with a ball that rides it as you scroll. */
export function Journey() {
  const j = site.journey;
  const desktop = useMedia("(min-width: 768px)", false);
  const d = desktop ? PATH_DESKTOP : PATH_MOBILE;
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const clip = useRef<SVGRectElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  const clipId = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const el = box.current;
    const p = path.current;
    const c = clip.current;
    const b = ball.current;
    if (!el || !p || !c || !b) return;
    const len = p.getTotalLength();
    const place = (prog: number) => {
      const pt = p.getPointAtLength(prog * len);
      const w = el.clientWidth;
      const h = el.clientHeight;
      b.style.transform = `translate3d(${(pt.x / 100) * w - 14}px, ${(pt.y / 1000) * h - 14}px, 0)`;
      const inner = b.firstElementChild as HTMLElement | null;
      if (inner) inner.style.transform = `rotate(${prog * len * 2.4}deg)`;
      c.setAttribute("height", String(pt.y));
    };
    const q = qualityStore.get();
    if (q.reduced || q.tier === "low") {
      place(1);
      return;
    }
    place(0);
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 65%",
      end: "bottom 65%",
      scrub: q.tier === "high" ? 0.6 : true,
      onUpdate: (self) => place(self.progress),
    });
    return () => st.kill();
  }, [d]);

  return (
    <Section id="journey" labelledBy="journey-title">
      <div className="mx-auto max-w-6xl" data-pop-group>
        <div className="text-center">
          <Eyebrow tone="butter">
            <ClayIcon name="path" size={20} /> Journey
          </Eyebrow>
          <h2 id="journey-title" data-split className="mt-4 text-[2.4rem] md:text-6xl">
            {j.title}
          </h2>
          <p data-pop className="mt-3 text-cocoa-soft">
            {j.intro}
          </p>
        </div>

        <div ref={box} className="relative mt-12">
          <svg aria-hidden="true" viewBox="0 0 100 1000" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <clipPath id={`c${clipId}`}>
                <rect ref={clip} x="-10" y="0" width="120" height="0" />
              </clipPath>
            </defs>
            <path d={d} fill="none" stroke="rgba(190,120,90,.18)" strokeWidth="18" strokeLinecap="round" vectorEffect="non-scaling-stroke" transform="translate(0.6 4)" />
            <path d={d} fill="none" stroke="#FFE7D9" strokeWidth="16" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <g clipPath={`url(#c${clipId})`}>
              <path ref={path} d={d} fill="none" stroke="#FFE49E" strokeWidth="16" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path d={d} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" vectorEffect="non-scaling-stroke" transform="translate(-0.3 -3)" />
            </g>
          </svg>
          <div ref={ball} className="pointer-events-none absolute left-0 top-0 z-10 h-7 w-7" aria-hidden="true">
            <div
              className="h-full w-full rounded-full"
              style={{
                background: "radial-gradient(circle at 32% 28%, #fff 0%, #FFB79A 35%, #E0785A 100%)",
                boxShadow: "inset 3px 3px 6px rgba(255,255,255,.8), inset -4px -5px 8px rgba(150,80,50,.22), 3px 6px 10px rgba(190,120,90,.35)",
              }}
            >
              <span className="absolute left-[6px] top-[5px] h-2 w-2 rounded-full bg-white/90" />
            </div>
          </div>
          <ol className="relative flex flex-col gap-10 py-4 md:gap-4">
            {j.roles.map((r, i) => (
              <RoleCard key={r.org} r={r} i={i} />
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
