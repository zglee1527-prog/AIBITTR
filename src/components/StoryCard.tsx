import { Heart, Clock, Sparkles, Lock } from 'lucide-react';
import { stories, type Story } from '@/data/stories';
import { useStore } from '@/lib/store';
import { useLang, t } from '@/lib/i18n';

export function StoryCover({
  story,
  className = '',
}: {
  story: Story;
  className?: string;
}) {
  const { lang } = useLang();

  const title =
    typeof story.title === 'string'
      ? story.title
      : story.title[lang];

  const initials = title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl ${className}`}
      style={{
        background: `linear-gradient(135deg, hsl(${story.cover_hue} 45% 22%), hsl(${(story.cover_hue + 40) % 360} 55% 34%))`,
      }}
    >
      <span className="font-serif-read text-3xl font-bold text-white/80">{initials}</span>
      {story.is_premium && (
        <span className="absolute right-1.5 top-1.5 rounded-full bg-black/50 p-1">
          <Lock size={10} className="text-white/90" />
        </span>
      )}
    </div>
  );
}

export function StoryCard({ story, onOpen }: { story: Story; onOpen: (s: Story) => void }) {
  const { progressMap, likedIds, toggleLike } = useStore();
  const { lang } = useLang(); console.log(story.title);
  const title =
  typeof story.title === "string"
    ? story.title
    : story.title[lang];
  const p = progressMap[story.id];
  const pct = p ? Math.min(100, Math.round(((p.paragraph + 1) / story.content.length) * 100)) : 0;
  const liked = likedIds.includes(story.id);
  return (
    <div className="card-hover group cursor-pointer rounded-2xl p-3" onClick={() => onOpen(story)}>
      <div className="flex gap-3">
        <StoryCover story={story} className="h-24 w-20 shrink-0" />
        <div className="min-w-0 flex-1">
<h3 className="truncate font-semibold group-hover:opacity-80">
  {title}
</h3>          <p className="mt-0.5 truncate text-xs" style={{ color: 'var(--text-2)' }}>{story.author[lang]}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-2)' }}>
            <span className="chip !px-2 !py-0.5">{story.category}</span>
            <span className="inline-flex items-center gap-1"><Clock size={11} />{story.minutes} {t('minutes', lang)}</span>
            {story.choices && <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent)' }}><Sparkles size={11} />{t('interactive', lang)}</span>}
          </div>
          {pct > 0 && !p?.finished && (
            <div className="mt-2 h-1 overflow-hidden rounded-full" style={{ background: 'var(--line)' }}>
              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'var(--accent)' }} />
            </div>
          )}
          {p?.finished && <p className="mt-1 text-[11px] font-medium" style={{ color: 'var(--accent)' }}>{t('finished', lang)}</p>}
        </div>
        <button
          className="self-start rounded-full p-1.5 transition" style={{ color: liked ? 'var(--accent)' : 'var(--text-2)' }}
          onClick={(e) => { e.stopPropagation(); toggleLike(story); }}
          aria-label={t('like', lang)}
        >
          <Heart size={16} className={liked ? 'fill-current' : ''} />
        </button>
      </div>
    </div>
  );
}

export function findStory(id: string): Story | undefined {
  return stories.find((s) => s.id === id);
}

export function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}
