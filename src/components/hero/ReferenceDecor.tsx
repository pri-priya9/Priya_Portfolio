import { ClayIcon } from "@/components/clay/icons";
import type { CSSProperties } from "react";

/** Separate animated objects keep the character artwork free of baked-in interface elements. */
export function ReferenceDecor() {
  return <div className="reference-decor" aria-hidden="true">
    <span className="reference-object reference-bulb">
      <svg viewBox="0 0 64 86" width="48" height="65">
        <defs><radialGradient id="reference-bulb-glass" cx="30%" cy="25%" r="80%"><stop stopColor="#fffbd1" /><stop offset=".45" stopColor="#ffe87e" /><stop offset="1" stopColor="#efbd46" /></radialGradient><linearGradient id="reference-bulb-base"><stop stopColor="#f4e0fd" /><stop offset=".5" stopColor="#b4a2ce" /><stop offset="1" stopColor="#8975b1" /></linearGradient></defs>
        <g transform="rotate(13 32 43)"><path d="M15 48C-9 16 13-1 32 2s38 23 17 46l-6 11H22Z" fill="url(#reference-bulb-glass)" stroke="#fff9df" strokeWidth="2" /><path d="m27 59-4-27 7 5 4-9 5 9 4-5-5 27" fill="none" stroke="#fffdf2" strokeWidth="2.6" strokeLinejoin="round" /><path d="M21 59h23v15q-12 14-23 0Z" fill="url(#reference-bulb-base)" /><path d="m21 63 23 2m-23 5 22 2m-19 5 16 1" stroke="#f5e9ff" strokeWidth="2.5" strokeLinecap="round" /><path d="M17 16q-7 5-6 14" stroke="#fffdf0" strokeWidth="4" strokeLinecap="round" fill="none" /></g>
      </svg>
    </span>
    <span className="reference-object reference-heart"><ClayIcon name="heart" size={36} /></span>
    <span className="reference-object reference-star-one"><ClayIcon name="star" size={30} /></span>
    <span className="reference-object reference-star-two"><ClayIcon name="star" size={23} /></span>
    <span className="reference-object reference-star-three"><ClayIcon name="star" size={20} /></span>
    <span className="reference-object reference-rocket">
      <svg viewBox="0 0 90 130" width="70" height="100">
        <defs>
          <linearGradient id="reference-rocket-body"><stop stopColor="#fffefb" /><stop offset=".6" stopColor="#eee0fb" /><stop offset="1" stopColor="#b29ad7" /></linearGradient>
          <linearGradient id="reference-rocket-coral" x2="1" y2="1"><stop stopColor="#ffbb66" /><stop offset=".5" stopColor="#ff8056" /><stop offset="1" stopColor="#dc4f9b" /></linearGradient>
          <linearGradient id="reference-rocket-window" x2="1" y2="1"><stop stopColor="#c6f7ff" /><stop offset=".4" stopColor="#50b9ef" /><stop offset="1" stopColor="#6533c2" /></linearGradient>
        </defs>
        <g transform="rotate(25 45 65)">
          <path d="M34 87q-8 18 6 35l7-14 8 11q11-18 1-32" fill="#ffcb44" />
          <path d="M41 89q-4 12 5 23 8-12 4-23" fill="#fff1a3" />
          <path d="M31 52Q8 62 13 91l22-16m23-23q23 10 18 39L54 75" fill="url(#reference-rocket-coral)" />
          <path d="M44 6C25 23 23 56 32 87h25C67 55 63 23 44 6Z" fill="url(#reference-rocket-body)" stroke="#fff9ed" strokeWidth="1" />
          <path d="M44 6Q32 17 29 33l30 0Q56 16 44 6Z" fill="url(#reference-rocket-coral)" />
          <circle cx="44" cy="49" r="12" fill="#9c70d6" /><circle cx="44" cy="49" r="8.5" fill="url(#reference-rocket-window)" />
          <path d="M39 44q3-5 8-2" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M42 72v24l6-3 1-21" fill="#9051d2" />
        </g>
      </svg>
    </span>
    <span className="reference-object reference-laptop">
      <svg viewBox="0 0 120 100" width="100" height="84">
        <defs><linearGradient id="reference-laptop-shell" x2="1" y2="1"><stop stopColor="#ecdeff" /><stop offset="1" stopColor="#a8a9d8" /></linearGradient></defs>
        <g transform="rotate(-10 60 50)">
          <rect x="22" y="9" width="76" height="56" rx="5" fill="url(#reference-laptop-shell)" />
          <rect x="26" y="13" width="68" height="47" rx="2" fill="#36384c" />
          <path d="M22 64 6 82q-3 5 4 6h99q6-1 2-6L98 64Z" fill="url(#reference-laptop-shell)" stroke="#f7f0ff" strokeWidth="1" />
          <path d="m29 68-6 9h69l-6-9Z" fill="#696c97" /><path d="m46 80-3 5h28l-3-5Z" fill="#c6c4e6" />
          <g strokeWidth="2.5" strokeLinecap="round"><path d="M33 23h12m-12 7h21m-17 7h14m-14 7h26m-30 7h19" stroke="#8cc8e9" /><path d="M50 23h19m-10 7h14m-17 7h21m-9 7h10m-21 7h10" stroke="#c89ce7" /><path d="M76 23h8m-6 7h8m-4 7h5m-15 14h8" stroke="#b8ddab" /></g>
        </g>
      </svg>
    </span>
    <span className="reference-orb reference-orb-one" /><span className="reference-orb reference-orb-two" /><span className="reference-orb reference-orb-three" />
  </div>;
}

export function ReferenceOrbits({ front = false }: { front?: boolean }) {
  const paths = front ? ["M75 592C-20 644 224 714 462 670S750 594 640 570"] : [
    "M91 245C-10 119 267 18 520 100S754 280 548 344C345 405 77 396 56 501S361 666 660 583",
    "M79 420C-40 293 254 143 527 188S757 358 580 432C430 495 75 538 72 597S423 719 655 631",
    "M75 212C258 71 666 102 656 248S145 364 65 468S396 616 649 518",
  ];
  return <svg className={`reference-orbits ${front ? "reference-orbits-front" : ""}`} viewBox="0 0 700 700" fill="none" aria-hidden="true">
    <defs><linearGradient id={front ? "reference-trail-front" : "reference-trail"} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#97dff6" /><stop offset=".35" stopColor="#ad9bf8" /><stop offset=".65" stopColor="#f5aff1" /><stop offset="1" stopColor="#ffd5b0" /></linearGradient></defs>
    {paths.map((path, index) => <g key={path} className="reference-orbit-path" style={{ "--trail-delay": `${index * -3}s` } as CSSProperties}>
      <path d={path} stroke={`url(#${front ? "reference-trail-front" : "reference-trail"})`} strokeWidth="6" opacity=".45" />
      <path d={path} stroke="#fffaf5" strokeWidth="2" opacity=".8" />
      <path className="reference-orbit-spark" d={path} stroke={index % 2 ? "#c29bff" : "#ffb4e9"} strokeWidth="3.5" strokeDasharray="45 760" strokeLinecap="round" />
    </g>)}
  </svg>;
}
