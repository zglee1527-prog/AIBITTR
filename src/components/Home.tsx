import { useMemo, useState } from 'react';
import { Play, Search as SearchIcon, Clock, ChevronRight } from 'lucide-react';
import { stories, type Story } from '@/data/stories';
import { useStore } from '@/lib/store';
import { useLang, t } from '@/lib/i18n';
import { StoryCover, findStory } from './StoryCard';

interface Props {
  onOpen: (s: Story, p?: number, m?: 'read' | 'listen') => void;
  onPremium: () => void;
}

const MOODS: { key: string; label: string; emoji: string }[] = [
  { key: 'happy', label: 'Vui vẻ', emoji: '😊' },
  { key: 'sad', label: 'Buồn', emoji: '😔' },
  { key: 'relaxed', label: 'Thư giãn', emoji: '😌' },
  { key: 'sleepy', label: 'Buồn ngủ', emoji: '😴' },
  { key: 'motivated', label: 'Hứng khởi', emoji: '💪' },
  { key: 'romantic', label: 'Lãng mạn', emoji: '💕' },
  { key: 'stressed', label: 'Căng thẳng', emoji: '🤯' },
];

function greetingKey(hour: number): 'greetingMorning' | 'greetingAfternoon' | 'greetingEvening' | 'greetingLate' {
  if (hour < 5) return 'greetingLate';
  if (hour < 12) return 'greetingMorning';
  if (hour < 18) return 'greetingAfternoon';
  return 'greetingEvening';
}

