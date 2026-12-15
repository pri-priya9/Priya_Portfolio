import { SkillGlyph } from "./SkillGlyph";
import { ClayIcon } from "@/components/clay/icons";
import type { HeroSkill } from "./skills";

const technology = new Set(["react", "next", "javascript", "typescript", "python", "node", "fastapi"]);

export function ReferenceSkillIcon({ skill }: { skill: HeroSkill }) {
  if (technology.has(skill.id)) return <span className={`reference-tech-logo reference-tech-${skill.id}`}><img src={`/logos/tech/${skill.id}.svg`} width="32" height="32" alt="" /></span>;
  if (skill.id === "fixo") return <span className="reference-fixo-icon"><ClayIcon name="home" size={30} /></span>;
  if (skill.id === "editraa") return <span className="reference-editraa-icon">E</span>;
  if (skill.id === "design" || skill.id === "digital") return <span className="reference-palette-icon" aria-hidden="true">🎨</span>;
  if (skill.id === "video") return <span className="reference-video-icon" aria-hidden="true">🎬</span>;
  if (skill.id === "management") return <span className="reference-growth-icon" aria-hidden="true">🤝</span>;
  if (skill.id === "entrepreneurship") return <span className="reference-growth-icon" aria-hidden="true">📈</span>;
  return <SkillGlyph glyph={skill.glyph} />;
}
