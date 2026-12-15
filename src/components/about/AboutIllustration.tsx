import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { aboutCharacterArt } from "@/content/about-art";
import { SkillGlyph } from "@/components/hero/SkillGlyph";
import { ClayIcon } from "@/components/clay/icons";
import { site } from "@/content/site";

/** The existing square illustration footprint, with reference-style artwork and separate stickers. */
export function AboutIllustration() {
  return <div className="about-reference-illustration relative mx-auto aspect-square w-full max-w-[460px]" aria-hidden="true">
    <span className="about-scene-glow" />
    <div className="about-scene-art">
      <PortfolioImage src={aboutCharacterArt} alt="3D illustration of Priya in a black blazer, thinking at her laptop beside books and a plant" quality={85} placeholder="blur" sizes="(min-width: 768px) 360px, 300px" className="h-auto w-full" />
    </div>
    <span className="about-scene-hello idle-float idle-d2"><span className="about-hello-bubble"><span>👋</span>{site.about.hello}</span></span>
    <span className="about-scene-code idle-float idle-d1"><span className="about-code-tile"><SkillGlyph glyph="code" /></span></span>
    <span className="about-scene-bulb idle-float idle-d2">
      <svg viewBox="0 0 64 86" width="43" height="58" fill="none">
        <defs><radialGradient id="about-bulb-glass" cx="30%" cy="25%" r="80%"><stop stopColor="#fffbd1" /><stop offset=".45" stopColor="#ffe87e" /><stop offset="1" stopColor="#efbd46" /></radialGradient><linearGradient id="about-bulb-base"><stop stopColor="#f4e0fd" /><stop offset=".5" stopColor="#b4a2ce" /><stop offset="1" stopColor="#8975b1" /></linearGradient></defs>
        <g transform="rotate(13 32 43)"><path d="M15 48C-9 16 13-1 32 2s38 23 17 46l-6 11H22Z" fill="url(#about-bulb-glass)" stroke="#fff9df" strokeWidth="2" /><path d="m27 59-4-27 7 5 4-9 5 9 4-5-5 27" stroke="#fffdf2" strokeWidth="2.6" strokeLinejoin="round" /><path d="M21 59h23v15q-12 14-23 0Z" fill="url(#about-bulb-base)" /><path d="m21 63 23 2m-23 5 22 2m-19 5 16 1" stroke="#f5e9ff" strokeWidth="2.5" strokeLinecap="round" /><path d="M17 16q-7 5-6 14" stroke="#fffdf0" strokeWidth="4" strokeLinecap="round" /></g>
      </svg>
    </span>
    <span className="about-scene-dream idle-float idle-d3"><span>Dream<br />Big<ClayIcon name="heart" size={17} /></span></span>
    <span className="about-scene-rocket idle-float idle-d4">
      <svg viewBox="0 0 90 130" width="52" height="75">
        <defs><linearGradient id="about-rocket-body"><stop stopColor="#fffefb" /><stop offset=".6" stopColor="#eee0fb" /><stop offset="1" stopColor="#b29ad7" /></linearGradient><linearGradient id="about-rocket-coral" x2="1" y2="1"><stop stopColor="#ffbb66" /><stop offset=".5" stopColor="#ff8056" /><stop offset="1" stopColor="#dc4f9b" /></linearGradient></defs>
        <g transform="rotate(25 45 65)"><path d="M34 87q-8 18 6 35l7-14 8 11q11-18 1-32" fill="#ffcb44" /><path d="M41 89q-4 12 5 23 8-12 4-23" fill="#fff1a3" /><path d="M31 52Q8 62 13 91l22-16m23-23q23 10 18 39L54 75" fill="url(#about-rocket-coral)" /><path d="M44 6C25 23 23 56 32 87h25C67 55 63 23 44 6Z" fill="url(#about-rocket-body)" stroke="#fff9ed" /><path d="M44 6Q32 17 29 33h30Q56 16 44 6Z" fill="url(#about-rocket-coral)" /><circle cx="44" cy="49" r="12" fill="#a277da" /><circle cx="44" cy="49" r="8" fill="#6cb9ed" /><path d="M39 44q3-5 8-2" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" fill="none" /><path d="M42 72v24l6-3 1-21" fill="#9051d2" /></g>
      </svg>
    </span>
    <span className="about-scene-orb" />
  </div>;
}

export function AboutCodeSticker() {
  return <span className="about-card-code about-code-tile" aria-hidden="true"><SkillGlyph glyph="code" /></span>;
}

export function AboutAccentRays() {
  return <span className="about-accent-rays" aria-hidden="true"><i /><i /><i /></span>;
}

export function AboutTargetSticker() {
  return <svg className="about-target-sticker" viewBox="0 0 68 68" width="60" height="60" fill="none" aria-hidden="true">
    <circle cx="30" cy="36" r="23" fill="#fff0eb" stroke="#f398a6" strokeWidth="5" /><circle cx="30" cy="36" r="14" fill="#fff1ef" stroke="#ef7088" strokeWidth="5" /><circle cx="30" cy="36" r="5" fill="#eb5f77" />
    <path d="m31 35 25-25" stroke="#d75c77" strokeWidth="5" strokeLinecap="round" /><path d="m48 18 1-12 6 4 7-1-6 10Z" fill="#ffb46e" stroke="#ffcf9e" strokeWidth="1.5" />
  </svg>;
}
