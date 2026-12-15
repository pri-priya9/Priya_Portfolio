"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "@/lib/gsap";
import { bus } from "@/lib/bus";
import { useQualityTier } from "@/hooks/useQuality";
import { site } from "@/content/site";
import { ClayLetters } from "@/components/clay/ClayLetters";
import { HeroPortrait } from "@/components/sections/HeroPortrait";
import { Section } from "@/components/ui/Section";

const ResumeViewer = dynamic(() => import("@/components/ui/ResumeViewer"), { ssr: false });

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M12 4v10m0 0l-4-4m4 4l4-4" stroke="#4A3426" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" stroke="#4A3426" strokeWidth="2.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const closeResume = useCallback(() => setResumeOpen(false), []);
  const q = useQualityTier();
  const root = useRef<HTMLDivElement>(null);
  const h = site.hero;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!q.ready || q.reduced || q.tier === "low") return;
    const letters = el.querySelectorAll("[data-clay-letter]");
    const entrance = document.documentElement.dataset.intro !== "skip";
    const ctx = gsap.context(() => {
      if (entrance) gsap.set(letters, { y: -220, opacity: 0, scaleY: 1.3 });
    }, el);
    const off = bus.afterIntro(() => {
      ctx.add(() => {
        if (!entrance) return;
        gsap
          .timeline()
          .to(letters, { y: 0, opacity: 1, duration: 0.75, ease: "bounce.out", stagger: 0.06 })
          .to(letters, { scaleY: 0.82, scaleX: 1.15, duration: 0.1, stagger: 0.06, ease: "power2.out" }, 0.45)
          .to(letters, { scaleY: 1, scaleX: 1, duration: 0.7, stagger: 0.06, ease: "elastic.out(1, 0.4)" }, 0.6);
      });
    });

    return () => {
      off();
      ctx.revert();
    };
  }, [q.ready, q.reduced, q.tier, q.finePointer]);

  return (
    <><Section id="home" labelledBy="hero-title" className="overflow-x-clip pb-8 pt-24 sm:pb-10 md:pb-10 md:pt-28 lg:pb-12 lg:pl-8 lg:pr-12 lg:pt-40 xl:pl-10">
      <div ref={root} data-pop-group className="mx-auto grid max-w-7xl items-center gap-10 lg:max-w-[1800px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
        <div className="text-center lg:self-start lg:text-left">
          <h1
            id="hero-title"
            className="font-display font-bold leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(3.434rem, 15.15vw, 10.1rem)" }}
          >
            <ClayLetters words={["Hi,", "I'm"]} className="block lg:text-[0.82em]" />
            <ClayLetters words={["Priya!"]} offset={5} className="block" />
          </h1>
          <p data-pop className="mx-auto mt-7 max-w-2xl text-balance font-display text-[clamp(1.45rem,3vw,2.25rem)] font-semibold leading-[1.5] lg:mx-0">
            {h.rolePrefix}{" "}
            <span className="relative inline-block whitespace-nowrap text-[#3E6DB0]">
              {h.role}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 right-0 h-2 rounded-full"
                style={{ background: "linear-gradient(180deg,#e3eefc,#BFD6F5 55%,#8fb2e6)", boxShadow: "1px 2px 4px rgba(62,109,176,.3)" }}
              />
            </span>
            {" "}<span className="text-cocoa-soft">&amp;</span>{" "}
            <span className="relative inline-block text-[#6E52BE]">
              {h.secondaryRole}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 right-0 h-2 rounded-full"
                style={{ background: "linear-gradient(180deg,#f0e8fc,#D3C2F2 55%,#ac96dc)", boxShadow: "1px 2px 4px rgba(110,82,190,.25)" }}
              />
            </span>
          </p>
          <p data-pop className="mx-auto mt-6 max-w-2xl text-pretty text-[17px] leading-[1.85] text-cocoa-soft sm:text-lg lg:mx-0">
            {h.description}
          </p>
          <div data-pop data-hero-actions data-paused={resumeOpen} className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <span className="hero-cta-float">
              <a
                href="#contact"
                className="clay clay--button tone-coral inline-flex min-h-12 items-center justify-center gap-2 px-7 py-3 font-display text-lg font-bold"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" className="shrink-0" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2.2" />
                  <path d="m4 7 6.7 5a2.2 2.2 0 0 0 2.6 0L20 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg> {h.contactCta}
              </a>
            </span>
            <span className="hero-cta-float">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={resumeOpen}
                className="clay clay--button tone-lavender inline-flex min-h-12 items-center justify-center gap-2 px-7 py-3 font-display text-lg font-bold"
              >
                <DownloadIcon /> {h.resumeCta}
              </button>
            </span>
          </div>
        </div>

        <div data-pop className="relative mx-auto -mt-6 min-w-0 w-full max-w-[480px] -translate-y-[4%] scale-[0.9801] sm:max-w-[540px] lg:-left-4 lg:-mt-4 lg:mr-0 lg:max-w-[720px] lg:self-start">
          <HeroPortrait paused={resumeOpen} />
        </div>
      </div>
    </Section>{resumeOpen && <ResumeViewer src={h.resumeEmbedUrl} onClose={closeResume} />}</>
  );
}
