import { useEffect, useState } from 'react';
import { Home as HomeIcon, Compass, Library as LibraryIcon, User, ShieldCheck, Award, Bell, X, BookOpen, Settings as SettingsIcon } from 'lucide-react';
import { StoreProvider, useStore, todayKey } from '@/lib/store';
import { supabaseConfigured } from '@/lib/supabase';
import { levelFor } from '@/lib/levels';
import { stories, type Story } from '@/data/stories';
import { LanguageProvider, useLang, t } from '@/lib/i18n';
import { UiProvider } from '@/lib/ui';
import { Home } from '@/components/Home';
import { Premium } from '@/components/Premium';
import { BookPage } from '@/components/BookPage';
import { Settings } from '@/components/Settings';
import { Discover } from '@/components/Discover';
import { Library } from '@/components/Library';
import { Profile } from '@/components/Profile';
import { Community } from '@/components/Community';
import { Admin } from '@/components/Admin';
import { Reader } from '@/components/Reader';
import { MiniPlayer, AmbientPanel } from '@/components/AmbientPlayer';

type Route = 'home' | 'discover' | 'library' | 'profile' | 'community' | 'admin' | 'premium' | 'settings';
type View = { page: 'book' | 'read'; story: Story; para?: number; mode?: 'read' | 'listen' } | null;

const NAV: { key: Route; labelKey: 'home' | 'discover' | 'library' | 'community' | 'profile' | 'admin'; icon: typeof HomeIcon }[] = [
  { key: 'home', labelKey: 'home', icon: HomeIcon },
  { key: 'discover', labelKey: 'discover', icon: Compass },
  { key: 'library', labelKey: 'library', icon: LibraryIcon },
  { key: 'community', labelKey: 'community', icon: Award },
  { key: 'profile', labelKey: 'profile', icon: User },
  { key: 'admin', labelKey: 'admin', icon: ShieldCheck },
];

function Toasts() {
  const { toasts, dismissToast } = useStore();
  const { lang } = useLang();
  if (toasts.length === 0) return null;
  return (
    <div className="fixed right-4 top-4 z-[60] flex w-72 flex-col gap-2">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast-in card flex items-start gap-2.5 p-3">
          <span className="text-lg leading-none">{toast.icon ?? '✨'}</span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{toast.title[lang]}</p>
            {toast.desc && <p className="text-xs" style={{ color: 'var(--text-2)' }}>{toast.desc}</p>}
          </div>
          <button style={{ color: 'var(--text-2)' }} onClick={() => dismissToast(toast.id)}><X size={13} /></button>
        </div>
      ))}
    </div>
  );
}

