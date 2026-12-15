export function SkillGlyph({ glyph }: { glyph: string }) {
  if (/^(N|JS|TS|Py|F|E)$/.test(glyph)) return <span className="hero-skill-monogram" aria-hidden="true">{glyph}</span>;
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {glyph === "react" ? <><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /></> :
      glyph === "node" ? <><path d="m12 2 9 5v10l-9 5-9-5V7Z" /><path d="M10 9v7c0 2-3 1-3 0m10-6c-4-3-6 2-2 2s3 5-2 3" /></> :
      glyph === "code" ? <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" /> :
      glyph === "video" ? <><rect x="2" y="5" width="20" height="14" rx="3" /><path d="m10 9 5 3-5 3Zm-4-4v14M18 5v14M2 9h4m-4 6h4m12-6h4m-4 6h4" /></> :
      glyph === "case" ? <><rect x="2" y="7" width="20" height="14" rx="3" /><path d="M8 7V3h8v4M2 13c6 3 14 3 20 0M12 13v3" /></> :
      glyph === "design" ? <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16m-10 0v10M2 2h4v4H2Zm16 16h4v4h-4Z" /></> :
      glyph === "palette" ? <><path d="M21 10c0 8-8 1-7 7 1 5-11 4-11-4C3 2 20 0 21 10Z" /><circle cx="8" cy="9" r="1" /><circle cx="12" cy="6" r="1" /><circle cx="17" cy="8" r="1" /></> :
      glyph === "bulb" ? <><path d="M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm1 4h4m-4-4v-7m4 7v-7" /></> :
      glyph === "bolt" ? <path d="m14 2-10 12h7l-1 8 10-12h-7Z" /> : <path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z" />}
  </svg>;
}
