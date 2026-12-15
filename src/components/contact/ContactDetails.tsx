"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { toast } from "@/lib/toast";
import { spawnCrumbs } from "@/lib/crumbs";
import { ContactIcon, type ContactIconName } from "./ContactIcon";

const c = site.contact;

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true); toast(c.copied);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
      spawnCrumbs(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, 8);
    } catch { toast(value); }
  };
  return <button type="button" className="contact-copy" onClick={copy} aria-label={`Copy ${label.toLowerCase()}: ${value}`}>
    <ContactIcon name={copied ? "check" : "copy"} /><span className="contact-copy-label">{copied ? c.copied : c.copyLabel}</span>
  </button>;
}

function InfoRow({ icon, label, value, href }: { icon: ContactIconName; label: string; value: string; href?: string }) {
  return <li className={`contact-info-row contact-info-${icon}`}>
    <span className="contact-info-icon"><ContactIcon name={icon} /></span>
    <div className="contact-info-copy"><p>{label}</p>{href ? <a href={href}>{value}</a> : <span>{value}</span>}</div>
    <CopyButton value={value} label={label} />
  </li>;
}

export function ContactDetails() {
  const [github, twitter] = site.socials.extra;
  const socials = [
    { label: "Twitter", logo: "x", url: twitter.url },
    { label: "LinkedIn", logo: "linkedin", url: site.socials.linkedin.url },
    { label: "GitHub", logo: "github", url: github.url },
    { label: "Instagram", logo: "instagram", url: site.socials.instagram.url },
  ];
  return <article className="contact-card contact-details-card" aria-labelledby="contact-info-title">
    <div className="contact-card-heading"><span className="contact-heading-icon"><ContactIcon name="person" /></span><h3 id="contact-info-title">{c.info.title}</h3></div>
    <ul className="contact-info-list">
      <InfoRow icon="mail" label={c.info.emailLabel} value={site.email} href={`mailto:${site.email}`} />
      <InfoRow icon="phone" label={c.info.phoneLabel} value={c.info.phone} href={c.info.phoneHref} />
      <InfoRow icon="pin" label={c.info.addressLabel} value={c.info.address} />
    </ul>
    <div className="contact-follow">
      <div className="contact-follow-title"><h4>{c.follow.title}</h4><svg viewBox="0 0 100 30" fill="none" aria-hidden="true"><path d="M2 22c13 7 26 4 33-7 11-19-10-19-5-5 6 16 14-14 23-5 11 12-20 30-29 19 13 14 41-5 74-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></div>
      <ul className="contact-socials" aria-label="Social links">{socials.map(social => {
        const pending = social.url.startsWith("TODO_");
        const content = <><span className="contact-social-circle"><img src={`/logos/${social.logo}.svg`} alt="" width="28" height="28" /></span><span className="contact-social-name">{social.label}</span></>;
        return <li key={social.label} data-brand={social.logo}>{pending ?
          <button type="button" className="contact-social-link" onClick={() => toast(c.follow.soon)} aria-label={`${social.label}: coming soon`}>{content}</button> :
          <a className="contact-social-link" href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`${social.label} (opens in a new tab)`}>{content}</a>}
        </li>;
      })}</ul>
    </div>
  </article>;
}
