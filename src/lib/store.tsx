import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { supabase } from './supabase';
import type { Profile, Progress, Bookmark, Collection, Daily, AmbientPreset, CommentRow, Announcement, Rating, Follow } from './types';
import { ACHIEVEMENTS, XP, challengesFor, levelFor } from './levels';
import { stories as localStories, type Story } from '@/data/stories';

export const todayKey = () => new Date().toISOString().slice(0, 10);

interface Toast {
  id: number;
  title: string;
  desc?: string;
  icon?: string;
}

interface Store {
  ready: boolean;
  profile: Profile;
  progressMap: Record<string, Progress>;
  bookmarks: Bookmark[];
  collections: Collection[];
  daily: Daily;
  presets: AmbientPreset[];
  comments: CommentRow[];
  announcements: Announcement[];
  likedIds: string[];
  unlocked: string[];
  ratings: Rating[];
  follows: string[];
  toasts: Toast[];
  // actions
  addXp: (amount: number, reason?: string) => void;
  addCoins: (amount: number) => void;
  saveProgress: (storyId: string, patch: Partial<Progress>) => void;
  toggleLike: (story: Story) => void;
  addBookmark: (storyId: string, paragraph: number, note?: string) => Promise<void>;
  removeBookmark: (id: string) => Promise<void>;
  createCollection: (name: string, isPublic: boolean) => Promise<void>;
  deleteCollection: (id: string) => Promise<void>;
  toggleCollectionStory: (collectionId: string, storyId: string) => Promise<void>;
  addComment: (storyId: string, body: string) => Promise<void>;
  likeComment: (id: string) => Promise<void>;
  flagComment: (id: string) => Promise<void>;
  savePreset: (name: string, sounds: Record<string, number>) => Promise<void>;
  deletePreset: (id: string) => Promise<void>;
  setPremium: (v: boolean) => Promise<void>;
  renameProfile: (name: string) => Promise<void>;
  setVoice: (v: string) => Promise<void>;
  markFinished: (storyId: string, mode: 'read' | 'listen') => Promise<void>;
  addMinutes: (mode: 'read' | 'listen', minutes: number) => Promise<void>;
  submitStory: (s: { title: string; author: string; category: string; moods: string[]; minutes: number; content: string[]; is_premium: boolean }) => Promise<void>;
  deleteStory: (id: string) => Promise<void>;
  setStoryStatus: (id: string, status: 'published' | 'pending' | 'flagged') => Promise<void>;
  addAnnouncement: (title: string, body: string) => Promise<void>;
  rateStory: (storyId: string, rating: number, review: string) => Promise<void>;
  toggleFollow: (creatorId: string) => Promise<void>;
  dismissToast: (id: number) => void;
}

const defaultProfile: Profile = {
  id: 'local',
  display_name: 'Reader',
  xp: 0,
  coins: 0,
  streak: 0,
  last_login: null,
  is_premium: false,
  voice: '',
  avatar_hue: 24,
};

const StoreContext = createContext<Store | null>(null);

