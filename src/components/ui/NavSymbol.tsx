/** Dark, sculpted navigation symbols matching the supplied navbar reference. */
export function NavSymbol({ section }: { section: string }) {
  return <svg className="portfolio-nav-symbol" viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true" focusable="false">
    {section === "home" ? <>
      <path d="M2.3 10.2 10.6 3a2.1 2.1 0 0 1 2.8 0l8.3 7.2a1.35 1.35 0 0 1-1.8 2l-7.9-6.8-7.9 6.8a1.35 1.35 0 0 1-1.8-2Z" />
      <path d="m5.1 11.4 6.9-5.9 6.9 5.9v8.1a1.8 1.8 0 0 1-1.8 1.8h-3.2v-6.1h-3.8v6.1H6.9a1.8 1.8 0 0 1-1.8-1.8Z" />
    </> : section === "about" ? <>
      <circle cx="12" cy="6.6" r="4.5" /><path d="M12 12.6c-5.4 0-9 3.1-9 6.7 0 1.6 1.4 2.3 3 2.3h12c1.6 0 3-.7 3-2.3 0-3.6-3.6-6.7-9-6.7Z" />
    </> : section === "skills" ? <path d="m7.4 6.5-5 5.5 5 5.5m9.2-11 5 5.5-5 5.5M14 3.5l-4 17" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /> : section === "experience" ? <>
      <path d="M8 7V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3h-2.5V4.5h-3V7Z" /><rect x="2" y="6.5" width="20" height="15.5" rx="3.3" />
      <path d="M3.5 12.2q8.5 3.2 17 0" fill="none" stroke="#b9a4be" strokeWidth="1.2" /><rect x="10.3" y="11.5" width="3.4" height="4" rx="1" fill="#fff3e8" />
    </> : section === "projects" ? <>
      <path d="M2 7a3 3 0 0 1 3-3h4.1l2.6 2.5H19a3 3 0 0 1 3 3V11H2Z" /><path d="M2 10.5h20v8.4a2.7 2.7 0 0 1-2.7 2.7H4.7A2.7 2.7 0 0 1 2 18.9Z" /><path d="M4.5 9.5h15" stroke="#b9a4be" strokeWidth="1.2" strokeLinecap="round" />
    </> : section === "contact" ? <>
      <rect x="1.5" y="4.5" width="21" height="16" rx="3.6" /><path d="m4 7.5 7 5.4a1.7 1.7 0 0 0 2 0l7-5.4" fill="none" stroke="#fff5ee" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </> : <><circle cx="4" cy="12" r="2.2" /><circle cx="12" cy="12" r="2.2" /><circle cx="20" cy="12" r="2.2" /></>}
  </svg>;
}
