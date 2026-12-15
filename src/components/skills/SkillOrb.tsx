import type { CSSProperties } from "react";
import type { SkillBadgeData } from "@/components/ui/SkillBadge";

const logos: Record<string, string> = {
  HTML5: "html5", JavaScript: "javascript", "React.js": "react", "Tailwind CSS": "tailwindcss",
  Redux: "redux", Python: "python", TypeScript: "typescript", "Next.js": "next", "Node.js": "node",
  MongoDB: "mongodb", "Express.js": "express", Appwrite: "appwrite",
};
const colors: Record<string, string> = {
  Python: "#f0e2ff", Redux: "#ddc4fc", "Tailwind CSS": "#aee8f6", "React.js": "#b8e8fc",
  JavaScript: "#ffddc8", GitHub: "#ffd1b4",
};

export function SkillOrb({ skill, style, back }: { skill: SkillBadgeData; style: CSSProperties; back: boolean }) {
  const logo = logos[skill.label];
  return <button type="button" data-orb data-back={back} data-front="false" className="skills-orb"
    aria-label={`Bring ${skill.label} to the front`} aria-pressed="false" style={style}>
    <span className="skills-orb-emphasis">
    <span className="skill-badge skills-bubble" style={{ "--orb-color": colors[skill.label] ?? skill.color } as CSSProperties}>
      <span className="skills-logo" aria-hidden="true">
        {logo ? <img src={`/logos/tech/${logo}.svg`} width="48" height="48" alt="" draggable="false" /> :
          skill.label === "GitHub" ? <img src="/logos/github.svg" width="48" height="48" alt="" draggable="false" /> :
          <svg viewBox="0 0 32 32" width="48" height="48" fill="none"><ellipse cx="16" cy="7" rx="11" ry="4" /><path d="M5 7v18c0 5.5 22 5.5 22 0V7M5 16c0 5.5 22 5.5 22 0" /></svg>}
      </span>
      <span className="skills-monogram" aria-hidden="true">{skill.short}</span>
    </span>
    <span data-orb-label className="skills-orb-label">{skill.label}</span>
    </span>
  </button>;
}
