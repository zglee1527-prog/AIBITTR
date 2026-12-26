# Project memory

## Product intent & audience

- Interactive reading + audio web app: synchronized Read/Listen modes resuming from the same paragraph, daily challenges, achievements, XP/leveling with coins/streaks, mood-based recommendations, ambient sound mixing.
- Audience: readers/listeners wanting gamified, immersive story consumption; includes creator/community and admin surfaces.
- Core pages: Home (mood picker, continue reading, challenges, announcements, trending), Reader, Discover (search + filters), Library (collections, bookmarks, uploads with AI safety scan), Profile (XP, reward shop, season pass, stats), Community (creators, rankings, activity), Admin (analytics, approvals, moderation, announcements).
- Floating mini player: ambient sounds, playlist, volume, sleep timer, full mixer with savable presets.
- Reader features: bookmark + notes, interactive choices, day/night theme, AI voice picker with previews, playback speed.
- Discover: keyword/voice/semantic feel-based search; mood, length, price, sort filters.

## Brand personality & voice

- Playful, motivating, immersive — gamified reading (XP, streaks, achievements, season pass) with a warm conversational tone ("How are you feeling today?").

## Visual design & UX direction

- Tailwind CSS with custom utility classes; dark-friendly palette using white borders at low opacity (use valid Tailwind opacity steps — non-standard values like `/8` break the build).
- Lucide React for all icons/logos; app shell with persistent navigation, floating mini player overlay, and toast notifications.
- Status/fallback feedback shown as an amber banner at top of app shell (used for session-only preview mode notice).
- Mood picker as a first-class entry point on Home; card-based layouts for stories/creators/challenges.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind + lucide-react; `@/` path alias; Supabase as the database, credentials via environment configuration only.
- Supabase client built defensively: missing config at startup falls back to in-session mode instead of throwing (an eager `createClient` previously caused a blank preview). Fallback shows a visible amber "Preview mode" banner; never silent. Keep insert/result shapes consistent between Supabase and fallback paths.
- Data persists in Supabase when connected: reading progress, XP, bookmarks, collections, profile stats. Profile row created on first load so XP saves don't silently fail.
- App pages must be wired into the root app shell — an unwired root previously left the preview blank.
- Quality gate: typecheck + production build must pass; validate Tailwind classes (especially arbitrary opacity values). Stale diagnostics can report already-fixed errors — verify current file state before re-fixing.
- **TTS: OpenAI GPT-4o Mini TTS only — browser `speechSynthesis`/Web Speech API is banned.** Generates MP3 per paragraph, preloads the next paragraph, caches generated audio. API key lives only in server-side Supabase Edge Function secrets (named `OPENAI_API_KEY`); all OpenAI calls go through an edge function that streams audio back — never expose the key to the frontend.
- Edge function rules: CORS on every response, try/catch wrapping, secrets server-side, streaming pass-through.
- Voice panel: six AI voices (Nova, Shimmer, Alloy, Fable, Onyx, Echo), Vietnamese-supported, "Nghe thử" previews, paragraph highlighting while listening, playback speed retained, "Voice temporarily unavailable" banner with Retry when key is missing. Future-ready for custom voice cloning.
- Old Azure TTS edge function and config were deleted; no Azure references remain.

## Open questions & assumptions

- Auth: authentication flow details not yet established; credentials/config belong in secure storage (environment config), never in code or memory. If config is absent, app runs in session-only fallback mode.
- `OPENAI_API_KEY` may not yet be configured in server secrets — playback shows the unavailable banner until it's added.
- AI features (safety scan, semantic search) may be simulated rather than backed by real services — to confirm.
- Story uploads, admin moderation, and reward shop economies may need refinement of rules/rates.