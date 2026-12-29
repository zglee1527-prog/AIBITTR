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

export const VOICES: VoiceInfo[] = [
  {
    id: 'story-female',
    voiceId: 'vi-female',
    label: 'Nữ kể chuyện',
    gender: 'female',
    accent: 'dịu dàng · trong trẻo',
    region: 'Audiobook',
    available: true,
    lang: 'vi-VN',
  },

  {
    id: 'story-soft',
    voiceId: 'vi-male',
    label: 'Nam kể chuyện',
    gender: 'male',
    accent: 'ấm áp · truyền cảm',
    region: 'Audiobook',
    available: true,
    lang: 'vi-VN',
  },

  {
    id: 'story-male',
    voiceId: 'en-male',
    label: 'English Male',
    gender: 'male',
    accent: 'clear, natural',
    region: 'Audiobook',
    available: true,
    lang: 'en-US',
  },

  {
    id: 'story-narrator',
    voiceId: 'en-female',
    label: 'English Female',
    gender: 'female',
    accent: 'clear, natural',
    region: 'Audiobook',
    available: true,
    lang: 'en-US',
  },
];

export function voiceFor(key: string): VoiceInfo {
  return VOICES.find((v) => v.id === key) ?? VOICES[0];
}

export const PREVIEW_TEXT = `
Xin chào.

Tôi là giọng đọc AI của ReadyBook.

Đây là đoạn văn mẫu giúp bạn trải nghiệm chất giọng trước khi bắt đầu nghe sách.

`;
export const PREVIEW_TEXT_EN = `
Hello.

I am the AI narrator of ReadyBook.

This sample allows you to experience the voice before starting your audiobook.

`;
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

const cache = new Map<string, string>();

const MAX_CACHE = 40; // cacheKey -> object URL

function cacheKey(text: string, voiceId: string): string {
  return `${voiceId}:${hashText(text)}`;
}

function functionUrl(): string {
  const base = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  if (!base) throw new TTSUnavailableError('Narration is not configured in this environment.');
  return `${base}/functions/v1/ElevenLabs`;
}

async function fetchSpeech(text: string, voiceId: string): Promise<Blob> {
  const res = await fetch(functionUrl(), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text,
      voice: voiceId,
      model: "tts-1",
      response_format: 'mp3',
      instructions:
        'Đọc như một người kể chuyện chuyên nghiệp. Giọng tự nhiên, ấm áp, có cảm xúc, nhấn nhá ở những câu quan trọng. Không đọc đều đều như máy. Tốc độ vừa phải, phù hợp với audiobook.',
    }),
  });

  if (!res.ok) {
  let msg = `Request failed (${res.status})`;

  try {
    const body = await res.json();

    msg =
      body?.error ||
      body?.detail ||
      msg;

    console.log("TTS SERVER ERROR:", body);

  } catch {
    // non JSON
  }

  throw new TTSUnavailableError(msg);
}

  const blob = await res.blob();

  if (!blob.type.includes('audio')) {
    throw new TTSUnavailableError('Unexpected audio response.');
  }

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

    const cachedUrl = cache.get(key);

    if (cachedUrl) {
      const res = await fetch(cachedUrl);
      return await res.blob();
    }

    const blob = await fetchSpeech(text, voiceId);

    const url = URL.createObjectURL(blob);

    cache.set(key, url);

    if (cache.size > MAX_CACHE) {
      const oldest = cache.keys().next().value;

      if (oldest) {
        const oldUrl = cache.get(oldest);

        if (oldUrl) URL.revokeObjectURL(oldUrl);

        cache.delete(oldest);
      }
    }

    return blob;
  },

  playBlob(blob, rate, onEnd) {console.log("playBlob called");
    return new Promise<void>((resolve) => {
      settle(() => {});
      const url = URL.createObjectURL(blob);

      console.log("NEW AUDIO CREATED");
      
      const audio = new Audio(url);
      audio.playbackRate = rate;
      current = { audio, url, onEnd, resolve };
      audio.onended = () => settle(() => onEnd?.());
      audio.onerror = () => settle(() => onEnd?.());
      void audio.play().catch(() => settle(() => onEnd?.()));
    });
  },

 async previewVoice(
  voiceId,
  rate = 1
) {
  const isEnglish = voiceId.includes("en");

  const previewText = isEnglish
    ? PREVIEW_TEXT_EN
    : PREVIEW_TEXT;

  try {
    const blob = await this.generateSpeech(
      previewText,
      voiceId
    );

    await this.playBlob(
      blob,
      rate
    );

  } catch (err) {
    console.log(
      "ElevenLabs preview failed:",
      err
    );

   await browserSpeak(
  previewText,
  rate,
  isEnglish ? "en-US" : "vi-VN",
  voiceId === "en-male" || voiceId === "vi-male"
    ? "male"
    : "female"
);
  }
},

  stop() {
    if (current) {
  current.audio.pause();
  current.audio.currentTime = 0;
}

settle(() => {});
  },

 pause() {
  if (!current) return;

  current.audio.pause();
},

 resume() { console.log("resume called");
  if (!current) return;

  void current.audio.play();
},

