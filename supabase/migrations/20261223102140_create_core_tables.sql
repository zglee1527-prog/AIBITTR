/*
# Lumo Stories - core user data tables

1. New Tables (single-tenant app, no sign-in; the browser acts as one local user)
- `profile`: one row ("local") holding display name, XP, coins, streak, premium flag, chosen narrator voice.
- `progress`: last reading/listening position per story (story id, paragraph index, mode, seconds listened).
- `bookmarks`: saved spots inside stories (paragraph index, optional personal note).
- `collections`: user-made story collections (name, public/private, ordered story id list).
- `unlocked_achievements`: achievement keys the user has earned, with unlock time.
- `daily`: per-day activity log (reading minutes, listening minutes, stories finished, completed challenge keys, login XP).
- `ambient_presets`: saved ambient sound mixes (name + per-sound volume map).
- `comments`: story comments (author name, body, like count, moderation flag).
- `announcements`: admin-authored announcements shown on the home page.

2. Security
- RLS enabled on every table.
- This app intentionally has no accounts, so all policies target `anon, authenticated`
  and allow full CRUD: the data is the shared local user's own data, plus seeded
  community comments/announcements that are intentionally public.
- Explicit GRANTs for `anon, authenticated` on every table and sequence.
*/

CREATE TABLE IF NOT EXISTS profile (
  id text PRIMARY KEY,
  display_name text NOT NULL DEFAULT 'Reader',
  xp integer NOT NULL DEFAULT 0,
  coins integer NOT NULL DEFAULT 0,
  streak integer NOT NULL DEFAULT 0,
  last_login date,
  is_premium boolean NOT NULL DEFAULT false,
  voice text NOT NULL DEFAULT '',
  avatar_hue integer NOT NULL DEFAULT 24
);

CREATE TABLE IF NOT EXISTS progress (
  story_id text PRIMARY KEY,
  paragraph integer NOT NULL DEFAULT 0,
  mode text NOT NULL DEFAULT 'read',
  seconds double precision NOT NULL DEFAULT 0,
  finished boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  story_id text NOT NULL,
  paragraph integer NOT NULL DEFAULT 0,
  note text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS collections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  is_public boolean NOT NULL DEFAULT false,
  story_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS unlocked_achievements (
  key text PRIMARY KEY,
  unlocked_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS daily (
  date date PRIMARY KEY,
  minutes_read double precision NOT NULL DEFAULT 0,
  minutes_listened double precision NOT NULL DEFAULT 0,
  stories_finished integer NOT NULL DEFAULT 0,
  completed jsonb NOT NULL DEFAULT '[]'::jsonb,
  awarded jsonb NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS ambient_presets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  sounds jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  story_id text NOT NULL,
  author text NOT NULL DEFAULT 'You',
  body text NOT NULL,
  likes integer NOT NULL DEFAULT 0,
  flagged boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE unlocked_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily ENABLE ROW LEVEL SECURITY;
ALTER TABLE ambient_presets ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON profile, progress, bookmarks, collections, unlocked_achievements, daily, ambient_presets, comments, announcements TO anon, authenticated;

DROP POLICY IF EXISTS "profile_crud" ON profile;
CREATE POLICY "profile_crud" ON profile FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "progress_crud" ON progress;
CREATE POLICY "progress_crud" ON progress FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "bookmarks_crud" ON bookmarks;
CREATE POLICY "bookmarks_crud" ON bookmarks FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "collections_crud" ON collections;
CREATE POLICY "collections_crud" ON collections FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "achievements_crud" ON unlocked_achievements;
CREATE POLICY "achievements_crud" ON unlocked_achievements FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "daily_crud" ON daily;
CREATE POLICY "daily_crud" ON daily FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "presets_crud" ON ambient_presets;
CREATE POLICY "presets_crud" ON ambient_presets FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "comments_crud" ON comments;
CREATE POLICY "comments_crud" ON comments FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "announcements_crud" ON announcements;
CREATE POLICY "announcements_crud" ON announcements FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
