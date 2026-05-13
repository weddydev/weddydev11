// Lightweight Web Audio sound engine — bell chime + soft UI clicks + ambient drone.
// All synthesized; no external assets, no network requests.

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let ambientNodes: { stop: () => void } | null = null;
let enabled = false;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

export function setAudioEnabled(on: boolean) {
  enabled = on;
  const c = getCtx();
  if (!c || !masterGain) return;
  masterGain.gain.cancelScheduledValues(c.currentTime);
  masterGain.gain.linearRampToValueAtTime(on ? 0.6 : 0.0, c.currentTime + 0.4);
  if (on) startAmbient();
  else stopAmbient();
}

export function isAudioEnabled() {
  return enabled;
}

/** Temple bell — multi-partial decaying tone */
export function playBell(baseFreq = 660) {
  const c = getCtx();
  if (!c || !masterGain || !enabled) return;
  const now = c.currentTime;
  const partials = [1, 2.01, 2.78, 4.12, 5.43];
  const gains = [1, 0.55, 0.4, 0.25, 0.15];
  partials.forEach((p, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "sine";
    o.frequency.value = baseFreq * p;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(gains[i] * 0.35, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.6 + i * 0.1);
    o.connect(g).connect(masterGain!);
    o.start(now);
    o.stop(now + 3);
  });
}

/** Soft UI tick / shimmer */
export function playChime(freq = 1320) {
  const c = getCtx();
  if (!c || !masterGain || !enabled) return;
  const now = c.currentTime;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(freq, now);
  o.frequency.exponentialRampToValueAtTime(freq * 1.6, now + 0.18);
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(0.18, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
  o.connect(g).connect(masterGain);
  o.start(now);
  o.stop(now + 0.45);
}

/** Whoosh for curtain reveal */
export function playWhoosh() {
  const c = getCtx();
  if (!c || !masterGain || !enabled) return;
  const now = c.currentTime;
  const buf = c.createBuffer(1, c.sampleRate * 1.2, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const t = i / data.length;
    data[i] = (Math.random() * 2 - 1) * (1 - t) * 0.6;
  }
  const src = c.createBufferSource();
  src.buffer = buf;
  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(400, now);
  filter.frequency.exponentialRampToValueAtTime(2400, now + 1.0);
  filter.Q.value = 1.5;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.35, now + 0.15);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
  src.connect(filter).connect(g).connect(masterGain);
  src.start(now);
  src.stop(now + 1.2);
}

/** Subtle ambient drone (sitar-ish 5ths) */
function startAmbient() {
  const c = getCtx();
  if (!c || !masterGain || ambientNodes) return;
  const freqs = [110, 165, 220];
  const oscs = freqs.map((f) => {
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.value = f;
    const g = c.createGain();
    g.gain.value = 0.04;
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.1 + Math.random() * 0.15;
    const lfoGain = c.createGain();
    lfoGain.gain.value = 0.015;
    lfo.connect(lfoGain).connect(g.gain);
    o.connect(g).connect(masterGain!);
    o.start();
    lfo.start();
    return { o, lfo };
  });
  ambientNodes = {
    stop: () => {
      oscs.forEach(({ o, lfo }) => {
        try { o.stop(); lfo.stop(); } catch {}
      });
      ambientNodes = null;
    },
  };
}

function stopAmbient() {
  ambientNodes?.stop();
}
