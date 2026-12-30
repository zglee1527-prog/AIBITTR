import { useEffect, useState } from 'react';
import { Music, Volume2, Timer, X, Plus, Trash2, Pause, Play, ListMusic } from 'lucide-react';
import { AMBIENTS, type AmbientKey, setAmbient } from '@/lib/ambient';
import { useStore } from '@/lib/store';
import { useLang, t } from '@/lib/i18n';
import { useUi, type Theme } from '@/lib/ui';
interface MiniTrack {
  title: {
    en: string;
    vi: string;
  };
  ambient: AmbientKey;
}
const PLAYLIST: MiniTrack[] = [
  {
    title: {
      en: "Rainy Evening",
      vi: "Buổi tối mưa"
    },
    ambient: "rain"
  },
  {
    title: {
      en: "Deep Forest",
      vi: "Rừng sâu"
    },
    ambient: "forest"
  },
  {
    title: {
      en: "Cafe Mornings",
      vi: "Sáng ở quán cà phê"
    },
    ambient: "cafe"
  },
  {
    title: {
      en: "Ocean Waves",
      vi: "Sóng biển"
    },
    ambient: "ocean"
  },
  {
    title: {
      en: "Fireside Tales",
      vi: "Câu chuyện bên lò sưởi"
    },
    ambient: "fireplace"
  },
];

export function AmbientPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { presets, savePreset, deletePreset } = useStore();
  const [mix, setMix] = useState<Record<string, number>>({});
  const [presetName, setPresetName] = useState('');
  const [showSave, setShowSave] = useState(false);
const { lang } = useLang(); const { theme } = useUi();
const isDark = theme === "dark" || theme === "amoled";

