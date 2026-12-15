"use client";
import { useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useQualityTier } from "@/hooks/useQuality";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { JourneyScene } from "./JourneyScene";
import { JourneyClouds, JourneyRocket, JourneyRays } from "@/components/journey/JourneyDecor";
import { MilestoneSymbol } from "@/components/journey/MilestoneSymbol";
import "@/components/journey/journey.css";

type Role = (typeof site.journey.roles)[number];

function Milestone({ role, index, still, active, animated }: { role: Role; index: number; still: boolean; active: boolean; animated: boolean }) {
  const number = String(index + 1).padStart(2, "0");
  const glassFilter = still ? "none" : "blur(10px) saturate(1.05)";
  return <li data-journey-active={active} className={`journey-row journey-milestone-${role.scene}`}>
    <span data-journey-node aria-hidden="true" className="journey-number">{number}</span>
    <div data-journey-card className="journey-card-wrap">
      <motion.article aria-labelledby={`journey-milestone-${index}`} className="journey-glass-card"
        style={{ backdropFilter: glassFilter, WebkitBackdropFilter: glassFilter }}
        whileHover={still ? undefined : { y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 26 }}>
        <JourneyScene kind={role.scene} tone={role.tone} active={active} animated={animated} />
        <div className="journey-card-copy">
          <div className="journey-card-topline">
            <h3 id={`journey-milestone-${index}`}><span className="journey-title-symbol"><MilestoneSymbol scene={role.scene} /></span>{role.org}</h3>
            {role.status && <span className="journey-status"><span aria-hidden="true" />{role.status}</span>}
          </div>
          <p className="journey-role">{role.role}</p>
          <p className="journey-description">{role.description}</p>
        </div>
        <JourneyRays className="journey-card-rays" />
      </motion.article>
    </div>
  </li>;
}

