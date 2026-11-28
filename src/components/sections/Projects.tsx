"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { site, type ProjectItem } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { ClayIcon } from "@/components/clay/icons";
import { useQualityTier } from "@/hooks/useQuality";
import { useMedia } from "@/hooks/useMedia";
import { toneHex, tint } from "@/lib/color";
import { getLenis } from "@/lib/scroll";
import { play } from "@/lib/sound";
import { cn } from "@/lib/cn";

const spring = { type: "spring", stiffness: 260, damping: 26 } as const;

function youTubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
}

/** Projects to show: real ones if any exist, otherwise the design placeholders. */
function useProjects(): ProjectItem[] {
  return useMemo(() => {
    const all = site.projects.items;
    const real = all.filter((p) => !p.placeholder);
    return real.length ? real : all;
  }, []);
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
            <span className="idle-bob h-[16%] w-[85%] rounded-full bg-white/80" />
            <span className="h-[9%] w-[65%] rounded-full bg-white/60" />
            <span className="h-[9%] w-[50%] rounded-full bg-white/60" />
            <span className="mt-[4%] h-[16%] w-[36%] rounded-full" style={{ background: "#F28B6B", boxShadow: "inset 2px 2px 4px rgba(255,255,255,.6)" }} />
          </div>
          <div className="relative flex flex-1 items-center justify-center">
            <span className="idle-float absolute inset-[10%] rounded-[30%] bg-white/55" style={{ boxShadow: "inset 4px 4px 10px rgba(255,255,255,.9), 6px 10px 18px rgba(190,120,90,.2)" }} />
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
      <span className="clay clay--pill tone-white absolute right-3 top-3 px-3 py-1 font-display text-xs font-bold">{site.projects.comingSoon}</span>
    </div>
  );
}

function Screen({ p, active, inView }: { p: ProjectItem; active: boolean; inView: boolean }) {
  const yt = p.video ? youTubeId(p.video) : null;
  const mp4 = p.video && !yt ? p.video : "";
  if (p.placeholder) return <PlaceholderScreen p={p} />;
  return (
    <div className="absolute inset-0 overflow-hidden bg-cream">
      {p.thumbnail ? (
        <Image src={p.thumbnail} alt="" fill unoptimized sizes="(max-width: 640px) 90vw, 600px" className="object-cover" />
      ) : yt ? (
        <Image src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt="" fill unoptimized sizes="600px" className="object-cover" />
      ) : (
        <PlaceholderScreen p={{ ...p, placeholder: false }} />
      )}
      {mp4 && active && inView && (
        <video className="absolute inset-0 h-full w-full object-cover" src={mp4} muted loop autoPlay playsInline preload="metadata" aria-hidden="true" />
      )}
    </div>
  );
}

/* ───────────── Video popup ───────────── */

