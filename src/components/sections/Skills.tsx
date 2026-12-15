"use client";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { useQualityTier } from "@/hooks/useQuality";
import { SkillOrbit } from "@/components/skills/SkillOrbit";
import { SkillsDecor } from "@/components/skills/SkillsDecor";
import "@/components/skills/skills.css";

export function Skills() {
  const q = useQualityTier();
  const animate = q.ready && !q.reduced && q.tier !== "low";
  const sk = site.skills;
  return <Section id="skills" labelledBy="skills-title" className="skills-reference-section py-12 md:py-16 lg:pl-8 lg:pr-12 xl:pl-10">
    <div className="skills-world" data-still={!animate}>
      <SkillsDecor />
      <header className="skills-heading">
        <div className="skills-heading-capsule">
          <span className="skills-code-cube" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="m11 9-7 7 7 7m10-14 7 7-7 7m-3-18-4 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          <h2 id="skills-title">{sk.titleStart} <span>{sk.titleHighlight}</span></h2>
          <span className="skills-heading-rays" aria-hidden="true"><i /><i /><i /></span>
        </div>
        <p id="skills-instructions">{sk.intro}</p>
      </header>
      <SkillOrbit animate={animate} reduced={q.reduced} />
    </div>
  </Section>;
}