function NotificationBell() {
  const { daily, profile, progressMap } = useStore();
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const challengesDone = daily.completed.length;
  const notes = [
    { icon: '🏆', text: challengesDone > 0 ? `Đã hoàn thành ${challengesDone} thử thách hôm nay` : 'Thử thách hôm nay đang chờ bạn' },
    { icon: '🔥', text: `Chuỗi ngày: ${profile.streak} — quay lại ngày mai để tiếp tục nhé` },
    { icon: '👑', text: profile.is_premium ? 'Premium đang hoạt động — đã mở khoá mọi giọng đọc' : 'Premium mở khoá giọng đọc AI, đọc offline và âm thanh độc quyền' },
    { icon: '💤', text: `${Object.values(progressMap).filter((p) => !p.finished).length} truyện đang đọc dở` },
  ];
  return (
    <div className="relative">
      <button className="btn-ghost !px-2.5 !py-1.5" onClick={() => setOpen((o) => !o)} aria-label={t('notifications', lang)}>
        <Bell size={16} />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full" style={{ background: 'var(--accent)' }} />
      </button>
      {open && (
        <div className="card absolute right-0 top-11 z-50 w-72 p-2">
          {notes.map((n, i) => (
            <div key={i} className="flex items-start gap-2.5 rounded-lg px-2 py-2">
              <span>{n.icon}</span>
              <p className="text-xs" style={{ color: 'var(--text-2)' }}>{n.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Shell() {
  const { ready, profile } = useStore();
  const { lang } = useLang();
  const [route, setRoute] = useState<Route>('home');
  const [reading, setReading] = useState<View>(null);
  const [mixerOpen, setMixerOpen] = useState(false);
  const lvl = levelFor(profile.xp);

  const showOfflineNotice = !supabaseConfigured;

  useEffect(() => {
    const h = () => setRoute((r) => (r === 'admin' ? 'home' : r));
    window.addEventListener('popstate', h);
    return () => window.removeEventListener('popstate', h);
  }, []);

  const openStory = (s: Story, para?: number, mode?: 'read' | 'listen') => {
  console.log('OPEN STORY', s);
  setReading({ page: 'book', story: s, para, mode });
};

  if (!ready) {
    return (
      <div className="bg-app flex min-h-screen items-center justify-center">
        <div className="animate-pulse font-serif-read text-lg" style={{ color: 'var(--text-2)' }}>{t('loading', lang)}</div>
      </div>
    );
  }

  if (reading?.page === 'book') {
    return (
      <div className="bg-app min-h-screen">
        <Reader
          story={reading.story}
          startParagraph={reading.para}
          startMode={reading.mode}
          onBack={() => setReading(null)}
        />
      </div>
    );
  }

  return (
    <div className="bg-app min-h-screen">
      {/* top bar */}
      <header className="sticky top-0 z-30 border-b backdrop-blur" style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}>
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <BookOpen size={19} style={{ color: 'var(--accent)' }} />
            <span className="font-serif-read text-lg font-bold tracking-tight">ReadyBook</span>
          </div>
          <nav className="ml-6 hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <button
                key={n.key}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition ${route === n.key ? 'font-semibold' : ''}`}
                style={route === n.key ? { color: 'var(--accent)' } : { color: 'var(--text-2)' }}
                onClick={() => { setRoute(n.key); setReading(null); }}
              >
                <n.icon size={15} /> {t(n.labelKey, lang)}
              </button>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <span className="chip hidden sm:inline-flex">Lv {lvl.level} · {profile.coins} {t('coins', lang)}</span>
            <button className="btn-ghost !px-2.5 !py-1.5" onClick={() => { setRoute('settings'); setReading(null); }} aria-label={t('settings', lang)}>
              <SettingsIcon size={16} />
            </button>
            <NotificationBell />
          </div>
        </div>
      </header>

      {showOfflineNotice && (
        <p className="px-4 py-1.5 text-center text-xs" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
          {t('previewMode', lang)}
        </p>
      )}

      {reading?.page === 'book' && (
        <BookPage
          story={reading.story}
          onBack={() => setReading(null)}
          onOpen={(s, p, m) => setReading({ page: 'read', story: s, para: p, mode: m })}
          onPremium={() => { setReading(null); setRoute('premium'); }}
        />
      )}
      {reading === null && route === 'home' && <Home onOpen={openStory} onPremium={() => setRoute('premium')} />}
      {reading === null && route === 'premium' && <Premium onBack={() => setRoute('home')} />}
      {reading === null && route === 'settings' && <Settings onBack={() => setRoute('home')} onPremium={() => setRoute('premium')} />}
      {reading === null && route === 'discover' && <Discover onOpen={(s) => openStory(s)} />}
      {reading === null && route === 'library' && <Library onOpen={(s, p) => openStory(s, p)} />}
      {reading === null && route === 'profile' && <Profile onOpen={(id) => { const s = stories.find((x) => x.id === id); if (s) openStory(s); }} />}
      {reading === null && route === 'community' && <Community />}
      {reading === null && route === 'admin' && <Admin />}

      {/* mobile nav */}
      <nav
        className="fixed bottom-[4.5rem] left-0 right-0 z-30 flex justify-around border-t py-1.5 backdrop-blur md:hidden"
        style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
      >
        {NAV.map((n) => (
          <button
            key={n.key}
            className="flex flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-[10px]"
            style={route === n.key ? { color: 'var(--accent)' } : { color: 'var(--text-2)' }}
            onClick={() => { setRoute(n.key); setReading(null); }}
          >
            <n.icon size={17} /> {t(n.labelKey, lang)}
          </button>
        ))}
      </nav>

      <MiniPlayer onOpenMixer={() => setMixerOpen(true)} />
      <AmbientPanel open={mixerOpen} onClose={() => setMixerOpen(false)} />
      <Toasts />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <UiProvider>
        <StoreProvider>
          <Shell />
        </StoreProvider>
      </UiProvider>
    </LanguageProvider>
  );
}

// keep todayKey referenced for date-rollover debugging in dev builds
void todayKey;
