export const LEVELS = [
  { level: 1, xp: 0, name: 'Paper Beginner' },
  { level: 2, xp: 100, name: 'Page Turner' },
  { level: 3, xp: 300, name: 'Night Reader' },
  { level: 4, xp: 700, name: 'Story Wanderer' },
  { level: 5, xp: 1400, name: 'Chapter Keeper' },
  { level: 6, xp: 2500, name: 'Loyal Listener' },
  { level: 7, xp: 4200, name: 'Quiet Scholar' },
  { level: 8, xp: 6500, name: 'Book Spirit' },
  { level: 9, xp: 9500, name: 'Master Narrator' },
  { level: 10, xp: 13500, name: 'Keeper of Endings' },
];

export function levelFor(xp: number) {
  let current = LEVELS[0];
  for (const l of LEVELS) if (xp >= l.xp) current = l;
  const next = LEVELS.find((l) => l.xp > xp);
  const span = next ? next.xp - current.xp : 1;
  const into = xp - current.xp;
  return {
    ...current,
    next,
    progress: next ? Math.min(1, into / span) : 1,
  };
}

export const XP = {
  readMinute: 5,
  listenMinute: 5,
  comment: 20,
  likeReceived: 2,
  upload: 120,
  dailyLogin: 15,
  finishStory: 40,
  challenge: 60,
  rating: 15,
};

export interface AchievementDef {
  key: string;
  name: string;
  desc: string;
  icon: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { key: 'first_story', name: 'First Story', desc: 'Read your first story', icon: '📖' },
  { key: 'first_comment', name: 'First Comment', desc: 'Leave your first comment', icon: '💬' },
  { key: 'streak_7', name: '7-Day Streak', desc: 'Read or listen 7 days in a row', icon: '🔥' },
  { key: 'streak_30', name: '30-Day Streak', desc: 'Read or listen 30 days in a row', icon: '🌋' },
  { key: 'stories_100', name: '100 Stories Read', desc: 'Finish 100 stories', icon: '📚' },
  { key: 'audiobooks_50', name: '50 Audiobooks Finished', desc: 'Finish 50 audiobooks', icon: '🎧' },
  { key: 'top_supporter', name: 'Top Supporter', desc: 'Like 10 different stories', icon: '💝' },
  { key: 'story_creator', name: 'Story Creator', desc: 'Upload your own story', icon: '✍️' },
  { key: 'premium_member', name: 'Premium Member', desc: 'Activate Premium', icon: '👑' },
];

export interface ChallengeDef {
  key: string;
  label: string;
  icon: string;
  check: (d: { minutes_read: number; minutes_listened: number; stories_finished: number }) => boolean;
}

export function challengesFor(date: string): ChallengeDef[] {
  const seed = date.split('-').reduce((a, p) => a + Number(p), 0);
  const all: ChallengeDef[] = [
    { key: 'read_15', label: 'Read 15 minutes', icon: '📖', check: (d) => d.minutes_read >= 15 },
    { key: 'listen_20', label: 'Listen 20 minutes', icon: '🎧', check: (d) => d.minutes_listened >= 20 },
    { key: 'one_story', label: 'Finish one short story', icon: '🌙', check: (d) => d.stories_finished >= 1 },
    { key: 'read_10', label: 'Read 10 minutes', icon: '☀️', check: (d) => d.minutes_read >= 10 },
    { key: 'listen_10', label: 'Listen 10 minutes', icon: '🔊', check: (d) => d.minutes_listened >= 10 },
    { key: 'two_stories', label: 'Finish two stories', icon: '🎯', check: (d) => d.stories_finished >= 2 },
  ];
  const early = seed % 2 === 0;
  const earlyChallenge: ChallengeDef = early
    ? { key: 'early_bird', label: 'Read before 10 PM', icon: '🌅', check: () => true } // marked done via completed list
    : { key: 'combo', label: 'Read 5 & listen 5 minutes', icon: '🧘', check: (d) => d.minutes_read >= 5 && d.minutes_listened >= 5 };
  const pool = all.filter((c) => c.key !== (early ? 'read_10' : 'read_15'));
  return [earlyChallenge, ...pool.slice(0, 2)];
}
