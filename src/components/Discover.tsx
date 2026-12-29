import { useMemo, useState } from 'react';
import { Search, Mic, SlidersHorizontal } from 'lucide-react';
import { stories, type Story } from '@/data/stories';
import { useLang, t } from '@/lib/i18n';
import { StoryCard } from './StoryCard';

const MOOD_FILTERS: { key: string; vi: string; en: string }[] = [
  { key: 'happy', vi: 'Vui vẻ', en: 'Happy' },
  { key: 'sad', vi: 'Buồn', en: 'Sad' },
  { key: 'relaxed', vi: 'Thư giãn', en: 'Relaxed' },
  { key: 'sleepy', vi: 'Buồn ngủ', en: 'Sleepy' },
  { key: 'motivated', vi: 'Hứng khởi', en: 'Motivated' },
  { key: 'romantic', vi: 'Lãng mạn', en: 'Romantic' },
  { key: 'stressed', vi: 'Căng thẳng', en: 'Stressed' },
];
const CATEGORIES = Array.from(new Set(stories.map((s) => s.category)));

// lightweight semantic-ish search: keyword match across title/author/category/moods/text
function score(story: Story, q: string): number {
  const t = q.toLowerCase();
  if (!t) return 1;
  let s = 0;
  if (story.title.toLowerCase().includes(t)) s += 10;
  if (story.author.toLowerCase().includes(t)) s += 6;
  if (story.category.toLowerCase().includes(t)) s += 5;
  if (story.moods.some((m) => m.includes(t))) s += 4;
  const words = t.split(/\s+/).filter(Boolean);
  for (const p of story.content) {
    for (const w of words) {
      if (p.t.toLowerCase().includes(w)) s += 1;
    }
  }
  return s;
}

const SEMANTIC_HINTS: Record<string, string[]> = {
  sad: ['loss', 'grief', 'died', 'death', 'goodbye', 'memory'],
  happy: ['joy', 'laugh', 'celebration', 'warm'],
  romantic: ['love', 'hands', 'kiss', 'wedding'],
  sleepy: ['night', 'sleep', 'moon', 'quiet'],
  motivated: ['training', 'courage', 'discipline', 'practice'],
  stressed: ['calm', 'breathe', 'storm', 'patience'],
  scary: ['ghost', 'dark', 'shadow'],
  funny: ['humor', 'laugh', 'absurd'],
};

