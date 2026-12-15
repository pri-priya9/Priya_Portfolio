"use client";
import type { JourneySceneName, Tone } from "@/content/site";
import { journeyArt } from "@/content/journey-art";
import { PortfolioImage } from "@/components/ui/PortfolioImage";

/** Reference-style 3D art: only the milestone nearest the reader animates. */
export function JourneyScene({ kind, active, animated }: { kind: JourneySceneName; tone: Tone; active: boolean; animated: boolean }) {
  return <div aria-hidden="true" data-journey-scene={kind} data-scene-active={active && animated} className="journey-art">
    <div className="journey-art-float"><PortfolioImage src={journeyArt[kind]} alt="" sizes="(max-width: 480px) 86px, (max-width: 800px) 110px, 150px" quality={85} placeholder="blur" className="journey-art-image" /></div>
  </div>;
}
