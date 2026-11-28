import { useId, type ReactNode } from "react";
import type { IconName } from "@/content/site";
import { tint } from "@/lib/color";

const C = {
  coral: "#F28B6B",
  peach: "#FFD6C2",
  mint: "#BFE5D3",
  sage: "#6FB597",
  butter: "#FFE49E",
  sky: "#BFD6F5",
  lav: "#D3C2F2",
  grape: "#8A6FD1",
  pink: "#F9BCC8",
  cocoa: "#4A3426",
  cream: "#FFF5EA",
};

type Paint = (c: string) => string;

function Grad({ id, c }: { id: string; c: string }) {
  return (
    <radialGradient id={id} cx="32%" cy="25%" r="85%">
      <stop offset="0" stopColor={tint(c, 0.6)} />
      <stop offset=".5" stopColor={c} />
      <stop offset="1" stopColor={tint(c, -0.28)} />
    </radialGradient>
  );
}

function Hi({ cx, cy, rx, ry, r = -20 }: { cx: number; cy: number; rx: number; ry: number; r?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" opacity=".6" transform={`rotate(${r} ${cx} ${cy})`} />;
}

export function starPoints(cx: number, cy: number, R: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? R : r;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return pts.join(" ");
}

const art: Record<IconName, { colors: string[]; draw: (p: Paint) => ReactNode }> = {
  laptop: {
    colors: [C.lav, C.sky],
    draw: (p) => (
      <>
        <rect x="12" y="12" width="40" height="28" rx="7" fill={p(C.lav)} />
        <rect x="16" y="16" width="32" height="20" rx="4" fill={p(C.sky)} />
        <path d="M27 23l-3 3 3 3M37 23l3 3-3 3" stroke={C.cocoa} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 44h52a2 2 0 0 1-2 6H8a2 2 0 0 1-2-6z" fill={p(C.lav)} />
        <Hi cx={20} cy={17} rx={5} ry={2} />
      </>
    ),
  },
  mug: {
    colors: [C.peach, C.coral],
    draw: (p) => (
      <>
        <path d="M24 12c0-4 4-4 4-8M34 12c0-4 4-4 4-8" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".9" className="idle-bob" />
        <path d="M44 26h4a8 8 0 0 1 0 16h-4" stroke={p(C.peach)} strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="12" y="18" width="34" height="38" rx="10" fill={p(C.peach)} />
        <path d="M29 44c-6-4-8-7-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 3-2 6-8 10z" fill={p(C.coral)} />
        <Hi cx={19} cy={25} rx={3} ry={7} r={0} />
      </>
    ),
  },
  plant: {
    colors: [C.coral, C.sage, C.mint],
    draw: (p) => (
      <>
        <g className="idle-sway">
          <ellipse cx="24" cy="24" rx="7" ry="15" fill={p(C.sage)} transform="rotate(-30 24 24)" />
          <ellipse cx="40" cy="22" rx="7" ry="15" fill={p(C.mint)} transform="rotate(28 40 22)" />
          <ellipse cx="32" cy="18" rx="6" ry="14" fill={p(C.sage)} />
        </g>
        <path d="M16 36h32l-4 20a4 4 0 0 1-4 3H24a4 4 0 0 1-4-3z" fill={p(C.coral)} />
        <rect x="13" y="33" width="38" height="8" rx="4" fill={p(C.coral)} />
        <Hi cx={21} cy={36} rx={4} ry={1.6} r={0} />
      </>
    ),
  },
  heart: {
    colors: [C.coral],
    draw: (p) => (
      <>
        <path d="M32 55C14 43 6 33 6 22 6 13 13 8 20 8c6 0 10 4 12 8 2-4 6-8 12-8 7 0 14 5 14 14 0 11-8 21-26 33z" fill={p(C.coral)} />
        <Hi cx={18} cy={18} rx={6} ry={4} r={-35} />
      </>
    ),
  },
  star: {
    colors: [C.butter],
    draw: (p) => (
      <>
        <polygon points={starPoints(32, 34, 26, 12)} fill={p(C.butter)} stroke={p(C.butter)} strokeWidth="6" strokeLinejoin="round" />
        <circle cx="26" cy="33" r="2.4" fill={C.cocoa} />
        <circle cx="38" cy="33" r="2.4" fill={C.cocoa} />
        <path d="M28 39q4 4 8 0" stroke={C.cocoa} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <ellipse cx="22" cy="38" rx="2.5" ry="1.6" fill={C.pink} />
        <ellipse cx="42" cy="38" rx="2.5" ry="1.6" fill={C.pink} />
        <Hi cx={27} cy={22} rx={4} ry={2.4} r={-30} />
      </>
    ),
  },
  envelope: {
    colors: [C.cream, C.peach, C.coral],
    draw: (p) => (
      <g className="env-root">
        <rect x="6" y="16" width="52" height="36" rx="9" fill={p(C.peach)} />
        <path d="M9 48l17-13M55 48L38 35" stroke={tint(C.peach, -0.2)} strokeWidth="2" strokeLinecap="round" />
        <path className="env-flap" d="M9 18q23 22 46 0z" fill={p(C.cream)} stroke={tint(C.peach, -0.15)} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M32 42c-4-3-6-5-6-7a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 2-2 4-6 7z" fill={p(C.coral)} />
        <Hi cx={14} cy={21} rx={4} ry={1.6} r={0} />
      </g>
    ),
  },
  bulb: {
    colors: [C.butter, C.sky],
    draw: (p) => (
      <>
        <circle cx="32" cy="26" r="18" fill={p(C.butter)} />
        <rect x="24" y="42" width="16" height="12" rx="4" fill={p(C.sky)} />
        <path d="M24 47h16" stroke="#fff" strokeWidth="2" opacity=".8" />
        <path d="M28 30q4-6 8 0" stroke={tint(C.butter, -0.45)} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <Hi cx={24} cy={18} rx={5} ry={3} r={-35} />
      </>
    ),
  },
  pin: {
    colors: [C.coral, C.cream],
    draw: (p) => (
      <>
        <ellipse cx="32" cy="59" rx="9" ry="2.6" fill="rgba(190,120,90,.25)" />
        <path d="M32 58S12 38 12 24C12 13 21 6 32 6s20 7 20 18c0 14-20 34-20 34z" fill={p(C.coral)} />
        <circle cx="32" cy="24" r="7.5" fill={p(C.cream)} />
        <Hi cx={22} cy={15} rx={4.5} ry={2.6} r={-35} />
      </>
    ),
  },
  megaphone: {
    colors: [C.lav, C.coral],
    draw: (p) => (
      <>
        <path d="M14 26l26-14v40L14 38z" fill={p(C.lav)} />
        <rect x="8" y="24" width="12" height="16" rx="5" fill={p(C.coral)} />
        <rect x="16" y="38" width="8" height="14" rx="4" fill={p(C.coral)} />
        <ellipse cx="41" cy="32" rx="5" ry="20" fill={p(C.lav)} />
        <path d="M50 22q5 3 5 10M50 42q5-3 5-10" stroke={C.coral} strokeWidth="2.8" fill="none" strokeLinecap="round" className="idle-bob" />
        <Hi cx={24} cy={23} rx={5} ry={1.8} r={-28} />
      </>
    ),
  },
  handshake: {
    colors: [C.peach, C.mint, C.sky, C.pink],
    draw: (p) => (
      <>
        <rect x="2" y="26" width="16" height="18" rx="6" fill={p(C.mint)} />
        <rect x="46" y="26" width="16" height="18" rx="6" fill={p(C.sky)} />
        <path d="M14 30l12-8c3-2 6-2 9 0l15 10c3 2 2 7-2 7h-4l-2 4c-2 3-5 3-7 2l-4 3c-3 2-6 1-7-1L14 40z" fill={p(C.peach)} />
        <path d="M30 31l6 5M33 40l-4-3" stroke={tint(C.peach, -0.35)} strokeWidth="2" strokeLinecap="round" />
        <path d="M32 18c-3-2-5-4-5-6a2.6 2.6 0 0 1 5-1 2.6 2.6 0 0 1 5 1c0 2-2 4-5 6z" fill={p(C.pink)} className="idle-bob" />
        <Hi cx={24} cy={27} rx={4} ry={1.6} r={-30} />
      </>
    ),
  },
  clapper: {
    colors: [C.lav, C.coral],
    draw: (p) => (
      <>
        <rect x="8" y="26" width="48" height="30" rx="8" fill={p(C.lav)} />
        <g transform="rotate(-14 10 22)">
          <rect x="8" y="14" width="48" height="11" rx="5" fill={p(C.coral)} />
          <path d="M20 15l-4 9M32 15l-4 9M44 15l-4 9" stroke={C.cream} strokeWidth="4" strokeLinecap="round" />
        </g>
        <rect x="14" y="34" width="22" height="4" rx="2" fill={C.cream} opacity=".9" />
        <rect x="14" y="42" width="14" height="4" rx="2" fill={C.cream} opacity=".7" />
        <Hi cx={18} cy={30} rx={5} ry={1.6} r={0} />
      </>
    ),
  },
  phone: {
    colors: [C.lav, C.sky],
    draw: (p) => (
      <>
        <rect x="16" y="4" width="32" height="56" rx="10" fill={p(C.lav)} />
        <rect x="20" y="10" width="24" height="40" rx="5" fill={p(C.sky)} />
        <circle cx="32" cy="55" r="2.4" fill="#fff" />
        <path d="M29 24v10l8-5z" fill={C.cocoa} strokeLinejoin="round" />
        <Hi cx={22} cy={10} rx={3} ry={1.4} r={0} />
      </>
    ),
  },
  code: {
    colors: [C.sky],
    draw: (p) => (
      <>
        <rect x="6" y="10" width="52" height="44" rx="16" fill={p(C.sky)} />
        <path d="M24 24l-8 8 8 8M40 24l8 8-8 8M35 20l-6 24" stroke={C.cocoa} strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Hi cx={18} cy={17} rx={6} ry={2.4} r={-15} />
      </>
    ),
  },
  home: {
    colors: [C.butter, C.coral, C.mint],
    draw: (p) => (
      <>
        <rect x="14" y="28" width="36" height="28" rx="8" fill={p(C.butter)} />
        <path d="M8 31L32 10l24 21" stroke={p(C.coral)} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="27" y="40" width="10" height="16" rx="5" fill={p(C.mint)} />
        <Hi cx={20} cy={33} rx={3.5} ry={1.6} r={0} />
      </>
    ),
  },
  path: {
    colors: [C.peach, C.coral, C.mint],
    draw: (p) => (
      <>
        <path d="M12 54c18 0 8-18 22-18s10-16 18-16" stroke={p(C.peach)} strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M12 54c18 0 8-18 22-18s10-16 18-16" stroke="#fff" strokeWidth="2" strokeDasharray="2 6" fill="none" strokeLinecap="round" />
        <rect x="49" y="6" width="4" height="18" rx="2" fill={C.cocoa} opacity=".7" />
        <path d="M53 7h9l-3 4 3 4h-9z" fill={p(C.coral)} strokeLinejoin="round" />
        <circle cx="12" cy="54" r="5" fill={p(C.mint)} />
      </>
    ),
  },
  dots: {
    colors: [C.coral, C.mint, C.butter],
    draw: (p) => (
      <>
        <circle cx="14" cy="32" r="8" fill={p(C.coral)} />
        <circle cx="32" cy="32" r="8" fill={p(C.mint)} />
        <circle cx="50" cy="32" r="8" fill={p(C.butter)} />
      </>
    ),
  },
  server: {
    colors: [C.butter, C.coral],
    draw: (p) => (
      <>
        <rect x="8" y="8" width="48" height="14" rx="6" fill={p(C.butter)} />
        <rect x="8" y="25" width="48" height="14" rx="6" fill={p(C.butter)} />
        <rect x="8" y="42" width="48" height="14" rx="6" fill={p(C.butter)} />
        <circle cx="46" cy="15" r="2.6" fill={p(C.coral)} />
        <circle cx="46" cy="32" r="2.6" fill={p(C.coral)} />
        <circle cx="46" cy="49" r="2.6" fill={p(C.coral)} />
        <path d="M15 15h16M15 32h16M15 49h16" stroke={tint(C.butter, -0.45)} strokeWidth="2.6" strokeLinecap="round" />
        <Hi cx={16} cy={11} rx={5} ry={1.4} r={0} />
      </>
    ),
  },
  database: {
    colors: [C.lav],
    draw: (p) => (
      <>
        <path d="M10 16v32c0 5 10 9 22 9s22-4 22-9V16" fill={p(C.lav)} />
        <path d="M10 27c0 5 10 9 22 9s22-4 22-9M10 38c0 5 10 9 22 9s22-4 22-9" stroke={tint(C.lav, -0.35)} strokeWidth="2.2" fill="none" />
        <ellipse cx="32" cy="16" rx="22" ry="9" fill={p(C.lav)} stroke={tint(C.lav, -0.25)} strokeWidth="1.5" />
        <Hi cx={22} cy={14} rx={7} ry={2.2} r={-8} />
      </>
    ),
  },
  layers: {
    colors: [C.lav, C.pink, C.sky],
    draw: (p) => (
      <>
        <path d="M32 40L6 28l26-12 26 12z" fill={p(C.sky)} stroke={p(C.sky)} strokeWidth="5" strokeLinejoin="round" transform="translate(0 14)" />
        <path d="M32 40L6 28l26-12 26 12z" fill={p(C.pink)} stroke={p(C.pink)} strokeWidth="5" strokeLinejoin="round" transform="translate(0 7)" />
        <path d="M32 40L6 28l26-12 26 12z" fill={p(C.lav)} stroke={p(C.lav)} strokeWidth="5" strokeLinejoin="round" />
        <Hi cx={26} cy={24} rx={6} ry={2} r={-22} />
      </>
    ),
  },
  medal: {
    colors: [C.butter, C.coral, C.sky],
    draw: (p) => (
      <>
        <path d="M20 4h10l6 18H26zM44 4H34l-6 18h10z" fill={p(C.sky)} strokeLinejoin="round" />
        <path d="M20 4h10l6 18H26z" fill={p(C.coral)} />
        <circle cx="32" cy="40" r="18" fill={p(C.butter)} />
        <polygon points={starPoints(32, 41, 9, 4.2)} fill={tint(C.butter, -0.35)} stroke={tint(C.butter, -0.35)} strokeWidth="2" strokeLinejoin="round" />
        <Hi cx={24} cy={32} rx={5} ry={2.6} r={-35} />
      </>
    ),
  },
  briefcase: {
    colors: [C.sky, C.coral, C.cream],
    draw: (p) => (
      <>
        <path d="M22 18v-4a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v4" stroke={p(C.coral)} strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="6" y="18" width="52" height="34" rx="10" fill={p(C.sky)} />
        <path d="M6 32h52" stroke={tint(C.sky, -0.3)} strokeWidth="2.4" />
        <rect x="27" y="28" width="10" height="9" rx="3" fill={p(C.coral)} />
        <circle cx="48" cy="46" r="11" fill={p(C.cream)} stroke={tint(C.sky, -0.2)} strokeWidth="1.5" />
        <path d="M48 40v6l4 3" stroke={C.cocoa} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Hi cx={16} cy={23} rx={6} ry={2} r={0} />
      </>
    ),
  },
  cap: {
    colors: [C.grape, C.lav, C.butter],
    draw: (p) => (
      <>
        <path d="M18 30v12c0 5 6 9 14 9s14-4 14-9V30" fill={p(C.lav)} />
        <path d="M32 12L4 25l28 13 28-13z" fill={p(C.grape)} stroke={p(C.grape)} strokeWidth="4" strokeLinejoin="round" />
        <path d="M52 28v14" stroke={C.cocoa} strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
        <circle cx="52" cy="45" r="4" fill={p(C.butter)} />
        <Hi cx={24} cy={21} rx={6} ry={2} r={-22} />
      </>
    ),
  },
  people: {
    colors: [C.peach, C.mint, C.lav],
    draw: (p) => (
      <>
        <rect x="6" y="38" width="26" height="20" rx="10" fill={p(C.mint)} />
        <rect x="32" y="38" width="26" height="20" rx="10" fill={p(C.lav)} />
        <circle cx="19" cy="26" r="10" fill={p(C.peach)} />
        <circle cx="45" cy="26" r="10" fill={p(C.peach)} />
        <path d="M15 28q4 3 8 0M41 28q4 3 8 0" stroke={C.cocoa} strokeWidth="2" fill="none" strokeLinecap="round" />
        <Hi cx={15} cy={21} rx={3} ry={1.6} />
        <Hi cx={41} cy={21} rx={3} ry={1.6} />
      </>
    ),
  },
};

/** Puffy clay icon drawn with SVG gradients (decorative unless `label` is given). */
export function ClayIcon({
  name,
  size = 48,
  className,
  label,
}: {
  name: IconName;
  size?: number | string;
  className?: string;
  label?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const a = art[name];
  const ids = new Map(a.colors.map((c, i) => [c, `${uid}g${i}`] as const));
  const p: Paint = (c) => {
    const id = ids.get(c);
    return id ? `url(#${id})` : c;
  };
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      overflow="visible"
      focusable="false"
    >
      <defs>
        {a.colors.map((c) => (
          <Grad key={c} id={ids.get(c) ?? ""} c={c} />
        ))}
      </defs>
      {a.draw(p)}
    </svg>
  );
}
