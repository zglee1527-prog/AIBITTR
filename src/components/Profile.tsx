import { useMemo, useState } from 'react';
import { Trophy, Flame, Coins, Crown, ShoppingBag, Gift, Clock, Headphones, BookOpen, Star } from 'lucide-react';
import { useStore } from '@/lib/store';
import { ACHIEVEMENTS, levelFor, LEVELS } from '@/lib/levels';
import { stories } from '@/data/stories';
import { useLang, t } from '@/lib/i18n';
import { findStory } from './StoryCard';

const SHOP = [
  { key: 'theme_night', name: 'Giao diện đêm đặc biệt', cost: 100, icon: '🌙' },
  { key: 'frame_gold', name: 'Khung hồ sơ vàng', cost: 250, icon: '🖼️' },
  { key: 'badge_star', name: 'Huy hiệu ngôi sao', cost: 150, icon: '⭐' },
  { key: 'premium_trial', name: 'Dùng thử Premium 7 ngày', cost: 400, icon: '👑' },
  { key: 'sound_exclusive', name: 'Âm thanh độc quyền: Cực quang', cost: 300, icon: '✨' },
];

export function Profile({ onOpen }: { onOpen: (id: string) => void }) {
  const { profile, daily, unlocked, renameProfile, setPremium, addCoins, progressMap, comments, collections } = useStore();
  const { lang } = useLang();
  const [name, setName] = useState(profile.display_name);
  const [seasonXp, setSeasonXp] = useState(0);
  const lvl = levelFor(profile.xp);
  const heading = 'font-serif-read text-xl font-bold tracking-tight';

  const stats = useMemo(() => {
    const finished = Object.values(progressMap).filter((p) => p.finished);
    const readMin = daily.minutes_read;
    const listenMin = daily.minutes_listened;
    const byCat: Record<string, number> = {};
    for (const f of finished) {
      const s = findStory(f.story_id);
      if (s) byCat[s.category] = (byCat[s.category] ?? 0) + 1;
    }
    const favCat = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';
    return {
      storiesRead: finished.length,
      audiobooks: finished.filter((f) => f.mode === 'listen').length,
      readMin, listenMin, favCat,
      comments: comments.length,
      collections: collections.length,
    };
  }, [progressMap, daily, comments, collections]);

  return (
    <div className="mx-auto max-w-3xl px-5 pb-32 pt-6 sm:px-8">
      {/* header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold text-white"
          style={{ background: `linear-gradient(135deg, hsl(${profile.avatar_hue} 60% 40%), hsl(${(profile.avatar_hue + 60) % 360} 60% 55%))` }}
        >
          {profile.display_name.slice(0, 1).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <input
              className="w-40 rounded-lg border border-transparent bg-transparent px-1 text-xl font-bold outline-none transition"
              style={{ color: 'var(--text)' }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => { if (name.trim()) void renameProfile(name.trim()); }}
            />
            {profile.is_premium && <span className="chip chip-active"><Crown size={11} /> {t('premium', lang)}</span>}
          </div>
          <p className="text-sm" style={{ color: 'var(--text-2)' }}>{t('level', lang)} {lvl.level} · {lvl.name}</p>
          <div className="mt-2 h-2 max-w-xs overflow-hidden rounded-full" style={{ background: 'var(--line)' }}>
            <div className="h-full rounded-full" style={{ width: `${Math.round(lvl.progress * 100)}%`, background: 'var(--accent)' }} />
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-2)' }}>{profile.xp} {t('xp', lang)}{lvl.next ? ` · ${lvl.next.xp - profile.xp} XP đến ${lvl.next.name}` : ' · cấp tối đa'}</p>
        </div>
        <div className="flex gap-2">
          <div className="card flex items-center gap-2 px-3 py-2"><Coins size={15} style={{ color: 'var(--accent)' }} /><span className="text-sm font-semibold">{profile.coins}</span></div>
          <div className="card flex items-center gap-2 px-3 py-2"><Flame size={15} style={{ color: 'var(--accent)' }} /><span className="text-sm font-semibold">{profile.streak}</span></div>
          <button className="btn-ghost" onClick={() => void setPremium(!profile.is_premium)}>
            <Crown size={14} /> {profile.is_premium ? 'Quản lý' : t('upgrade', lang)}
          </button>
        </div>
      </div>

      {/* stats */}
      <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { icon: BookOpen, label: 'Truyện đã đọc', val: stats.storiesRead },
          { icon: Headphones, label: 'Đã nghe xong', val: stats.audiobooks },
          { icon: Clock, label: 'Đọc hôm nay', val: `${Math.round(stats.readMin)} ${t('minutes', lang)}` },
          { icon: Clock, label: 'Nghe hôm nay', val: `${Math.round(stats.listenMin)} ${t('minutes', lang)}` },
          { icon: Star, label: 'Thể loại yêu thích', val: stats.favCat },
          { icon: Flame, label: 'Chuỗi dài nhất', val: `${profile.streak} ngày` },
          { icon: Gift, label: 'Nhận xét', val: stats.comments },
          { icon: Trophy, label: 'Bộ sưu tập', val: stats.collections },
        ].map((s) => (
          <div key={s.label} className="card p-3">
            <p className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-2)' }}><s.icon size={12} /> {s.label}</p>
            <p className="mt-1 text-lg font-semibold">{s.val}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* achievements */}
        <section>
          <h2 className={heading}><Trophy size={17} className="mb-0.5 mr-1.5 inline" style={{ color: 'var(--accent)' }} />{t('achievements')} ({unlocked.length}/{ACHIEVEMENTS.length})</h2>
          <div className="mt-3 grid gap-2">
            {ACHIEVEMENTS.map((a) => {
              const has = unlocked.includes(a.key);
              return (
                <div key={a.key} className={`card flex items-center gap-3 p-3 ${has ? '' : 'opacity-50'}`}>
                  <span className="text-xl">{has ? a.icon : '🔒'}</span>
                  <div>
                    <p className={`text-sm font-medium ${has ? '' : ''}`} style={has ? { color: 'var(--accent)' } : { color: 'var(--text-2)' }}>{a.name}</p>
                    <p className="text-xs" style={{ color: 'var(--text-2)' }}>{a.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="space-y-8">
          {/* reward shop */}
          <section>
            <h2 className={heading}><ShoppingBag size={17} className="mb-0.5 mr-1.5 inline" style={{ color: 'var(--accent)' }} />{t('rewardShop')}</h2>
            <div className="mt-3 grid gap-2">
              {SHOP.map((item) => {
                const afford = profile.coins >= item.cost;
                return (
                  <div key={item.key} className="card flex items-center gap-3 p-3">
                    <span className="text-xl">{item.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs" style={{ color: 'var(--text-2)' }}>{item.cost} {t('coins', lang)}</p>
                    </div>
                    <button
                      className={afford ? 'btn-primary !px-3 !py-1.5 text-xs' : 'btn-ghost !px-3 !py-1.5 text-xs opacity-40'}
                      disabled={!afford}
                      onClick={() => {
                        addCoins(-item.cost);
                        if (item.key === 'premium_trial') void setPremium(true);
                      }}
                    >Đổi</button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* season pass */}
          <section>
            <h2 className={heading}><Gift size={17} className="mb-0.5 mr-1.5 inline" style={{ color: 'var(--accent)' }} />{t('seasonPass')}</h2>
            <div className="card p-4">
              <p className="text-sm" style={{ color: 'var(--text-2)' }}>Tiến trình mùa — {seasonXp + profile.xp} / 600 {t('xp', lang)}</p>
              <div className="mt-3 flex gap-1.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="h-2 flex-1 rounded-full" style={{ background: i < Math.floor((seasonXp + profile.xp) / 60) ? 'var(--accent)' : 'var(--line)' }} />
                ))}
              </div>
              <button className="btn-ghost mt-3 w-full !py-1.5 text-xs" onClick={() => setSeasonXp((s) => s + 60)}>
                Mô phỏng XP sự kiện (thử thách có hạn)
              </button>
            </div>
          </section>

          {/* levels */}
          <section>
            <h2 className={heading}>Phần thưởng cấp độ</h2>
            <div className="card mt-3 p-3">
              {LEVELS.map((l) => (
                <div key={l.level} className={`flex items-center justify-between py-1.5 ${profile.xp >= l.xp ? '' : 'opacity-40'}`}>
                  <span className="text-sm">Lv {l.level} · {l.name}</span>
                  <span className="text-xs" style={{ color: 'var(--text-2)' }}>{l.xp} {t('xp', lang)}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* recent stories */}
      <section className="mt-10">
        <h2 className={heading}>Đọc tiếp</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {Object.values(progressMap).filter((p) => !p.finished).slice(0, 3).map((p) => {
            const s = findStory(p.story_id);
            if (!s) return null;
            return (
              <button key={p.story_id} className="card card-hover p-3 text-left" onClick={() => onOpen(p.story_id)}>
                <p className="truncate text-sm font-medium">{s.title[lang]}</p>
                <p className="text-xs" style={{ color: 'var(--text-2)' }}>Đoạn {p.paragraph + 1}</p>
              </button>
            );
          })}
        </div>
        {Object.values(progressMap).filter((p) => !p.finished).length === 0 && (
          <p className="card mt-3 p-6 text-center text-sm" style={{ color: 'var(--text-2)' }}>Bắt đầu bất kỳ truyện nào trong {stories.length} truyện để xem tiến trình tại đây.</p>
        )}
      </section>
    </div>
  );
}
