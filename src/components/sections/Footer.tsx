"use client";
import { site } from "@/content/site";
import { goTo } from "@/lib/scroll";

/** Frosted-glass surface (blur + translucent white + bright rim). */
const glass =
  "border border-white/70 bg-white/35 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_10px_30px_rgba(190,120,90,.18)]";

/** Minimal full-width glass footer: brand on the left, copyright in the middle, back-to-top on the right. */
export function Footer() {
  const f = site.footer;

  return (
    <footer className="pb-dock relative overflow-x-clip pt-8 lg:pb-0">
      {/* soft colour orbs behind the glass so the blur shows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -left-10 bottom-0 h-40 w-56 rounded-full bg-[#F28B6B]/45 blur-2xl" />
        <span className="absolute bottom-2 left-[38%] h-36 w-60 rounded-full bg-[#BFD6F5]/70 blur-2xl" />
        <span className="absolute -right-8 bottom-0 h-40 w-56 rounded-full bg-[#D3C2F2]/80 blur-2xl" />
        <span className="absolute bottom-6 left-[18%] h-24 w-32 rounded-full bg-[#FFE49E]/70 blur-2xl" />
        <span className="absolute bottom-4 right-[22%] h-28 w-40 rounded-full bg-[#F9BCC8]/75 blur-2xl" />
      </div>

      <div className={`relative w-full rounded-t-[32px] px-5 py-5 sm:px-8 lg:px-12 ${glass}`}>
        <div className="flex flex-col items-center gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6">
          {/* brand (left) */}
          <div className="flex items-center gap-3 lg:justify-self-start">
            <a
              href="#home"
              aria-label="Priya Yadav, back to top"
              className={`flex h-11 w-12 items-center justify-center rounded-full font-display text-lg font-bold transition-transform duration-300 [transition-timing-function:var(--spring)] hover:scale-110 active:scale-95 ${glass}`}
            >
              PY
            </a>
            <p className="whitespace-nowrap font-display text-xl font-bold xl:text-2xl">{site.name}</p>
          </div>

          {/* copyright (centre) */}
          <p className="text-center text-sm font-semibold md:text-[15px]">
            © {f.year} {f.credit}. <span className="text-cocoa-soft">{f.note}</span>
          </p>

          {/* back to top (right) */}
          <button
            type="button"
            onClick={(e) => goTo("home", { x: e.clientX, y: e.clientY })}
            className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-1.5 font-display font-bold transition-transform duration-300 [transition-timing-function:var(--spring)] hover:-translate-y-1 hover:scale-105 active:scale-95 lg:justify-self-end ${glass}`}
            aria-label={f.backToTop}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 14l6-6 6 6" stroke="#4A3426" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {f.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
