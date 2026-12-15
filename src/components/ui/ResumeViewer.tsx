"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getLenis } from "@/lib/scroll";
import "./resume-viewer.css";

export default function ResumeViewer({ src, onClose }: { src: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const lenis = getLenis();
    const wasStopped = lenis?.isStopped;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    element.showModal();
    close.current?.focus({ preventScroll: true });
    return () => {
      if (element.open) element.close();
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      if (lenis && !wasStopped) lenis.start();
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialog}
      className="resume-dialog"
      aria-labelledby="resume-viewer-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="resume-panel" data-lenis-prevent>
        <h2 id="resume-viewer-title" className="sr-only">Priya Yadav CV</h2>
        <button ref={close} type="button" className="resume-close" data-button-pop="off" onClick={onClose} aria-label="Close CV">
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" /></svg>
        </button>
        {!loaded && !failed && <div className="resume-loading" role="status" aria-label="Loading CV">
          <div className="resume-paper-skeleton" aria-hidden="true"><div className="skeleton resume-skeleton-heading" /><div className="skeleton resume-skeleton-rule" /><div className="skeleton resume-skeleton-block" /><div className="skeleton resume-skeleton-block" /><div className="skeleton resume-skeleton-block" /></div>
          <span className="sr-only">Loading your CV preview…</span>
        </div>}
        {failed && <div className="resume-load-error" role="status"><p>The CV preview couldn’t load.</p><button type="button" onClick={() => { setFailed(false); setLoaded(false); setAttempt(value => value + 1); }}>Try again</button></div>}
        <iframe
          key={attempt}
          src={src}
          title="Priya Yadav resume preview"
          className="resume-frame"
          allow="fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      </div>
    </dialog>, document.body,
  );
}
