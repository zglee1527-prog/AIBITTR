/*
# Lumo Stories - content library table (stories + audiobooks)

1. New Tables
- `stories`: the catalog. Every story doubles as an audiobook: full text is stored
  in `content` (jsonb array of paragraph objects) and an audio track URL in `audio_url`.
  Includes category, mood tags, read minutes, interactive choice branches, premium flag,
  author info, likes, plays and an `admin_status` (published / pending / flagged)
  for the moderation flow.
2. Security
- RLS on, anon/authenticated can read; anyone can submit a story for moderation,
  and the app-level admin updates rows (single-tenant local app).
- Explicit GRANTs for `anon, authenticated`.
*/

CREATE TABLE IF NOT EXISTS stories (
  id text PRIMARY KEY,
  title text NOT NULL,
  author text NOT NULL,
  category text NOT NULL,
  moods jsonb NOT NULL DEFAULT '[]'::jsonb,
  minutes integer NOT NULL DEFAULT 5,
  cover_hue integer NOT NULL DEFAULT 200,
  content jsonb NOT NULL DEFAULT '[]'::jsonb,
  audio_url text NOT NULL DEFAULT '',
  choices jsonb,
  is_premium boolean NOT NULL DEFAULT false,
  likes integer NOT NULL DEFAULT 0,
  plays integer NOT NULL DEFAULT 0,
  admin_status text NOT NULL DEFAULT 'published',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE stories ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON stories TO anon, authenticated;

DROP POLICY IF EXISTS "stories_public_read" ON stories;
CREATE POLICY "stories_public_read" ON stories FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "stories_anyone_can_submit" ON stories;
CREATE POLICY "stories_anyone_can_submit" ON stories FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "stories_moderators_update" ON stories;
CREATE POLICY "stories_moderators_update" ON stories FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
