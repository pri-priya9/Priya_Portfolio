"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { motion } from "motion/react";
import Link from "next/link";
import { site, type ProjectItem } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { ClayIcon } from "@/components/clay/icons";
import { useQualityTier } from "@/hooks/useQuality";
import { useMedia } from "@/hooks/useMedia";
import { toneHex, tint } from "@/lib/color";
import { play } from "@/lib/sound";
import { cn } from "@/lib/cn";

const spring = { type: "spring", stiffness: 340, damping: 30 } as const;

function youTubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
}

/* ───────────── Card screen ───────────── */

function PlaceholderScreen({ p }: { p: ProjectItem }) {
  const c = toneHex[p.tone];
  const isVideo = p.category.toLowerCase().includes("video");
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: `radial-gradient(120% 120% at 20% 10%, ${tint(c, 0.55)} 0%, ${c} 55%, ${tint(c, -0.15)} 100%)` }}
    >
      {/* skeleton website blocks */}
      <div className="absolute inset-[8%] flex flex-col gap-[6%]">
        <div className="flex items-center gap-[4%]">
          <span className="h-[14%] min-h-3 w-[18%] rounded-full bg-white/70" />
          <span className="ml-auto h-[10%] min-h-2 w-[10%] rounded-full bg-white/50" />
          <span className="h-[10%] min-h-2 w-[10%] rounded-full bg-white/50" />
        </div>
        <div className="flex flex-1 gap-[5%]">
          <div className="flex flex-1 flex-col justify-center gap-[10%]">
            <span className="h-[16%] w-[85%] rounded-full bg-white/80" />
            <span className="h-[9%] w-[65%] rounded-full bg-white/60" />
            <span className="h-[9%] w-[50%] rounded-full bg-white/60" />
            <span className="mt-[4%] h-[16%] w-[36%] rounded-full" style={{ background: "#F28B6B", boxShadow: "inset 2px 2px 4px rgba(255,255,255,.6)" }} />
          </div>
          <div className="relative flex flex-1 items-center justify-center">
            <span className="absolute inset-[10%] rounded-[30%] bg-white/55" style={{ boxShadow: "inset 4px 4px 10px rgba(255,255,255,.9), 6px 10px 18px rgba(190,120,90,.2)" }} />
            <span className="relative">
              <ClayIcon name={isVideo ? "clapper" : "laptop"} size={56} />
            </span>
          </div>
        </div>
      </div>
      {isVideo && (
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 shadow-lg">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M9 6.5v11l9-5.5z" fill="#4A3426" stroke="#4A3426" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </div>
  );
}

function Screen({ p, active, inView }: { p: ProjectItem; active: boolean; inView: boolean }) {
  // Request nearby previews once, then retain them through scrolling and carousel transitions.
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  useEffect(() => { if (inView) setHasBeenVisible(true); }, [inView]);
  if (!inView && !hasBeenVisible) return <div className="absolute inset-0 bg-cream" aria-hidden="true" />;
  const yt = p.video ? youTubeId(p.video) : null;
  const mp4 = p.video && !yt ? p.video : "";
  return (
    <div className="absolute inset-0 overflow-hidden bg-cream">
      {p.thumbnail ? (
        <PortfolioImage src={p.thumbnail} alt={`${p.title} interface concept preview`} fill quality={85} sizes="(max-width: 639px) 84vw, (max-width: 1107px) 56vw, 620px" className="object-contain" />
      ) : yt ? (
        <PortfolioImage src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt="" fill sizes="600px" className="object-cover" />
      ) : (
        <PlaceholderScreen p={p} />
      )}
      {mp4 && active && inView && (
        <video className="absolute inset-0 h-full w-full object-cover" src={mp4} muted loop autoPlay playsInline preload="metadata" aria-hidden="true" />
      )}
    </div>
  );
}

/* Project carousel */