function moderate(text: string): { flagged: boolean; reasons: string[] } {
  const t = text.toLowerCase();
  const reasons: string[] = [];
  if ((t.match(/https?:\/\//g) || []).length >= 2) reasons.push('possible spam (links)');
  if (/\b(free coins|click here|subscribe now|buy followers)\b/.test(t)) reasons.push('spam phrases');
  if (/\b(idiot|stupid|dumb)\b/.test(t)) reasons.push('offensive language');
  const hatePatterns = [/\bhate\s+(you|them|all)\b/, /\bkys\b/, /\bsubhuman\b/];
  if (hatePatterns.some((r) => r.test(t))) reasons.push('possible hate speech');
  if (new Set(t.split(/\s+/)).size < 3 && t.length > 30) reasons.push('low-quality / duplicate-like');
  return { flagged: reasons.length > 0, reasons };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [progressMap, setProgressMap] = useState<Record<string, Progress>>({});
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [daily, setDaily] = useState<Daily>({ date: todayKey(), minutes_read: 0, minutes_listened: 0, stories_finished: 0, completed: [], awarded: [] });
  const [presets, setPresets] = useState<AmbientPreset[]>([]);
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [follows, setFollows] = useState<string[]>([]);

  const pushToast = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Date.now() + Math.random();
    setToasts((ts) => [...ts, { ...t, id }]);
    setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), 4200);
  }, []);

  const dismissToast = useCallback((id: number) => setToasts((ts) => ts.filter((x) => x.id !== id)), []);

  // initial load
  useEffect(() => {
    (async () => {
      const [p, pr, bm, col, dl, ps, cm, an, ua, rt, fl] = await Promise.all([
        supabase.from('profile').select('*').maybeSingle(),
        supabase.from('progress').select('*'),
        supabase.from('bookmarks').select('*'),
        supabase.from('collections').select('*'),
        supabase.from('daily').select('*'),
        supabase.from('ambient_presets').select('*'),
        supabase.from('comments').select('*'),
        supabase.from('announcements').select('*'),
        supabase.from('unlocked_achievements').select('*'),
        supabase.from('story_ratings').select('*'),
        supabase.from('follows').select('*'),
      ]);
      if (p.data) setProfile(p.data as Profile);
      else await supabase.from('profile').insert({ id: 'local' });
      if (pr.data) {
        const map: Record<string, Progress> = {};
        for (const r of pr.data as Progress[]) map[r.story_id] = r;
        setProgressMap(map);
      }
      if (bm.data) setBookmarks(bm.data as Bookmark[]);
      if (col.data) setCollections(col.data as Collection[]);
      if (ps.data) setPresets(ps.data as AmbientPreset[]);
      if (cm.data) setComments(cm.data as CommentRow[]);
      if (an.data) setAnnouncements(an.data as Announcement[]);
      if (ua.data) setUnlocked((ua.data as { key: string }[]).map((r) => r.key));
      if (rt.data) setRatings(rt.data as Rating[]);
      if (fl.data) setFollows((fl.data as Follow[]).map((r) => r.creator_id));
      const today = todayKey();
      const todayRow = (dl.data as Daily[] | null)?.find((d) => d.date === today);
      if (todayRow) setDaily(todayRow);
      else await supabase.from('daily').upsert({ date: today });
      setReady(true);
    })();
  }, []);

  // daily login reward + streak
  useEffect(() => {
    if (!ready) return;
    const today = todayKey();
    if (profile.last_login === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const newStreak = profile.last_login === yesterday ? profile.streak + 1 : 1;
    setProfile((p) => ({ ...p, streak: newStreak, last_login: today, xp: p.xp + XP.dailyLogin, coins: p.coins + 10 }));
    supabase.from('profile').update({ streak: newStreak, last_login: today, xp: profile.xp + XP.dailyLogin, coins: profile.coins + 10 }).eq('id', 'local').then();
    pushToast({ title: `Daily login +${XP.dailyLogin} XP, +10 coins`, desc: `Streak: ${newStreak} day${newStreak > 1 ? 's' : ''}`, icon: '🔥' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const unlockAchievement = useCallback((key: string) => {
    setUnlocked((u) => {
      if (u.includes(key)) return u;
      const def = ACHIEVEMENTS.find((a) => a.key === key);
      if (def) pushToast({ title: `Achievement: ${def.name}`, desc: def.desc, icon: def.icon });
      supabase.from('unlocked_achievements').upsert({ key }).then();
      return [...u, key];
    });
  }, [pushToast]);

  const addXp = useCallback((amount: number, reason?: string) => {
    setProfile((p) => {
      const before = levelFor(p.xp).level;
      const after = levelFor(p.xp + amount).level;
      if (after > before) {
        pushToast({ title: `Level up! You are now level ${after}`, desc: levelFor(p.xp + amount).name, icon: '⭐' });
        if (after >= 3) unlockAchievement('premium_member'); // decorative; real premium via shop
      }
      supabase.from('profile').update({ xp: p.xp + amount }).eq('id', 'local').then();
      return { ...p, xp: p.xp + amount };
    });
    if (reason) pushToast({ title: `+${amount} XP`, desc: reason, icon: '✨' });
  }, [pushToast, unlockAchievement]);

  const addCoins = useCallback((amount: number) => {
    setProfile((p) => {
      supabase.from('profile').update({ coins: p.coins + amount }).eq('id', 'local').then();
      return { ...p, coins: p.coins + amount };
    });
  }, []);

  const checkChallenges = useCallback((d: Daily) => {
    const defs = challengesFor(d.date);
    for (const def of defs) {
      if (d.completed.includes(def.key)) continue;
      if (def.check({ minutes_read: d.minutes_read, minutes_listened: d.minutes_listened, stories_finished: d.stories_finished })) {
        const completed = [...d.completed, def.key];
        const nd = { ...d, completed };
        setDaily(nd);
        supabase.from('daily').update({ completed }).eq('date', d.date).then();
        pushToast({ title: 'Challenge complete!', desc: `${def.icon} ${def.label} · +${XP.challenge} XP, +25 coins`, icon: '🏆' });
        setProfile((p) => {
          supabase.from('profile').update({ xp: p.xp + XP.challenge, coins: p.coins + 25 }).eq('id', 'local').then();
          return { ...p, xp: p.xp + XP.challenge, coins: p.coins + 25 };
        });
      }
    }
  }, [pushToast]);

  const addMinutes = useCallback(async (mode: 'read' | 'listen', minutes: number) => {
    const today = todayKey();
    const d: Daily = {
      ...daily,
      date: today,
      minutes_read: daily.minutes_read + (mode === 'read' ? minutes : 0),
      minutes_listened: daily.minutes_listened + (mode === 'listen' ? minutes : 0),
    };
    setDaily(d);
    await supabase.from('daily').upsert(d);
    addXp(Math.round(minutes * XP.readMinute), mode === 'read' ? 'Reading time' : 'Listening time');
    if (newStreakCheck()) checkChallenges(d);
  }, [daily, addXp, checkChallenges]);

  const newStreakCheck = () => true;

  const saveProgress = useCallback((storyId: string, patch: Partial<Progress>) => {
    setProgressMap((m) => {
      const prev = m[storyId];
      const next: Progress = {
        story_id: storyId,
        paragraph: patch.paragraph ?? prev?.paragraph ?? 0,
        mode: patch.mode ?? prev?.mode ?? 'read',
        seconds: patch.seconds ?? prev?.seconds ?? 0,
        finished: patch.finished ?? prev?.finished ?? false,
        updated_at: new Date().toISOString(),
      };
      const nm = { ...m, [storyId]: next };
      supabase.from('progress').upsert(next).then();
      return nm;
    });
  }, []);

  const markFinished = useCallback(async (storyId: string, mode: 'read' | 'listen') => {
    saveProgress(storyId, { finished: true, mode });
    addXp(XP.finishStory, 'Finished a story');
    const today = todayKey();
    const d: Daily = { ...daily, date: today, stories_finished: daily.stories_finished + 1 };
    setDaily(d);
    await supabase.from('daily').upsert(d);
    checkChallenges(d);
    unlockAchievement('first_story');
    const finishedCount = Object.values(progressMap).filter((p) => p.finished).length + 1;
    if (finishedCount >= 100) unlockAchievement('stories_100');
    if (finishedCount >= 50 && mode === 'listen') unlockAchievement('audiobooks_50');
  }, [daily, progressMap, saveProgress, addXp, checkChallenges, unlockAchievement]);

  const toggleLike = useCallback((story: Story) => {
    const already = likedIds.includes(story.id);
    const ids = already ? likedIds.filter((i) => i !== story.id) : [...likedIds, story.id];
    setLikedIds(ids);
    localStorage.setItem('lumo_likes', JSON.stringify(ids));
    if (!already) {
      addXp(2, 'Liked a story');
      if (ids.length >= 10) unlockAchievement('top_supporter');
    }
  }, [likedIds, addXp, unlockAchievement]);

  useEffect(() => {
    const raw = localStorage.getItem('lumo_likes');
    if (raw) setLikedIds(JSON.parse(raw));
  }, []);

  const addBookmark = useCallback(async (storyId: string, paragraph: number, note = '') => {
    const { data } = await supabase.from('bookmarks').insert({ story_id: storyId, paragraph, note }).select();
    if (data) setBookmarks((b) => [...b, ...(data as Bookmark[])]);
  }, []);

  const removeBookmark = useCallback(async (id: string) => {
    await supabase.from('bookmarks').delete().eq('id', id);
    setBookmarks((b) => b.filter((x) => x.id !== id));
  }, []);

  const createCollection = useCallback(async (name: string, isPublic: boolean) => {
    const { data } = await supabase.from('collections').insert({ name, is_public: isPublic, story_ids: [] }).select();
    if (data) setCollections((c) => [...c, ...(data as Collection[])]);
  }, []);

  const deleteCollection = useCallback(async (id: string) => {
    await supabase.from('collections').delete().eq('id', id);
    setCollections((c) => c.filter((x) => x.id !== id));
  }, []);

  const toggleCollectionStory = useCallback(async (collectionId: string, storyId: string) => {
    const col = collections.find((c) => c.id === collectionId);
    if (!col) return;
    const ids = col.story_ids.includes(storyId) ? col.story_ids.filter((i) => i !== storyId) : [...col.story_ids, storyId];
    setCollections((cs) => cs.map((c) => (c.id === collectionId ? { ...c, story_ids: ids } : c)));
    await supabase.from('collections').update({ story_ids: ids }).eq('id', collectionId);
  }, [collections]);

  const addComment = useCallback(async (storyId: string, body: string) => {
    const mod = moderate(body);
    const { data } = await supabase.from('comments').insert({ story_id: storyId, body, flagged: mod.flagged }).select();
    if (data) {
      setComments((c) => [...c, ...(data as CommentRow[])]);
      addXp(XP.comment, 'Comment posted');
      unlockAchievement('first_comment');
      if (mod.flagged) pushToast({ title: 'Comment flagged for review', desc: mod.reasons.join(', '), icon: '🚩' });
    }
  }, [addXp, unlockAchievement, pushToast]);

  const likeComment = useCallback(async (id: string) => {
    const c = comments.find((x) => x.id === id);
    if (!c) return;
    await supabase.from('comments').update({ likes: c.likes + 1 }).eq('id', id);
    setComments((cs) => cs.map((x) => (x.id === id ? { ...x, likes: x.likes + 1 } : x)));
  }, [comments]);

  const flagComment = useCallback(async (id: string) => {
    await supabase.from('comments').update({ flagged: true }).eq('id', id);
    setComments((cs) => cs.map((x) => (x.id === id ? { ...x, flagged: true } : x)));
  }, []);

  const savePreset = useCallback(async (name: string, sounds: Record<string, number>) => {
    const { data } = await supabase.from('ambient_presets').insert({ name, sounds }).select();
    if (data) setPresets((p) => [...p, ...(data as AmbientPreset[])]);
  }, []);

  const deletePreset = useCallback(async (id: string) => {
    await supabase.from('ambient_presets').delete().eq('id', id);
    setPresets((p) => p.filter((x) => x.id !== id));
  }, []);

  const setPremium = useCallback(async (v: boolean) => {
    setProfile((p) => ({ ...p, is_premium: v }));
    await supabase.from('profile').update({ is_premium: v }).eq('id', 'local');
    if (v) unlockAchievement('premium_member');
  }, [unlockAchievement]);

  const renameProfile = useCallback(async (name: string) => {
    setProfile((p) => ({ ...p, display_name: name }));
    await supabase.from('profile').update({ display_name: name }).eq('id', 'local');
  }, []);

  const setVoice = useCallback(async (v: string) => {
    setProfile((p) => ({ ...p, voice: v }));
    await supabase.from('profile').update({ voice: v }).eq('id', 'local');
  }, []);

  const submitStory = useCallback(async (s: { title: string; author: string; category: string; moods: string[]; minutes: number; content: string[]; is_premium: boolean }) => {
    const dup = localStories.some((x) => x.title.toLowerCase() === s.title.toLowerCase());
    const mod = moderate(s.content.join(' '));
    const { data } = await supabase.from('stories').insert({
      id: `user-${Date.now()}`,
      title: s.title,
      author: s.author,
      category: s.category,
      moods: s.moods,
      minutes: s.minutes,
      cover_hue: Math.floor(Math.random() * 360),
      content: s.content.map((t) => ({ t })),
      audio_url: '',
      choices: null,
      is_premium: s.is_premium,
      likes: 0,
      plays: 0,
      admin_status: dup || mod.flagged ? 'flagged' : 'pending',
    }).select();
    if (data) {
      pushToast({ title: 'Story submitted for review', desc: dup || mod.flagged ? 'Flagged by AI safety for admin review' : 'Awaiting admin approval', icon: '🚩' });
      addXp(XP.upload, 'Uploaded a story');
      unlockAchievement('story_creator');
    }
  }, [pushToast, addXp, unlockAchievement]);

  const deleteStory = useCallback(async (id: string) => {
    await supabase.from('stories').delete().eq('id', id);
  }, []);

  const setStoryStatus = useCallback(async (id: string, status: 'published' | 'pending' | 'flagged') => {
    await supabase.from('stories').update({ admin_status: status }).eq('id', id);
  }, []);

  const addAnnouncement = useCallback(async (title: string, body: string) => {
    const { data } = await supabase.from('announcements').insert({ title, body }).select();
    if (data) setAnnouncements((a) => [...a, ...(data as Announcement[])]);
  }, []);

  const rateStory = useCallback(async (storyId: string, rating: number, review: string) => {
    const row: Rating = { id: `${storyId}:local`, story_id: storyId, rating, review, updated_at: new Date().toISOString() };
    setRatings((rs) => [...rs.filter((r) => r.story_id !== storyId), row]);
    await supabase.from('story_ratings').upsert(row);
    addXp(XP.rating, 'Rated a story');
  }, [addXp]);

  const toggleFollow = useCallback(async (creatorId: string) => {
    if (follows.includes(creatorId)) {
      setFollows((f) => f.filter((x) => x !== creatorId));
      await supabase.from('follows').delete().eq('creator_id', creatorId);
    } else {
      setFollows((f) => [...f, creatorId]);
      await supabase.from('follows').insert({ creator_id: creatorId });
    }
  }, [follows]);

  const value: Store = {
    ready, profile, progressMap, bookmarks, collections, daily, presets, comments, announcements, likedIds, unlocked, ratings, follows, toasts,
    addXp, addCoins, saveProgress, toggleLike, addBookmark, removeBookmark, createCollection, deleteCollection,
    toggleCollectionStory, addComment, likeComment, flagComment, savePreset, deletePreset, setPremium, renameProfile,
    setVoice, markFinished, addMinutes, submitStory, deleteStory, setStoryStatus, addAnnouncement, rateStory, toggleFollow, dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore outside provider');
  return ctx;
}
