export function PageSkeleton({ variant = "home" }: { variant?: "home" | "form" | "project" }) {
  return <div className="page-skeleton" role="status" aria-busy="true" aria-label={variant === "project" ? "Loading project details" : variant === "form" ? "Loading enquiry page" : "Loading portfolio"}>
    <div aria-hidden="true">
      <div className="skeleton skeleton-nav" />
      <div className={`skeleton-layout skeleton-layout-${variant}`}>
        <div className="skeleton-copy"><div className="skeleton skeleton-eyebrow" /><div className="skeleton skeleton-title" /><div className="skeleton skeleton-title skeleton-short" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line skeleton-short" /><div className="skeleton skeleton-button" /></div>
        {variant === "home" ? <div className="skeleton skeleton-portrait" /> : variant === "form" ? <div className="skeleton-form"><div className="skeleton skeleton-title" /><div className="skeleton skeleton-input" /><div className="skeleton skeleton-input" /><div className="skeleton skeleton-message" /><div className="skeleton skeleton-input" /></div> : <div className="skeleton skeleton-panel" />}
      </div>
    </div>
    <span className="sr-only">Loading content…</span>
  </div>;
}