isPaused() {
  return !!current && current.audio.paused;
},

  preload(text, voiceId) {
  const key = cacheKey(text, voiceId);

  if (cache.has(key)) return;

  const preloadTask = () => {
    fetchSpeech(text, voiceId)
      .then((blob) => {
        const url = URL.createObjectURL(blob);

        cache.set(key, url);

        if (cache.size > MAX_CACHE) {
          const oldest = cache.keys().next().value;

          if (oldest) {
            const oldUrl = cache.get(oldest);

            if (oldUrl) URL.revokeObjectURL(oldUrl);

            cache.delete(oldest);
          }
        }
      })
      .catch(() => {});
  };

  if ("requestIdleCallback" in window) {
    requestIdleCallback(preloadTask);
  } else {
    setTimeout(preloadTask, 300);
  }
}
};

// Convenience handle used by the reader for the playback bar controls.
export const ttsPlayer = {
  stop: () => tts.stop(),
  pause: () => tts.pause(),
  resume: () => tts.resume(),
  isPaused: () => tts.isPaused(),
  preload: (text, voiceId) => tts.preload(text, voiceId),
};

export function speechSupported(): boolean {
  return Boolean(import.meta.env.VITE_SUPABASE_URL);
}

export function browserSpeak(
  text: string,
  rate = 1,
  lang = "vi-VN",
  gender: "female" | "male" = "female"
): Promise<void> {

  return new Promise((resolve, reject) => {

    const speak = () => {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      utterance.lang = lang;
      utterance.rate = rate;

      const voices = window.speechSynthesis.getVoices();

      console.log("ALL VOICES:", voices.length);

      const langCode = lang.split("-")[0];

      const langVoices = voices.filter(v =>
        v.lang.startsWith(langCode)
      );

      console.log("LANG:", lang);
      console.log("GENDER:", gender);
      console.log(
        "AVAILABLE:",
        langVoices.map(v => v.name)
      );

      let targetVoice;

      if (gender === "female") {
        targetVoice = langVoices.find(v =>
          [
            "Samantha",
            "Ava",
            "Karen",
            "Kathy",
            "Nicky",
            "Flo"
          ].includes(v.name)
        );
      } else {
        targetVoice = langVoices.find(v =>
          [
            "Aaron",
            "Albert",
            "Daniel",
            "Fred",
            "Gordon",
            "Ralph"
          ].includes(v.name)
        );
      }

      if (!targetVoice) {
        targetVoice = langVoices[0];
      }

      console.log(
        "SELECTED:",
        targetVoice?.name
      );

      if (targetVoice) {
        utterance.voice = targetVoice;
      }

      utterance.onend = () => resolve();

      utterance.onerror = (e) => reject(e);

      window.speechSynthesis.speak(utterance);
    };


    const voices = window.speechSynthesis.getVoices();

    if (voices.length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        speak();
      };
    } else {
      speak();
    }

  });
}