export function Projects({ items: all }: { items: ProjectItem[] }) {
  const q = useQualityTier();
  const small = useMedia("(max-width: 639px)", false);
  const categories = useMemo(() => [site.projects.allLabel, ...Array.from(new Set(all.map((p) => p.category)))], [all]);
  const [filter, setFilter] = useState<string>(site.projects.allLabel);
  const list = useMemo(() => (filter === site.projects.allLabel ? all : all.filter((p) => p.category === filter)), [all, filter]);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, y: 0, down: false, moved: false, id: -1 });
  const still = q.reduced || q.tier === "low";

  const go = useCallback(
    (dir: number) => {
      if (list.length < 2) return;
      setActive((a) => (a + dir + list.length) % list.length);
      play("pop");
    },
    [list.length],
  );

  // in view (pauses autoplay + video previews off-screen)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let visible = false;
    const update = () => setInView(visible && !document.hidden);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { rootMargin: "50px 0px" });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);

  // gentle autoplay
  useEffect(() => {
    if (still || !inView || hover || focused || list.length < 2) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % list.length), 2000);
    return () => window.clearInterval(id);
  }, [still, inView, hover, focused, list.length]);

  // swipe / drag
  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, down: true, moved: false, id: e.pointerId };
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state.down || state.id !== e.pointerId) return;
    const dx = Math.abs(e.clientX - state.x);
    if (dx > 8 && dx > Math.abs(e.clientY - state.y) * 1.2) {
      state.moved = true;
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
    }
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    if (!drag.current.down || drag.current.id !== e.pointerId) return;
    drag.current.down = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    const dx = e.clientX - drag.current.x;
    if (!cancelled && drag.current.moved && Math.abs(dx) > 45) {
      go(dx < 0 ? 1 : -1);
    }
  };

  const cardW = small ? "min(84vw, 340px)" : "min(56vw, 620px)";
  const spacing = small ? 62 : 58; // % of card width between neighbours

  return (
    <Section id="projects" labelledBy="projects-title" className="overflow-x-clip">
      {/* soft background blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="idle-float absolute -left-24 top-24 h-72 w-72 rounded-full opacity-50 blur-3xl" style={{ background: "#FFD6C2" }} />
        <div className="idle-float idle-d2 absolute -right-24 bottom-24 h-80 w-80 rounded-full opacity-50 blur-3xl" style={{ background: "#D3C2F2" }} />
      </div>

      <div className="mx-auto max-w-7xl" data-pop-group>
        <div className="text-center">
          <h2 id="projects-title" data-split className="text-[2.6rem] md:text-6xl">
            {site.projects.titleStart} <span className="text-[#3E6DB0]">{site.projects.titleHighlight}</span>
          </h2>
          <span
            data-pop
            aria-hidden="true"
            className="mx-auto mt-4 block h-3 w-24 rounded-full"
            style={{ background: "linear-gradient(180deg,#e3eefc,#BFD6F5 50%,#8fb2e6)", boxShadow: "2px 3px 6px rgba(62,109,176,.3), inset 1px 1px 2px rgba(255,255,255,.9)" }}
          />
          <p data-pop className="mx-auto mt-4 max-w-xl text-cocoa-soft">
            {site.projects.intro}
          </p>
        </div>

        {/* filters */}
        <div data-pop className="mt-8 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={filter === c}
              onClick={() => {
                setFilter(c);
                setActive(0);
              }}
              className={cn("clay clay--button min-h-11 px-5 py-2 font-display font-bold", filter === c ? "tone-coral" : "tone-white")}
            >
              {c}
            </button>
          ))}
        </div>

        {/* 3D carousel */}
        <div
          ref={stage}
          data-pop
          data-cursor="drag"
          className="relative mx-auto mt-10 touch-pan-y select-none"
          style={{ perspective: "1600px", height: small ? "300px" : "clamp(360px, 40vw, 470px)" } as CSSProperties}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={event => onUp(event)}
          onPointerCancel={event => onUp(event, true)}
          onClickCapture={event => { if (drag.current.moved && event.detail > 0) { event.preventDefault(); event.stopPropagation(); } }}
          onPointerLeave={() => setHover(false)}
          onPointerEnter={() => setHover(true)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects"
        >
          <div className="absolute inset-0" style={{ transformStyle: "preserve-3d", pointerEvents: "none" }}>
            {list.map((p, i) => {
              let d = i - active;
              if (d > list.length / 2) d -= list.length;
              if (d < -list.length / 2) d += list.length;
              const ad = Math.abs(d);
              const isActive = d === 0;
              return (
                <motion.div
                  key={`${filter}-${p.title}`}
                  className="absolute left-1/2 top-0"
                  style={{ width: cardW, marginLeft: `calc(${cardW} / -2)`, transformStyle: "preserve-3d", zIndex: 50 - ad, pointerEvents: ad > 2 ? "none" : "auto" }}
                  initial={false}
                  animate={{
                    x: `${d * spacing}%`,
                    z: -ad * 200,
                    rotateY: Math.max(-55, Math.min(55, -d * 32)),
                    scale: 1 - Math.min(ad, 3) * 0.06,
                    opacity: ad > 2 ? 0 : 1 - ad * 0.22,
                  }}
                  transition={still ? { duration: 0 } : spring}
                  aria-hidden={!isActive}
                >
                  <div>
                    <div
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <article
                        aria-label={p.title}
                        data-button-pop="off"
                        data-project-card={p.id}
                        data-active={isActive}
                        className={cn("clay clay--card block w-full p-2.5 text-left md:p-3", `tone-${p.tone}`)}
                        style={{ ["--r" as string]: "30px" }}
                      >
                        {/* browser bar */}
                        <span className="flex items-center gap-1.5 px-2 pb-2 pt-1">
                          <span className="h-3 w-3 rounded-full bg-[#F28B6B]" />
                          <span className="h-3 w-3 rounded-full bg-[#FFE49E]" />
                          <span className="h-3 w-3 rounded-full bg-[#6FB597]" />
                          <span className="ml-3 h-5 flex-1 rounded-full bg-white/60" />
                        </span>
                        <div className="relative block aspect-[16/10] overflow-hidden rounded-[22px]" style={{ boxShadow: "inset 0 0 0 2px rgba(255,255,255,.6)" }}>
                          <Screen p={p} active={isActive} inView={inView && ad <= 1} />
                          {!isActive && <button type="button" tabIndex={-1} onClick={() => setActive(i)} aria-label={`Show ${p.title}`} className="absolute inset-0 z-10 h-full w-full cursor-pointer" />}
                        </div>
                        <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
                          <h3 className="min-w-0 font-display text-base font-bold leading-tight sm:text-lg md:text-xl">{p.title}</h3>
                          <Link href={`/projects/${p.id}`} prefetch={false} tabIndex={isActive ? 0 : -1} aria-label={`View details: ${p.title}`} className="clay clay--button tone-coral inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap px-3 py-2 font-display text-sm font-semibold">View Details</Link>
                        </div>
                      </article>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          {/* floor shadow */}
          <div aria-hidden="true" className="absolute -bottom-6 left-1/2 h-10 w-[60%] -translate-x-1/2 rounded-[50%]" style={{ background: "radial-gradient(closest-side, rgba(190,120,90,.28), transparent)" }} />
        </div>

        {/* controls */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <button type="button" onClick={() => go(-1)} aria-label="Previous project" className="clay clay--button tone-white flex h-12 w-12 items-center justify-center">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 6l-6 6 6 6" stroke="#4A3426" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose project">
            {list.map((p, i) => (
              <button
                key={p.title}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Project ${i + 1}: ${p.title}`}
                onClick={() => setActive(i)}
                className="flex h-11 items-center justify-center px-0.5"
              >
                <motion.span
                  className="block h-3.5 rounded-full"
                  animate={{ width: i === active ? 34 : 14, backgroundColor: i === active ? "#F28B6B" : "#FFD6C2" }}
                  transition={spring}
                  style={{ boxShadow: "inset 1px 1px 2px rgba(255,255,255,.8), 1px 2px 3px rgba(190,120,90,.3)" }}
                />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label="Next project" className="clay clay--button tone-white flex h-12 w-12 items-center justify-center">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="#4A3426" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
    </Section>
  );
}
