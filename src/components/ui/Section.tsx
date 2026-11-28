import type { ReactNode } from "react";
import type { SectionId } from "@/content/site";
import { cn } from "@/lib/cn";

/** Section landmark that drives the active-section store and pauses idle loops off-screen. */
export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id: SectionId;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      data-section={id}
      data-idle-root=""
      aria-labelledby={labelledBy}
      className={cn("relative px-5 py-20 outline-none sm:px-8 md:py-28", className)}
    >
      {children}
    </section>
  );
}

export function Eyebrow({ children, tone = "white" }: { children: ReactNode; tone?: string }) {
  return (
    <span data-pop className={cn("clay clay--pill inline-flex items-center gap-2 px-4 py-1.5 font-display text-sm font-bold", `tone-${tone}`)}>
      {children}
    </span>
  );
}
