import { Fragment } from "react";
import { site, type IconName } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Mascot } from "@/components/mascot/Mascot";
import { ClayIcon } from "@/components/clay/icons";
import { cn } from "@/lib/cn";

/** Renders **bold** and [[highlighted]] words from site.ts copy. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i} className="font-bold text-cocoa">{p.slice(2, -2)}</strong>;
        if (p.startsWith("[[")) return <span key={i} className="font-semibold text-[#3E6DB0]">{p.slice(2, -2)}</span>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

/** Four simple icons that circle around the girl, each inside a frosted-glass bubble. */
const orbit: { icon: IconName; pos: string; tint: string }[] = [
  { icon: "code", pos: "left-1/2 top-0 -translate-x-1/2", tint: "rgba(191,214,245,.75)" },
  { icon: "heart", pos: "right-0 top-1/2 -translate-y-1/2", tint: "rgba(249,188,200,.75)" },
  { icon: "bulb", pos: "bottom-0 left-1/2 -translate-x-1/2", tint: "rgba(255,228,158,.8)" },
  { icon: "laptop", pos: "left-0 top-1/2 -translate-y-1/2", tint: "rgba(211,194,242,.8)" },
];

/** Left-side scene: the girl sits at her laptop and waves hello, skill logos circle around her. */
function AboutBuddy() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]" aria-hidden="true">
      <div className="clay clay--blob tone-peach idle-breathe absolute inset-[15%]" />

      {/* orbiting icons: the ring spins, each glass bubble counter-spins so its icon stays upright */}
      <div className="idle-spin absolute inset-[1%]">
        {orbit.map((o) => (
          <div key={o.icon} className={cn("absolute", o.pos)}>
            <div className="idle-spin-rev">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/80 shadow-[inset_0_2px_0_rgba(255,255,255,.95),inset_0_-6px_12px_rgba(255,255,255,.25),0_12px_28px_rgba(110,82,190,.22)] backdrop-blur-md md:h-16 md:w-16"
                style={{ background: `linear-gradient(145deg, rgba(255,255,255,.75) 0%, ${o.tint} 100%)` }}
              >
                <ClayIcon name={o.icon} size={34} />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* girl at the laptop, waving */}
      <div className="absolute inset-x-[10%] top-[24%]">
        <Mascot pose="laptopWave" className="w-full" />
      </div>

      <div className="idle-bob absolute left-[17%] top-[24%]">
        <span className="clay clay--pill tone-white relative block px-4 py-2 font-display text-lg font-bold">
          {site.about.hello}
          <span className="absolute -bottom-1.5 left-6 h-4 w-4 rotate-45 rounded-[5px] bg-white" style={{ zIndex: -2 }} />
        </span>
      </div>
    </div>
  );
}

export function About() {
  const a = site.about;
  return (
    <Section id="about" labelledBy="about-title" className="lg:pl-8 lg:pr-12 xl:pl-10">
      <div className="mx-auto max-w-[1800px]" data-pop-group>
        <div className="text-center">
          <h2 id="about-title" data-split className="text-[2.6rem] md:text-6xl">
            {a.titleStart} <span className="text-[#3E6DB0]">{a.titleHighlight}</span>
          </h2>
          <span
            data-pop
            aria-hidden="true"
            className="mx-auto mt-4 block h-3 w-24 rounded-full"
            style={{ background: "linear-gradient(180deg,#e3eefc,#BFD6F5 50%,#8fb2e6)", boxShadow: "2px 3px 6px rgba(62,109,176,.3), inset 1px 1px 2px rgba(255,255,255,.9)" }}
          />
        </div>

        <article data-pop className="clay clay--card tone-white mt-12 grid items-center gap-8 p-6 sm:p-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:p-12 lg:p-16">
          <AboutBuddy />
          <div>
            <p className="font-display text-3xl font-bold leading-tight md:text-4xl">{a.greeting}</p>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-cocoa-soft md:text-lg">
              {a.bio.map((p) => (
                <p key={p.slice(0, 24)}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 md:col-span-2 xl:grid-cols-4" aria-label="Highlights">
            {a.highlights.map((h, i) => (
              <li
                key={h.title}
                data-pop
                className="transition-[translate,scale] duration-500 [transition-timing-function:var(--spring)] hover:-translate-y-2 hover:scale-[1.04]"
              >
                <div
                  data-jelly
                  className={cn("clay clay--tile flex h-full flex-col items-center gap-3 px-6 py-8 text-center", `tone-${h.tone}`)}
                >
                  <span className={cn("clay clay--blob tone-white idle-bob flex h-16 w-16 items-center justify-center", `idle-d${i + 1}`)}>
                    <ClayIcon name={h.icon} size={40} />
                  </span>
                  <h3 className="mt-1 text-2xl">{h.title}</h3>
                  <p className="text-[16px] font-semibold leading-relaxed text-cocoa-soft">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}
