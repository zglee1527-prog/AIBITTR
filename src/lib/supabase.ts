import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Query-builder shim: keeps the app fully renderable (in-memory for the session)
// when the Supabase configuration is not available in the running environment.
function makeStub(): SupabaseClient {
  type Row = Record<string, unknown>;
  let result: Row[] = [];
  const resolve = () => Promise.resolve({ data: result.length ? result : null, error: null });
  const chain = (): Record<string, unknown> => {
    const p = {
      select: () => chain(),
      insert: (rows: Row | Row[]) => { result = Array.isArray(rows) ? rows : [rows]; return { ...chain(), select: () => chain() }; },
      update: (_patch: Row) => chain(),
      upsert: (_row: Row) => chain(),
      delete: () => chain(),
      eq: () => chain(),
      neq: () => chain(),
      order: () => chain(),
      limit: () => chain(),
      range: () => chain(),
      single: () => resolve(),
      maybeSingle: () => resolve(),
      then: (onF: (v: { data: unknown; error: unknown }) => unknown) => resolve().then(onF),
    };
    return p;
  };
  const client = {
    from: () => chain(),
    rpc: () => resolve(),
  } as unknown as SupabaseClient;
  return client;
}

export const supabase: SupabaseClient =
  url && anonKey ? createClient(url, anonKey) : makeStub();

export const supabaseConfigured = Boolean(url && anonKey);