export function Home({ onOpen }: Props) {
  const { profile, progressMap } = useStore();
  const { lang } = useLang();
  const [query, setQuery] = useState('');
  const [mood, setMood] = useState<string | null>(null);

  const continueList = useMemo(
    () => Object.values(progressMap)
      .filter((p) => !p.finished)
      .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
      .map((p) => ({ p, s: findStory(p.story_id) }))
      .filter((x): x is { p: NonNullable<typeof x.p>; s: Story } => !!x.s)
      .slice(0, 3),
    [progressMap]
  );

  // lightweight personalization from history, falling back to trending
  const recommended = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of Object.values(progressMap)) {
      const s = findStory(p.story_id);
      if (s) for (const m of s.moods) counts[m] = (counts[m] ?? 0) + 1;
    }
    const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    const scored = stories
      .map((s) => ({ s, sc: s.moods.reduce((acc, m) => acc + (top.indexOf(m) >= 0 ? 3 - top.indexOf(m) : 0), 0) + s.plays / 5e5 }))
      .sort((a, b) => b.sc - a.sc);
    return scored.slice(0, 6).map((x) => x.s);
  }, [progressMap]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return stories.filter((s) => `${s.title[lang]} ${s.author[lang]} ${s.category}`.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  const moodList = mood ? stories.filter((s) => s.moods.includes(mood)).slice(0, 6) : null;
  const categories = useMemo(() => {
    const m: Record<string, number> = {};
    for (const s of stories) m[s.category] = (m[s.category] ?? 0) + 1;
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  }, []);
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const catList = activeCat ? stories.filter((s) => s.category === activeCat) : null;
  const newBooks = useMemo(() => [...stories].reverse().slice(0, 4), []);

  const heading = 'font-serif-read text-xl font-bold tracking-tight';

  return (
    <div className="mx-auto max-w-3xl px-5 pb-32 pt-8 sm:px-8">
      {/* search */}
      <div className="relative">
        <SearchIcon size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-2)' }} />
        <input
          className="w-full rounded-2xl border py-3 pl-11 pr-4 text-sm outline-none"
          style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
          placeholder={t('search', lang)}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t('search', lang)}
        />
      </div>

      {searchResults ? (
        <section className="mt-8">
          <h2 className={heading}>{searchResults.length} {t('stories', lang)}</h2>
          <div className="mt-4 space-y-1">
            {searchResults.map((s) => (
              <SearchRow key={s.id} story={s} onOpen={onOpen} />
            ))}
            {searchResults.length === 0 && <p className="mt-6 text-center text-sm" style={{ color: 'var(--text-2)' }}>{t('noMatches', lang)}</p>}
          </div>
        </section>
      ) : (
        <>
          {/* greeting */}
          <h1 className="mt-8 font-serif-read text-3xl font-bold tracking-tight">
            {t(greetingKey(new Date().getHours()), lang)}, {profile.display_name}
          </h1>

          {/* mood — one light row, no card */}
          <div className="mt-5 flex flex-wrap gap-2">
            {MOODS.map((m) => (
              <button
                key={m.key}
                className={`chip !px-3.5 !py-2 !text-[13px] transition ${mood === m.key ? 'chip-active' : ''}`}
                onClick={() => setMood(mood === m.key ? null : m.key)}
              >
                <span>{m.emoji}</span> {m.label}
              </button>
            ))}
          </div>

          {/* continue reading */}
          {continueList.length > 0 && (
            <section className="mt-10">
              <h2 className={heading}>{t('continueReading', lang)}</h2>
              <div className="mt-4 space-y-1">
                {continueList.map(({ p, s }) => {
                  const pct = Math.min(100, Math.round(((p.paragraph + 1) / s.content.length) * 100));
                  return (
                    <button key={s.id} className="card-hover flex w-full items-center gap-4 rounded-2xl p-3 text-left" onClick={() => onOpen(s, p.paragraph, p.mode)}>
                      <StoryCover story={s} className="h-16 w-12 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{s.title[lang]}</p>
                        <p className="mt-0.5 text-xs" style={{ color: 'var(--text-2)' }}>{pct}% · {p.mode === 'listen' ? t('listen', lang) : t('read', lang)}</p>
                        <div className="mt-2 h-1 overflow-hidden rounded-full" style={{ background: 'var(--line)' }}>
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'var(--accent)' }} />
                        </div>
                      </div>
                      <span className="rounded-full p-2.5" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
                        <Play size={14} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* recommended */}
          <section className="mt-10">
            <div className="flex items-baseline justify-between">
              <h2 className={heading}>{mood ? MOODS.find((m) => m.key === mood)?.label : t('recommended', lang)}</h2>
              <span className="text-xs" style={{ color: 'var(--text-2)' }}>{(moodList ?? recommended).length} {t('stories', lang)}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
              {(moodList ?? recommended).map((s) => (
                <CoverTile key={s.id} story={s} onOpen={onOpen} />
              ))}
            </div>
            {moodList && moodList.length === 0 && (
              <p className="mt-4 text-sm" style={{ color: 'var(--text-2)' }}>Chưa có truyện cho tâm trạng này — thử chọn khác nhé.</p>
            )}
          </section>

          {/* categories */}
          <section className="mt-12">
            <h2 className={heading}>{t('categories', lang)}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map(([cat, n]) => (
                <button key={cat} className={`chip !px-4 !py-2 !text-[13px] ${activeCat === cat ? 'chip-active' : ''}`} onClick={() => setActiveCat(activeCat === cat ? null : cat)}>
                  {cat} <span className="opacity-60">{n}</span>
                </button>
              ))}
            </div>
            {catList && (
              <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
                {catList.slice(0, 6).map((s) => <CoverTile key={s.id} story={s} onOpen={onOpen} />)}
              </div>
            )}
          </section>

          {/* new books */}
          <section className="mt-12">
            <h2 className={heading}>{t('newBooks', lang)}</h2>
            <div className="mt-4 space-y-1">
              {newBooks.map((s) => <SearchRow key={s.id} story={s} onOpen={onOpen} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

// minimalist row: cover + text, no border
export function SearchRow({ story, onOpen }: { story: Story; onOpen: (s: Story) => void }) {
  const { lang } = useLang();
  return (
    <button className="card-hover flex w-full items-center gap-4 rounded-2xl p-3 text-left" onClick={() => onOpen(story)}>
      <StoryCover story={story} className="h-14 w-11 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{story.title[lang]}</p>
        <p className="mt-0.5 truncate text-xs" style={{ color: 'var(--text-2)' }}>{story.author[lang]}</p>
      </div>
      <span className="flex shrink-0 items-center gap-1 text-[11px]" style={{ color: 'var(--text-2)' }}>
        <Clock size={11} /> {story.minutes} {t('minutes', lang)}
      </span>
      <ChevronRight size={15} style={{ color: 'var(--text-2)' }} />
    </button>
  );
}

// cover-first tile for recommendation grids
export function CoverTile({ story, onOpen }: { story: Story; onOpen: (s: Story) => void }) {
  const { lang } = useLang();

  return (
    <button className="group text-left" onClick={() => onOpen(story)}>
      <StoryCover story={story} className="aspect-[3/4] w-full" />
      <p className="mt-2 truncate text-sm font-semibold group-hover:opacity-80">
        {story.title[lang]}
      </p>
      <p className="truncate text-xs" style={{ color: 'var(--text-2)' }}>
        {story.author[lang]}
      </p>
    </button>
  );
}
