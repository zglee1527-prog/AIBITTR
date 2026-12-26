// TTS via OpenAI Text-to-Speech (gpt-4o-mini-tts), proxied through the
// `openai-tts` Supabase Edge Function so the API key never reaches the
// browser. Audio is MP3; the reader depends on this interface only, so other
// providers (or custom voice cloning) can be added later behind it.

export interface TTSProvider {
  generateSpeech(text: string, voiceId: string): Promise<Blob>;
  playBlob(blob: Blob, rate: number, onEnd?: () => void): Promise<void>;
  previewVoice(voiceId: string, rate?: number): Promise<void>;
  stop(): void;
  pause(): void;
  resume(): void;
  preload(text: string, voiceId: string): void;
}

export interface VoiceInfo {
  id: string; // OpenAI voice id
  voiceId: string;
  label: string;
  gender: 'female' | 'male';
  accent: string; // description of the sound
  region: string;
  available: boolean;
  lang: string; // primary language focus
}

// OpenAI TTS voices — all handle Vietnamese naturally.
export const VOICES: VoiceInfo[] = [
  { id: 'nova', voiceId: 'nova', label: 'Nova', gender: 'female', accent: 'warm', region: 'OpenAI · vi/en', available: true, lang: 'vi-VN' },
  { id: 'shimmer', voiceId: 'shimmer', label: 'Shimmer', gender: 'female', accent: 'bright', region: 'OpenAI · vi/en', available: true, lang: 'vi-VN' },
  { id: 'alloy', voiceId: 'alloy', label: 'Alloy', gender: 'female', accent: 'balanced', region: 'OpenAI · vi/en', available: true, lang: 'vi-VN' },
  { id: 'fable', voiceId: 'fable', label: 'Fable', gender: 'male', accent: 'storyteller', region: 'OpenAI · vi/en', available: true, lang: 'vi-VN' },
  { id: 'onyx', voiceId: 'onyx', label: 'Onyx', gender: 'male', accent: 'deep', region: 'OpenAI · vi/en', available: true, lang: 'vi-VN' },
  { id: 'echo', voiceId: 'echo', label: 'Echo', gender: 'male', accent: 'calm', region: 'OpenAI · vi/en', available: true, lang: 'vi-VN' },
];

export function voiceFor(key: string): VoiceInfo {
  return VOICES.find((v) => v.id === key) ?? VOICES[0];
}

export const PREVIEW_TEXT = 'Xin chào.\nĐây là giọng đọc mẫu của ReadyBook.';

export class TTSUnavailableError extends Error {
  constructor(message = 'Voice temporarily unavailable.') {
    super(message);
  }
}

function hashText(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

const cache = new Map<string, string>(); // cacheKey -> object URL

function cacheKey(text: string, voiceId: string): string {
  return `${voiceId}:${hashText(text)}`;
}

function functionUrl(): string {
  const base = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  if (!base) throw new TTSUnavailableError('Narration is not configured in this environment.');
  return `${base}/functions/v1/openai-tts`;
}

async function fetchSpeech(text: string, voiceId: string): Promise<Blob> {
  const res = await fetch(functionUrl(), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text, voice: voiceId, model: 'gpt-4o-mini-tts', response_format: 'mp3' }),
  });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const body = (await res.json()) as { error?: string };
      if (body?.error) msg = body.error;
    } catch { /* non-JSON error body */ }
    throw new TTSUnavailableError(msg);
  }
  const blob = await res.blob();
  if (!blob.type.includes('audio')) throw new TTSUnavailableError('Unexpected audio response.');
  return blob;
}

interface CurrentPlayback {
  audio: HTMLAudioElement;
  url: string;
  onEnd?: () => void;
  resolve: () => void;
}

let current: CurrentPlayback | null = null;

function settle(done: () => void) {
  const c = current;
  current = null;
  if (c) {
    c.audio.pause();
    c.audio.removeAttribute('src');
    URL.revokeObjectURL(c.url);
    c.resolve();
  }
  done();
}

export const tts: TTSProvider = {
  async generateSpeech(text, voiceId) {
    const key = cacheKey(text, voiceId);
    const cached = cache.get(key);
    if (cached) {
      const res = await fetch(cached);
      return await res.blob();
    }
    const blob = await fetchSpeech(text, voiceId);
    cache.set(key, URL.createObjectURL(blob));
    return blob;
  },

  playBlob(blob, rate, onEnd) {
    return new Promise<void>((resolve) => {
      settle(() => {});
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.playbackRate = rate;
      current = { audio, url, onEnd, resolve };
      audio.onended = () => settle(() => onEnd?.());
      audio.onerror = () => settle(() => onEnd?.());
      void audio.play().catch(() => settle(() => onEnd?.()));
    });
  },

  async previewVoice(voiceId, rate = 1) {
    const blob = await this.generateSpeech(PREVIEW_TEXT, voiceId);
    await this.playBlob(blob, rate);
  },

  stop() {
    settle(() => {});
  },

  pause() {
    if (current) current.audio.pause();
  },

  resume() {
    if (current) void current.audio.play().catch(() => {});
  },

  preload(text, voiceId) {
    const key = cacheKey(text, voiceId);
    if (cache.has(key)) return;
    void fetchSpeech(text, voiceId)
      .then((blob) => cache.set(key, URL.createObjectURL(blob)))
      .catch(() => {});
  },
};

// Convenience handle used by the reader for the playback bar controls.
export const ttsPlayer = {
  stop: () => tts.stop(),
  pause: () => tts.pause(),
  resume: () => tts.resume(),
  preload: (text: string, voiceId: string) => tts.preload(text, voiceId),
};

export function speechSupported(): boolean {
  return Boolean(import.meta.env.VITE_SUPABASE_URL);
}
