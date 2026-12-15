"use client";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { useQualityTier } from "@/hooks/useQuality";
import { ContactIcon } from "@/components/contact/ContactIcon";
import { ContactDecor, ContactPortrait } from "@/components/contact/ContactDecor";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import "@/components/contact/contact.css";

export function Contact() {
  const q = useQualityTier();
  const c = site.contact;
  const animated = q.ready && !q.reduced && q.tier !== "low";
  return <Section id="contact" labelledBy="contact-title" className="contact-reference-section py-12 md:py-16 lg:pl-8 lg:pr-12 xl:pl-10">
    <div className="contact-world" data-animated={animated}>
      <ContactDecor />
      <div className="contact-content">
        <header className="contact-header">
          <span className="contact-eyebrow"><ContactIcon name="mail" />{c.eyebrow}</span>
          <span className="contact-title-rays" aria-hidden="true"><i /><i /><i /></span>
          <h2 id="contact-title">{c.title}</h2>
          <span className="contact-title-rays contact-title-rays-right" aria-hidden="true"><i /><i /><i /></span>
          <p>{c.body}</p>
          <svg className="contact-header-underline" viewBox="0 0 112 15" fill="none" aria-hidden="true"><path d="M3 9Q56 0 108 11" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
        </header>
        <div className="contact-grid">
          <div className="contact-card-slot"><ContactPortrait kind="welcome" /><ContactDetails /></div>
          <div className="contact-card-slot"><ContactPortrait kind="phone" /><ContactForm /></div>
        </div>
      </div>
    </div>
  </Section>;
}