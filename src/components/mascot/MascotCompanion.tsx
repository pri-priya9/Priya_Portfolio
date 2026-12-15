"use client";
import { useEffect, useState } from "react";
import { Mascot } from "./Mascot";
import { useQualityTier } from "@/hooks/useQuality";
import { bus } from "@/lib/bus";
import { useVoiceIntro } from "./useVoiceIntro";
import "./voice-assistant.css";

function Microphone({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="currentColor" /><path d="M5 10.5v1a7 7 0 0 0 14 0v-1M12 18.5v3M9 21.5h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
}

/** Persistent assistant with the owner's Hindi introduction and click-to-play audio. */
export function MascotCompanion() {
  const player = useVoiceIntro();
  const q = useQualityTier();
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => bus.afterIntro(() => setReady(true)), []);

  useEffect(() => {
    const sync = () => setActive(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const speaking = player.status === "playing";
  const playing = speaking || player.status === "loading";
  const label = speaking ? "Click to pause" : player.status === "paused" ? "Resume intro" : player.status === "loading" ? "Loading…" : player.status === "error" ? "Try again" : player.status === "ended" ? "Listen again" : "Click to listen";
  const status = speaking ? "Introduction playing. Click the assistant to pause." : player.status === "paused" ? "Introduction paused. Click the assistant to resume." : player.status === "loading" ? "Loading introduction. Click the assistant to pause." : player.status === "error" ? "Voice could not load. Click the assistant to try again." : player.status === "ended" ? "Introduction finished. Click the assistant to listen again." : "";

  return (
    <div hidden={!ready} className="voice-companion" data-speaking={speaking ? "true" : "false"} data-motion={active && q.ready && !q.reduced && q.tier !== "low" ? "on" : "off"}>
      {player.element}
      <span className="sr-only" role="status" aria-live="polite">{status}</span>
      <button type="button" className="voice-assistant-launcher" data-button-pop="off" disabled={!player.configured} aria-label={playing ? "Pause Priya’s Hindi introduction" : player.status === "paused" ? "Resume Priya’s Hindi introduction" : player.status === "error" ? "Retry Priya’s Hindi introduction" : "Listen to Priya’s Hindi introduction"} aria-pressed={playing} onClick={player.toggle}>
        <span className="voice-assistant-stage" aria-hidden="true">
          <span className="voice-assistant-orbit" />
          <span className="voice-assistant-spark voice-assistant-spark-one">✦</span>
          <span className="voice-assistant-spark voice-assistant-spark-two">✧</span>
          <span className="voice-assistant-character"><Mascot pose="laptopWave" assistant interactive={false} /></span>
          <span className="voice-assistant-mic"><Microphone /></span>
        </span>
        <span className="voice-assistant-listen"><span className="voice-assistant-bars" aria-hidden="true"><i /><i /><i /><i /></span><span>{label}</span></span>
      </button>
    </div>
  );
}
