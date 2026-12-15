"use client";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/content/site";
import { toast } from "@/lib/toast";
import { useQualityTier } from "@/hooks/useQuality";
import { ContactIcon, type ContactIconName } from "./ContactIcon";
import { contactEmailHref, validateContact, type ContactValues, type ContactErrors } from "./contact-form";

function Field({ id, label, icon, error, multiline, children }: { id: string; label: string; icon: ContactIconName; error?: string; multiline?: boolean; children: ReactNode }) {
  return <div className="contact-field-group">
    <label htmlFor={id} className="sr-only">{label}</label>
    <div className={`contact-field${multiline ? " contact-field-multiline" : ""}`} data-invalid={Boolean(error)}>
      <span className="contact-field-icon" data-icon={icon}><ContactIcon name={icon} /></span>{children}
    </div>
    {error && <p id={`${id}-error`} role="alert" className="contact-field-error">{error}</p>}
  </div>;
}

export function ContactForm() {
  const f = site.contact.form;
  const q = useQualityTier();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [values, setValues] = useState<ContactValues>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [opening, setOpening] = useState(false);
  const plane = useRef<HTMLSpanElement>(null);
  const timer = useRef<number>(undefined);
  useEffect(() => {
    const target = plane.current;
    return () => { window.clearTimeout(timer.current); if (target) gsap.killTweensOf(target); };
  }, []);
  const update = (key: keyof ContactValues) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues(previous => ({ ...previous, [key]: event.target.value }));
    if (errors[key]) setErrors(previous => ({ ...previous, [key]: undefined }));
  };
  const accessibility = (key: keyof ContactValues) => ({ "aria-invalid": errors[key] ? true : undefined, "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined });
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validateContact(values, f);
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (Object.keys(next) as (keyof ContactValues)[])[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const href = contactEmailHref(values, site.email);
    setOpening(true); toast(f.success);
    if (plane.current && !q.reduced) {
      gsap.fromTo(plane.current, { x: 0, y: 0, rotate: 0, opacity: 1 }, { x: 65, y: -55, rotate: -12, opacity: 0, duration: 0.6, ease: "power2.in" });
    }
    timer.current = window.setTimeout(() => {
      window.location.href = href;
      setValues({ name: "", email: "", subject: "", message: "" });
      setOpening(false);
      if (plane.current) gsap.set(plane.current, { clearProps: "transform,opacity" });
    }, 700);
  };
  return <form className="contact-card contact-message-card" onSubmit={submit} noValidate aria-labelledby="contact-form-title">
    <div className="contact-card-heading"><span className="contact-heading-icon"><ContactIcon name="message" /></span><h3 id="contact-form-title">{f.title}</h3></div>
    <div className="contact-fields">
      <Field id={`${uid}-name`} label={f.name.label} icon="person" error={errors.name}>
        <input id={`${uid}-name`} name="name" type="text" autoComplete="name" value={values.name} onChange={update("name")} placeholder={f.name.placeholder} {...accessibility("name")} />
      </Field>
      <Field id={`${uid}-email`} label={f.email.label} icon="mail" error={errors.email}>
        <input id={`${uid}-email`} name="email" type="email" autoComplete="email" value={values.email} onChange={update("email")} placeholder={f.email.placeholder} {...accessibility("email")} />
      </Field>
      <Field id={`${uid}-subject`} label={f.subject.label} icon="subject" error={errors.subject}>
        <input id={`${uid}-subject`} name="subject" type="text" value={values.subject} onChange={update("subject")} placeholder={f.subject.placeholder} {...accessibility("subject")} />
      </Field>
      <Field id={`${uid}-message`} label={f.message.label} icon="message" error={errors.message} multiline>
        <textarea id={`${uid}-message`} name="message" rows={4} value={values.message} onChange={update("message")} placeholder={f.message.placeholder} {...accessibility("message")} />
      </Field>
    </div>
    <button type="submit" className="contact-send" disabled={opening} aria-busy={opening}>
      <span ref={plane} className="contact-send-plane"><ContactIcon name="send" /></span><span>{opening ? f.opening : f.button}</span>
    </button>
  </form>;
}
