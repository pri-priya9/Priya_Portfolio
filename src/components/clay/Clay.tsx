import type { ComponentProps, ElementType } from "react";
import type { Tone } from "@/content/site";
import { cn } from "@/lib/cn";

export type ClayVariant = "card" | "pill" | "button" | "tile" | "blob" | "input" | "dock" | "sheet" | "groove";

type ClayProps<T extends ElementType> = {
  as?: T;
  variant?: ClayVariant;
  tone?: Tone;
  className?: string;
} & Omit<ComponentProps<T>, "as" | "className">;

/** Reusable clay surface: soft fill, puffy inner/outer shadows and a glossy highlight. */
export function Clay<T extends ElementType = "div">({ as, variant = "card", tone = "peach", className, ...rest }: ClayProps<T>) {
  const C: ElementType = as ?? "div";
  return <C className={cn("clay", `clay--${variant}`, `tone-${tone}`, className)} {...rest} />;
}
