"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { bus } from "@/lib/bus";
import { pointer } from "@/lib/pointer";
import { qualityStore } from "@/lib/tier";
import { site, type IconName } from "@/content/site";
import { Counter } from "@/components/ui/Counter";
import { toast } from "@/lib/toast";
import { ClayLetters } from "@/components/clay/ClayLetters";
import { ClayIcon } from "@/components/clay/icons";
import { HeroPortrait } from "@/components/sections/HeroPortrait";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

const stickers: { icon: IconName; cls: string; depth: number; size: number }[] = [
  { icon: "heart", cls: "left-[2%] top-[6%]", depth: 1.4, size: 52 },
  { icon: "star", cls: "right-[4%] top-[0%]", depth: 1, size: 60 },
  { icon: "envelope", cls: "left-[0%] bottom-[34%]", depth: 0.7, size: 50 },
  { icon: "bulb", cls: "right-[0%] bottom-[38%]", depth: 1.2, size: 50 },
  { icon: "plant", cls: "left-[40%] -top-[6%]", depth: 0.5, size: 44 },
];

const h_resume: string = site.hero.resumeUrl;

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M12 4v10m0 0l-4-4m4 4l4-4" stroke="#4A3426" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" stroke="#4A3426" strokeWidth="2.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Hero() {
  const resumeReady = !h_resume.startsWith("TODO_");
  const root = useRef<HTMLDivElement>(null);
  const h = site.hero;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = qualityStore.get();
    if (q.reduced || q.tier === "low") return;
    const letters = el.querySelectorAll("[data-clay-letter]");
    const ctx = gsap.context(() => {
      gsap.set(letters, { y: -220, opacity: 0, scaleY: 1.3 });
    }, el);
    const off = bus.afterIntro(() => {
      ctx.add(() => {
        gsap
          .timeline()
          .to(letters, { y: 0, opacity: 1, duration: 0.75, ease: "bounce.out", stagger: 0.06 })
          .to(letters, { scaleY: 0.82, scaleX: 1.15, duration: 0.1, stagger: 0.06, ease: "power2.out" }, 0.45)
          .to(letters, { scaleY: 1, scaleX: 1, duration: 0.7, stagger: 0.06, ease: "elastic.out(1, 0.4)" }, 0.6);
      });
    });

    // sticker parallax: pointer on desktop, device tilt on phones
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const movers = items.map((it) => ({
      d: Number(it.dataset.depth ?? 1),
      x: gsap.quickTo(it, "x", { duration: 0.8, ease: "power3.out" }),
      y: gsap.quickTo(it, "y", { duration: 0.8, ease: "power3.out" }),
      r: gsap.quickTo(it, "rotate", { duration: 0.8, ease: "power3.out" }),
    }));
    let visible = true;
    const tick = () => {
      if (!visible) return;
      const fine = qualityStore.get().finePointer;
      const nx = fine ? pointer.x / window.innerWidth - 0.5 : pointer.tiltX * 0.5;
      const ny = fine ? pointer.y / window.innerHeight - 0.5 : pointer.tiltY * 0.5;
      movers.forEach((m) => {
        m.x(nx * 36 * m.d);
        m.y(ny * 28 * m.d);
        m.r(nx * 14 * m.d);
      });
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    gsap.ticker.add(tick);
    return () => {
      off();
      io.disconnect();
      gsap.ticker.remove(tick);
      ctx.revert();
    };
  }, []);

  return (
    <Section id="home" labelledBy="hero-title" className="overflow-x-clip pt-28 md:pt-32 lg:min-h-[100svh] lg:pl-8 lg:pr-12 lg:pt-36 xl:pl-10">
      <div ref={root} data-pop-group className="mx-auto grid max-w-7xl items-center gap-10 lg:max-w-[1800px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
        <div className="text-center lg:text-left">
          <h1
            id="hero-title"
            className="font-display font-bold leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(3.4rem, 15vw, 10rem)" }}
          >
            <ClayLetters words={["Hi,", "I'm"]} className="block lg:text-[0.82em]" />
            <ClayLetters words={["Priya!"]} offset={5} className="block" />
          </h1>
          <p data-pop className="mt-6 font-display text-2xl font-semibold md:text-3xl">
            {h.rolePrefix}{" "}
            <span className="relative inline-block whitespace-nowrap text-[#3E6DB0]">
              {h.role}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 right-0 h-2 rounded-full"
                style={{ background: "linear-gradient(180deg,#e3eefc,#BFD6F5 55%,#8fb2e6)", boxShadow: "1px 2px 4px rgba(62,109,176,.3)" }}
              />
            </span>
          </p>
          <p data-pop className="mx-auto mt-5 max-w-xl text-lg text-cocoa-soft md:text-xl lg:mx-0">
            {h.description}
          </p>

          <ul data-pop className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start" aria-label="What I work on">
            {h.specialties.map((sp) => (
              <li key={sp.label} data-jelly className={cn("clay clay--pill flex items-center gap-2 py-2 pl-2 pr-4 font-display text-[15px] font-semibold md:text-base", `tone-${sp.tone}`)}>
                <span className="clay clay--pill tone-white flex h-9 w-9 items-center justify-center">
                  <ClayIcon name={sp.icon} size={26} />
                </span>
                {sp.label}
              </li>
            ))}
          </ul>

          <ul data-pop className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4" aria-label="Quick stats">
            {h.stats.map((st) => (
              <li key={st.label} data-jelly className="clay clay--tile tone-white flex flex-col items-center gap-1 px-2 py-4 text-center">
                <span className={cn("clay clay--blob flex h-12 w-12 items-center justify-center", `tone-${st.tone}`)}>
                  <ClayIcon name={st.icon} size={34} />
                </span>
                <Counter value={st.value} suffix={st.suffix} className="mt-1 text-3xl leading-none" style={{ color: st.color }} />
                <span className="text-[13px] font-semibold leading-snug text-cocoa-soft md:text-sm">{st.label}</span>
              </li>
            ))}
          </ul>

          <div data-pop className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            {resumeReady ? (
              <a
                href={h.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clay clay--button tone-coral inline-flex min-h-12 items-center gap-2 px-7 py-3 font-display text-lg font-bold"
              >
                <DownloadIcon /> {h.resumeCta}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => toast(h.resumeSoon)}
                className="clay clay--button tone-coral inline-flex min-h-12 items-center gap-2 px-7 py-3 font-display text-lg font-bold"
              >
                <DownloadIcon /> {h.resumeCta}
              </button>
            )}
            <a href="#contact" className="clay clay--button tone-lavender inline-flex min-h-12 items-center gap-2 px-7 py-3 font-display text-lg font-bold">
              <ClayIcon name="handshake" size={26} /> {h.hireCta}
            </a>
          </div>
        </div>

        <div data-pop className="relative mx-auto -mt-4 w-full max-w-[480px] sm:max-w-[540px] lg:-mt-24 lg:mr-0 lg:max-w-[720px]">
          {stickers.map((s, i) => (
            <div key={s.icon} data-depth={s.depth} className={cn("absolute z-10", s.cls)}>
              <div data-jelly className={cn("idle-float", `idle-d${i % 4 + 1}`)} style={{ width: s.size, height: s.size }}>
                <ClayIcon name={s.icon} size={s.size} />
              </div>
            </div>
          ))}
          <HeroPortrait src={site.photo} alt={`${site.name}, Full Stack Developer`} />
        </div>
      </div>
    </Section>
  );
}
