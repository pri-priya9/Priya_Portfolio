import { journeyArt } from "@/content/journey-art";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { JourneyRocket } from "@/components/journey/JourneyDecor";

function Star({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 36 36" fill="none"><path d="m18 2 4.5 9.4 10.4 1.5-7.5 7.3 1.8 10.4L18 25.7l-9.2 4.9 1.8-10.4-7.5-7.3 10.4-1.5Z" fill="#ffd362" stroke="#fff0a8" strokeWidth="1.5" strokeLinejoin="round" /><path d="m16 7-3 6-6 1" stroke="#fff8ce" strokeWidth="3" strokeLinecap="round" /></svg>;
}

export function SkillsDecor() {
  return <div className="skills-atmosphere" aria-hidden="true">
    {["left", "right", "bottom", "small"].map(position => <div key={position} className={`skills-cloud skills-cloud-${position}`}><PortfolioImage src={journeyArt.cloud} alt="" sizes="(max-width: 639px) 100px, 220px" className="h-auto w-full" /></div>)}
    <span className="skills-rocket"><JourneyRocket /></span>
    <Star className="skills-star skills-star-one" /><Star className="skills-star skills-star-two" /><Star className="skills-star skills-star-three" />
    <span className="skills-decor-orb skills-decor-orb-one" /><span className="skills-decor-orb skills-decor-orb-two" /><span className="skills-decor-orb skills-decor-orb-three" /><span className="skills-decor-orb skills-decor-orb-four" />
  </div>;
}
