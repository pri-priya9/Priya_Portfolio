"use client";
import { useEffect, useId, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { pointer } from "@/lib/pointer";
import { qualityStore } from "@/lib/tier";
import { useQualityTier } from "@/hooks/useQuality";
import { spawnCrumbs } from "@/lib/crumbs";
import { play } from "@/lib/sound";
import { ClayIcon } from "@/components/clay/icons";
import { cn } from "@/lib/cn";

export type MascotPose = "wave" | "typing" | "laptopWave" | "holdingPin" | "holdingEnvelope" | "holdingClapper";

const SKIN = "#FFD9C4";
const HAIR = "#5A3B2C";
const MINT = "#BFE5D3";
const MINT_D = "#93CDB3";
const LAV = "#D3C2F2";
const PINK = "#F9BCC8";
const COCOA = "#4A3426";

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}skin`} cx="35%" cy="28%" r="80%">
        <stop offset="0" stopColor="#FFF0E6" />
        <stop offset=".55" stopColor={SKIN} />
        <stop offset="1" stopColor="#EFAE92" />
      </radialGradient>
      <radialGradient id={`${id}hair`} cx="32%" cy="22%" r="85%">
        <stop offset="0" stopColor="#9A6B51" />
        <stop offset=".5" stopColor={HAIR} />
        <stop offset="1" stopColor="#3E271C" />
      </radialGradient>
      <radialGradient id={`${id}mint`} cx="30%" cy="20%" r="90%">
        <stop offset="0" stopColor="#F0FBF5" />
        <stop offset=".45" stopColor={MINT} />
        <stop offset="1" stopColor={MINT_D} />
      </radialGradient>
      <radialGradient id={`${id}lav`} cx="30%" cy="25%" r="85%">
        <stop offset="0" stopColor="#F5F0FF" />
        <stop offset=".5" stopColor={LAV} />
        <stop offset="1" stopColor="#A893DB" />
      </radialGradient>
      <radialGradient id={`${id}desk`} cx="30%" cy="10%" r="100%">
        <stop offset="0" stopColor="#FFF7E0" />
        <stop offset=".5" stopColor="#FFE49E" />
        <stop offset="1" stopColor="#E8BF6A" />
      </radialGradient>
      <radialGradient id={`${id}peach`} cx="30%" cy="10%" r="100%">
        <stop offset="0" stopColor="#FFEDE4" />
        <stop offset=".5" stopColor="#FFD6C2" />
        <stop offset="1" stopColor="#EDAD92" />
      </radialGradient>
      <radialGradient id={`${id}floor`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="rgba(190,120,90,.28)" />
        <stop offset="1" stopColor="rgba(190,120,90,0)" />
      </radialGradient>
    </defs>
  );
}

/** Head in local coordinates (0,0 = face centre). */
function Head({ id, x, y, assistant = false }: { id: string; x: number; y: number; assistant?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-m="head">
        <ellipse cx="0" cy="6" rx="56" ry="52" fill={`url(#${id}hair)`} />
        <path d="M-54 2C-56-66 56-66 54 2" stroke={`url(#${id}lav)`} strokeWidth="10" fill="none" strokeLinecap="round" />
        <g data-m="bun">
          <circle cx="0" cy="-58" r="22" fill={`url(#${id}hair)`} />
          <ellipse cx="-7" cy="-66" rx="7" ry="4" fill="#fff" opacity=".22" transform="rotate(-25 -7 -66)" />
          <rect x="-14" y="-41" width="28" height="9" rx="4.5" fill={PINK} />
        </g>
        <ellipse cx="0" cy="10" rx="44" ry="42" fill={`url(#${id}skin)`} />
        <path d="M-45 4C-44-34 44-34 45 4C34-8 16-14 6-5C-4-16-26-14-45 4Z" fill={`url(#${id}hair)`} />
        <g data-m="eyes">
          <g data-m="pupils">
            <ellipse cx="-16" cy="12" rx="7.5" ry="9.5" fill={COCOA} />
            <ellipse cx="16" cy="12" rx="7.5" ry="9.5" fill={COCOA} />
            <circle cx="-13.5" cy="8" r="3" fill="#fff" />
            <circle cx="18.5" cy="8" r="3" fill="#fff" />
            <circle cx="-18" cy="16" r="1.4" fill="#fff" opacity=".8" />
            <circle cx="14" cy="16" r="1.4" fill="#fff" opacity=".8" />
          </g>
        </g>
        <ellipse cx="-29" cy="28" rx="8.5" ry="5.5" fill={PINK} opacity=".85" />
        <ellipse cx="29" cy="28" rx="8.5" ry="5.5" fill={PINK} opacity=".85" />
        <path d="M-7 30Q0 37 7 30" stroke={COCOA} strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="-20" cy="-8" rx="10" ry="5" fill="#fff" opacity=".28" transform="rotate(-20 -20 -8)" />
        <rect x="-64" y="-14" width="20" height="34" rx="10" fill={`url(#${id}lav)`} />
        <rect x="44" y="-14" width="20" height="34" rx="10" fill={`url(#${id}lav)`} />
        <ellipse cx="-57" cy="-6" rx="3.5" ry="6" fill="#fff" opacity=".55" />
        <ellipse cx="51" cy="-6" rx="3.5" ry="6" fill="#fff" opacity=".55" />
        {assistant && <g>
          <path d="M56 12v12q0 13-22 13" stroke="#7756b4" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M56 11v12" stroke="#e8dbff" strokeWidth="2" strokeLinecap="round" />
          <rect x="21" y="31" width="17" height="11" rx="5.5" fill="#68469f" />
          <path d="M25 34h8" stroke="#dcc4ff" strokeWidth="2" strokeLinecap="round" />
        </g>}
      </g>
    </g>
  );
}

