import { useMemo, useState } from 'react';
import { ArrowLeft, Play, Headphones, Heart, BookmarkPlus, Check, ChevronDown, Star, Clock, Sparkles, Lock } from 'lucide-react';
import { type Story, stories as allStories } from '@/data/stories';
import { useStore } from '@/lib/store';
import { useLang, t } from '@/lib/i18n';
import { StoryCover } from './StoryCard';
import { CoverTile } from './Home';

interface Props {
  story: Story;
  onBack: () => void;
  onOpen: (s: Story, p?: number, m?: 'read' | 'listen') => void;
  onPremium: () => void;
}

export function BookPage({ story, onBack, onOpen, onPremium }: Props) {
  const { profile, likedIds, toggleLike, addBookmark, bookmarks, collections, toggleCollectionStory, rateStory, ratings } = useStore();
  const { lang } = useLang();
  const [expanded, setExpanded] = useState(false);
  const [rating, setRating] = useState(0);
  const [rated, setRated] = useState(false);

  const liked = likedIds.includes(story.id);
  const savedTo = useMemo(() => collections.find((c) => c.story_ids.includes(story.id)), [collections, story.id]);
  const myRating = ratings.find((r) => r.story_id === story.id);
  const storyRatings = ratings.filter((r) => r.story_id === story.id && r.review);
  const avg = storyRatings.length ? (storyRatings.reduce((a, r) => a + r.rating, 0) / storyRatings.length).toFixed(1) : null;
  const related = allStories.filter((s) => s.id !== story.id && s.moods.some((m) => story.moods.includes(m))).slice(0, 3);
  const description = story.content[0]?.t.slice(0, 220) ?? '';
  const heading = 'font-serif-read text-xl font-bold tracking-tight';

  const save = () => {
    const target = collections[0];
    if (target) void toggleCollectionStory(target.id, story.id);
    else void addBookmark(story.id, 0, '');
  };
  const isSaved = Boolean(savedTo) || bookmarks.some((b) => b.story_id === story.id);

  return (
    <div className="mx-auto max-w-3xl px-5 pb-32 pt-6 sm:px-8">
      <button className="btn-ghost !px-2.5" onClick={onBack} aria-label={t('back', lang)}>
        <ArrowLeft size={17} />
      </button>

      <div className="mt-4 flex flex-col gap-7 sm:flex-row">
        <StoryCover story={story} className="h-60 w-44 shrink-0 self-center sm:self-start" />
        <div className="min-w-0 flex-1 self-center sm:self-start">
          <h1 className="font-serif-read text-2xl font-bold tracking-tight">{story.title[lang]}</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-2)' }}>{story.author[lang]}</p>
          {avg && (
            <p className="mt-2 flex items-center gap-1 text-xs" style={{ color: 'var(--text-2)' }}>
              <Star size={12} className="fill-amber-400 text-amber-400" /> {avg} · {storyRatings.length} {t('reviews', lang)}
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>{description}…</p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button className="cta-primary flex-1 justify-center sm:flex-none" onClick={() => onOpen(story, 0, 'read')}>
              <Play size={15} /> {t('read', lang)}
            </button>
            <button className="btn-ghost flex-1 justify-center border sm:flex-none" style={{ borderColor: 'var(--line)' }} onClick={() => onOpen(story, 0, 'listen')}>
              <Headphones size={15} /> {t('listen', lang)}
            </button>
            <button
              className="btn-ghost !px-3"
              onClick={() => toggleLike(story)}
              aria-label={t('like', lang)}
              style={liked ? { color: 'var(--accent)' } : undefined}
            >
              <Heart size={16} className={liked ? 'fill-current' : ''} />
            </button>
            <button className="btn-ghost !px-3" onClick={save} aria-label={t('save', lang)} style={isSaved ? { color: 'var(--accent)' } : undefined}>
              {isSaved ? <Check size={16} /> : <BookmarkPlus size={16} />}
            </button>
          </div>

          {story.is_premium && !profile.is_premium && (
            <button className="chip mt-4 !py-2" onClick={onPremium}>
              <Lock size={12} /> {t('upgrade', lang)}
            </button>
          )}
        </div>
      </div>

      {/* expandable advanced info — hidden by default per design spec */}
      <section className="mt-10">
        <button className="flex w-full items-center justify-between py-2 text-sm font-semibold" onClick={() => setExpanded((e) => !e)}>
          {t('moreInfo', lang)}
          <ChevronDown size={16} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
        {expanded && (
          <div className="mt-3 space-y-3 text-sm" style={{ color: 'var(--text-2)' }}>
            <p className="flex flex-wrap items-center gap-2">
              <span className="chip">{story.category}</span>
              {story.moods.map((m) => <span key={m} className="chip">{m}</span>)}
              {story.choices && <span className="chip"><Sparkles size={11} /> {t('interactive', lang)}</span>}
              <span className="chip"><Clock size={11} /> {story.minutes} {t('minutes', lang)}</span>
            </p>

            {/* rate this story */}
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider">{t('yourRating', lang)}</p>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} className="p-0.5 transition hover:scale-125" onClick={() => { setRating(n); setRated(true); void rateStory(story.id, n, myRating?.review ?? ''); }} aria-label={`${n} sao`}>
                    <Star size={20} className={(rated ? n <= rating : (myRating?.rating ?? 0) >= n) ? 'fill-amber-400 text-amber-400' : ''} style={{ color: (rated ? n <= rating : (myRating?.rating ?? 0) >= n) ? undefined : 'var(--text-2)' }} />
                  </button>
                ))}
              </div>
              {rated && <p className="mt-1 text-xs text-emerald-500">+15 XP</p>}
            </div>

            {/* my review + community reviews */}
            {myRating && (
              <div>
                <input
                  className="w-full rounded-xl border p-2.5 text-sm outline-none"
                  style={{ borderColor: 'var(--line)' }}
                  placeholder={t('writeReview', lang)}
                  defaultValue={myRating.review}
                  onBlur={(e) => { if (e.target.value !== myRating.review) void rateStory(story.id, myRating.rating, e.target.value); }}
                />
              </div>
            )}
            {storyRatings.length > 0 && (
              <div className="space-y-2">
                {storyRatings.slice(-3).reverse().map((r) => (
                  <div key={r.id} className="card p-3">
                    <p className="text-xs font-medium">{t('reviews', lang)} · {'★'.repeat(r.rating)}</p>
                    {r.review && <p className="mt-1 text-xs">{r.review}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className={heading}>{t('recommended', lang)}</h2>
          <div className="mt-4 grid grid-cols-3 gap-4">
            {related.map((s) => <CoverTile key={s.id} story={s} onOpen={(st) => onOpen(st)} />)}
          </div>
        </section>
      )}
    </div>
  );
}
