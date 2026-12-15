"use client";
import { useEffect, useRef, useState } from "react";
import voiceAudio from "@/content/voice-audio.json";

type Playback = "idle" | "loading" | "playing" | "paused" | "ended" | "error";

/** One persistent audio element, so browsing homepage sections never restarts the introduction. */
export function useVoiceIntro() {
  const audio = useRef<HTMLAudioElement>(null);
  const stopping = useRef(false);
  const attempt = useRef(0);
  const [status, setStatus] = useState<Playback>("idle");
  const configured = Boolean(voiceAudio.src);

  useEffect(() => {
    const element = audio.current;
    const leave = () => element?.pause();
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      ++attempt.current;
      element?.pause();
    };
  }, []);

  const start = () => {
    const element = audio.current;
    if (!element || !configured) return;
    const request = ++attempt.current;
    stopping.current = false;
    if (element.ended) element.currentTime = 0;
    if (status === "error" || element.error) element.load();
    setStatus("loading");
    void element.play().catch((error: unknown) => {
      if (request !== attempt.current) return;
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("error");
    });
  };

  const pause = () => {
    ++attempt.current;
    stopping.current = true;
    audio.current?.pause();
    setStatus("paused");
  };

  const toggle = () => {
    const element = audio.current;
    if (!element || !configured) return;
    if (!element.paused) pause();
    else start();
  };

  const element = <audio
    ref={audio}
    src={voiceAudio.src ?? undefined}
    preload="none"
    onPlay={() => { if (!stopping.current) setStatus("loading"); }}
    onPlaying={event => { if (!stopping.current && !event.currentTarget.paused) setStatus("playing"); }}
    onWaiting={event => { if (!stopping.current && !event.currentTarget.error && !event.currentTarget.paused) setStatus("loading"); }}
    onPause={event => { if (!event.currentTarget.ended && !event.currentTarget.error && !stopping.current) setStatus("paused"); }}
    onEnded={() => setStatus("ended")}
    onError={() => { if (configured) setStatus("error"); }}
  />;

  return { element, status, configured, toggle };
}
