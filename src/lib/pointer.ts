/** Shared pointer state; event-driven, with no orientation sensor or React renders. */
export const pointer = { x: -1, y: -1, active: false, lastTap: 0 };

let consumers = 0;
let stop: (() => void) | null = null;
export function startPointer(): () => void {
  if (typeof window === "undefined") return () => undefined;
  if (++consumers === 1) {
    pointer.x = window.innerWidth / 2;
    pointer.y = window.innerHeight / 3;
    const move = (event: PointerEvent) => { pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true; };
    const down = (event: PointerEvent) => { move(event); pointer.lastTap = performance.now(); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    stop = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", down); };
  }
  let stopped = false;
  return () => { if (stopped) return; stopped = true; if (--consumers === 0) { stop?.(); stop = null; } };
}
