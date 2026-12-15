import { useId } from "react";

export type ContactIconName = "person" | "mail" | "phone" | "pin" | "message" | "subject" | "send" | "copy" | "check";

export function ContactIcon({ name }: { name: ContactIconName }) {
  const id = `contact-icon-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const paint = `url(#${id})`;
  return <svg className="contact-symbol" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs><linearGradient id={id} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="color-mix(in srgb,currentColor,white 42%)" /><stop offset=".45" stopColor="currentColor" /><stop offset="1" stopColor="color-mix(in srgb,currentColor,#653475 22%)" /></linearGradient></defs>
    {name === "person" ? <><circle cx="12" cy="7" r="4" fill={paint} stroke="none" /><path d="M4 21v-2a8 8 0 0 1 16 0v2Z" fill={paint} stroke="none" /></> :
      name === "mail" ? <><rect x="2" y="4" width="20" height="16" rx="4" fill={paint} stroke="none" /><path d="m3.5 6 8.5 7L20.5 6" stroke="#fff8ff" /></> :
      name === "phone" ? <path d="M7 3 4 5c-2 2 1 7 5 11s9 7 11 5l2-3-6-4-2 2c-3-1-5-3-6-6l2-2Z" fill={paint} stroke="none" /> :
      name === "pin" ? <><path d="M20 9c0 6-8 13-8 13S4 15 4 9a8 8 0 0 1 16 0Z" fill={paint} stroke="none" /><circle cx="12" cy="9" r="3" fill="#fff6f7" stroke="none" /></> :
      name === "message" ? <><path d="M3 11a9 8 0 0 1 18 0c0 5-5 9-12 7l-5 3 1-5a7 7 0 0 1-2-5Z" fill={paint} stroke="none" /><g fill="#fff6ff" stroke="none"><circle cx="8" cy="11" r="1.3" /><circle cx="12" cy="11" r="1.3" /><circle cx="16" cy="11" r="1.3" /></g></> :
      name === "subject" ? <><path d="M9 6h12M9 12h12M9 18h12" strokeWidth="3.1" /><circle cx="3" cy="6" r="1.7" fill={paint} stroke="none" /><circle cx="3" cy="12" r="1.7" fill={paint} stroke="none" /><circle cx="3" cy="18" r="1.7" fill={paint} stroke="none" /></> :
      name === "send" ? <><path d="m2 10 20-8-8 20-4-8Z" fill={paint} stroke="none" /><path d="M10 14 22 2" stroke="#d8b0eb" /><path d="m10 14 1 6 3-3" stroke="#fff" /></> :
      name === "copy" ? <><rect x="8" y="7" width="12" height="14" rx="2" /><path d="M16 7V3H4v14h4" /></> : <path d="m5 12 4 4L20 5" strokeWidth="2.5" />}
  </svg>;
}
