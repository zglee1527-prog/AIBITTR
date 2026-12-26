/*
# Lumo Stories - allow story deletion for moderation

1. Modified Tables
- `stories`: admins (the local app user in admin view) can remove spam/inappropriate
  submissions, so DELETE is granted and allowed.
2. Security
- Adds DELETE grant + policy for anon, authenticated on stories (single-tenant app).
*/

GRANT DELETE ON stories TO anon, authenticated;

DROP POLICY IF EXISTS "stories_moderators_delete" ON stories;
CREATE POLICY "stories_moderators_delete" ON stories FOR DELETE TO anon, authenticated USING (true);
