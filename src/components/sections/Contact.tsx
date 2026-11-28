"use client";
import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { gsap } from "@/lib/gsap";
import { site, type IconName, type Tone } from "@/content/site";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ClayIcon } from "@/components/clay/icons";
import { Mascot } from "@/components/mascot/Mascot";
import { toast } from "@/lib/toast";
import { spawnCrumbs } from "@/lib/crumbs";
import { qualityStore } from "@/lib/tier";
import { useQualityTier } from "@/hooks/useQuality";
import { cn } from "@/lib/cn";

const c = site.contact;

/* ───────────── decorations ───────────── */

function Cloud({ className }: { className?: string }) {
  const puff = { background: "radial-gradient(circle at 30% 25%, #fff, #FFFDF9 60%, #EFE7F7)", boxShadow: "inset -4px -6px 10px rgba(150,120,200,.18), 6px 10px 16px rgba(110,82,190,.16)" } as CSSProperties;
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
      <div className="idle-float relative h-14 w-28">
        <span className="absolute bottom-0 left-0 h-9 w-full rounded-full" style={puff} />
        <span className="absolute bottom-3 left-5 h-11 w-11 rounded-full" style={puff} />
        <span className="absolute bottom-3 left-12 h-14 w-14 rounded-full" style={puff} />
      </div>
    </div>
  );
}

/* ───────────── left box ───────────── */

function InfoRow({ icon, tone, label, children }: { icon: IconName; tone: Tone; label: string; children: ReactNode }) {
  return (
    <li data-jelly className="clay clay--tile tone-white flex flex-1 items-center gap-4 p-4">
      <span className={cn("clay clay--blob flex h-14 w-14 shrink-0 items-center justify-center", `tone-${tone}`)}>
        <ClayIcon name={icon} size={34} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-lg font-bold">{label}</p>
        <div className="break-words text-cocoa-soft">{children}</div>
      </div>
    </li>
  );
}

type SocialItem = { label: string; sub: string; url: string; tone: Tone; glyph: ReactNode };

