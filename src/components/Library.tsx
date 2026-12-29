import { useState } from 'react';
import { FolderPlus, Lock, Globe, Trash2, Bookmark as BookmarkIcon, Plus, Upload, Clock } from 'lucide-react';
import { stories, type Story } from '@/data/stories';
import { useStore } from '@/lib/store';
import { useLang, t } from '@/lib/i18n';
import { StoryCard, findStory } from './StoryCard';

export function Library({ onOpen }: { onOpen: (s: Story, p?: number) => void }) {
  const { collections, createCollection, deleteCollection, toggleCollectionStory, bookmarks, removeBookmark, progressMap, submitStory } = useStore();
  const { lang } = useLang();
  const [name, setName] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [openCol, setOpenCol] = useState<string | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [upTitle, setUpTitle] = useState('');
  const [upText, setUpText] = useState('');

  const continueList = Object.values(progressMap).filter((p) => !p.finished);
  const heading = 'font-serif-read text-xl font-bold tracking-tight';

  return (
    <div className="mx-auto max-w-3xl px-5 pb-32 pt-6 sm:px-8">
      <div className="flex items-center justify-between">
        <h1 className="font-serif-read text-2xl font-bold tracking-tight">{t('library', lang)}</h1>
        <button className="btn-ghost text-xs" onClick={() => setUploadOpen((o) => !o)}><Upload size={13} /> {t('upload', lang)}</button>
      </div>

      {uploadOpen && (
        <div className="card mt-4 p-4">
          <p className="text-sm font-medium">Đăng truyện của bạn</p>
          <input
            className="mt-2 w-full border p-2.5 text-sm outline-none"
            style={{ borderColor: 'var(--line)' }}
            placeholder="Tên truyện"
            value={upTitle}
            onChange={(e) => setUpTitle(e.target.value)}
          />
          <textarea
            className="mt-2 h-28 w-full border p-3 text-sm outline-none"
            style={{ borderColor: 'var(--line)' }}
            placeholder="Dán hoặc viết truyện (mỗi đoạn một dòng)"
            value={upText}
            onChange={(e) => setUpText(e.target.value)}
          />
          <button
            className="btn-primary mt-3"
            onClick={() => {
              if (!upTitle.trim() || !upText.trim()) return;
              void submitStory({
                title: upTitle.trim(),
                author: 'Bạn',
                category: 'Cộng đồng',
                moods: ['relaxed'],
                minutes: Math.max(1, Math.round(upText.split(/\s+/).length / 200)),
                content: upText.split('\n').map((l) => l.trim()).filter(Boolean),
                is_premium: false,
              });
              setUpTitle('');
              setUpText('');
              setUploadOpen(false);
            }}
          >Gửi để duyệt</button>
          <p className="mt-2 text-xs" style={{ color: 'var(--text-2)' }}>Bài đăng sẽ qua quét an toàn AI và xuất hiện trên trang Quản trị để phê duyệt.</p>
        </div>
      )}

      {/* continue */}
      {continueList.length > 0 && (
        <section className="mt-8">
          <h2 className={heading}>Đang đọc dở</h2>
          <div className="mt-3 grid gap-1 sm:grid-cols-2">
            {continueList.map((p) => {
              const s = findStory(p.story_id);
              if (!s) return null;
              return (
                <button key={p.story_id} className="card-hover flex items-center gap-3 rounded-2xl p-3 text-left" onClick={() => onOpen(s, p.paragraph)}>
                  <Clock size={16} className="shrink-0" style={{ color: 'var(--accent)' }} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{s.title[lang]}</p>
                    <p className="text-xs" style={{ color: 'var(--text-2)' }}>{p.mode === 'listen' ? t('listen', lang) : t('read', lang)} · ¶{p.paragraph + 1}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* collections */}
      <section className="mt-10">
        <h2 className={heading}>{t('collections', lang)}</h2>
        <div className="mt-3 flex gap-2">
          <input
            className="flex-1 border px-3 py-2 text-sm outline-none"
            style={{ borderColor: 'var(--line)' }}
            placeholder='Bộ sưu tập mới, ví dụ "Trước khi ngủ"'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className={`btn-ghost !px-3 border ${isPublic ? 'chip-active' : ''}`} style={{ borderColor: 'var(--line)' }} onClick={() => setIsPublic((p) => !p)} aria-label="Công khai / riêng tư">
            {isPublic ? <Globe size={15} /> : <Lock size={15} />}
          </button>
          <button
            className="btn-primary !px-3"
            onClick={() => { if (name.trim()) { void createCollection(name.trim(), isPublic); setName(''); setIsPublic(false); } }}
          ><FolderPlus size={15} /></button>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {collections.map((c) => {
            const items = c.story_ids.map((id) => findStory(id)).filter((s): s is Story => !!s);
            return (
              <div key={c.id} className="card p-4">
                <div className="flex items-center justify-between">
                  <button className="flex items-center gap-2 text-left" onClick={() => setOpenCol(openCol === c.id ? null : c.id)}>
                    <p className="text-sm font-semibold">{c.name}</p>
                    {c.is_public ? <Globe size={12} style={{ color: 'var(--accent)' }} /> : <Lock size={12} style={{ color: 'var(--text-2)' }} />}
                  </button>
                  <button style={{ color: 'var(--text-2)' }} onClick={() => void deleteCollection(c.id)}><Trash2 size={14} /></button>
                </div>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-2)' }}>{items.length} {t('stories', lang)}</p>
                {openCol === c.id && (
                  <div className="mt-3 space-y-1.5">
                    {stories.filter((s) => !c.story_ids.includes(s.id)).slice(0, 20).map((s) => (
                      <button key={s.id} className="btn-ghost w-full !justify-start !py-1.5 text-xs" onClick={() => void toggleCollectionStory(c.id, s.id)}>
                        <Plus size={12} /> {s.title[lang]} — {s.author[lang]}
                      </button>
                    ))}
                    {items.map((s) => (
                      <div key={s.id} className="flex items-center gap-2 rounded-lg px-3 py-1.5" style={{ background: 'var(--surface)' }}>
                        <button className="flex-1 truncate text-left text-xs" style={{ color: 'var(--accent)' }} onClick={() => onOpen(s)}>{s.title[lang]}</button>
                        <button style={{ color: 'var(--text-2)' }} onClick={() => void toggleCollectionStory(c.id, s.id)}>×</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {collections.length === 0 && <p className="card mt-3 p-6 text-center text-sm" style={{ color: 'var(--text-2)' }}>Tạo bộ sưu tập đầu tiên — Yêu thích, Đọc sau, Trước khi ngủ…</p>}
      </section>

      {/* bookmarks */}
      <section className="mt-10">
        <h2 className={heading}>{t('bookmarks')} &amp; ghi chú</h2>
        <div className="mt-3 grid gap-2">
          {bookmarks.map((b) => {
            const s = findStory(b.story_id);
            return (
              <button key={b.id} className="card-hover flex items-center gap-3 rounded-2xl p-3 text-left" onClick={() => s && onOpen(s, b.paragraph)}>
                <BookmarkIcon size={15} className="shrink-0" style={{ color: 'var(--accent)' }} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{s?.title[lang] ?? t('stories', lang)} · ¶{b.paragraph + 1}</p>
                  {b.note && <p className="truncate text-xs italic" style={{ color: 'var(--text-2)' }}>"{b.note}"</p>}
                </div>
                <span style={{ color: 'var(--text-2)' }} onClick={(e) => { e.stopPropagation(); void removeBookmark(b.id); }}>×</span>
              </button>
            );
          })}
          {bookmarks.length === 0 && <p className="card p-6 text-center text-sm" style={{ color: 'var(--text-2)' }}>Chưa có dấu trang nào. Khi đọc, chạm vào đoạn văn và nhấn biểu tượng dấu trang.</p>}
        </div>
      </section>
    </div>
  );
}
