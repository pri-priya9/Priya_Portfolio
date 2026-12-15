"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useQualityTier } from "@/hooks/useQuality";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { heroCharacterArt } from "@/content/hero-art";
import { ReferenceDecor, ReferenceOrbits } from "@/components/hero/ReferenceDecor";
import { ReferenceSkillIcon } from "@/components/hero/ReferenceSkillIcon";
import { referenceSlots } from "@/components/hero/reference-layout";
import { worlds } from "@/components/hero/skills";
import "@/components/hero/hero-experience.css";

const skills = new Map(worlds.flatMap(world => world.skills.map(skill => [skill.id, { ...skill, world: world.id }] as const)));

/** Reference-led 3D artwork with independently animated, accessible skill and orbit layers. */
export function HeroPortrait({ paused = false }: { paused?: boolean }) {
  const q = useQualityTier();
  const root = useRef<HTMLDivElement>(null);
  const interaction = useRef({ hover: false, focused: false });
  const pointerFrame = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [turn, setTurn] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const running = q.ready && visible && !paused && !q.reduced && q.tier !== "low";

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let intersecting = false;
    const update = () => setVisible(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { intersecting = entry.isIntersecting; update(); });
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); cancelAnimationFrame(pointerFrame.current); };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      if (!interaction.current.hover && !interaction.current.focused) { setTurn(value => value + 1); setFocused(null); }
    }, 6000);
    return () => clearInterval(timer);
  }, [running]);

  const resetPointer = () => {
    pointer.current = { x: 0, y: 0 };
    root.current?.style.setProperty("--scene-x", "0");
    root.current?.style.setProperty("--scene-y", "0");
  };

  return <div ref={root} className="reference-hero" data-running={running} data-focus-world={focused ? skills.get(focused)?.world : "development"}
    role="region" aria-label="Priya's creative world"
    onPointerEnter={() => { interaction.current.hover = true; }}
    onPointerLeave={() => { interaction.current.hover = false; resetPointer(); }}
    onFocusCapture={() => { interaction.current.focused = true; }}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) interaction.current.focused = false; }}
    onPointerMove={event => {
      if (!running || !q.finePointer || event.pointerType !== "mouse") return;
      const bounds = event.currentTarget.getBoundingClientRect();
      pointer.current = { x: (event.clientX - bounds.left) / bounds.width * 2 - 1, y: (event.clientY - bounds.top) / bounds.height * 2 - 1 };
      if (pointerFrame.current) return;
      pointerFrame.current = requestAnimationFrame(() => {
        pointerFrame.current = 0;
        root.current?.style.setProperty("--scene-x", String(pointer.current.x));
        root.current?.style.setProperty("--scene-y", String(pointer.current.y));
      });
    }}>
    <span className="reference-ambience" aria-hidden="true" />
    <ReferenceOrbits />
    <ReferenceDecor />
    <div className="reference-character-track">
      <div className="reference-character-float">
        <PortfolioImage src={heroCharacterArt} alt="3D illustration of a professional woman in a black blazer, seated cross-legged with a laptop, surrounded by books, a plant and a growth chart" preload quality={85} placeholder="blur" sizes="(min-width: 1536px) 620px, (min-width: 1024px) 45vw, (min-width: 640px) 530px, 94vw" className="reference-character-image" />
      </div>
    </div>
    <ReferenceOrbits front />
    <div className="reference-skills" aria-label="Skills, creativity and ventures">
      {referenceSlots.map((slot, index) => {
        const id = slot.skills[turn % slot.skills.length];
        const skill = skills.get(id)!;
        const selected = focused === id;
        return <div key={slot.id} className={`reference-badge-anchor reference-badge-${slot.id}`} style={{ "--badge-x": `${slot.x}%`, "--badge-y": `${slot.y}%`, "--badge-turn": `${slot.turn}deg`, "--badge-width": `${slot.width}px`, "--float-delay": `${-index * 0.73}s`, "--float-duration": `${3.6 + index % 4 * 0.5}s` } as CSSProperties}>
          <button type="button" className={`reference-badge reference-tone-${slot.tone}`} data-selected={selected} data-button-pop="off" aria-label={skill.name} aria-pressed={selected} aria-describedby={`hero-skill-${slot.id}`}
            onPointerEnter={() => setFocused(id)}
            onFocus={() => setFocused(id)}
            onClick={() => { setFocused(id); setAnnouncement(`${skill.name}. ${skill.description}`); }}>
            <span key={id} className="reference-badge-content"><span className="reference-badge-icon" aria-hidden="true"><ReferenceSkillIcon skill={skill} /></span><span className="reference-badge-label">{skill.name}</span></span>
          </button>
          <span id={`hero-skill-${slot.id}`} role="tooltip" className="reference-skill-tooltip">{skill.description}</span>
        </div>;
      })}
    </div>
    <span className="sr-only" role="status" aria-live="polite">{announcement}</span>
  </div>;
}