export function Discover({ onOpen }: { onOpen: (s: Story) => void }) {
  const { lang } = useLang();
  const [q, setQ] = useState('');
  const [moodF, setMoodF] = useState<string | null>(null);
  const [catF, setCatF] = useState<string | null>(null);
  const [maxMin, setMaxMin] = useState(20);
  const [premiumF, setPremiumF] = useState<'all' | 'free' | 'premium'>('all');
  const [sort, setSort] = useState<'popular' | 'newest' | 'shortest'>('popular');
  const [listening, setListening] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let list = stories.map((s) => ({ s, sc: score(s, q) })).filter((x) => x.sc > 0);
    if (moodF) {
      const hints = SEMANTIC_HINTS[moodF] ?? [];
      list = list.filter(({ s }) => s.moods.includes(moodF) || hints.some((h) => s.content.some((p) => p.t.toLowerCase().includes(h)) || s.title.toLowerCase().includes(h)));
    }
    if (catF) list = list.filter(({ s }) => s.category === catF);
    list = list.filter(({ s }) => s.minutes <= maxMin);
    if (premiumF !== 'all') list = list.filter(({ s }) => (premiumF === 'premium' ? s.is_premium : !s.is_premium));
    list.sort((a, b) => {
      if (sort === 'popular') return b.s.plays - a.s.plays || b.sc - a.sc;
      if (sort === 'shortest') return a.s.minutes - b.s.minutes;
      return b.sc - a.sc;
    });
    return list.map((x) => x.s);
  }, [q, moodF, catF, maxMin, premiumF, sort]);

  const voiceSearch = () => {
    const SR = (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike; SpeechRecognition?: new () => SpeechRecognitionLike });
    const Ctor = SR.SpeechRecognition ?? SR.webkitSpeechRecognition;
    if (!Ctor) {
      setQ('lighthouse'); // graceful fallback demo
      return;
    }
    const rec = new Ctor();
    rec.lang = lang === 'vi' ? 'vi-VN' : 'en-US';
    rec.onresult = (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => {
      const transcript = e.results[0][0].transcript;
      setQ(transcript);
      setListening(false);
    };
    rec.onend = () => setListening(false);
    rec.start();
    setListening(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-5 pb-32 pt-6 sm:px-8">
      <h1 className="font-serif-read text-2xl font-bold tracking-tight">{t('discover', lang)}</h1>

      <div className="mt-4 flex gap-2">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-2)' }} />
          <input
            className="w-full border py-2.5 pl-10 pr-3 text-sm outline-none"
            style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
            placeholder={t('search', lang)}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <button className={`btn-ghost !px-3 border ${listening ? 'chip-active' : ''}`} style={{ borderColor: 'var(--line)' }} onClick={voiceSearch} aria-label="Tìm bằng giọng nói">
          <Mic size={16} />
        </button>
        <button className="btn-ghost !px-3 border" style={{ borderColor: 'var(--line)' }} onClick={() => setShowFilters((s) => !s)} aria-label={t('filters', lang)}>
          <SlidersHorizontal size={16} />
        </button>
      </div>

      {showFilters && (
        <div className="card mt-3 space-y-3 p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs" style={{ color: 'var(--text-2)' }}>{t('mood', lang)}:</span>
            <button className={`chip ${!moodF ? 'chip-active' : ''}`} onClick={() => setMoodF(null)}>{t('all', lang)}</button>
            {MOOD_FILTERS.map((m) => (
              <button key={m.key} className={`chip ${moodF === m.key ? 'chip-active' : ''}`} onClick={() => setMoodF(m.key)}><p>{lang}</p>{lang === 'vi' ? m.vi : m.en}</button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs" style={{ color: 'var(--text-2)' }}>{t('category', lang)}:</span>
            <button className={`chip ${!catF ? 'chip-active' : ''}`} onClick={() => setCatF(null)}>{t('all', lang)}</button>
            {CATEGORIES.map((c) => (
              <button key={c} className={`chip ${catF === c ? 'chip-active' : ''}`} onClick={() => setCatF(c)}>{c}</button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs" style={{ color: 'var(--text-2)' }}>≤ {maxMin} {t('minutes', lang)}</span>
            <input type="range" min={5} max={15} value={maxMin} onChange={(e) => setMaxMin(Number(e.target.value))} className="!w-32" />
            {(['all', 'free', 'premium'] as const).map((p) => (
              <button key={p} className={`chip ${premiumF === p ? 'chip-active' : ''}`} onClick={() => setPremiumF(p)}>{p === 'all' ? t('all', lang) : p === 'free' ? t('free', lang) : t('premium', lang)}</button>
            ))}
            <span className="text-xs" style={{ color: 'var(--text-2)' }}>{t('sortBy', lang)}:</span>
            {(['popular', 'newest', 'shortest'] as const).map((srt) => (
              <button key={srt} className={`chip ${sort === srt ? 'chip-active' : ''}`} onClick={() => setSort(srt)}>
                {srt === 'popular' ? 'Phổ biến' : srt === 'newest' ? 'Mới nhất' : 'Ngắn nhất'}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="mt-4 text-xs" style={{ color: 'var(--text-2)' }}>{results.length} {t('stories', lang)}</p>
      <div className="mt-2 grid gap-1 sm:grid-cols-2">
        {results.map((s) => <StoryCard key={s.id} story={s} onOpen={onOpen} />)}
      </div>
      {results.length === 0 && (
        <div className="mt-4 p-8 text-center">
          <p className="text-sm">{t('noMatches', lang)}</p>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-2)' }}>Thử gợi feel như "biển cô đơn" hoặc "đêm ấm cúng".</p>
        </div>
      )}
    </div>
  );
}

interface SpeechRecognitionLike {
  lang: string;
  start: () => void;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onend: () => void;
}