const textPrimary = isDark ? "text-gray-100" : "text-gray-900";
const textSecondary = isDark ? "text-gray-400" : "text-gray-600";
const cardBg = isDark
  ? "bg-slate-800 border-slate-700"
  : "bg-white border-gray-200";
  useEffect(() => {
    if (!open) return;
    for (const k of AMBIENTS.map((a) => a.key)) setAmbient(k, mix[k] ?? 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const setVol = (key: AmbientKey, v: number) => {
    setMix((m) => ({ ...m, [key]: v }));
    setAmbient(key, v);
  };

  const applyPreset = (sounds: Record<string, number>) => {
    const next: Record<string, number> = {};
    for (const k of AMBIENTS.map((a) => a.key)) {
      const v = sounds[k] ?? 0;
      next[k] = v;
      setAmbient(k, v);
    }
    setMix(next);
  };

  if (!open) return null;
const panelTheme: Record<Theme, string> = {
  light: "bg-white border-l border-gray-200",
  pink: "bg-pink-50 border-l border-pink-200",
  sepia: "bg-[#F6EFE3] border-l border-[#D8C7A5]",
  dark: "bg-slate-900 border-l border-slate-700",
  amoled: "bg-black border-l border-zinc-800",
};
  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/50" onClick={onClose}>
<div
 className={`h-full w-full max-w-sm overflow-y-auto p-5 shadow-xl ${panelTheme[theme]}`}
  onClick={(e) => e.stopPropagation()}
>        <div className="flex items-center justify-between">
<h2
  className={`flex items-center gap-2 text-lg font-semibold ${
    theme === "dark" || theme === "amoled"
      ? "text-gray-100"
      : "text-gray-900"
  }`}
>  <Music size={18} className="text-amber-300" />
  {t("ambient.mixer",lang)}
</h2>          <button className="btn-ghost !p-2" onClick={onClose}><X size={16} /></button>
        </div>

<h3
  className={`mt-5 text-xs font-semibold uppercase tracking-wider ${
    theme === "dark" || theme === "amoled"
      ? "text-gray-400"
      : "text-gray-600"
  }`} 
> Sounds
</h3>       <div className="mt-3 grid grid-cols-2 gap-2">
          {AMBIENTS.map(({ key, label }) => {
            const v = mix[key] ?? 0;
            return (
              <div key={key} className={`rounded-xl border p-2.5 ${
  theme === "dark" || theme === "amoled"
    ? "bg-slate-800 border-slate-700"
    : "bg-white border-gray-200"
} ${v > 0 ? "border-pink-400" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-medium ${textPrimary}`}>{label}</span>
                  <button
                    className={`h-4 w-7 rounded-full transition ${v > 0 ? 'bg-amber-400' : 'bg-white/15'}`}
                    onClick={() => setVol(key, v > 0 ? 0 : 0.4)}
                    aria-label={`Toggle ${label}`}
                  >
                    <span className={`block h-3 w-3 rounded-full bg-white transition-transform ${v > 0 ? 'translate-x-3.5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
                <input
                  type="range" min={0} max={1} step={0.05} value={v}
                  onChange={(e) => setVol(key, Number(e.target.value))}
                  className="mt-2"
                />
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Saved mixes</h3>
          <button className="btn-ghost !px-2 !py-1 text-xs" onClick={() => setShowSave((s) => !s)}><Plus size={12} /> Save current</button>
        </div>
        {showSave && (
          <div className="mt-2 flex gap-2">
            <input
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-100 outline-none focus:border-amber-400/60"
              placeholder="Preset name (e.g. Cozy Night)"
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
            />
            <button
              className="btn-primary !px-3 !py-1.5 text-xs"
              onClick={() => {
                if (!presetName.trim()) return;
                void savePreset(presetName.trim(), mix);
                setPresetName('');
                setShowSave(false);
              }}
            >Save</button>
          </div>
        )}
        <div className="mt-2 space-y-1.5">
          {presets.map((p) => (
            <div key={p.id} className="card flex items-center justify-between p-2.5">
<button
  className={`text-sm ${
    isDark
      ? "text-gray-200 hover:text-amber-200"
      : "text-gray-800 hover:text-pink-600"
  }`}
  onClick={() => applyPreset(p.sounds)}
>
  {p.name}
</button>              <button className="text-gray-500 hover:text-rose-400" onClick={() => void deletePreset(p.id)}><Trash2 size={14} /></button>
            </div>
          ))}
          {presets.length === 0 && <p className={`text-xs ${textSecondary}`}>No saved mixes yet.</p>}
        </div>
      </div>
    </div>
  );
}

export function MiniPlayer({ onOpenMixer }: { onOpenMixer: () => void }) {
  const [playing, setPlaying] = useState<AmbientKey | null>(null);
  const [volume, setVolume] = useState(0.5);
  const [timerMin, setTimerMin] = useState<number | null>(null);
  const [showPlaylist, setShowPlaylist] = useState(false);
const { lang } = useLang();
const { theme } = useUi();
const isDark = theme === "dark" || theme === "amoled";
  useEffect(() => {
    if (timerMin === null) return;
    const t = setTimeout(() => {
      if (playing) setAmbient(playing, 0);
      setPlaying(null);
      setTimerMin(null);
    }, timerMin * 60000);
    return () => clearTimeout(t);
  }, [timerMin, playing]);

  const togglePlay = () => {
    if (playing) {
      setAmbient(playing, 0);
      setPlaying(null);
    } else {
      setAmbient('rain', volume);
      setPlaying('rain');
    }
  };

  const changeVol = (v: number) => {
    setVolume(v);
    if (playing) setAmbient(playing, v);
  };

  return (
    <div className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-2rem)] max-w-md -translate-x-1/2">
      {showPlaylist && (
  <div
    className={`mb-2 rounded-xl border p-2 ${
  theme === "light"
    ? "bg-white border-gray-200"
    : theme === "pink"
    ? "bg-pink-50 border-pink-200"
    : theme === "dark"
    ? "bg-slate-800 border-slate-700"
    : "bg-black border-zinc-800"
}`}
  >
    <p
     className={`px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider ${
  theme === "light"
    ? "text-gray-600"
    : theme === "pink"
    ? "text-pink-700"
    : "text-gray-400"
}`}
    >
      Playlist
    </p>

    {PLAYLIST.map((track) => (
      <button
        key={track.title[lang]}
        className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition ${
  theme === "light"
    ? "hover:bg-gray-100 text-gray-800"
    : theme === "pink"
    ? "hover:bg-pink-100 text-pink-900"
    : theme === "dark"
    ? "hover:bg-white/10 text-gray-300"
    : "hover:bg-white/10 text-gray-200"
}`}
        onClick={() => {
          if (playing) setAmbient(playing, 0);
          setAmbient(track.ambient, volume);
          setPlaying(track.ambient);
          setShowPlaylist(false);
        }}
      >
        <ListMusic size={14} />
        {track.title[lang]}
      </button>
    ))}
  </div>
)}
<div
  className={`card flex items-center gap-2 p-2.5 shadow-2xl ${
    isDark
      ? "bg-[#141824]/95 shadow-black/40"
      : theme === "pink"
      ? "bg-pink-50 border border-pink-200 shadow-pink-100"
      : theme === "sepia"
      ? "bg-[#F6EFE3] border border-[#D8C7A5]"
      : "bg-white border border-gray-200 shadow-gray-200"
  }`}
>        <button className="rounded-full bg-amber-400 p-2 text-gray-900 transition hover:bg-amber-300" onClick={togglePlay}>
          {playing ? <Pause size={16} /> : <Play size={16} className="translate-x-[1px]" />}
        </button>
        <div className="flex h-4 items-end gap-[2px]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`w-[3px] rounded-full bg-amber-400/80 ${playing ? 'eq-bar' : 'h-1'}`}
              style={playing ? { animationDelay: `${i * 0.2}s` } : undefined}
            />
          ))}
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Volume2 size={14} className="shrink-0 text-gray-400" />
          <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => changeVol(Number(e.target.value))} />
        </div>
        <button
          className={`rounded-lg p-1.5 transition ${timerMin ? 'bg-amber-400/20 text-amber-300' : 'text-gray-400 hover:bg-white/10'}`}
          onClick={() => setTimerMin(timerMin === null ? 15 : null)}
          title="Sleep timer (15 min)"
        >
          <Timer size={15} />
        </button>
        <button className="rounded-lg p-1.5 text-gray-400 transition hover:bg-white/10" onClick={() => setShowPlaylist((s) => !s)} title="Playlist">
          <ListMusic size={15} />
        </button>
        <button className="rounded-lg p-1.5 text-gray-400 transition hover:bg-white/10" onClick={onOpenMixer} title="Open mixer">
          <Music size={15} />
        </button>
      </div>
      {timerMin && <p className="mt-1 text-center text-[11px] text-amber-300/80">Sleep timer: stops in {timerMin} min</p>}
    </div>
  );
}
