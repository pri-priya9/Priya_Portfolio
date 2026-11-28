"use client";
import { MotionDirector } from "./MotionDirector";
import { ClayCursor } from "./ClayCursor";
import { ClayScrollbar } from "./ClayScrollbar";
import { Preloader } from "./Preloader";
import { MascotCompanion } from "@/components/mascot/MascotCompanion";
import { Toasts } from "@/components/ui/Chrome";

/** Everything that lives above the page: preloader, cursor, scrollbar, companion, toasts, wipe. */
export function GlobalLayer() {
  return (
    <>
      <Preloader />
      <MotionDirector />
      <ClayScrollbar />
      <MascotCompanion />
      <Toasts />
      <ClayCursor />
      <div id="blob-wipe" aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden" />
    </>
  );
}
