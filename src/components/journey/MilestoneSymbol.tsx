import type { JourneySceneName } from "@/content/site";

export function MilestoneSymbol({ scene }: { scene: JourneySceneName }) {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
    {scene === "education" ? <><path d="m1 8 11-5 11 5-11 5Z" /><path d="M5 11v6q7 5 14 0v-6l-7 3Z" /><path d="M2 9v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></> :
      scene === "management" ? <><path d="M4 5h9v17H4Zm9 5h7v12h-7ZM2 22h20v-2H2Z" /><path d="M7 8h3m-3 4h3m-3 4h3m6-3h2m-2 4h2" stroke="#fff6ef" strokeWidth="1.5" /></> :
      scene === "editing" ? <path d="M5 3.8a1.5 1.5 0 0 1 2.2-1.3l14 8.2a1.5 1.5 0 0 1 0 2.6l-14 8.2A1.5 1.5 0 0 1 5 20.2Z" /> : <><rect x="2" y="7" width="20" height="15" rx="3" /><path d="M8 7V3h8v4" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M3 12q9 4 18 0" fill="none" stroke="#d7c7e0" strokeWidth="1" /><rect x="10.5" y="11.5" width="3" height="4" rx="1" fill="#fff5e9" /></>}
  </svg>;
}
