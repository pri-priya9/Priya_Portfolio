"use client";
import { useSyncExternalStore } from "react";
import { qualityStore, serverQuality, type Quality } from "@/lib/tier";

/** Quality tier (high / medium / low) plus reduced-motion and pointer info. */
export function useQualityTier(): Quality {
  return useSyncExternalStore(qualityStore.subscribe, qualityStore.get, serverQuality);
}
