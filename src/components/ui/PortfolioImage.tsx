"use client";
import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

/** Next.js responsive images with a stable loading surface and a cached-image fast path. */
export function PortfolioImage(props: ImageProps) {
  const source = typeof props.src === "string" ? props.src : "src" in props.src ? props.src.src : props.src.default.src;
  return <LoadingImage key={source} {...props} />;
}

function LoadingImage({ onLoad, onError, ...props }: ImageProps) {
  const image = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    if (image.current?.complete) setState(image.current.naturalWidth ? "ready" : "error");
  }, []);
  return <>
    {state === "loading" && <span className="image-skeleton skeleton" data-image-loading aria-hidden="true" />}
    {state === "error" && <span className="image-skeleton image-fallback" aria-hidden="true">Preview unavailable</span>}
    <Image {...props} ref={image} onLoad={event => { setState("ready"); onLoad?.(event); }} onError={event => { setState("error"); onError?.(event); }} />
  </>;
}
