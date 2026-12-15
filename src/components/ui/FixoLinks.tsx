import { site } from "@/content/site";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { cn } from "@/lib/cn";

/** FIXO's own channels, shared by its experience card and venture details. */
export function FixoLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2.5" aria-label="FIXO website and social media">
      {site.fixo.links.map(link => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={event => event.stopPropagation()}
          className={cn("clay clay--button inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 font-display text-sm font-bold", link.platform === "website" ? "tone-coral" : "tone-white", !compact && "sm:px-5 sm:text-base")}
          aria-label={`FIXO ${link.label} (opens in a new tab)`}
        >
          {link.platform === "instagram" || link.platform === "linkedin" ? (
            <span className="relative block h-5 w-5 shrink-0">
              <PortfolioImage src={`/logos/${link.platform}.svg`} alt="" width={20} height={20} />
            </span>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" className="shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {link.platform === "website" ? <>
                <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z" />
              </> : <>
                <path d="M4.5 17.5a9 9 0 1 1 3 3L3 22l1.5-4.5Z" /><path d="m8 7 2 3-1.2 1.2a9 9 0 0 0 4 4L14 14l3 2c-1 4-5 1.5-7-0.5S5 8 8 7Z" />
              </>}
            </svg>
          )}
          {link.label}
        </a>
      ))}
    </div>
  );
}
