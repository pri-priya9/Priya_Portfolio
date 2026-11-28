import { gsap } from "./gsap";
import { qualityStore } from "./tier";

const COLORS = ["#F28B6B", "#BFE5D3", "#FFE49E", "#BFD6F5", "#D3C2F2", "#F9BCC8", "#FFD6C2"];
const MAX = 40;
let layer: HTMLDivElement | null = null;
const pool: HTMLDivElement[] = [];
let alive = 0;

function ensure(): HTMLDivElement {
  if (layer && document.body.contains(layer)) return layer;
  layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, { position: "fixed", inset: "0", pointerEvents: "none", zIndex: "95", overflow: "hidden" });
  document.body.appendChild(layer);
  for (let i = 0; i < MAX; i++) {
    const d = document.createElement("div");
    d.style.cssText =
      "position:absolute;left:0;top:0;width:10px;height:10px;border-radius:50%;opacity:0;will-change:transform,opacity;";
    layer.appendChild(d);
    pool.push(d);
  }
  return layer;
}

/** Bursts colourful clay crumbs at a viewport point. Pooled, max 40 alive. */
export function spawnCrumbs(x: number, y: number, requested = 10): void {
  const q = qualityStore.get();
  if (q.tier === "low" || q.reduced) return;
  ensure();
  const count = Math.min(q.tier === "high" ? requested : Math.ceil(requested * 0.6), MAX - alive);
  for (let i = 0; i < count; i++) {
    const el = pool.find((p) => p.dataset.busy !== "1");
    if (!el) return;
    el.dataset.busy = "1";
    alive++;
    const size = 6 + Math.random() * 8;
    const color = COLORS[(Math.random() * COLORS.length) | 0];
    const star = Math.random() < 0.3;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.borderRadius = star ? "30%" : "50%";
    el.style.background = `radial-gradient(circle at 30% 30%, #fff 0%, ${color} 45%, ${color} 100%)`;
    el.style.boxShadow = "1px 2px 3px rgba(190,120,90,.35)";
    const ang = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 70;
    const dx = Math.cos(ang) * speed;
    const up = Math.sin(ang) * speed - 40;
    gsap.set(el, { x: x - size / 2, y: y - size / 2, scale: 0.4, opacity: 1, rotate: star ? 45 : 0 });
    const tl = gsap.timeline({
      onComplete: () => {
        el.dataset.busy = "0";
        alive--;
        gsap.set(el, { opacity: 0 });
      },
    });
    tl.to(el, { scale: 1, duration: 0.15, ease: "back.out(3)" }, 0)
      .to(el, { x: `+=${dx}`, duration: 0.9, ease: "power1.out" }, 0)
      .to(el, { y: `+=${up}`, duration: 0.3, ease: "power2.out" }, 0)
      .to(el, { y: `+=${110 + Math.random() * 60}`, duration: 0.6, ease: "power2.in" }, 0.3)
      .to(el, { opacity: 0, scale: 0.5, duration: 0.3 }, 0.6);
  }
}
