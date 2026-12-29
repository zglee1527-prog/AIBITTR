import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { ArrowLeft, Play, Pause, SkipBack, SkipForward, Bookmark, Moon, Sun, Mic2, Settings2, Volume2, Highlighter, Copy, Check, Expand, ChevronDown, ChevronUp, AlertTriangle, List, Search as SearchIcon, Timer, Keyboard, Lock, Crown, Sparkles, Star } from 'lucide-react';
import { type Story } from '@/data/stories';
import { useStore } from '@/lib/store';
import { useLang, t } from '@/lib/i18n';
import { useUi } from '@/lib/ui';
import { tts, ttsPlayer, VOICES, PREVIEW_TEXT, voiceFor, TTSUnavailableError, type VoiceInfo, browserSpeak} from '@/lib/tts';
import { fmtTime } from './StoryCard';
import { translateText } from "@/lib/translate";

type theme = 'light' | 'sepia' | 'pink' | 'dark' | 'amoled';

interface Props {
  story: Story;
  startParagraph?: number;
  startMode?: 'read' | 'listen';
  onBack: () => void;
  onPremium?: () => void;
}

export function Reader({ story, startParagraph, startMode, onBack, onPremium }: Props) {
  const { progressMap, saveProgress, markFinished, addBookmark, bookmarks, removeBookmark, addMinutes, profile, setVoice, likedIds, toggleLike, rateStory } = useStore();
console.log("Reader loaded");
  const { lang, setLang } = useLang();  const saved = progressMap[story.id];
  const [mode, setMode] = useState<'read' | 'listen'>(startMode ?? 'read');
  const [para, setPara] = useState(startParagraph ?? saved?.paragraph ?? 0);
  const [branch, setBranch] = useState<'a' | 'b' | null>(null);
  const startedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
const [selectedText, setSelectedText] = useState("");
const [selectionPara, setSelectionPara] = useState<number | null>(null);

const {
  readFont,
  setReadFont,
  theme,
  setTheme,
} = useUi();
console.log('theme =', theme);
console.log('setTheme =', setTheme);
  const [seconds, setSeconds] = useState(saved?.seconds ?? 0);
  const [noteOpen, setNoteOpen] = useState(false);
  const [note, setNote] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showVoices, setShowVoices] = useState(false);
  const [fontSize, setFontSize] = useState(17);
  const [lineHeight, setLineHeight] = useState(1.9);
  const [zen, setZen] = useState(false);
  const [autoScroll, setAutoScroll] = useState(false);
  const [highlights, setHighlights] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState<number | null>(null);
  const locked = story.is_premium && !profile.is_premium;
  const [previewUnlocked, setPreviewUnlocked] = useState(false);
  const FREE_PARAS = 3;
  const [ttsError, setTtsError] = useState<string | null>(null);
  const [ttsLoading, setTtsLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inBookQuery, setInBookQuery] = useState('');
  const [sleepMin, setSleepMin] = useState<number | null>(null);
  const [sleepLeft, setSleepLeft] = useState(0);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [finishOpen, setFinishOpen] = useState(false);
  const [chrome, setChrome] = useState(true);
  useEffect(() => { setChrome(true); const tm = setTimeout(() => setChrome(false), 3200); return () => clearTimeout(tm); }, []);
  const paraRefs = useRef<(HTMLElement | null)[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const togglePlayRef = useRef<() => void>(() => {});

  const paragraphs = useMemo(() => {
    if (!story.choices) return story.content;
    return story.content.filter((p) => !p.branch || p.branch === branch);
  }, [story, branch]);

  const choice = story.choices?.[0];
  const effectivePara = Math.min(para, paragraphs.length - 1);
  const voice = voiceFor(profile.voice);

  // scroll to current paragraph
  useEffect(() => {
    paraRefs.current[effectivePara]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [effectivePara]);

  // persist position on change
  useEffect(() => {
    saveProgress(story.id, { paragraph: effectivePara, mode, seconds });
  }, [effectivePara, mode, seconds, story.id, saveProgress]);

  const advanceRef = useRef<() => void>(() => {});

  // narration via OpenAI TTS (paragraph-level, preloads the next paragraph)
useEffect(() => {
  if (mode !== "listen" || !playing) return;

  if (startedRef.current) return;

  startedRef.current = true;

  const p = paragraphs[effectivePara];

  if (!p) return;

  console.log("CURRENT PARAGRAPH:", p);

  if (!p) return;

  let cancelled = false;

  setTtsLoading(true);
  setTtsError(null);

  (async () => {
    try {
      console.log("SENDING TO TTS:", {
        text: p.t,
        voice: voice.voiceId,
      });

      const text =
  lang === "vi"
    ? (p.t_vi ?? p.t)
    : p.t;

const speechText =
  lang === "vi"
    ? (p.t_vi ?? p.t)
    : p.t;

console.log("TEXT TO SPEAK:", speechText);
console.log("LANG:", lang);

console.log("VOICE:", voice);
console.log("VOICE ID:", voice.voiceId);
console.log("LANG:", lang);
console.log("TEXT:", speechText);

try {
  const blob = await tts.generateSpeech(
    speechText,
    voice.voiceId
  );
 await tts.playBlob(
  blob,
  rate,
  () => advanceRef.current()
);

setTtsLoading(false);
} catch (err) {
  console.log("ElevenLabs failed:", err);

  await browserSpeak(
  speechText,
  rate,
  lang === "en"
    ? "en-US"
    : "vi-VN"
);
setTtsLoading(false);
  advanceRef.current();
}

      const next = paragraphs[effectivePara + 1];

if (next) {
  const nextText =
    lang === "vi"
      ? (next.t_vi ?? next.t)
      : next.t;

  ttsPlayer.preload(nextText, voice.voiceId);
}

    } catch (err) {
      if (cancelled) return;

      setTtsLoading(false);
      setTtsError(
        err instanceof Error ? err.message : 'Voice temporarily unavailable.'
      );
    }
  })();

  return () => {
    cancelled = true;
  };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, playing, effectivePara, rate, story.id, profile.voice]);

  // stop any audio when leaving the reader
  useEffect(() => () => ttsPlayer.stop(), []);

  // listening time accounting
  useEffect(() => {
    if (mode !== 'listen' || !playing) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [mode, playing]);

  useEffect(() => {
    if (seconds > 0 && seconds % 60 === 0) void addMinutes(mode, 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

 const advance = () => {
  if (effectivePara + 1 < paragraphs.length) {
    startedRef.current = false;
    setPara(effectivePara + 1);
  } else {
    startedRef.current = false;
    setPlaying(false);
    ttsPlayer.stop();
    audioRef.current?.pause();
    void markFinished(story.id, mode);
  }
};
  advanceRef.current = advance;

  const togglePlay = () => {
  if (playing) {
    ttsPlayer.pause();
    setPlaying(false);
    return;
  }

  if (ttsPlayer.isPaused()) {
    ttsPlayer.resume();
    setPlaying(true);
    return;
  }

  startedRef.current = false;
  setPlaying(true);
};

  togglePlayRef.current = togglePlay;

  // keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
      if (e.key === 'j' || e.key === 'ArrowDown') { setPara((p) => Math.min(paragraphs.length - 1, p + 1)); }
      else if (e.key === 'k' || e.key === 'ArrowUp') { setPara((p) => Math.max(0, p - 1)); }
      else if (e.key === ' ') { e.preventDefault(); togglePlayRef.current(); }
      else if (e.key === 'z') { setZen((z) => !z); }
      else if (e.key === 'b') { void addBookmark(story.id, effectivePara, ''); }
      else if (e.key === 'm') { setMode((m) => (m === 'read' ? 'listen' : 'read')); }
      else if (e.key === '?') { setShortcutsOpen((s) => !s); }
      else if (e.key === 't') { setDrawerOpen((d) => !d); }
      else if (e.key === 'Escape') { setDrawerOpen(false); setShortcutsOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paragraphs.length, story.id, effectivePara, addBookmark]);

  // auto scroll
  useEffect(() => {
    if (!autoScroll) return;
    const t = setInterval(() => { window.scrollBy({ top: 1.2, behavior: 'instant' }); }, 30);
    return () => clearInterval(t);
  }, [autoScroll]);

  // sleep timer for listening
  useEffect(() => {
    if (sleepMin === null) return;
    setSleepLeft(sleepMin * 60);
    const t = setInterval(() => {
      setSleepLeft((s) => {
        if (s <= 1) {
          setPlaying(false);
          ttsPlayer.stop();
          audioRef.current?.pause();
          setSleepMin(null);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [sleepMin]);

  const setSleep = (min: number | null) => {
    setSleepMin(min);
    if (min === null) setSleepLeft(0);
  };

  const copyPara = useCallback((i: number) => {
    void navigator.clipboard?.writeText(paragraphs[i]?.t ?? '');
    setCopied(i);
    setTimeout(() => setCopied(null), 1500);
  }, [paragraphs]);

  const storyBookmarks = bookmarks.filter((b) => b.story_id === story.id);

  // in-book search matches
  const searchHits = useMemo(() => {
  const q = inBookQuery.trim().toLowerCase();
  if (!q) return [];

  return paragraphs
    .map((p, i) => {
      const text = lang === "vi" ? (p.t_vi ?? p.t) : p.t;
      return text.toLowerCase().includes(q) ? i : -1;
    })
    .filter((i) => i >= 0)
    .slice(0, 30);
}, [inBookQuery, paragraphs, lang]);

  // swipe navigation (mobile)
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 80 && Math.abs(dy) < 50) {
      if (dx < 0) setPara((p) => Math.min(paragraphs.length - 1, p + 1));
      else setPara((p) => Math.max(0, p - 1));
    }
  };

const bg =
  theme === 'dark'
    ? 'bg-[#101014] text-white'
    : theme === 'amoled'
    ? 'bg-black text-white'
    : theme === 'sepia'
    ? 'bg-[#f4ecd8] text-[#3b3025]'
    : theme === 'pink'
    ? 'bg-[#fff5f8] text-[#3a2830]'
    : 'bg-white text-black';

const themeStyle = {
  background:
    theme === 'sepia'
      ? '#f4ecd8'
      : theme === 'pink'
      ? '#fff5f8'
      : theme === 'dark'
      ? '#101014'
      : theme === 'amoled'
      ? '#000000'
      : '#ffffff',

  color:
    theme === 'dark' || theme === 'amoled'
      ? '#f5f5f5'
      : '#1a1a1a',
};

  const previewVoice = (v: VoiceInfo) => {
    setTtsError(null);
    setTtsLoading(true);
    tts.previewVoice(v.voiceId, rate)
      .catch((err: unknown) => {
  console.error('TTS ERROR:', err);
  setTtsError(
    err instanceof Error ? err.message : 'Voice temporarily unavailable.'
  );
})
      .finally(() => setTtsLoading(false));
  };

  return (
<div 
  className={`min-h-screen pb-40 transition-colors ${bg}`}
  onTouchStart={onTouchStart}
  onTouchEnd={onTouchEnd}
  onClick={(e) => { 
    if (!(e.target as HTMLElement).closest('button,a,input,select,textarea')) {
      setChrome((c) => !c);
    }
  }}
>      {/* top bar — hidden while reading, tap to show */}
<div
  className={`sticky top-0 z-10 flex items-center gap-1 px-4 py-3 transition-opacity duration-300 ${
    chrome ? 'opacity-100' : 'pointer-events-none opacity-0'
  }`}
  style={{
    background:
      theme === 'dark'
        ? '#101014'
        : theme === 'amoled'
        ? '#000'
        : 'transparent',

    color:
      theme === 'dark' || theme === 'amoled'
        ? '#fff'
        : '#1a1a1a',
  }}
>
  <button className="btn-ghost !px-2.5 !py-1.5" onClick={() => { ttsPlayer.stop(); audioRef.current?.pause(); onBack(); }} aria-label="Back">
          <ArrowLeft size={16} />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-serif-read text-base font-bold">{story.title[lang]}</h1>
          <p className="truncate text-xs" style={{ color: 'var(--text-2)' }}>{story.author[lang]} · {story.minutes} {t('minutes', lang)}</p>
        </div>
        <button className="btn-ghost !px-2 !py-1.5" onClick={() => setDrawerOpen(true)} title="{t('contents', lang)}">
          <List size={15} />
        </button>
       <button
  className="btn-ghost !px-2 !py-1.5"
  onClick={() => setTheme('dark')}
  title={t('theme', lang)}
>
  {theme === 'light'
    ? <Moon size={15} />
    : <Sun size={15} />
  }

</button>

        <button className="btn-ghost !px-2 !py-1.5" onClick={() => setSettingsOpen(true)} title={t("settings", lang)}>
          <Settings2 size={15} />
        </button>
        <button className="btn-ghost !px-2 !py-1.5" onClick={() => setShowVoices((s) => !s)} title={t("voice", lang)}>
          <Mic2 size={15} />
        </button>
        <button
  className="btn-ghost !px-2 !py-1.5"
  onClick={() => setLang(lang === "vi" ? "en" : "vi")}
  title={lang === "vi" ? "Switch to English" : "Chuyển sang Tiếng Việt"}
>
  🌐 {lang.toUpperCase()}
</button>
        <button
          className={`btn-ghost !px-2 !py-1.5 ${likedIds.includes(story.id) ? '!border-rose-400/50 !text-rose-400' : ''}`}
          onClick={() => toggleLike(story)}
          aria-label="Like story"
        >
          ♥
        </button>
      </div>

      {/* contents & search drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60" onClick={() => setDrawerOpen(false)}>
          <div className="h-full w-80 max-w-[85vw] rounded-r-2xl p-5" style={{ background: 'var(--bg)' }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-serif-read text-base font-semibold">{t('contents', lang)}</h3>
<button
  className="btn-ghost !px-2 !py-1"
  onClick={() => setShortcutsOpen(true)}
  title={`${t("shortcuts", lang)} (?)`}
>
  <Keyboard size={14} />
</button>            </div>
            <div className="relative mt-3">
              <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-2)' }} />
              <input
                className="w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none" style={{ borderColor: 'var(--line)' }}
                placeholder={t('searchInStory', lang)}
                value={inBookQuery}
                onChange={(e) => setInBookQuery(e.target.value)}
              />
            </div>
            {inBookQuery.trim() ? (
              <div className="mt-3 max-h-[60vh] space-y-1 overflow-y-auto">
                <p className="text-xs" style={{ color: 'var(--text-2)' }}>{searchHits.length}</p>
                {searchHits.map((i) => (
                  <button
                    key={i}
                    className="block w-full rounded-xl px-2 py-2 text-left text-xs hover:opacity-80"
                    onClick={() => { setPara(i); setDrawerOpen(false); setInBookQuery(''); }}
                  >
                     <span style={{ color: 'var(--accent)' }}>¶{i + 1}</span> ·{" "}
  {(
    lang === "vi"
      ? (paragraphs[i].t_vi ?? paragraphs[i].t)
      : paragraphs[i].t
  ).slice(0, 90)}
                 </button>
                ))}
                {searchHits.length === 0 && <p className="mt-2 text-xs" style={{ color: 'var(--text-2)' }}>{t('noMatches', lang)}</p>}
              </div>
            ) : (
              <div className="mt-3 max-h-[60vh] space-y-1 overflow-y-auto">
                {paragraphs.map((_, i) => (
                  <button
                    key={i}
                    className={`block w-full rounded-xl px-2 py-2 text-left text-xs transition ${i === effectivePara ? 'chip-active' : ''}`}
                    onClick={() => { setPara(i); setDrawerOpen(false); }}
                  >
<span className="tabular-nums" style={{ color: 'var(--text-2)' }}>
  ¶{i + 1}
</span> ·{" "}
{(
  lang === "vi"
    ? (paragraphs[i].t_vi ?? paragraphs[i].t)
    : paragraphs[i].t
).slice(0, 60)}
…                    {highlights[i] && <Highlighter size={11} className="ml-1 inline" style={{ color: 'var(--accent)' }} />}
                    {storyBookmarks.some((b) => b.paragraph === i) && <Bookmark size={11} className="ml-1 inline" style={{ color: 'var(--accent)' }} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* keyboard shortcuts modal */}
      {shortcutsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setShortcutsOpen(false)}>
<div
  className="card relative z-50 w-full max-w-md p-5"
  onClick={(e) => e.stopPropagation()}
>            <h3 className="flex items-center gap-2 font-semibold"><Keyboard size={16} /> {t('shortcuts', lang)}</h3>
            <div className="mt-3 space-y-1.5 text-xs">
              {[
  ['Space', t('shortcutPlayPause', lang)],
  ['J / ↓', t('shortcutNext', lang)],
  ['K / ↑', t('shortcutPrev', lang)],
  ['M', t('shortcutSwitch', lang)],
  ['B', t('shortcutBookmark', lang)],
  ['Z', t('shortcutZen', lang)],
  ['T', t('shortcutContents', lang)],
  ['?', t('shortcutHelp', lang)],
  ['Esc', t('shortcutClose', lang)],
].map(([k, d]) => (
  <div key={k} className="flex items-center justify-between">
    <span
      className="rounded px-1.5 py-0.5 font-mono text-[11px]"
      style={{
        background: 'var(--accent-soft)',
        color: 'var(--accent)',
      }}
    >
      {k}
    </span>
    <span>{d}</span>
  </div>
))}
            </div>
            <div className="mt-4 flex justify-end">
              <button className="btn-primary" onClick={() => setShortcutsOpen(false)}>{t('done', lang)}</button>
            </div>
          </div>
        </div>
      )}
      {ttsError && (
        <div className="mx-4 mt-3 flex items-center gap-3 rounded-2xl border border-rose-400/30 bg-rose-400/10 p-3">
          <AlertTriangle size={16} className="shrink-0 text-rose-300" />
          <p className="min-w-0 flex-1 text-xs text-rose-200">{t('voiceUnavailable', lang)} {ttsError}</p>
          <button className="btn-ghost !px-3 !py-1 text-xs" onClick={() => { setTtsError(null); setPlaying(false); setTimeout(() => setPlaying(true), 50); }}>{t('retry', lang)}</button>
        </div>
      )}

      {/* sleep timer chip */}
      {sleepMin !== null && (
        <div className="mx-4 mt-3 flex items-center gap-2 rounded-2xl border border-sky-400/30 bg-sky-400/10 p-3">
          <Timer size={15} className="text-sky-300" />
          <p className="flex-1 text-xs text-sky-200">Sleep timer: narration stops in {fmtTime(sleepLeft)}</p>
          <button className="btn-ghost !px-2 !py-1 text-xs" onClick={() => setSleep(null)}>{t('cancel', lang)}</button>
        </div>
      )}

      {/* voice panel: avatar + name + region + preview per voice */}
      {showVoices && (
        <div className="card mx-4 mt-3 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-2)' }}>{t('voice', lang)}</p>
            <button className="btn-ghost !px-3 !py-1 text-xs" onClick={() => setSettingsOpen(true)}>
              <Settings2 size={12} /> {t('readingSettings', lang)}
            </button>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {VOICES
  .filter((v) => v.lang === (lang === 'vi' ? 'vi-VN' : 'en-US'))
  .map((v) => (
              <div
                key={v.id}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${profile.voice === v.id ? 'chip-active' : 'chip'}`}
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base"
                  style={{ background: `linear-gradient(135deg, hsl(${v.gender === 'female' ? 320 : 210} 50% 35%), hsl(${v.gender === 'female' ? 350 : 240} 55% 50%))` }}
                  aria-hidden
                >
                  {v.gender === 'female' ? '👩' : '👨'}
                </span>
                <button
                  className="min-w-0 flex-1 text-left"
                  onClick={() => { void setVoice(v.id); }}
                >
                 <p className="truncate text-sm font-medium">{v.label}</p>
                  <p className="truncate text-[11px]" style={{ color: 'var(--text-2)' }}>{v.accent} · {v.region}</p>
                </button>
                <button
                  className="btn-ghost shrink-0 !px-2.5 !py-1.5 text-xs"
                  onClick={() => previewVoice(v)}
                  aria-label={`Preview ${v.label}`}
                >
                 <Volume2 size={12} /> {t('preview', lang)}
                </button>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11px]" style={{ color: 'var(--text-2)' }}>
  {lang === 'vi'
    ? 'Giọng đọc AI tự nhiên, hỗ trợ tiếng Việt.'
    : 'Natural AI voices for English narration.'}
</p>
        </div>
      )}

      {/* text */}
     <article
  className={`mx-auto max-w-2xl px-6 py-10 ${
    readFont === 'serif' ? 'font-serif-read' : 'font-sans'
  } ${zen ? 'opacity-90' : ''}`}
  style={{
    background:
      theme === 'dark'
        ? '#101014'
        : theme === 'amoled'
        ? '#000000'
        : undefined,

    color:
      theme === 'dark' || theme === 'amoled'
        ? '#f5f5f5'
        : theme === 'sepia'
        ? '#3b3025'
        : '#1a1a1a',

    lineHeight,
    fontSize: `${fontSize}px`,
  }}
>
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--text-2)' }}>
          <span>{Math.round(((effectivePara + 1) / paragraphs.length) * 100)}%</span>
          <span>·</span>
          <span>~{Math.max(1, Math.round(((paragraphs.length - 1 - effectivePara) * story.minutes * 60) / (paragraphs.length * 200)))} min left</span>
          <span className="ml-auto flex items-center gap-1.5">
            <button className={`btn-ghost !px-2 !py-1 text-xs ${zen ? 'chip-active' : ''}`} onClick={() => setZen((z) => !z)} title="{t('zenMode', lang)}">{t('zenMode', lang)}</button>
            <button className={`btn-ghost !px-2 !py-1 text-xs ${autoScroll ? 'chip-active' : ''}`} onClick={() => setAutoScroll((a) => !a)} title="Auto scroll">
              {autoScroll ? <ChevronDown size={12} className="animate-bounce" /> : <ChevronUp size={12} />} Auto
            </button>
            <button
              className="btn-ghost !px-2 !py-1 text-xs"
              title="Fullscreen"
              onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen().catch(() => {}); }}
            ><Expand size={12} /></button>
          </span>
        </div>

        {paragraphs.map((p, i) => (
          <div
            key={i}
            ref={(el) => { paraRefs.current[i] = el; }}
            className={`group relative cursor-pointer rounded-xl px-2 py-1 transition ${i === effectivePara && mode === 'listen' ? '' : ''}`} style={{ background: i === effectivePara && mode === 'listen' ? 'var(--accent-soft)' : highlights[i] ? 'var(--accent-soft)' : undefined, boxShadow: highlights[i] ? 'inset 0 0 0 1px var(--accent)' : undefined }}
            onClick={() => { setPara(i); }}
          >
            <p style={i === effectivePara && mode === 'listen' ? { color: 'var(--accent)' } : undefined}>
              {i === effectivePara && mode === 'listen' && (
                <span className="mr-2 inline-flex items-end gap-[2px] align-middle">
                  {[0, 1, 2].map((j) => (
                    <span key={j} className={`eq-bar w-[3px] rounded-full ${playing ? '' : 'h-1'}`} style={{ background: 'var(--accent)', ...(playing ? { animationDelay: `${j * 0.15}s` } : {}) }} />
                  ))}
                </span>
              )}
              {locked && i >= FREE_PARAS && !previewUnlocked ? (
  <span className="select-none blur-[5px]">
    {lang === "vi" ? (p.t_vi ?? p.t) : p.t}
  </span>
) : (
  lang === "vi" ? (p.t_vi ?? p.t) : p.t
)}
            </p>
            <span className={`absolute -left-1 top-2 flex flex-col gap-1 opacity-0 transition group-hover:opacity-100 ${zen ? 'hidden' : ''}`}>
              <button
                className="rounded-full p-1" style={{ color: 'var(--text-2)' }}
                onClick={(e) => { e.stopPropagation(); void addBookmark(story.id, i, ''); }}
                title="Bookmark this paragraph"
              >
                <Bookmark size={14} />
              </button>
              <button
                className="rounded-full p-1" style={{ color: highlights[i] ? 'var(--accent)' : 'var(--text-2)' }}
                onClick={(e) => { e.stopPropagation(); setHighlights((h) => ({ ...h, [i]: !h[i] })); }}
                title="Highlight"
              >
                <Highlighter size={14} />
              </button>
              <button
                className="rounded-full p-1" style={{ color: 'var(--text-2)' }}
                onClick={(e) => { e.stopPropagation(); copyPara(i); }}
                title="Copy paragraph"
              >
                {copied === i ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
            </span>
          </div>
        ))}

        {/* interactive choice */}
        {choice && effectivePara === paragraphs.length - 1 && !branch && (
          <div className="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5">
            <p className="font-semibold text-emerald-300">{choice.prompt}</p>
            <div className="mt-3 flex flex-col gap-2">
              {choice.options.map((o) => (
                <button key={o.label} className="btn-ghost justify-start !border-emerald-400/40 !bg-emerald-400/10 hover:!bg-emerald-400/20" onClick={() => { setBranch(paragraphs[o.to]?.branch ?? null); setPara(o.to); }}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {!choice && effectivePara === paragraphs.length - 1 && (
          <button className="btn-primary mt-8" onClick={() => { void markFinished(story.id, mode); setFinishOpen(true); }}>
            Mark as finished
          </button>
        )}

        {/* premium gate */}
        {locked && (
          <div className="mt-10 rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-400/15 to-transparent p-8 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}><Lock size={22} /></span>
            <h3 className="mt-3 font-serif-read text-xl font-bold">{t('upgrade', lang)}</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm" style={{ color: 'var(--text-2)' }}>Bạn đã đọc hết phần xem trước miễn phí. Mở khoá toàn bộ truyện, đọc offline và mọi giọng đọc AI.</p>
            {onPremium ? (
              <button className="cta-glow mt-5" onClick={onPremium}><Crown size={15} /> Upgrade Premium</button>
            ) : (
              <button className="cta-glow mt-5" onClick={() => { setPreviewUnlocked(true); }}><Crown size={15} /> Preview full story</button>
            )}
          </div>
        )}
      </article>

      {/* reading settings modal: live preview + theme preview */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSettingsOpen(false)}>
          <div
  className="card w-full max-w-md p-5"
  style={{
    background:
      theme === 'dark'
        ? '#101014'
        : theme === 'amoled'
        ? '#000'
        : theme === 'sepia'
        ? '#f4ecd8'
        : theme === 'pink'
        ? '#fff5f8'
        : '#fff',
    color:
      theme === 'dark' || theme === 'amoled'
        ? '#f5f5f5'
        : '#1a1a1a',
  }}
  onClick={(e) => e.stopPropagation()}
>
            <h3
  className="font-semibold"
  style={{
    color:
      theme === 'dark' || theme === 'amoled'
        ? '#fff'
        : '#111',
  }}
>
  Reading settings
</h3>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-2)' }}>
                <span>Aa</span>
                <span>{fontSize}px</span>
                <span className="text-base">Aa</span>
              </div>
              <input type="range" min={14} max={28} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="mt-1" aria-label="Cỡ chữ" />
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-2)' }}>
                <span>{t('lineSpacing', lang)}</span>
                <span>{lineHeight.toFixed(2)}</span>
              </div>
              <input type="range" min={1.4} max={2.4} step={0.05} value={lineHeight} onChange={(e) => setLineHeight(Number(e.target.value))} className="mt-1" aria-label="Khoảng cách dòng" />
            </div>

            {/* live preview box — mirrors current theme, font size and line height */}
<div
  className="mt-4 rounded-xl border p-5"
  style={{
    borderColor: 'var(--line)',

    background:
      theme === 'dark'
        ? '#101014'
        : theme === 'amoled'
        ? '#000'
        : theme === 'sepia'
        ? '#f4ecd8'
        : theme === 'pink'
        ? '#fff5f8'
        : '#faf7f8',

    color:
      theme === 'dark' || theme === 'amoled'
        ? '#f5f5f5'
        : theme === 'sepia'
        ? '#3b3025'
        : '#1a1a1a',

    fontFamily:
      readFont === 'serif'
        ? "Georgia, 'Times New Roman', serif"
        : "Arial, Helvetica, sans-serif",
  }}
>              <p
  className="mb-3 text-lg font-semibold"
  style={{
    fontFamily:
      readFont === 'serif'
        ? "Georgia, 'Times New Roman', serif"
        : "Arial, Helvetica, sans-serif",
  }}
>Truyện mẫu</p>
              <div
  style={{
    fontSize: `${fontSize}px`,
    lineHeight,
    fontFamily:
      readFont === 'serif'
        ? "Georgia, 'Times New Roman', serif"
        : "Arial, Helvetica, sans-serif",
  }}
>
                <p>Đây là đoạn văn mẫu để xem trước.</p>
                <p>Khi thay đổi cỡ chữ hoặc khoảng cách dòng, phần này sẽ cập nhật ngay.</p>
                <p style={{ color: 'var(--text-2)' }}>Dòng thứ ba cho thấy nhịp khoảng cách.</p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs" style={{ color: 'var(--text-2)' }}>{t('theme', lang)}:</span>
             <div className="mt-3 grid grid-cols-2 gap-2">

  <button
    className={`chip justify-center ${theme === 'light' ? 'chip-active' : ''}`}
    onClick={() => setTheme('light')}
  >
    ☀️ Light
  </button>

  <button
    className={`chip justify-center ${theme === 'pink' ? 'chip-active' : ''}`}
    onClick={() => setTheme('pink')}
  >
    🌸 Pink
  </button>

  <button
    className={`chip justify-center ${theme === 'sepia' ? 'chip-active' : ''}`}
    onClick={() => setTheme('sepia')}
  >
    📜 Sepia
  </button>

  <button
    className={`chip justify-center ${theme === 'dark' ? 'chip-active' : ''}`}
    onClick={() => setTheme('dark')}
  >
    🌙 Dark
  </button>

  <button
    className={`chip col-span-2 justify-center ${theme === 'amoled' ? 'chip-active' : ''}`}
    onClick={() => setTheme('amoled')}
  >
    ⚫ AMOLED
  </button>

</div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs" style={{ color: 'var(--text-2)' }}>{t('font', lang)}:</span>
              <button className={`chip ${readFont === 'serif' ? 'chip-active' : ''}`} onClick={() => setReadFont('serif')}>{t('serifFont', lang)}</button>
              <button className={`chip ${readFont === 'sans' ? 'chip-active' : ''}`} onClick={() => setReadFont('sans')}>{t('sansFont', lang)}</button>
            </div>

            <div className="mt-4 flex justify-end">
              <button className="btn-primary" onClick={() => setSettingsOpen(false)}>{t('done', lang)}</button>
            </div>
          </div>
        </div>
      )}

      {/* finish modal with AI recap + rating */}
      {finishOpen && <FinishModal story={story} onClose={() => setFinishOpen(false)} onRate={(r, rv) => { void rateStory(story.id, r, rv); }} />}

      {/* bookmark note modal */}
      {noteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setNoteOpen(false)}>
          <div className="card w-full max-w-sm p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-semibold">{t('bookmark', lang)} · {t('chapter', lang)} {effectivePara + 1}</h3>
            <textarea
              className="mt-3 h-24 w-full rounded-xl border p-3 text-sm outline-none" style={{ borderColor: 'var(--line)' }}
              placeholder="Ghi chú cá nhân (không bắt buộc)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <div className="mt-3 flex justify-end gap-2">
              <button className="btn-ghost" onClick={() => setNoteOpen(false)}>{t('cancel', lang)}</button>
              <button
                className="btn-primary"
                onClick={() => { void addBookmark(story.id, effectivePara, note); setNoteOpen(false); setNote(''); }}
              >Lưu dấu trang</button>
            </div>
          </div>
        </div>
      )}

      {/* bookmarks strip */}
      {storyBookmarks.length > 0 && (
        <div className="mx-auto flex max-w-2xl flex-wrap gap-2 px-6">
          {storyBookmarks.map((b) => (
            <button key={b.id} className="chip hover:chip-active" onClick={() => setPara(b.paragraph)}>
              <Bookmark size={11} /> ¶{b.paragraph + 1}{b.note ? ` · ${b.note.slice(0, 24)}` : ''}
              <span
                className="ml-1" style={{ color: 'var(--text-2)' }}
                onClick={(e) => { e.stopPropagation(); void removeBookmark(b.id); }}
              >×</span>
            </button>
          ))}
        </div>
      )}

      {/* mode switch + listening bar — tap to show */}
      <div className={`fixed bottom-0 left-0 right-0 z-20 backdrop-blur transition-opacity duration-300 ${chrome || mode === 'listen' ? 'opacity-100' : 'pointer-events-none opacity-0'}`} style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))', background: 'var(--bg)' }}>
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
          <div className="flex rounded-2xl p-1" style={{ background: 'var(--surface)' }}>
            <button
              className="rounded-xl px-3.5 py-1.5 text-sm font-semibold transition"
              style={mode === 'read' ? { background: 'var(--accent)', color: 'var(--accent-ink)' } : { color: 'var(--text-2)' }}
              onClick={() => { if (mode === 'listen') { ttsPlayer.stop(); audioRef.current?.pause(); setPlaying(false); } setMode('read'); }}
            >
              {t('read', lang)}
            </button>
            <button
              className="rounded-xl px-3.5 py-1.5 text-sm font-semibold transition"
              style={mode === 'listen' ? { background: 'var(--accent)', color: 'var(--accent-ink)' } : { color: 'var(--text-2)' }}
              onClick={() => setMode('listen')}
            >
              {t('listen', lang)}
            </button>
          </div>

          {mode === 'listen' && (
            <div className="flex flex-1 items-center gap-2">
              <button className="btn-ghost !px-2 !py-1.5" onClick={() => setPara(Math.max(0, effectivePara - 1))} aria-label="Đoạn trước"><SkipBack size={14} /></button>
              <button className="rounded-full p-3 transition hover:opacity-90" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }} onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
              {ttsLoading ? <span className="block h-[18px] w-[18px] animate-pulse rounded-full border-2 border-current opacity-40" /> : playing ? <Pause size={18} /> : <Play size={18} className="translate-x-[1px]" />}
              </button>
              <button className="btn-ghost !px-2 !py-1.5" onClick={advance} aria-label="Đoạn sau"><SkipForward size={14} /></button>
              <button
                className="btn-ghost hidden !px-2 !py-1.5 text-[11px] sm:inline-flex"
                onClick={() => setPara(Math.max(0, effectivePara - 1))}
                title="Lùi 15 giây"
              >-15s</button>
              <button
                className="btn-ghost hidden !px-2 !py-1.5 text-[11px] sm:inline-flex"
                onClick={() => setPara(Math.min(paragraphs.length - 1, effectivePara + 1))}
                title="Tới 15 giây"
              >+15s</button>
              <span className="w-12 text-center text-xs tabular-nums" style={{ color: 'var(--text-2)' }}>{fmtTime(seconds)}</span>
              <select
                className="rounded-xl border px-2 py-1.5 text-xs outline-none" style={{ borderColor: 'var(--line)', color: 'var(--text-2)' }}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                aria-label="Tốc độ đọc"
              >
                {[0.75, 1, 1.25, 1.5, 2].map((r) => <option key={r} value={r}>{r}x</option>)}
              </select>
              <button
                className={`btn-ghost !px-2 !py-1.5 ${sleepMin !== null ? 'chip-active' : ''}`}
                onClick={() => setSleep(sleepMin === null ? 15 : null)}
                title="{t('sleepTimer', lang)}"
              >
                <Timer size={14} />
              </button>
            </div>
          )}

          {mode === 'read' && (
            <p className="flex-1 text-right text-xs" style={{ color: 'var(--text-2)' }}>
              {t('switchAnytime', lang)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// End-of-book modal: local AI-style recap (keyword extraction + stats) and rating.
function FinishModal({ story, onClose, onRate }: { story: Story; onClose: () => void; onRate: (r: number, review: string) => void }) {
const { lang, setLang } = useLang();  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // lightweight extractive recap: top keywords -> first sentences containing them
  const recap = useMemo(() => {
    const words = story.content.flatMap((p) => p.t.toLowerCase().split(/\W+/)).filter((w) => w.length > 5);
    const freq: Record<string, number> = {};
    for (const w of words) freq[w] = (freq[w] ?? 0) + 1;
    const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([w]) => w);
    const keyParas = story.content
      .map((p, i) => ({ i, score: top.reduce((acc, w) => acc + (p.t.toLowerCase().includes(w) ? 1 : 0), 0) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .sort((a, b) => a.i - b.i);
    return keyParas.map((k) => story.content[k.i].t.split('.').slice(0, 2).join('.').trim() + '.');
  }, [story]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div className="card w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
        <div className="text-center">
          <span className="text-3xl">🎉</span>
          <h3 className="mt-2 font-serif-read text-xl font-bold">Hoàn thành!</h3>
          <p className="text-xs" style={{ color: 'var(--text-2)' }}>{story.title[lang]}</p>
        </div>

        <div className="card mt-5 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}><Sparkles size={12} /> Tóm tắt AI</p>
          <div className="mt-2 space-y-2">
            {recap.map((line, i) => (
              <p key={i} className="text-xs leading-relaxed">{line}</p>
            ))}
          </div>
        </div>

        {!submitted ? (
          <div className="mt-5">
            <p className="text-center text-sm">Bạn thấy truyện này thế nào?</p>
            <div className="mt-2 flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} onClick={() => setRating(n)} aria-label={`${n} sao`} className="p-1 transition hover:scale-125">
                  <Star size={24} className={n <= rating ? 'fill-current' : ''} style={{ color: n <= rating ? 'var(--accent)' : 'var(--text-2)' }} />
                </button>
              ))}
            </div>
            <textarea
              className="mt-3 h-20 w-full rounded-xl border p-3 text-sm outline-none" style={{ borderColor: 'var(--line)' }}
              placeholder="Viết nhận xét ngắn (không bắt buộc)…"
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />
            <button
              className="btn-primary mt-3 w-full justify-center"
              onClick={() => { if (rating > 0) { onRate(rating, review.trim()); setSubmitted(true); } }}
              disabled={rating === 0}
            >
              {t('send', lang)}
            </button>
          </div>
        ) : (
          <p className="mt-5 text-center text-sm text-emerald-500">Cảm ơn bạn đã đánh giá! +15 XP</p>
        )}

        <div className="mt-4 flex justify-end">
          <button className="btn-ghost" onClick={onClose}>{t('close', lang)}</button>
        </div>
      </div>
    </div>
  );
}
