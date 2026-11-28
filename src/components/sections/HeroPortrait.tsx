import Image from "next/image";
import type { IconName } from "@/content/site";
import { ClayIcon } from "@/components/clay/icons";
import { cn } from "@/lib/cn";

const RING_SHADOW = "inset 6px 6px 12px rgba(255,255,255,.9), inset -8px -10px 18px rgba(190,120,90,.2), 12px 18px 34px rgba(190,120,90,.28)";

/** Glass bubbles that circle around the photo. */
const orbit: { icon: IconName; pos: string; tint: string }[] = [
  { icon: "code", pos: "left-1/2 top-0 -translate-x-1/2", tint: "rgba(191,214,245,.8)" },
  { icon: "megaphone", pos: "right-0 top-1/2 -translate-y-1/2", tint: "rgba(211,194,242,.85)" },
  { icon: "laptop", pos: "bottom-0 left-1/2 -translate-x-1/2", tint: "rgba(191,229,211,.85)" },
  { icon: "handshake", pos: "left-0 top-1/2 -translate-y-1/2", tint: "rgba(249,188,200,.8)" },
];

/**
 * Big round profile photo. The photo itself stays perfectly still and sharp;
 * all the motion lives around it (spinning dotted ring with glass bubbles).
 */
export function HeroPortrait({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto aspect-square w-full">
      {/* soft clay halo behind everything */}
      <span aria-hidden="true" className="clay clay--blob tone-peach absolute inset-[8%] opacity-80" />

      {/* orbit: dotted ring + glass bubbles (ring spins, bubbles counter-spin to stay upright) */}
      <div aria-hidden="true" className="idle-spin absolute inset-0">
        <span className="absolute inset-[3%] rounded-full border-[3px] border-dashed border-white/90" />
        {orbit.map((o) => (
          <div key={o.icon} className={cn("absolute", o.pos)}>
            <div className="idle-spin-rev">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/80 shadow-[inset_0_2px_0_rgba(255,255,255,.95),0_12px_26px_rgba(110,82,190,.22)] backdrop-blur-md md:h-16 md:w-16"
                style={{ background: `linear-gradient(145deg, rgba(255,255,255,.75) 0%, ${o.tint} 100%)` }}
              >
                <ClayIcon name={o.icon} size={34} />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* the photo: round clay frame, static, no zoom, no overlay so it stays clear */}
      <div
        className="absolute inset-[10%] rounded-full p-[10px]"
        style={{ background: "linear-gradient(160deg, #FFFFFF 0%, #FFE9DD 55%, #F9BCC8 100%)", boxShadow: RING_SHADOW }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-cream">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            quality={90}
            sizes="(max-width: 1024px) 80vw, 480px"
            className="origin-[50%_20%] scale-[1.16] object-cover object-[50%_16%]"
          />
        </div>
      </div>
    </div>
  );
}