function VideoModal({ p, onClose }: { p: ProjectItem; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const yt = youTubeId(p.video);
  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.activeElement as HTMLElement | null;
    box.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      prev?.focus({ preventScroll: true });
    };
  }, [onClose]);
  return (
    <motion.div
      className="fixed inset-0 z-[125] flex items-center justify-center bg-cocoa/45 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-label={`${p.title} video`}
        className="clay clay--card tone-white w-full max-w-5xl p-3 md:p-5"
        initial={{ scale: 0.6, y: 60, rotateX: 20 }}
        animate={{ scale: 1, y: 0, rotateX: 0 }}
        exit={{ scale: 0.7, y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-3 px-2">
          <p className="font-display text-xl font-bold">{p.title}</p>
          <button type="button" onClick={onClose} aria-label="Close video" className="clay clay--button tone-peach flex h-11 w-11 items-center justify-center font-display text-xl font-bold">
            ✕
          </button>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-[26px] bg-cocoa">
          {yt ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`}
              title={p.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <video className="absolute inset-0 h-full w-full" src={p.video} controls autoPlay playsInline />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ───────────── Section ───────────── */

export function Projects() {
  const q = useQualityTier();
  const small = useMedia("(max-width: 639px)", false);
  const all = useProjects();
  const categories = useMemo(() => [site.projects.allLabel, ...Array.from(new Set(all.map((p) => p.category)))], [all]);
  const [filter, setFilter] = useState<string>(site.projects.allLabel);
  const list = useMemo(() => (filter === site.projects.allLabel ? all : all.filter((p) => p.category === filter)), [all, filter]);
  const [active, setActive] = useState(0);
  const [video, setVideo] = useState<ProjectItem | null>(null);
  const closeVideo = useCallback(() => setVideo(null), []);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, down: false });
  const current = list[Math.min(active, list.length - 1)];
  const still = q.reduced || q.tier === "low";

  const go = useCallback(
    (dir: number) => {
      setActive((a) => (a + dir + list.length) % list.length);
      play("pop");
    },
    [list.length],
  );

  // in view (pauses autoplay + video previews off-screen)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "50px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // gentle autoplay
  useEffect(() => {
    if (still || !inView || hover || video || list.length < 2) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % list.length), 5000);
    return () => window.clearInterval(id);
  }, [still, inView, hover, video, list.length]);

  // swipe / drag
  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, down: true };
  };
  const onUp = (e: React.PointerEvent) => {
    if (!drag.current.down) return;
    drag.current.down = false;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
  };

  // 3D tilt on the front card (desktop)
  const onTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  };
  const resetTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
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
          onPointerUp={onUp}
          onPointerLeave={() => setHover(false)}
          onPointerEnter={() => setHover(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects"
        >
          <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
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
                  style={{ width: cardW, marginLeft: `calc(${cardW} / -2)`, transformStyle: "preserve-3d", zIndex: 50 - ad }}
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
                  <div className={cn(isActive && !still && "idle-float")}>
                    <div
                      onPointerMove={isActive ? onTilt : undefined}
                      onPointerLeave={isActive ? resetTilt : undefined}
                      className="transition-transform duration-300 ease-out"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <button
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => (isActive ? p.video && setVideo(p) : setActive(i))}
                        aria-label={isActive ? (p.video ? `Play ${p.title} video` : p.title) : `Show ${p.title}`}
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
                        <span className="relative block aspect-[16/10] overflow-hidden rounded-[22px]" style={{ boxShadow: "inset 0 0 0 2px rgba(255,255,255,.6)" }}>
                          <Screen p={p} active={isActive} inView={inView} />
                        </span>
                        <span className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
                          <span className="truncate font-display text-lg font-bold md:text-xl">{p.title}</span>
                          <span className="clay clay--pill tone-white shrink-0 px-3 py-0.5 text-xs font-bold">{p.category}</span>
                        </span>
                      </button>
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

        {/* details panel */}
        <div className="mx-auto mt-8 max-w-3xl" aria-live="polite">
          <AnimatePresence mode="wait">
            {current && (
              <motion.article
                key={`${filter}-${current.title}`}
                initial={still ? false : { opacity: 0, y: 30, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={still ? undefined : { opacity: 0, y: -20, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="clay clay--card tone-white p-6 text-center md:p-8"
              >
                <p className="font-display text-sm font-bold text-cocoa-soft">
                  {String(active + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")} · {current.category}
                </p>
                <h3 className="mt-2 text-3xl md:text-4xl">{current.title}</h3>
                <p className="mx-auto mt-3 max-w-xl text-cocoa-soft">{current.description}</p>
                {current.tags.length > 0 && (
                  <ul className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Built with">
                    {current.tags.map((t, i) => (
                      <li key={t} className={cn("clay clay--pill px-3.5 py-1 font-display text-sm font-semibold", ["tone-sky", "tone-mint", "tone-butter", "tone-lavender", "tone-pink"][i % 5])}>
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {current.placeholder ? (
                    <span className="clay clay--pill tone-butter inline-flex min-h-12 items-center gap-2 px-6 py-2.5 font-display font-bold">
                      <ClayIcon name="star" size={24} /> {site.projects.comingSoon}
                    </span>
                  ) : (
                    <>
                      {current.live && (
                        <a href={current.live} target="_blank" rel="noopener noreferrer" className="clay clay--button tone-coral inline-flex min-h-12 items-center gap-2 px-6 py-2.5 font-display font-bold">
                          <ClayIcon name="laptop" size={24} /> Live Demo<span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                      {current.code && (
                        <a href={current.code} target="_blank" rel="noopener noreferrer" className="clay clay--button tone-lavender inline-flex min-h-12 items-center gap-2 px-6 py-2.5 font-display font-bold">
                          <ClayIcon name="code" size={24} /> Source Code<span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                      {current.video && (
                        <button type="button" onClick={() => setVideo(current)} className="clay clay--button tone-mint inline-flex min-h-12 items-center gap-2 px-6 py-2.5 font-display font-bold">
                          <ClayIcon name="clapper" size={24} /> Watch Video
                        </button>
                      )}
                    </>
                  )}
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>{video && <VideoModal p={video} onClose={closeVideo} />}</AnimatePresence>
    </Section>
  );
}
