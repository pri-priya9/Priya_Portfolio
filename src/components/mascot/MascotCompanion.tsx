"use client";
import { AnimatePresence, motion } from "motion/react";
import { Mascot, type MascotPose } from "./Mascot";
import { useStore } from "@/hooks/useStore";
import { activeSection } from "@/lib/sections";
import { useQualityTier } from "@/hooks/useQuality";

const poseFor: Record<string, MascotPose> = {
  home: "wave",
  about: "wave",
  journey: "typing",
  skills: "typing",
  experience: "typing",
  projects: "typing",
  contact: "holdingEnvelope",
};

/** Small mascot that reacts to the current section (desktop only). */
export function MascotCompanion() {
  const q = useQualityTier();
  const section = useStore(activeSection, "home");
  if (!q.ready || !q.desktop || !q.finePointer || section === "home" || section === "about" || section === "contact") return null;
  const pose = poseFor[section] ?? "wave";
  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-40 hidden w-[118px] lg:block" aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pose}
          className="pointer-events-auto"
          initial={q.reduced ? false : { scaleY: 0.2, scaleX: 1.3, y: 40, opacity: 0 }}
          animate={{ scaleY: 1, scaleX: 1, y: 0, opacity: 1 }}
          exit={q.reduced ? undefined : { scaleY: 0.3, scaleX: 1.2, y: 30, opacity: 0, transition: { duration: 0.16 } }}
          transition={{ type: "spring", stiffness: 260, damping: 14 }}
          style={{ transformOrigin: "50% 100%" }}
        >
          <Mascot pose={pose} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
