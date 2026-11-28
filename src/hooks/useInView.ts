"use client";
import { useEffect, type RefObject } from "react";

/** Calls onChange when the element enters/leaves the viewport (no re-render). */
export function useInViewCallback(
  ref: RefObject<Element | null>,
  onChange: (visible: boolean) => void,
  rootMargin = "100px 0px",
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => onChange(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, onChange, rootMargin]);
}
