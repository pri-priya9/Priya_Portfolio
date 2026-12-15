let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** Always-on synthesized clay sounds, activated by browser interaction. No audio files. */
export function play(kind: "pop" | "boing"): void {
  const a = audio();
  if (!a) return;
  const t = a.currentTime;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.connect(gain).connect(a.destination);
  if (kind === "pop") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(720 + Math.random() * 120, t);
    osc.frequency.exponentialRampToValueAtTime(180, t + 0.09);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.18, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.start(t);
    osc.stop(t + 0.14);
  } else {
    osc.type = "triangle";
    const lfo = a.createOscillator();
    const lfoGain = a.createGain();
    lfo.frequency.value = 14;
    lfoGain.gain.setValueAtTime(60, t);
    lfoGain.gain.exponentialRampToValueAtTime(2, t + 0.4);
    lfo.connect(lfoGain).connect(osc.frequency);
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(330, t + 0.35);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    lfo.start(t);
    osc.start(t);
    lfo.stop(t + 0.46);
    osc.stop(t + 0.46);
  }
}
