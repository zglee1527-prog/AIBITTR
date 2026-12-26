import { useState } from 'react';
import { Check, Crown, Cloud, Download, Mic2, Sparkles, Volume2, ShieldOff, ArrowLeft } from 'lucide-react';
import { useStore } from '@/lib/store';
import { useLang, t } from '@/lib/i18n';

interface Props {
  onBack: () => void;
}

const BENEFITS = [
  { icon: Volume2, vi: ['Nghe không giới hạn', 'Thả nghe mọi ngày, không giới hạn lượt.'], en: ['Unlimited listening', 'Narrate as many stories as you like, every day.'] },
  { icon: Mic2, vi: ['Mọi giọng đọc AI', 'Toàn bộ giọng đọc trong danh mục, kể cả giọng độc quyền.'], en: ['All AI narration voices', 'Every voice in the catalog, including premium-only ones.'] },
  { icon: Download, vi: ['Đọc offline', 'Tải truyện và đọc mọi lúc, không cần mạng.'], en: ['Offline reading', 'Download stories and read anywhere, no connection needed.'] },
  { icon: Cloud, vi: ['Đồng bộ đám mây', 'Tiến trình, dấu trang và ghi chú theo bạn trên mọi thiết bị.'], en: ['Cloud sync', 'Progress, bookmarks and notes follow you across devices.'] },
  { icon: Sparkles, vi: ['Âm thanh nền độc quyền', 'Mở khoá toàn bộ bộ trộn âm và preset Premium.'], en: ['Exclusive ambient sounds', 'Unlock the full mixer and premium presets.'] },
  { icon: ShieldOff, vi: ['Không quảng cáo', 'Trải nghiệm đọc yên tĩnh, không bị làm phiền.'], en: ['No ads', 'A calm, distraction-free reading experience.'] },
];

export function Premium({ onBack }: Props) {
  const { profile, setPremium } = useStore();
  const { lang } = useLang();
  const [busy, setBusy] = useState(false);
  const active = profile.is_premium;

  const activate = () => {
    setBusy(true);
    setTimeout(() => {
      void setPremium(true);
      setBusy(false);
    }, 600);
  };

  return (
    <div className="bg-app min-h-screen px-5 pb-24 pt-6 sm:px-8">
      <div className="mx-auto max-w-2xl">
        <button className="btn-ghost !px-2.5" onClick={onBack} aria-label={t('back', lang)}>
          <ArrowLeft size={17} />
        </button>

        <div className="mt-6 text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
            <Crown size={28} />
          </span>
          <h1 className="mt-4 font-serif-read text-3xl font-bold tracking-tight">ReadyBook Premium</h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--text-2)' }}>
            {lang === 'vi' ? 'Đọc và nghe không giới hạn — mọi thứ bạn yêu thích về đọc sách, không giới hạn.' : 'Everything you love about reading, without limits.'}
          </p>
        </div>

        <div className="mt-8 grid gap-2 sm:grid-cols-2">
          {BENEFITS.map(([icon, vi, en]) => (
            <div key={vi[0]} className="card-hover flex items-start gap-3 rounded-2xl p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                <icon size={17} />
              </span>
              <div>
                <p className="text-sm font-semibold">{lang === 'vi' ? vi[0] : en[0]}</p>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--text-2)' }}>{lang === 'vi' ? vi[1] : en[1]}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="card mt-8 p-6 text-center">
          {active ? (
            <div>
              <p className="flex items-center justify-center gap-2 text-lg font-semibold" style={{ color: 'var(--accent)' }}>
                <Check size={18} /> {t('premiumMember', lang)}
              </p>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-2)' }}>Tài khoản của bạn đã mở khoá mọi quyền lợi.</p>
              <button className="btn-ghost mt-4" onClick={() => setPremium(false)}>Huỷ (demo)</button>
            </div>
          ) : (
            <div>
              <p className="text-sm" style={{ color: 'var(--text-2)' }}>Gói tháng</p>
              <p className="font-serif-read text-4xl font-bold" style={{ color: 'var(--accent)' }}>$4.99<span className="text-base" style={{ color: 'var(--text-2)' }}>/tháng</span></p>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-2)' }}>Huỷ bất cứ lúc nào. Bao gồm 7 ngày dùng thử miễn phí.</p>
              <button className="cta-primary mt-5 w-full justify-center" onClick={activate} disabled={busy}>
                {busy ? 'Đang kích hoạt…' : 'Bắt đầu dùng thử'}
              </button>
              <p className="mt-3 text-[11px]" style={{ color: 'var(--text-2)' }}>Thanh toán demo — không có giao dịch thật.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
