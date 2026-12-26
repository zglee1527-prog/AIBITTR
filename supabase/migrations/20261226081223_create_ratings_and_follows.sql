/*
# Add story ratings and creator follows

1. New Tables
- `story_ratings`: one rating row per user per story (id text key `storyId:local`, story_id text, rating int 1-5, review text, updated_at timestamptz). Single-tenant: user key is the constant local profile.
- `follows`: rows for followed creators (id serial, creator_id text unique, created_at timestamptz).

2. Security
- Enable RLS on both tables.
- Grant SELECT/INSERT/UPDATE/DELETE to anon + authenticated (single-tenant app, no sign-in; intentionally shared).
- Four separate CRUD policies per table (SELECT/INSERT/UPDATE/DELETE), scoped TO anon, authenticated with always-true predicates, matching this project's existing single-tenant policy style.

3. Notes
- No columns dropped or types changed. Idempotent via IF NOT EXISTS / DROP POLICY IF EXISTS.
*/

CREATE TABLE IF NOT EXISTS story_ratings (
  id text PRIMARY KEY,
  story_id text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS follows (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  creator_id text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE story_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON story_ratings TO anon, authenticated;
GRANT SELECT, INSERT, DELETE ON follows TO anon, authenticated;
GRANT USAGE ON SEQUENCE follows_id_seq TO anon, authenticated;

DROP POLICY IF EXISTS "ratings_select" ON story_ratings;
CREATE POLICY "ratings_select" ON story_ratings FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "ratings_insert" ON story_ratings;
CREATE POLICY "ratings_insert" ON story_ratings FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "ratings_update" ON story_ratings;
CREATE POLICY "ratings_update" ON story_ratings FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "ratings_delete" ON story_ratings;
CREATE POLICY "ratings_delete" ON story_ratings FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "follows_select" ON follows;
CREATE POLICY "follows_select" ON follows FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "follows_insert" ON follows;
CREATE POLICY "follows_insert" ON follows FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "follows_delete" ON follows;
CREATE POLICY "follows_delete" ON follows FOR DELETE TO anon, authenticated USING (true);
