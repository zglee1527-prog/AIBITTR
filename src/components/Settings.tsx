import { useState } from 'react';
import { ArrowLeft, Sun, Moon, Crown, Volume2, Check } from 'lucide-react';
import { useStore } from '@/lib/store';
import { useUi, type Theme, type Accent, type ReadFont } from '@/lib/ui';
import { VOICES, ttsPlayer } from '@/lib/tts';
import { AMBIENTS, setAmbient } from '@/lib/ambient';
import { useLang, t } from "@/lib/i18n";

interface Props {
  onBack: () => void;
  onPremium: () => void;
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 first:mt-6">
      <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-2)' }}>
        {title}
      </h2>
      <div className="mt-3 space-y-1">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-4 py-1.5">
      <span className="text-sm">{label}</span>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}

function Segmented<T extends string>({ value, options, onChange }: { value: T; options: { v: T; label: React.ReactNode }[]; onChange: (v: T) => void }) {
  return (
    <div className="flex rounded-xl p-0.5" style={{ background: 'var(--surface)' }}>
      {options.map((o) => (
        <button
          key={o.v}
          className="flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-[13px] font-medium transition"
          style={value === o.v ? { background: 'var(--accent)', color: 'var(--accent-ink)' } : { color: 'var(--text-2)' }}
          onClick={() => onChange(o.v)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Settings({ onBack, onPremium }: Props) {
  const { profile, renameProfile, setPremium, setVoice } = useStore();
  const { theme, setTheme, accent, setAccent, readFont, setReadFont } = useUi();
  const [name, setName] = useState(profile.display_name);
  const [previewing, setPreviewing] = useState<string | null>(null);
  const [savedName, setSavedName] = useState(false);
  const [ambientMix, setAmbientMix] = useState<Record<string, number>>({});
const { lang, setLang } = useLang();  const previewVoice = (id: string) => {
    setPreviewing(id);
    const v = VOICES.find((x) => x.id === id);
    if (v) void ttsPlayer.previewVoice(v);
    setTimeout(() => setPreviewing(null), 4000);
  };

  const setAmb = (key: string, v: number) => {
    setAmbientMix((m) => ({ ...m, [key]: v }));
    setAmbient(key, v);
  };

  return (
    <div className="mx-auto max-w-2xl px-5 pb-32 pt-6 sm:px-8">
      <button className="btn-ghost !px-2.5" onClick={onBack} aria-label={t('back', lang)}>
        <ArrowLeft size={17} />
      </button>
      <h1 className="mt-3 font-serif-read text-2xl font-bold tracking-tight">{t('settings', lang)}</h1>

      {/* Giao diện */}
      <Group title={t('giaoDien', lang)}>
        <Row label={t('theme', lang)}>
          <Segmented<Theme>
  value={theme}
  onChange={setTheme}
  options={[
    { v: 'light', label: <><Sun size={13} /> Light</> },
    { v: 'pink', label: <>🌸 Pink</> },
    { v: 'sepia', label: <>📜 Sepia</> },
    { v: 'dark', label: <><Moon size={13} /> Dark</> },
    { v: 'amoled', label: <>🖤 AMOLED</> },
  ]}
/>
        </Row>
        <Row label="Màu nhấn">
          <Segmented<Accent>
            value={accent}
            onChange={setAccent}
            options={[
              { v: 'pink', label: <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full" style={{ background: '#e5799a' }} /> Hồng pastel</span> },
              { v: 'amber', label: <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full" style={{ background: '#d99a3d' }} /> Hổ phách</span> },
            ]}
          />
        </Row>
      </Group>

      {/* Đọc sách */}
      <Group title={t('docSach', lang)}>
        <Row label={t('font', lang)}>
          <Segmented<ReadFont>
            value={readFont}
            onChange={setReadFont}
            options={[
              { v: 'serif', label: t('serifFont', lang) },
              { v: 'sans', label: t('sansFont', lang) },
            ]}
          />
        </Row>
        <p className="pb-2 text-xs" style={{ color: 'var(--text-2)' }}>Cỡ chữ và khoảng cách dòng có thể điều chỉnh trực tiếp khi đọc, qua nút cài đặt trên thanh công cụ.</p>
      </Group>

      {/* Giọng đọc */}
      <Group title={t('giongDoc', lang)}>
        <div className="grid gap-2 sm:grid-cols-2">
          {VOICES.map((v) => (
            <div
              key={v.id}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${profile.voice === v.id ? 'chip-active' : ''}`}
              style={profile.voice === v.id ? undefined : { background: 'var(--surface)' }}
            >
              <button className="min-w-0 flex-1 text-left" onClick={() => void setVoice(v.id)}>
                <p className="truncate text-sm font-medium">{v.label}</p>
                <p className="truncate text-[11px]" style={{ color: 'var(--text-2)' }}>{v.accent} · {v.region}</p>
              </button>
              <button className="btn-ghost shrink-0 !px-2.5 !py-1.5 text-xs" onClick={() => previewVoice(v.id)}>
                <Volume2 size={12} /> {t('preview', lang)}
              </button>
              {previewing === v.id && <span className="text-[11px]" style={{ color: 'var(--accent)' }}>{t('loading', lang)}</span>}
            </div>
          ))}
        </div>
      </Group>

      {/* Âm thanh */}
      <Group title={t('amThanh', lang)}>
        {AMBIENTS.map(({ key, label }) => (
          <Row key={key} label={label}>
            <input
              type="range" min={0} max={1} step={0.05}
              value={ambientMix[key] ?? 0}
              onChange={(e) => setAmb(key, Number(e.target.value))}
              className="!w-36"
              aria-label={label}
            />
          </Row>
        ))}
      </Group>

      {/* Tài khoản */}
      <Group title={t('taiKhoan', lang)}>
        <div className="py-2">
          <label className="text-xs" style={{ color: 'var(--text-2)' }}>{t('displayName', lang)}</label>
          <div className="mt-1.5 flex gap-2">
            <input
              className="flex-1 border p-2.5 text-sm outline-none"
              style={{ borderColor: 'var(--line)' }}
              value={name}
              onChange={(e) => { setName(e.target.value); setSavedName(false); }}
            />
            <button
              className="btn-primary"
              onClick={() => { if (name.trim()) { void renameProfile(name.trim()); setSavedName(true); } }}
            >
              {savedName ? <Check size={14} /> : undefined} {t('save2', lang)}
            </button>
          </div>
        </div>
        <Row label={profile.is_premium ? t('premiumMember', lang) : t('upgrade', lang)}>
          {profile.is_premium ? (
            <button className="btn-ghost text-xs" onClick={() => void setPremium(false)}>Huỷ (demo)</button>
          ) : (
            <button className="btn-primary text-xs" onClick={onPremium}><Crown size={13} /> {t('upgrade', lang)}</button>
          )}
        </Row>
      </Group>

      {/* Ngôn ngữ */}
      <Group title={t('ngonNgu', lang)}>
        <Row label={t('vietnamese', lang)}>
          <button
            className="rounded-full p-1 transition"
            style={lang === 'vi' ? { color: 'var(--accent)' } : { color: 'var(--text-2)' }}
            onClick={() => setLang('vi' as Lang)}
            aria-label="Tiếng Việt"
          >
            {lang === 'vi' ? <Check size={18} /> : <span className="block h-[18px] w-[18px] rounded-full border" style={{ borderColor: 'var(--line)' }} />}
          </button>
        </Row>
        <Row label={t('english', lang)}>
          <button
            className="rounded-full p-1 transition"
            style={lang === 'en' ? { color: 'var(--accent)' } : { color: 'var(--text-2)' }}
            onClick={() => setLang('en' as Lang)}
            aria-label="English"
          >
            {lang === 'en' ? <Check size={18} /> : <span className="block h-[18px] w-[18px] rounded-full border" style={{ borderColor: 'var(--line)' }} />}
          </button>
        </Row>
      </Group>
    </div>
  );
}