/** Reference-style pastel timeline with cards that reveal as the visitor scrolls. */
export function Journey() {
  const j = site.journey;
  const q = useQualityTier();
  const still = !q.ready || q.reduced || q.tier === "low";
  const animatedScenes = q.ready && !q.reduced && q.tier !== "low";
  const [active, setActive] = useState(-1);
  const timeline = useRef<HTMLDivElement>(null);
  const drawing = useRef<SVGSVGElement>(null);
  const ribbon = useRef<SVGPathElement>(null);
  const sheen = useRef<SVGPathElement>(null);
  const gradientId = useId().replace(/[^a-zA-Z0-9]/g, "") + "journey";
  const titleWords = j.title.split(" ");

  useEffect(() => {
    const el = timeline.current;
    if (!el) return;
    const rows = Array.from(el.querySelectorAll<HTMLElement>("ol > li"));
    let frame = 0;
    const update = () => {
      frame = 0;
      let next = -1;
      let nearest = Infinity;
      if (!document.hidden) {
        rows.forEach((row, index) => {
          const bounds = row.getBoundingClientRect();
          if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
          const distance = Math.abs(bounds.top + bounds.height / 2 - window.innerHeight * 0.55);
          if (distance < nearest) {
            nearest = distance;
            next = index;
          }
        });
      }
      setActive(previous => previous === next ? previous : next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  useEffect(() => {
    const el = timeline.current;
    const svg = drawing.current;
    const progress = ribbon.current;
    const gloss = sheen.current;
    if (!q.ready || !el || !svg || !progress || !gloss) return;

    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-journey-node]"));
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-journey-card]"));
    const position = { value: q.reduced ? 1 : 0 };
    let length = 0;
    let stops = [{ scroll: 0, route: 0 }, { scroll: 1, route: 1 }];
    const draw = () => {
      if (!length) return;
      // Map scrolling to milestone positions so the ribbon follows the cards, even through wide bends.
      const end = Math.max(1, stops.findIndex(stop => stop.scroll >= position.value));
      const from = stops[end - 1];
      const to = stops[end];
      const fraction = gsap.utils.clamp(0, 1, (position.value - from.scroll) / (to.scroll - from.scroll));
      const value = from.route + (to.route - from.route) * fraction;
      progress.style.strokeDashoffset = String(length * (1 - value));
      gloss.style.strokeDashoffset = String(length * (0.12 - value));
      el.dataset.ribbonProgress = value.toFixed(4);
    };
    const measure = () => {
      if (!nodes.length) return;
      const bounds = el.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const points = nodes.map(node => {
        // Use the unanimated row and CSS anchor, not the node's animated scale.
        const row = node.parentElement!.getBoundingClientRect();
        return { x: row.left - bounds.left + node.offsetLeft, y: row.top - bounds.top + node.offsetTop };
      });
      const alternating = window.matchMedia("(min-width: 700px)").matches;
      let previous = { x: alternating ? bounds.width * 0.4 : points[0].x, y: 4 };
      let d = `M ${previous.x} ${previous.y}`;
      const milestoneLengths: number[] = [];
      points.forEach((point, index) => {
        const distance = point.y - previous.y;
        if (alternating) {
          if (index === 0) {
            d += ` C ${bounds.width * 0.46} ${previous.y}, ${point.x - bounds.width * 0.1} ${point.y - distance * 0.12}, ${point.x} ${point.y}`;
          } else {
            const direction = previous.x > point.x ? 1 : -1;
            const bendX = previous.x + direction * bounds.width * 0.12;
            const bendY = previous.y + distance * 0.28;
            d += ` C ${previous.x + direction * bounds.width * 0.1} ${previous.y + distance * 0.12}, ${bendX} ${bendY - distance * 0.16}, ${bendX} ${bendY}`;
            d += ` C ${bendX} ${bendY + distance * 0.28}, ${point.x + direction * bounds.width * 0.1} ${point.y - distance * 0.12}, ${point.x} ${point.y}`;
          }
        } else {
          const bendX = point.x + (index % 2 === 0 ? 9 : -9);
          const middle = previous.y + distance * 0.5;
          d += ` C ${bendX} ${previous.y + distance * 0.3}, ${bendX} ${middle + distance * 0.1}, ${point.x} ${point.y}`;
        }
        progress.setAttribute("d", d);
        milestoneLengths.push(progress.getTotalLength());
        previous = point;
      });
      const endX = alternating ? bounds.width * 0.5 : previous.x;
      if (alternating) {
        const distance = bounds.height - 4 - previous.y;
        const bendX = previous.x + bounds.width * 0.12;
        const bendY = previous.y + distance * 0.28;
        d += ` C ${previous.x + bounds.width * 0.1} ${previous.y + distance * 0.12}, ${bendX} ${bendY - distance * 0.16}, ${bendX} ${bendY}`;
        d += ` C ${bendX} ${bendY + distance * 0.3}, ${endX - bounds.width * 0.04} ${bounds.height - 35}, ${endX} ${bounds.height - 4}`;
      } else {
        d += ` C ${previous.x - 8} ${previous.y + 30}, ${endX} ${bounds.height - 35}, ${endX} ${bounds.height - 4}`;
      }
      svg.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
      svg.querySelectorAll("[data-journey-path]").forEach(p => p.setAttribute("d", d));
      length = progress.getTotalLength();
      stops = [
        { scroll: 0, route: 0 },
        ...points.map((point, index) => ({ scroll: point.y / bounds.height, route: milestoneLengths[index] / length })),
        { scroll: 1, route: 1 },
      ];
      progress.style.strokeDasharray = String(length);
      gloss.style.strokeDasharray = `${length * 0.12} ${length}`;
      gloss.style.opacity = q.reduced ? "0" : ".85";
      draw();
    };
    measure();

    const ctx = gsap.context(() => {
      if (!q.reduced) {
        gsap.fromTo(position, { value: 0 }, {
          value: 1, ease: "none", onUpdate: draw,
          scrollTrigger: { trigger: el, start: "top 55%", end: "bottom 55%", scrub: 0.65, invalidateOnRefresh: true },
        });
      }
      if (still) return;
      cards.forEach((card, index) => {
        gsap.timeline({ scrollTrigger: {
          trigger: card.parentElement, start: "top 92%", end: "top 67%", scrub: 0.65,
          invalidateOnRefresh: true,
        } })
          .fromTo(card, { autoAlpha: 0, x: index % 2 === 0 ? -24 : 24, y: 14 }, {
            autoAlpha: 1, x: 0, y: 0, duration: 1, ease: "power2.out",
          })
          .fromTo(nodes[index], { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power2.out" }, 0);
      });
    }, el);

    const observer = new ResizeObserver(() => {
      measure();
      ScrollTrigger.refresh();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [q.ready, q.reduced, still]);

  return (
    <Section id="journey" labelledBy="journey-title" className="journey-section py-12 md:py-16 lg:pl-8 lg:pr-12 xl:pl-10">
      <div className="journey-backdrop" aria-hidden="true">
        <JourneyClouds />
      </div>
      <div className="journey-world" data-still={still}>
        <header className="journey-heading">
          <div className="journey-heading-title">
            <JourneyRocket />
            <h2 id="journey-title">{titleWords.slice(0, -1).join(" ")}{" "}<span>{titleWords.at(-1)}</span></h2>
            <JourneyRays className="journey-heading-rays" />
          </div>
          <p>{j.subtitle}</p>
          <span className="journey-title-underline" aria-hidden="true" />
        </header>
        <div ref={timeline} className="journey-timeline">
          <svg ref={drawing} aria-hidden="true" preserveAspectRatio="none" className="journey-route">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#ffc66c" /><stop offset=".18" stopColor="#f5a1f2" /><stop offset=".34" stopColor="#c9ef85" /><stop offset=".49" stopColor="#ffbf73" /><stop offset=".65" stopColor="#b2baff" /><stop offset=".81" stopColor="#f39af4" /><stop offset=".94" stopColor="#bd89ff" /><stop offset="1" stopColor="#bd89ff" stopOpacity=".12" />
              </linearGradient>
            </defs>
            <path data-journey-path fill="none" stroke="#d7a9bc" strokeWidth="18" strokeLinecap="round" opacity=".15" transform="translate(1 3)" />
            <path data-journey-path fill="none" stroke={`url(#${gradientId})`} strokeWidth="14" strokeLinecap="round" opacity=".75" />
            <path ref={ribbon} data-journey-path data-journey-progress fill="none" stroke={`url(#${gradientId})`} strokeWidth="14" strokeLinecap="round" />
            <path data-journey-path fill="none" stroke="#fffaf5" strokeWidth="2.5" strokeLinecap="round" opacity=".45" transform="translate(-1 -2)" />
            <path ref={sheen} data-journey-path data-journey-sheen fill="none" stroke="#fffdf8" strokeWidth="3" strokeLinecap="round" transform="translate(-1 -2)" />
          </svg>
          <ol className="journey-list">
            {j.roles.map((role, index) => <Milestone key={role.org} role={role} index={index} still={still} active={active === index} animated={animatedScenes} />)}
          </ol>
        </div>
      </div>
    </Section>
  );
}
