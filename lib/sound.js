'use client';

// Tiny procedural mechanical-keyboard sound engine (Web Audio, no samples).
let ctx = null;
let master = null;
let muted = false;

function ensure() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function noiseBurst(duration, freq, q, gain, decay) {
  const c = ensure();
  if (!c) return;
  const bufferSize = Math.floor(c.sampleRate * duration);
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

  const src = c.createBufferSource();
  src.buffer = buffer;

  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  filter.Q.value = q;

  const g = c.createGain();
  const t = c.currentTime;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);

  src.connect(filter);
  filter.connect(g);
  g.connect(master);
  src.start();
  src.stop(t + duration);
}

function thock(freq, gain, decay) {
  const c = ensure();
  if (!c) return;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = 'sine';
  const t = c.currentTime;
  osc.frequency.setValueAtTime(freq * 1.6, t);
  osc.frequency.exponentialRampToValueAtTime(freq, t + 0.04);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  osc.connect(g);
  g.connect(master);
  osc.start();
  osc.stop(t + decay + 0.02);
}

// type: 'linear' | 'tactile' | 'clicky' | 'silent'
export function playKey(type = 'linear') {
  if (muted) return;
  const c = ensure();
  if (!c) return;
  switch (type) {
    case 'clicky':
      thock(150, 0.25, 0.08);
      noiseBurst(0.05, 3200, 6, 0.35, 0.05);
      break;
    case 'tactile':
      thock(120, 0.32, 0.1);
      noiseBurst(0.04, 1600, 4, 0.16, 0.04);
      break;
    case 'silent':
      thock(95, 0.22, 0.09);
      noiseBurst(0.03, 700, 3, 0.05, 0.03);
      break;
    case 'linear':
    default:
      thock(110, 0.3, 0.1);
      noiseBurst(0.035, 1200, 3.5, 0.12, 0.035);
      break;
  }
}

export function setMuted(v) {
  muted = v;
}
export function isMuted() {
  return muted;
}
export function resumeAudio() {
  ensure();
}