/** Big clay social tile: pops in with a bounce, bobs gently, lifts on hover. */
function SocialTile({ item, reduced }: { item: SocialItem; reduced: boolean }) {
  const soon = item.url.startsWith("TODO_");
  const inner = (
    <>
      <span className="clay clay--blob tone-white idle-bob flex h-14 w-14 items-center justify-center font-display text-xl font-bold">{item.glyph}</span>
      <span className="font-display text-lg font-bold leading-tight">{item.label}</span>
      <span className="break-words text-[13px] font-semibold leading-snug text-cocoa-soft">{item.sub}</span>
    </>
  );
  const cls = cn("clay clay--tile flex h-full w-full flex-col items-center gap-1.5 px-2 py-4 text-center", `tone-${item.tone}`);
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 44, scale: 0.7, rotate: -6 },
        show: { opacity: 1, y: 0, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 240, damping: 13 } },
      }}
      whileHover={reduced ? undefined : { y: -8, scale: 1.06, rotate: 1.5 }}
      whileTap={{ scale: 0.94 }}
      className="min-w-0"
    >
      {soon ? (
        <button type="button" onClick={() => toast(c.follow.soon)} aria-label={`${item.label}: coming soon`} className={cls}>
          {inner}
        </button>
      ) : (
        <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.label} (opens in a new tab)`} className={cls}>
          {inner}
        </a>
      )}
    </motion.li>
  );
}

function InfoBox() {
  const q = useQualityTier();
  const copy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    try {
      await navigator.clipboard.writeText(site.email);
      toast(c.copied);
    } catch {
      toast(site.email);
    }
    spawnCrumbs(r.left + r.width / 2, r.top + r.height / 2, 10);
  };
  const [github, twitter] = site.socials.extra;
  const socials: SocialItem[] = [
    { label: "Twitter", sub: c.follow.soon, url: twitter.url, tone: "butter", glyph: "X" },
    { label: "LinkedIn", sub: site.socials.linkedin.handle, url: site.socials.linkedin.url, tone: "sky", glyph: <span className="text-[#27508A]">in</span> },
    { label: "GitHub", sub: c.follow.soon, url: github.url, tone: "lavender", glyph: "Gh" },
    {
      label: "Instagram",
      sub: site.socials.instagram.handle,
      url: site.socials.instagram.url,
      tone: "pink",
      glyph: (
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="6" fill="none" stroke="#C2476A" strokeWidth="2.6" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="#C2476A" strokeWidth="2.6" />
          <circle cx="17.2" cy="6.8" r="1.4" fill="#C2476A" />
        </svg>
      ),
    },
  ];

  return (
    <div className="relative mt-40 min-w-0 lg:mt-0">
      {/* waving character peeking over the card */}
      <div className="pointer-events-none absolute -top-[8.4rem] left-1/2 z-0 w-[170px] -translate-x-1/2 sm:-top-[9.8rem] sm:w-[200px]" aria-hidden="true">
        <div className="pointer-events-auto">
          <Mascot pose="wave" viewBox="40 8 190 168" className="w-full" />
        </div>
      </div>
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[-18px] z-20 h-11 w-14 rounded-[50%]"
        style={{
          marginLeft: -86,
          background: "radial-gradient(circle at 32% 26%, #FFF0E6, #FFD9C4 55%, #EFAE92)",
          boxShadow: "inset 3px 3px 6px rgba(255,255,255,.8), inset -3px -4px 8px rgba(190,120,90,.25), 3px 6px 10px rgba(190,120,90,.28)",
        }}
      />

      <div data-pop className="clay clay--card tone-cream relative z-10 flex h-full min-w-0 flex-col gap-6 p-4 sm:p-8" style={{ ["--r" as string]: "44px" }}>
        <h3 className="text-3xl text-[#6E52BE] md:text-4xl">{c.info.title}</h3>
        <ul className="flex flex-1 flex-col gap-4">
          <InfoRow icon="envelope" tone="sky" label={c.info.emailLabel}>
            <div className="flex flex-wrap items-center gap-2">
              <a href={`mailto:${site.email}`} className="font-semibold underline-offset-4 hover:underline">
                {site.email}
              </a>
              <button
                type="button"
                onClick={copy}
                data-cursor="copy"
                aria-label={`Copy email address ${site.email}`}
                className="clay clay--button tone-mint min-h-9 px-3 py-0.5 font-display text-sm font-bold"
              >
                {c.copyLabel}
              </button>
            </div>
          </InfoRow>
          <InfoRow icon="phone" tone="lavender" label={c.info.phoneLabel}>
            <a href={c.info.phoneHref} className="whitespace-nowrap font-semibold underline-offset-4 hover:underline">
              {c.info.phone}
            </a>
          </InfoRow>
          <InfoRow icon="pin" tone="pink" label={c.info.addressLabel}>
            <span className="font-semibold">{c.info.address}</span>
          </InfoRow>
        </ul>

        {/* follow me: highlighted block, full width of the box */}
        <div className="clay clay--tile tone-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-2xl font-bold text-[#6E52BE]">{c.follow.title}</p>
            <span aria-hidden="true" className="idle-bob">
              <ClayIcon name="heart" size={30} />
            </span>
          </div>
          <motion.ul
            aria-label="Social links"
            className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4"
            initial={q.reduced ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
          >
            {socials.map((s) => (
              <SocialTile key={s.label} item={s} reduced={q.reduced} />
            ))}
          </motion.ul>
        </div>
      </div>
    </div>
  );
}

/* ───────────── right box: message form ───────────── */

type Values = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

function Field({
  id,
  label,
  icon,
  tone,
  error,
  multiline,
  children,
}: {
  id: string;
  label: string;
  icon: IconName;
  tone: Tone;
  error?: string;
  multiline?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="ml-4 font-display text-lg font-bold">
        {label}
      </label>
      <div
        className={cn(
          "clay clay--input mt-1.5 flex gap-2 p-1.5 pr-4 focus-within:outline-4 focus-within:outline-offset-2 focus-within:outline-[#8A6FD1]",
          multiline ? "items-start" : "items-center",
          error && "outline-3 outline-offset-2 outline-[#A8452B]",
        )}
        style={multiline ? ({ ["--r" as string]: "34px" } as CSSProperties) : undefined}
      >
        <span className={cn("clay clay--blob flex h-11 w-11 shrink-0 items-center justify-center", `tone-${tone}`)}>
          <ClayIcon name={icon} size={26} />
        </span>
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="ml-4 mt-1 text-sm font-bold text-[#A8452B]">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = "w-full min-w-0 flex-1 bg-transparent px-1 py-2.5 font-semibold text-cocoa outline-none placeholder:font-medium placeholder:text-cocoa-soft/70";

function MessageForm() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const f = c.form;
  const [v, setV] = useState<Values>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const heart = useRef<HTMLSpanElement>(null);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV((o) => ({ ...o, [k]: e.target.value }));
    if (errors[k]) setErrors((o) => ({ ...o, [k]: undefined }));
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Errors = {};
    (Object.keys(v) as (keyof Values)[]).forEach((k) => {
      if (!v[k].trim()) next[k] = f.errorRequired;
    });
    if (!next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) next.email = f.errorEmail;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (Object.keys(next) as (keyof Values)[])[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    // No server: open the visitor's email app with the message filled in.
    const body = [`Name: ${v.name.trim()}`, `Email: ${v.email.trim()}`, "", v.message.trim()].join("\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent(v.subject.trim())}&body=${encodeURIComponent(body)}`;
    const r = e.currentTarget.getBoundingClientRect();
    toast(f.success);
    spawnCrumbs(r.left + r.width / 2, r.bottom - 60, 12);
    setSent(true);
    const h = heart.current;
    if (h && !qualityStore.get().reduced) {
      gsap.fromTo(h, { y: 0, scale: 0.3, opacity: 1, rotate: 0 }, { y: -130, scale: 1.3, rotate: 16, opacity: 0, duration: 1.1, ease: "power2.out" });
    }
    window.setTimeout(() => {
      window.location.href = href;
      setV({ name: "", email: "", subject: "", message: "" });
      setSent(false);
    }, 700);
  };

  const err = (k: keyof Values) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${uid}-${k}-error` : undefined });

  return (
    <div className="relative mt-40 min-w-0 lg:mt-0">
      {/* mascot peeking over the card */}
      <div className="pointer-events-none absolute -top-[9.3rem] left-1/2 z-0 w-[160px] -translate-x-1/2 sm:-top-[11rem] sm:w-[190px]" aria-hidden="true">
        <span className="idle-bob absolute -top-4 left-1/2 z-10 -translate-x-1/2">
          <ClayIcon name="heart" size={34} />
        </span>
        <div className="pointer-events-auto">
          <Mascot pose="holdingEnvelope" viewBox="40 8 160 168" className="w-full" />
        </div>
      </div>
      {/* clay hands resting on the card edge */}
      {[-1, 1].map((side) => (
        <span
          key={side}
          aria-hidden="true"
          className="absolute left-1/2 top-[-18px] z-20 h-11 w-14 rounded-[50%]"
          style={{
            marginLeft: side * 82 - 28,
            background: "radial-gradient(circle at 32% 26%, #FFF0E6, #FFD9C4 55%, #EFAE92)",
            boxShadow: "inset 3px 3px 6px rgba(255,255,255,.8), inset -3px -4px 8px rgba(190,120,90,.25), 3px 6px 10px rgba(190,120,90,.28)",
          }}
        />
      ))}

      <form
        data-pop
        onSubmit={submit}
        noValidate
        className="clay clay--card tone-cream relative z-10 flex w-full min-w-0 flex-col gap-5 p-4 sm:p-8"
        style={{ ["--r" as string]: "44px" }}
        aria-label={f.title}
      >
        <h3 className="text-center text-3xl text-[#6E52BE] md:text-4xl">{f.title}</h3>

        <Field id={`${uid}-name`} label={f.name.label} icon="people" tone="lavender" error={errors.name}>
          <input id={`${uid}-name`} type="text" autoComplete="name" value={v.name} onChange={set("name")} placeholder={f.name.placeholder} className={inputCls} {...err("name")} />
        </Field>
        <Field id={`${uid}-email`} label={f.email.label} icon="envelope" tone="sky" error={errors.email}>
          <input id={`${uid}-email`} type="email" autoComplete="email" value={v.email} onChange={set("email")} placeholder={f.email.placeholder} className={inputCls} {...err("email")} />
        </Field>
        <Field id={`${uid}-subject`} label={f.subject.label} icon="bulb" tone="butter" error={errors.subject}>
          <input id={`${uid}-subject`} type="text" value={v.subject} onChange={set("subject")} placeholder={f.subject.placeholder} className={inputCls} {...err("subject")} />
        </Field>
        <Field id={`${uid}-message`} label={f.message.label} icon="megaphone" tone="pink" error={errors.message} multiline>
          <textarea id={`${uid}-message`} rows={5} value={v.message} onChange={set("message")} placeholder={f.message.placeholder} className={cn(inputCls, "clay-scroll resize-none pt-3")} {...err("message")} />
        </Field>

        <div className="relative mt-1">
          <span ref={heart} className="pointer-events-none absolute left-1/2 top-0 -ml-5 opacity-0" aria-hidden="true">
            <ClayIcon name="heart" size={40} />
          </span>
          <button
            type="submit"
            disabled={sent}
            className="clay clay--button tone-coral flex min-h-14 w-full items-center justify-center gap-3 px-6 py-3 font-display text-xl font-bold disabled:opacity-80"
          >
            <ClayIcon name="envelope" size={30} />
            {sent ? "Sending…" : f.button}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ───────────── section ───────────── */

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title" className="min-h-[100svh] px-3 sm:px-5 lg:pl-8 lg:pr-12">
      <div
        className="clay clay--card relative mx-auto flex min-h-[calc(100svh-9rem)] w-full max-w-[1800px] flex-col justify-center overflow-hidden px-3 pb-16 pt-14 sm:px-8 md:px-14 lg:pb-28 lg:pt-16"
        style={{ background: "radial-gradient(130% 120% at 15% 5%, #F5F0FF 0%, #D3C2F2 40%, #F9BCC8 100%)", ["--r" as string]: "48px" }}
        data-pop-group
      >
        {/* clouds and plants */}
        <Cloud className="left-[4%] top-8 hidden scale-90 md:block" />
        <Cloud className="right-[6%] top-14 hidden scale-110 md:block" />
        <Cloud className="right-[34%] top-5 hidden opacity-80 lg:block" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-4 hidden lg:block">
          <ClayIcon name="plant" size={120} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-3 right-4 hidden lg:block">
          <ClayIcon name="plant" size={120} />
        </div>

        <div className="relative text-center">
          <Eyebrow tone="white">
            <ClayIcon name="envelope" size={20} /> {c.eyebrow}
          </Eyebrow>
          <h2 id="contact-title" data-split className="mx-auto mt-4 max-w-4xl text-[2.4rem] leading-[1.05] md:text-6xl">
            {c.title}
          </h2>
          <p data-pop className="mx-auto mt-4 max-w-xl">
            {c.body}
          </p>
        </div>

        <div className="relative mt-2 grid grid-cols-[minmax(0,1fr)] gap-8 lg:mt-48 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch lg:gap-10">
          <InfoBox />
          <MessageForm />
        </div>
      </div>
    </Section>
  );
}
