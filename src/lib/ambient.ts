export type AmbientKey =
  | 'rain'
  | 'forest'
  | 'cafe'
  | 'ocean'
  | 'fireplace'
  | 'wind'
  | 'library'
  | 'night'
  | 'white'
  | 'brown';

export const AMBIENTS: { key: AmbientKey; label: string }[] = [
  { key: 'rain', label: 'Rain' },
  { key: 'forest', label: 'Forest' },
  { key: 'cafe', label: 'Cafe' },
  { key: 'ocean', label: 'Ocean' },
  { key: 'fireplace', label: 'Fireplace' },
  { key: 'wind', label: 'Wind' },
  { key: 'library', label: 'Library' },
  { key: 'night', label: 'Night' },
  { key: 'white', label: 'White Noise' },
  { key: 'brown', label: 'Brown Noise' },
];

const ctx: { ac: AudioContext | null } = { ac: null };
const nodes = new Map<AmbientKey, { src: AudioBufferSourceNode; gain: GainNode }>();
const buffers = new Map<AmbientKey, AudioBuffer>();

function audioContext(): AudioContext {
  if (!ctx.ac) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx.ac = new AC();
  }
  return ctx.ac;
}

function makeNoiseBuffer(kind: 'white' | 'brown'): AudioBuffer {
  const ac = audioContext();
  const len = ac.sampleRate * 4;
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  if (kind === 'white') {
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  } else {
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    }
  }
  return buf;
}

// Procedural approximation: filtered noise tinted per ambience
function tintFor(key: AmbientKey): { type: BiquadFilterType; freq: number; q: number; gain: number } {
  switch (key) {
    case 'rain': return { type: 'bandpass', freq: 2200, q: 0.4, gain: 0.5 };
    case 'forest': return { type: 'bandpass', freq: 4800, q: 0.7, gain: 0.3 };
    case 'cafe': return { type: 'lowpass', freq: 700, q: 0.6, gain: 1.1 };
    case 'ocean': return { type: 'lowpass', freq: 500, q: 0.5, gain: 1.2 };
    case 'fireplace': return { type: 'lowpass', freq: 320, q: 0.7, gain: 1.4 };
    case 'wind': return { type: 'bandpass', freq: 900, q: 0.3, gain: 0.9 };
    case 'library': return { type: 'lowpass', freq: 220, q: 0.5, gain: 0.9 };
    case 'night': return { type: 'bandpass', freq: 6000, q: 1.2, gain: 0.25 };
    case 'white': return { type: 'allpass', freq: 1000, q: 0.1, gain: 0.35 };
    case 'brown': return { type: 'lowpass', freq: 900, q: 0.2, gain: 1.1 };
  }
}

function getBuffer(key: AmbientKey): AudioBuffer {
  let b = buffers.get(key);
  if (!b) {
    b = makeNoiseBuffer(key === 'white' ? 'white' : key === 'brown' ? 'brown' : 'white');
    buffers.set(key, b);
  }
  return b;
}

export function setAmbient(key: AmbientKey, volume: number) {
  const ac = audioContext();
  if (ac.state === 'suspended') void ac.resume();
  const existing = nodes.get(key);
  if (volume <= 0.001) {
    if (existing) {
      existing.gain.gain.setTargetAtTime(0, ac.currentTime, 0.1);
      const src = existing.src;
      setTimeout(() => { try { src.stop(); } catch { /* already stopped */ } }, 400);
      nodes.delete(key);
    }
    return;
  }
  if (existing) {
    existing.gain.gain.setTargetAtTime(volume, ac.currentTime, 0.1);
    return;
  }
  const src = ac.createBufferSource();
  src.buffer = getBuffer(key);
  src.loop = true;
  const filter = ac.createBiquadFilter();
  const tint = tintFor(key);
  filter.type = tint.type;
  filter.frequency.value = tint.freq;
  filter.Q.value = tint.q;
  const gain = ac.createGain();
  gain.gain.value = 0;
  // subtle movement for natural sounds
  const lfo = ac.createOscillator();
  const lfoGain = ac.createGain();
  lfo.frequency.value = 0.1 + Math.random() * 0.2;
  lfoGain.gain.value = tint.freq * 0.15;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ac.destination);
  src.start();
  gain.gain.setTargetAtTime(volume * tint.gain, ac.currentTime, 0.2);
  nodes.set(key, { src, gain });
  // keep lfo reference alive via src
  (src as AudioBufferSourceNode & { _lfo?: OscillatorNode })._lfo = lfo;
}

export function stopAllAmbients() {
  for (const key of Array.from(nodes.keys())) setAmbient(key, 0);
}
