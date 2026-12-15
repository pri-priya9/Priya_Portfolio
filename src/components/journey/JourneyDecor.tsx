import { journeyArt } from "@/content/journey-art";
import { PortfolioImage } from "@/components/ui/PortfolioImage";

function Star({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 36 36" width="36" height="36" fill="none">
    <path d="m18 2 4.5 9.4 10.4 1.5-7.5 7.3 1.8 10.4L18 25.7l-9.2 4.9 1.8-10.4-7.5-7.3 10.4-1.5Z" fill="#ffcf56" stroke="#fff1a8" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="m16 7-3 6-6 1" stroke="#fff7c8" strokeWidth="3" strokeLinecap="round" />
  </svg>;
}

export function JourneyClouds() {
  return <div className="journey-atmosphere" aria-hidden="true">
    {["top-right", "left-middle", "left-lower", "right-middle", "bottom-right"].map((position, index) => <div key={position} className={`journey-cloud journey-cloud-${position}`}>
      <div className={`idle-float idle-d${index % 4 + 1}`}><PortfolioImage src={journeyArt.cloud} alt="" sizes="(max-width: 600px) 120px, 200px" className="h-auto w-full" /></div>
    </div>)}
    <Star className="journey-star journey-star-one" /><Star className="journey-star journey-star-two" /><Star className="journey-star journey-star-three" />
    <span className="journey-orb journey-orb-one" /><span className="journey-orb journey-orb-two" /><span className="journey-orb journey-orb-three" /><span className="journey-orb journey-orb-four" /><span className="journey-orb journey-orb-five" />
  </div>;
}

export function JourneyRocket() {
  return <svg className="journey-heading-rocket" viewBox="0 0 90 130" width="45" height="65" aria-hidden="true">
    <defs><linearGradient id="journey-rocket-body"><stop stopColor="#fffefb" /><stop offset=".6" stopColor="#eee0fb" /><stop offset="1" stopColor="#b29ad7" /></linearGradient><linearGradient id="journey-rocket-coral" x2="1" y2="1"><stop stopColor="#ffbb66" /><stop offset=".5" stopColor="#ff8056" /><stop offset="1" stopColor="#dc4f9b" /></linearGradient></defs>
    <g transform="rotate(28 45 65)"><path d="M34 87q-8 18 6 35l7-14 8 11q11-18 1-32" fill="#ffcb44" /><path d="M41 89q-4 12 5 23 8-12 4-23" fill="#fff1a3" /><path d="M31 52Q8 62 13 91l22-16m23-23q23 10 18 39L54 75" fill="url(#journey-rocket-coral)" /><path d="M44 6C25 23 23 56 32 87h25C67 55 63 23 44 6Z" fill="url(#journey-rocket-body)" stroke="#fff9ed" /><path d="M44 6Q32 17 29 33h30Q56 16 44 6Z" fill="url(#journey-rocket-coral)" /><circle cx="44" cy="49" r="12" fill="#a277da" /><circle cx="44" cy="49" r="8" fill="#6cb9ed" /><path d="M39 44q3-5 8-2" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" fill="none" /><path d="M42 72v24l6-3 1-21" fill="#9051d2" /></g>
  </svg>;
}

export function JourneyRays({ className = "" }: { className?: string }) {
  return <span className={`journey-rays ${className}`} aria-hidden="true"><i /><i /><i /></span>;
}
