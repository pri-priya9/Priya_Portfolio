/** Shared pointer + tilt state, read inside rAF loops (no React renders). */
export const pointer = { x: -1, y: -1, active: false, tiltX: 0, tiltY: 0, lastTap: 0 };

let started = false;
export function startPointer(): () => void {
  if (started || typeof window === "undefined") return () => undefined;
  started = true;
  pointer.x = window.innerWidth / 2;
  pointer.y = window.innerHeight / 3;
  const move = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  };
  const down = (e: PointerEvent) => {
    move(e);
    pointer.lastTap = performance.now();
  };
  const orient = (e: DeviceOrientationEvent) => {
    if (e.gamma == null || e.beta == null) return;
    pointer.tiltX = Math.max(-1, Math.min(1, e.gamma / 30));
    pointer.tiltY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
  };
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down, { passive: true });
  window.addEventListener("deviceorientation", orient, { passive: true });
  return () => {
    started = false;
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", down);
    window.removeEventListener("deviceorientation", orient);
  };
}
