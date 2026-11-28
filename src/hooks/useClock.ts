"use client";
import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const fmt =
  typeof Intl !== "undefined"
    ? new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: site.timezone })
    : null;

function subscribe(fn: () => void): () => void {
  const id = window.setInterval(fn, 15_000);
  return () => window.clearInterval(id);
}
const snap = (): string => (fmt ? fmt.format(new Date()) : "");

/** Live IST clock string, e.g. "04:32 pm". Empty during SSR. */
export function useIstClock(): string {
  return useSyncExternalStore(subscribe, snap, () => "");
}

const greet = (): string => {
  const h = new Date().getHours();
  const g = site.hero.greetings;
  return h < 12 ? g.morning : h < 17 ? g.afternoon : g.evening;
};
/** Greeting based on the visitor's local time. */
export function useGreeting(): string {
  return useSyncExternalStore(subscribe, greet, () => "Hello");
}
