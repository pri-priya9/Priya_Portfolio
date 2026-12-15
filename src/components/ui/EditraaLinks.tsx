"use client";

import { site } from "@/content/site";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { cn } from "@/lib/cn";

/** Editraa's official channels, shown on its card and in the details popup. */
export function EditraaLinks({ compact = false }: { compact?: boolean }) {
  const links = [
    { platform: "website", label: "Visit website", url: site.editraa.website.url },
    { platform: "instagram", label: "Instagram", url: site.editraa.instagram.url },
  ];

  return (
    <div className="flex flex-wrap gap-2.5" aria-label="Editraa website and social media">
      {links.map(link => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={event => event.stopPropagation()}
          className={cn("clay clay--button inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 font-display text-sm font-bold", link.platform === "website" ? "tone-coral" : "tone-white", !compact && "sm:px-5 sm:text-base")}
          aria-label={`Editraa ${link.label} (opens in a new tab)`}
        >
          {link.platform === "instagram" ? (
            <span className="relative block h-5 w-5 shrink-0">
              <PortfolioImage src="/logos/instagram.svg" alt="" width={20} height={20} />
            </span>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" className="shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z" />
            </svg>
          )}
          {link.label}
        </a>
      ))}
    </div>
  );
}
