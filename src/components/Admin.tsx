import { useEffect, useMemo, useState } from 'react';
import { Shield, Flag, Megaphone, Trash2, CheckCircle, Search } from 'lucide-react';
import { stories, type Story } from '@/data/stories';
import { useStore } from '@/lib/store';
import { useLang } from "@/lib/i18n";

function sparkline(data: number[]) {
  const max = Math.max(...data, 1);
  return data.map((v, i) => (
    <div key={i} className="flex-1 rounded-t bg-amber-400/70" style={{ height: `${(v / max) * 100}%` }} title={`${v}`} />
  ));
}

function randSeries(n: number, base: number) {
  return Array.from({ length: n }, (_, i) => Math.round(base * (0.6 + Math.abs(Math.sin(i * 3.7 + base)) * 0.7)));
}

export function Admin() {
  const { comments, flagComment, announcements, addAnnouncement, submitStory, deleteStory, setStoryStatus } = useStore();
  const [tab, setTab] = useState<'overview' | 'content' | 'announcements'>('overview');
  const [localStories, setLocalStories] = useState<Story[]>([]);
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
 const { lang } = useLang();
 
  useEffect(() => {
    // merge DB rows (pending uploads / status changes) with bundled catalog
    (async () => {
      // use the store's supabase indirectly via stories fetch
      const { supabase } = await import('@/lib/supabase');
      const { data } = await supabase.from('stories').select('*');
      if (data && data.length > 0) {
        const bundled = new Map(stories.map((s) => [s.id, s]));
        const merged = (data as Story[]).map((r) => bundled.get(r.id) ?? r);
        setLocalStories(merged);
      } else {
        setLocalStories(stories);
      }
    })();
  }, []);

  const flaggedComments = comments.filter((c) => c.flagged);
  const pendingStories = localStories.filter((s) => s.admin_status !== 'published');

  const dau = useMemo(() => randSeries(14, 320), []);
  const mau = useMemo(() => randSeries(14, 2800), []);
  const uploads = useMemo(() => randSeries(14, 12), []);
  const readTime = useMemo(() => randSeries(14, 900), []);
  const listenTime = useMemo(() => randSeries(14, 700), []);
  const revenue = useMemo(() => randSeries(14, 140), []);

  const byCat = useMemo(() => {
    const m: Record<string, number> = {};
    for (const s of localStories) m[s.category] = (m[s.category] ?? 0) + s.plays;
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [localStories]);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-32 pt-6 sm:px-6">
      <h1 className="flex items-center gap-2 font-serif-read text-2xl font-bold text-gray-50"><Shield size={20} className="text-emerald-400" /> Admin Dashboard</h1>

      <div className="mt-4 flex gap-2">
        {(['overview', 'content', 'announcements'] as const).map((t) => (
          <button key={t} className={`chip !px-4 !py-1.5 ${tab === t ? 'chip-active' : ''}`} onClick={() => setTab(t)}>
            {t === 'overview' ? 'Analytics' : t === 'content' ? 'Content & moderation' : 'Announcements'}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: 'Daily active users', val: '348', sub: '+4% this week' },
              { label: 'Monthly active', val: '2,910', sub: '+11% this month' },
              { label: 'Premium revenue', val: '$1,940', sub: 'this month' },
              { label: 'Open reports', val: String(flaggedComments.length + pendingStories.length), sub: 'needs review' },
            ].map((k) => (
              <div key={k.label} className="card p-3">
                <p className="text-xs text-gray-500">{k.label}</p>
                <p className="mt-1 text-xl font-bold text-gray-100">{k.val}</p>
                <p className="text-[11px] text-emerald-400/80">{k.sub}</p>
              </div>
            ))}
          </div>

          {[
            { title: 'Daily active users (14 days)', data: dau, cls: 'text-amber-300' },
            { title: 'Monthly active users (14 days)', data: mau, cls: 'text-sky-300' },
            { title: 'Story + audiobook uploads', data: uploads, cls: 'text-emerald-300' },
            { title: 'Reading time (min/day)', data: readTime, cls: 'text-rose-300' },
            { title: 'Listening time (min/day)', data: listenTime, cls: 'text-violet-300' },
            { title: 'Premium revenue ($/day)', data: revenue, cls: 'text-orange-300' },
          ].map((ch) => (
            <div key={ch.title[lang]} className="card p-4">
              <p className={`text-xs font-semibold uppercase tracking-wider ${ch.cls}`}>{ch.title[lang]}</p>
              <div className="mt-3 flex h-20 items-end gap-1">{sparkline(ch.data)}</div>
            </div>
          ))}

          <div className="card p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Most popular categories</p>
            <div className="mt-3 space-y-2">
              {byCat.map(([cat, plays]) => (
                <div key={cat} className="flex items-center gap-3">
                  <span className="w-24 truncate text-sm text-gray-300">{cat}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" style={{ width: `${(plays / byCat[0][1]) * 100}%` }} />
                  </div>
                  <span className="w-16 text-right text-xs text-gray-500">{plays.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'content' && (
        <div className="mt-4 space-y-4">
          <section>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-rose-300"><Flag size={14} /> Flagged by AI safety ({pendingStories.length})</h2>
            <div className="grid gap-2">
              {pendingStories.map((s) => (
                <div key={s.id} className="card flex flex-wrap items-center gap-2 p-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-100">{s.title[lang]}</p>
                    <p className="text-xs text-gray-500">{s.author[lang]} · status: {s.admin_status}</p>
                  </div>
                  <button className="btn-ghost !px-2 !py-1 text-xs" onClick={() => { void setStoryStatus(s.id, 'published'); void setLocalStories((ls) => ls.map((x) => (x.id === s.id ? { ...x, admin_status: 'published' } : x))); }}>
                    <CheckCircle size={12} /> Approve
                  </button>
                  <button
                    className="btn-ghost !px-2 !py-1 text-xs !text-rose-300"
                    onClick={() => { void deleteStory(s.id); void setLocalStories((ls) => ls.filter((x) => x.id !== s.id)); }}
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              ))}
              {pendingStories.length === 0 && <p className="card p-4 text-center text-xs text-gray-500">Nothing awaiting review. Test the flow by uploading a story below.</p>}
            </div>
          </section>

          <section>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-rose-300"><Flag size={14} /> Flagged comments ({flaggedComments.length})</h2>
            <div className="grid gap-2">
              {flaggedComments.map((c) => (
                <div key={c.id} className="card p-3">
                  <p className="text-sm text-gray-200">{c.body}</p>
                  <p className="mt-1 text-xs text-gray-500">auto-flagged · likes {c.likes}</p>
                  <button className="btn-ghost mt-2 !px-2 !py-1 text-xs" onClick={() => flagComment(c.id)}>Keep flagged</button>
                </div>
              ))}
              {flaggedComments.length === 0 && <p className="card p-4 text-center text-xs text-gray-500">No flagged comments.</p>}
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400"><Search size={13} className="mr-1 inline" /> Simulate an upload (runs through AI safety)</h2>
            <div className="card p-4">
              <button
                className="btn-ghost text-xs"
                onClick={() => void submitStory({
                  title: `Community Story ${new Date().toLocaleTimeString()}`,
                  author: 'Community Author',
                  category: 'Feel-Good',
                  moods: ['happy'],
                  minutes: 4,
                  content: ['This is a brand new community submission awaiting review.', 'It contains two paragraphs of wholesome content that the AI safety scan checks for spam, offensive language and duplicates.'],
                  is_premium: false,
                })}
              >
                Submit sample story for review
              </button>
            </div>
          </section>
        </div>
      )}

      {tab === 'announcements' && (
        <div className="mt-4 space-y-4">
          <div className="card p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-200"><Megaphone size={15} className="text-amber-300" /> New announcement</h2>
            <input
              className="mt-3 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-100 outline-none focus:border-amber-400/60"
              placeholder="Title"
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
            />
            <textarea
              className="mt-2 h-20 w-full rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-gray-200 outline-none focus:border-amber-400/60"
              placeholder="Body"
              value={annBody}
              onChange={(e) => setAnnBody(e.target.value)}
            />
            <button
              className="btn-primary mt-3"
              onClick={() => { if (annTitle.trim()) { void addAnnouncement(annTitle.trim(), annBody.trim()); setAnnTitle(''); setAnnBody(''); } }}
            >Publish</button>
          </div>
          <div className="grid gap-2">
            {announcements.slice().reverse().map((a) => (
              <div key={a.id} className="card p-3">
                <p className="text-sm font-medium text-amber-200">{a.title[lang]}</p>
                <p className="text-xs text-gray-400">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