function Hoodie({ id, dx = 0 }: { id: string; dx?: number }) {
  return (
    <g transform={`translate(${dx} 0)`}>
      <rect x="106" y="136" width="28" height="40" rx="12" fill={`url(#${id}skin)`} />
      <path d="M50 300C48 214 74 172 120 170C166 172 192 214 190 300Z" fill={`url(#${id}mint)`} />
      <path d="M82 178Q120 210 158 178Q150 164 120 164Q90 164 82 178Z" fill={MINT_D} />
      <path d="M108 186v26M132 186v26" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="108" cy="214" r="3.6" fill={PINK} />
      <circle cx="132" cy="214" r="3.6" fill={PINK} />
      <rect x="92" y="246" width="56" height="28" rx="14" fill="#fff" opacity=".3" />
      <ellipse cx="80" cy="200" rx="10" ry="16" fill="#fff" opacity=".35" transform="rotate(25 80 200)" />
    </g>
  );
}

function Arm({ d, id }: { d: string; id: string }) {
  return (
    <>
      <path d={d} stroke={MINT_D} strokeWidth="26" fill="none" strokeLinecap="round" />
      <path d={d} stroke={`url(#${id}mint)`} strokeWidth="21" fill="none" strokeLinecap="round" transform="translate(-1.5 -1.5)" />
    </>
  );
}

