import { useMemo, useState } from 'react';
import { Users, BadgeCheck, TrendingUp, BookOpen, Headphones, Medal, UserCheck, UserPlus } from 'lucide-react';
import { stories } from '@/data/stories';
import { useStore } from '@/lib/store';
import { useLang, t } from '@/lib/i18n';

// deterministic pseudo-community data (single-tenant local app)
const CREATORS = [
  { id: 'mara-ellison', name: 'Mara Ellison', verified: true, followers: 12400, stories: 3 },
  { id: 'ava-chen', name: 'Ava Chen', verified: true, followers: 9800, stories: 2 },
  { id: 'wen-li', name: 'Wen Li', verified: false, followers: 7600, stories: 1 },
  { id: 'amara-osei', name: 'Amara Osei', verified: true, followers: 6900, stories: 1 },
  { id: 'devon-marsh', name: 'Devon Marsh', verified: false, followers: 4100, stories: 1 },
];

const READERS = ['Priya K.', 'Jonas M.', 'Sofia R.', 'Diego L.', 'Hana T.', 'Omar B.'];

export function Community() {
  const { comments, profile, follows, toggleFollow } = useStore();
  const { lang } = useLang();
  const [tab, setTab] = useState<'creators' | 'readers' | 'activity'>('creators');
  const heading = 'font-serif-read text-xl font-bold tracking-tight';

  const topAuthors = useMemo(() => [...stories].sort((a, b) => b.likes - a.likes).slice(0, 5), []);
  const mostLiked = useMemo(() => [...stories].sort((a, b) => b.likes - a.likes)[0], []);
  const mostPlayed = useMemo(() => [...stories].sort((a, b) => b.plays - a.plays)[0], []);

  return (
    <div className="mx-auto max-w-3xl px-5 pb-32 pt-6 sm:px-8">
      <h1 className="font-serif-read text-2xl font-bold tracking-tight">{t('community', lang)}</h1>

      <div className="mt-4 flex gap-2">
        {(['creators', 'readers', 'activity'] as const).map((tb) => (
          <button key={tb} className={`chip !px-4 !py-1.5 ${tab === tb ? 'chip-active' : ''}`} onClick={() => setTab(tb)}>
            {tb === 'creators' ? 'Tác giả nổi bật' : tb === 'readers' ? 'Bảng xếp hạng' : 'Hoạt động'}
          </button>
        ))}
      </div>

      {tab === 'creators' && (
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <section>
            <h2 className={heading}><Users size={16} className="mb-0.5 mr-1.5 inline" style={{ color: 'var(--accent)' }} />Tác giả đang được theo dõi nhiều</h2>
            <div className="mt-3 grid gap-2">
              {CREATORS.map((c, i) => {
                const following = follows.includes(c.id);
                return (
                  <div key={c.id} className="card-hover flex items-center gap-3 rounded-2xl p-3">
                    <span className="w-5 text-center text-sm font-bold" style={{ color: 'var(--text-2)' }}>{i + 1}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: `linear-gradient(135deg, hsl(${(i * 70 + 200) % 360} 45% 40%), hsl(${(i * 70 + 260) % 360} 50% 55%))` }}>
                      {c.name.slice(0, 1)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1 text-sm font-medium">
                        {c.name}
                        {c.verified && <BadgeCheck size={14} style={{ color: 'var(--accent)' }} />}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-2)' }}>{(c.followers + (following ? 1 : 0)).toLocaleString()} người theo dõi · {c.stories} truyện</p>
                    </div>
                    <button
                      className={`btn-ghost !px-3 !py-1.5 text-xs ${following ? 'chip-active' : 'border'}`}
                      style={following ? undefined : { borderColor: 'var(--line)' }}
                      onClick={() => toggleFollow(c.id)}
                      aria-label={following ? 'Bỏ theo dõi' : 'Theo dõi'}
                    >
                      {following ? <><UserCheck size={12} /> Đang theo dõi</> : <><UserPlus size={12} /> Theo dõi</>}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className={heading}><TrendingUp size={16} className="mb-0.5 mr-1.5 inline" style={{ color: 'var(--accent)' }} />Truyện nổi bật tuần này</h2>
            <div className="mt-3 grid gap-2">
              {topAuthors.map((s, i) => (
                <div key={s.id} className="card-hover flex items-center gap-3 rounded-2xl p-3">
                  <Medal size={16} style={{ color: i === 0 ? 'var(--accent)' : 'var(--text-2)' }} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{s.title[lang]}</p>
                    <p className="text-xs" style={{ color: 'var(--text-2)' }}>{s.author[lang]} · {s.likes.toLocaleString()} ♥ · {s.plays.toLocaleString()} lượt nghe</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="card mt-3 p-3">
              <p className="text-xs" style={{ color: 'var(--text-2)' }}>Truyện được thích nhất</p>
              <p className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>{mostLiked.title[lang]} — {mostLiked.likes.toLocaleString()} ♥</p>
              <p className="mt-2 text-xs" style={{ color: 'var(--text-2)' }}>Truyện được nghe nhất</p>
              <p className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>{mostPlayed.title[lang]} — {mostPlayed.plays.toLocaleString()} lượt</p>
            </div>
          </section>
        </div>
      )}

      {tab === 'readers' && (
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            { title: 'Đọc nhiều nhất', icon: BookOpen, unit: 'truyện' },
            { title: 'Nghe nhiều nhất', icon: Headphones, unit: 'giờ' },
            { title: 'Tác giả hàng đầu', icon: TrendingUp, unit: '♥' },
          ].map((board, bi) => (
            <section key={board.title[lang]}>
              <h2 className={heading}><board.icon size={15} className="mb-0.5 mr-1.5 inline" style={{ color: 'var(--accent)' }} />{board.title[lang]}</h2>
              <div className="card mt-3 p-1">
                {(bi === 2 ? CREATORS.slice(0, 5).map((c) => c.name) : READERS).map((n, i) => {
                  const isYou = bi !== 2 && i === 2;
                  return (
                    <div key={n} className="flex items-center justify-between px-3 py-2">
                      <span className="text-sm" style={isYou ? { color: 'var(--accent)', fontWeight: 600 } : undefined}>{i + 1}. {isYou ? `${profile.display_name} (bạn)` : n}</span>
                      <span className="text-xs" style={{ color: 'var(--text-2)' }}>{bi === 0 ? `${42 - i * 4} ${board.unit}` : bi === 1 ? `${30 - i * 3} ${board.unit}` : `${(5210 - i * 600).toLocaleString()} ${board.unit}`}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 flex gap-1.5">
                <span className="chip">Tuần</span>
                <span className="chip">Tháng</span>
                <span className="chip chip-active">Mọi thời đại</span>
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === 'activity' && (
        <section className="mt-6">
          <h2 className={heading}>Nhận xét gần đây</h2>
          <div className="mt-3 grid gap-2">
            {comments.slice(-8).reverse().map((c) => {
              const s = stories.find((x) => x.id === c.story_id);
              return (
                <div key={c.id} className="card p-3">
                  <p className="text-xs" style={{ color: 'var(--text-2)' }}>{c.author[lang]} · {s?.title?.[lang] ?? 'một truyện'}</p>
                  <p className="mt-1 text-sm">{c.body}</p>
                  <p className="mt-1 text-xs" style={{ color: 'var(--text-2)' }}>♥ {c.likes}</p>
                </div>
              );
            })}
            {comments.length === 0 && <p className="card p-6 text-center text-sm" style={{ color: 'var(--text-2)' }}>Chưa có nhận xét nào. Hãy là người đầu tiên trên trang truyện.</p>}
          </div>
        </section>
      )}
    </div>
  );
}
