import { createStore } from "./store";

export type Tier = "high" | "medium" | "low";
export type Quality = { tier: Tier; reduced: boolean; finePointer: boolean; desktop: boolean; ready: boolean };

const SERVER: Quality = { tier: "low", reduced: false, finePointer: false, desktop: false, ready: false };
export const qualityStore = createStore<Quality>(SERVER);
export const serverQuality = (): Quality => SERVER;

let forcedCap: Tier | null = null;
const rank: Record<Tier, number> = { low: 0, medium: 1, high: 2 };

function compute(): Quality {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const desktop = window.matchMedia("(min-width: 1024px)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 8;
  const mem = nav.deviceMemory ?? 8;
  let tier: Tier = finePointer && desktop ? "high" : "medium";
  if (reduced || cores <= 4 || mem <= 4) tier = "low";
  if (forcedCap && rank[forcedCap] < rank[tier]) tier = forcedCap;
  return { tier, reduced, finePointer, desktop, ready: true };
}

function apply(): void {
  const next = compute();
  const prev = qualityStore.get();
  if (
    prev.ready &&
    prev.tier === next.tier &&
    prev.reduced === next.reduced &&
    prev.finePointer === next.finePointer &&
    prev.desktop === next.desktop
  )
    return;
  document.documentElement.dataset.tier = next.tier;
  qualityStore.set(next);
}

let started = false;
export function startQuality(): () => void {
  if (started) return () => undefined;
  started = true;
  apply();
  const mqs = ["(prefers-reduced-motion: reduce)", "(pointer: fine)", "(min-width: 1024px)"].map((q) =>
    window.matchMedia(q),
  );
  mqs.forEach((m) => m.addEventListener("change", apply));
  return () => {
    started = false;
    mqs.forEach((m) => m.removeEventListener("change", apply));
  };
}

/** Called by the FPS sampler when frames stay slow. */
export function downgrade(): void {
  const t = qualityStore.get().tier;
  if (t === "low") return;
  forcedCap = t === "high" ? "medium" : "low";
  apply();
}