function Hand({ x, y, id, r = 12 }: { x: number; y: number; id: string; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={`url(#${id}skin)`} />;
}

function Standing({ id, pose }: { id: string; pose: MascotPose }) {
  const prop = pose === "holdingPin" ? "pin" : pose === "holdingEnvelope" ? "envelope" : "clapper";
  return (
    <>
      <ellipse cx="120" cy="286" rx="90" ry="10" fill={`url(#${id}floor)`} />
      <g data-m="body">
        <Hoodie id={id} />
        {pose === "wave" ? (
          <>
            <Arm id={id} d="M66 200Q56 236 62 268" />
            <g data-m="wave-arm">
              <Arm id={id} d="M174 198Q196 176 204 142" />
              <Hand id={id} x={206} y={128} r={13} />
              <ellipse cx="196" cy="122" rx="4.5" ry="7" fill={SKIN} transform="rotate(-30 196 122)" />
            </g>
          </>
        ) : (
          <>
            <Arm id={id} d="M66 200Q58 238 98 240" />
            <Arm id={id} d="M174 200Q182 238 142 240" />
            <g data-m="prop" transform="translate(86 176)">
              <ClayIcon name={prop} size={68} />
            </g>
            <Hand id={id} x={98} y={238} r={11} />
            <Hand id={id} x={142} y={238} r={11} />
          </>
        )}
      </g>
      <Head id={id} x={120} y={96} />
    </>
  );
}

function Typing({ id, wave = false, assistant = false }: { id: string; wave?: boolean; assistant?: boolean }) {
  return (
    <>
      <g data-m="body">
        <Hoodie id={id} dx={50} />
        {wave ? (
          // left arm raised, waving hello; right hand keeps typing
          <g data-m="wave-arm" data-origin="116 198" data-rot="16">
            <Arm id={id} d="M116 200Q88 180 80 146" />
            <Hand id={id} x={78} y={132} r={13} />
            <ellipse cx="68" cy="128" rx="4.5" ry="7" fill={SKIN} transform="rotate(30 68 128)" />
          </g>
        ) : (
          <Arm id={id} d="M116 200Q108 236 142 240" />
        )}
        <Arm id={id} d="M224 200Q232 236 198 240" />
        {!wave && (
          <g data-m="tap-l">
            <Hand id={id} x={148} y={236} r={10} />
          </g>
        )}
        <g data-m="tap-r">
          <Hand id={id} x={192} y={236} r={10} />
        </g>
      </g>
      <Head id={id} x={170} y={92} assistant={assistant} />
      <rect x="118" y="166" width="104" height="74" rx="14" fill={`url(#${id}lav)`} />
      <path d="M170 212c-6-4-9-7-9-10a4.5 4.5 0 0 1 9-1.5 4.5 4.5 0 0 1 9 1.5c0 3-3 6-9 10z" fill={PINK} />
      <ellipse cx="136" cy="176" rx="8" ry="3" fill="#fff" opacity=".6" />
      <rect x="6" y="238" width="328" height="22" rx="11" fill={`url(#${id}desk)`} />
      <rect x="20" y="254" width="300" height="50" rx="16" fill={`url(#${id}peach)`} />
      <ellipse cx="60" cy="244" rx="30" ry="3.5" fill="#fff" opacity=".55" />
      <rect x="102" y="234" width="136" height="9" rx="4.5" fill="#B9A5E6" />
      <g transform="translate(22 180)">
        <ClayIcon name="mug" size={62} />
      </g>
      <g transform="translate(250 150)">
        <ClayIcon name="plant" size={88} />
      </g>
    </>
  );
}

/** Original clay mascot with four poses (+ clapper variant). Purely decorative. */
export function Mascot({
  pose,
  className,
  interactive = true,
  headOnly = false,
  viewBox,
  assistant = false,
}: {
  pose: MascotPose;
  className?: string;
  interactive?: boolean;
  headOnly?: boolean;
  /** Custom SVG viewBox crop (overrides headOnly). */
  viewBox?: string;
  /** Adds a headset microphone for the portfolio's voice companion. */
  assistant?: boolean;
}) {
  const raw = useId();
  const id = raw.replace(/[^a-zA-Z0-9]/g, "") + "m";
  const seated = pose === "typing" || pose === "laptopWave";
  const root = useRef<SVGSVGElement>(null);
  const q = useQualityTier();

  useEffect(() => {
    const svg = root.current;
    if (!svg || !q.ready) return;
    const pupils = svg.querySelector<SVGGElement>('[data-m="pupils"]');
    const eyes = svg.querySelector<SVGGElement>('[data-m="eyes"]');
    const head = svg.querySelector<SVGGElement>('[data-m="head"]');
    const bun = svg.querySelector<SVGGElement>('[data-m="bun"]');
    const body = svg.querySelector<SVGGElement>('[data-m="body"]');
    const waveArm = svg.querySelector<SVGGElement>('[data-m="wave-arm"]');
    const tapL = svg.querySelector<SVGGElement>('[data-m="tap-l"]');
    const tapR = svg.querySelector<SVGGElement>('[data-m="tap-r"]');
    const prop = svg.querySelector<SVGGElement>('[data-m="prop"]');

    const ctx = gsap.context(() => {
      if (q.reduced || q.tier === "low") return;
      const idle = gsap.timeline({ paused: true });
      if (body) idle.to(body, { scaleY: 1.025, transformOrigin: "50% 100%", duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
      if (head) idle.to(head, { y: -3, rotate: 2, transformOrigin: "50% 80%", duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
      if (bun) idle.to(bun, { rotate: 8, y: -2, transformOrigin: "50% 100%", duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0.2);
      if (waveArm)
        idle.to(waveArm, { rotate: Number(waveArm.dataset.rot ?? -16), svgOrigin: waveArm.dataset.origin ?? "174 198", duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
      if (tapL) idle.to(tapL, { y: -5, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
      if (tapR) idle.to(tapR, { y: -5, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0.12);
      if (prop) idle.to(prop, { y: -4, rotate: 4, transformOrigin: "50% 50%", duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);

      let visible = false;
      let blinkT = 0;
      let frame = 0;
      const blink = () => {
        if (!visible || document.hidden) return;
        if (eyes) gsap.to(eyes, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.07, yoyo: true, repeat: 1 });
        blinkT = window.setTimeout(blink, 1800 + Math.random() * 3200);
      };
      const tick = () => {
        frame = 0;
        if (!pupils || !visible || document.hidden) return;
        const r = svg.getBoundingClientRect();
        const vb = svg.viewBox.baseVal;
        const ex = r.left + (r.width * ((seated ? 170 : 120) - vb.x)) / vb.width;
        const ey = r.top + (r.height * ((seated ? 104 : 108) - vb.y)) / vb.height;
        const dx = pointer.x - ex;
        const dy = pointer.y - ey;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(d / 160, 1);
        gsap.set(pupils, { x: (dx / d) * 5 * k, y: (dy / d) * 4 * k });
        if (head) gsap.set(head, { x: (dx / d) * 2.2 * k });
      };
      const scheduleGaze = () => { if (visible && q.finePointer && q.tier === "high" && !frame) frame = requestAnimationFrame(tick); };
      const sync = () => {
        window.clearTimeout(blinkT);
        if (visible && !document.hidden) {
          idle.play();
          blinkT = window.setTimeout(blink, 1500);
        } else {
          idle.pause();
          cancelAnimationFrame(frame); frame = 0;
        }
      };
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
      io.observe(svg);
      window.addEventListener("pointermove", scheduleGaze, { passive: true });
      window.addEventListener("scroll", scheduleGaze, { passive: true });
      document.addEventListener("visibilitychange", sync);
      return () => {
        io.disconnect();
        window.clearTimeout(blinkT);
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", scheduleGaze);
        window.removeEventListener("scroll", scheduleGaze);
        document.removeEventListener("visibilitychange", sync);
      };
    }, svg);
    return () => ctx.revert();
  }, [pose, seated, q.ready, q.reduced, q.tier, q.finePointer]);

  const poke = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!interactive) return;
    const svg = root.current;
    const target = svg?.querySelector('[data-m="root"]');
    play("boing");
    spawnCrumbs(e.clientX, e.clientY, 10);
    if (!target || qualityStore.get().reduced) return;
    gsap
      .timeline()
      .to(target, { scaleX: 1.12, scaleY: 0.86, transformOrigin: "50% 100%", duration: 0.1, ease: "power2.out" })
      .to(target, { scaleX: 0.94, scaleY: 1.08, duration: 0.12 })
      .to(target, { scaleX: 1, scaleY: 1, duration: 0.8, ease: "elastic.out(1, 0.35)" });
  };

  const typing = seated;
  return (
    <svg
      ref={root}
      viewBox={viewBox ?? (headOnly ? (typing ? "96 18 148 148" : "46 22 148 148") : typing ? "0 0 340 290" : "0 0 240 290")}
      className={cn("block h-auto select-none", interactive && "cursor-pointer", className)}
      aria-hidden="true"
      focusable="false"
      onPointerDown={poke}
      data-cursor={interactive ? "star" : undefined}
    >
      <Defs id={id} />
      <g data-m="root">{typing ? <Typing id={id} wave={pose === "laptopWave"} assistant={assistant} /> : <Standing id={id} pose={pose} />}</g>
    </svg>
  );
}
