import { Fragment } from "react";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { AboutIllustration, AboutCodeSticker, AboutAccentRays, AboutTargetSticker } from "@/components/about/AboutIllustration";
import "@/components/about/about.css";
import { ClayIcon } from "@/components/clay/icons";
import { cn } from "@/lib/cn";

/** Renders **bold** and [[highlighted]] words from site.ts copy. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i} className={cn("about-rich-strong font-bold text-cocoa", p.includes("Bachelor of Computer") && "about-degree-highlight")}>{p.slice(2, -2)}</strong>;
        if (p.startsWith("[[")) return <span key={i} className="about-rich-highlight rounded-md bg-sky/25 px-0.5 font-semibold text-[#3E6DB0]">{p.slice(2, -2)}</span>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

function TopicHeading({ id, title, emoji }: { id: string; title: string; emoji: string }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="about-topic-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/90 bg-white/80 text-2xl shadow-[0_3px_10px_rgba(190,120,90,.08)]">
        {emoji}
      </span>
      <h3 id={id} className="text-xl leading-tight sm:text-2xl">{title}</h3>
    </div>
  );
}

export function About() {
  const a = site.about;
  const greetingWords = a.greeting.split(" ");
  return (
    <Section id="about" labelledBy="about-title" className="pt-8 sm:pt-10 md:pt-10 lg:pt-12 lg:pl-8 lg:pr-12 xl:pl-10">
      <div className="mx-auto max-w-[1800px]" data-pop-group>
        <div className="text-center">
          <h2 id="about-title" data-pop className="text-[2.6rem] md:text-6xl">
            {a.titleStart} <span className="text-[#3E6DB0]">{a.titleHighlight}</span>
          </h2>
          <span
            data-pop
            aria-hidden="true"
            className="mx-auto mt-4 block h-3 w-24 rounded-full"
            style={{ background: "linear-gradient(180deg,#e3eefc,#BFD6F5 50%,#8fb2e6)", boxShadow: "2px 3px 6px rgba(62,109,176,.3), inset 1px 1px 2px rgba(255,255,255,.9)" }}
          />
        </div>

        <article aria-labelledby="about-greeting" className="about-reference-panel clay clay--card tone-white mt-8 p-5 sm:p-8 md:mt-10 lg:p-12 xl:p-14">
          <div data-pop className="about-reference-intro grid items-center gap-5 border-b border-cocoa/10 pb-4 md:grid-cols-[0.65fr_1.35fr] md:gap-10">
            <div className="mx-auto w-full max-w-[260px] md:max-w-[320px]">
              <AboutIllustration />
            </div>
            <div className="about-reference-copy min-w-0">
              <h3 id="about-greeting" className="text-balance text-center text-[2.125rem] leading-tight sm:text-[2.5rem] md:text-left xl:text-[3.5rem]">{greetingWords.slice(0, 2).join(" ")}{" "}<span className="about-greeting-gradient">{greetingWords.slice(2).join(" ")}</span></h3>
              <p className="mt-4 text-pretty text-lg leading-[1.75] text-cocoa-soft sm:text-xl xl:text-[21px]">
                <Rich text={a.intro} />
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:gap-6">
            <section data-pop aria-labelledby="about-education" className="about-topic-card about-card-education min-w-0 rounded-[28px] border border-sky/45 bg-sky/15 p-5 sm:p-7">
              <AboutAccentRays />
              <TopicHeading id="about-education" title={a.education.title} emoji={a.education.emoji} />
              <p className="mt-5 text-pretty text-[17px] leading-[1.85] text-cocoa-soft">
                <Rich text={a.education.text} />
              </p>
            </section>

            <section data-pop aria-labelledby="about-development" className="about-topic-card about-card-development min-w-0 rounded-[28px] border border-lavender/45 bg-lavender/15 p-5 sm:p-7">
              <AboutCodeSticker />
              <TopicHeading id="about-development" title={a.development.title} emoji={a.development.emoji} />
              <p className="mt-5 text-pretty text-[17px] leading-[1.85] text-cocoa-soft">
                <Rich text={a.development.text} />
              </p>
              <p id="about-technologies" className="mt-5 text-sm font-bold text-cocoa">{a.development.technologiesLabel}</p>
              <ul aria-labelledby="about-technologies" className="mt-3 flex flex-wrap gap-2">
                {a.development.technologies.map((technology) => (
                  <li key={technology} className="rounded-xl border border-lavender/45 bg-white/80 px-3 py-1.5 text-sm font-semibold text-[#6E52BE]">
                    {technology}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section data-pop aria-labelledby="about-experience" className="about-topic-card about-card-experience mt-8 rounded-[28px] border border-peach/60 bg-peach/10 p-5 sm:p-7">
            <TopicHeading id="about-experience" title={a.experience.title} emoji={a.experience.emoji} />
            <p className="mt-5 text-pretty text-[17px] leading-[1.85] text-cocoa-soft">{a.experience.intro}</p>
            <ul className="about-experience-timeline mt-5 space-y-4">
              {a.experience.items.map((item) => (
                <li key={item.name} className="flex gap-3 text-[17px] leading-[1.85] text-cocoa-soft">
                  <span aria-hidden="true" className="about-timeline-dot mt-3 h-2 w-2 shrink-0 rounded-full bg-coral" />
                  <p><strong className="font-bold text-cocoa">{item.name}:</strong>{" "}{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section data-pop aria-labelledby="about-ventures" className="mt-8">
            <TopicHeading id="about-ventures" title={a.ventures.title} emoji={a.ventures.emoji} />
            <div className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-6">
              {a.ventures.items.map((venture) => (
                <div key={venture.title} className={cn("about-topic-card about-venture-card min-w-0 rounded-[28px] border p-5 sm:p-7", venture.tone === "mint" ? "about-venture-mint border-mint/70 bg-mint/20" : "about-venture-lavender border-lavender/60 bg-lavender/20")}>
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className={cn("clay clay--blob flex h-12 w-12 shrink-0 items-center justify-center", `tone-${venture.tone}`)}>
                      <ClayIcon name={venture.icon} size={30} />
                    </span>
                    <h4 className="text-xl leading-snug">{venture.title}</h4>
                  </div>
                  <p className="mt-4 text-pretty text-[17px] leading-[1.85] text-cocoa-soft">{venture.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section data-pop aria-labelledby="about-vision" className="about-topic-card about-card-vision mt-8 rounded-[28px] border border-butter/65 bg-butter/20 p-5 sm:p-7">
            <AboutTargetSticker />
            <TopicHeading id="about-vision" title={a.vision.title} emoji={a.vision.emoji} />
            <p className="mt-5 text-pretty text-[17px] leading-[1.85] text-cocoa-soft">
              <Rich text={a.vision.text} />
            </p>
          </section>
        </article>
      </div>
    </Section>
  );
}
