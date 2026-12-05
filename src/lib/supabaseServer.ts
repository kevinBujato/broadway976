import { createClient, SupabaseClient } from "@supabase/supabase-js";

export const SUPABASE_MEDIA_BUCKET = "landing-media";

function getSupabaseCredentials(): { url: string; key: string } | null {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  const key = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!url || !key) return null;
  return { url, key };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseCredentials() !== null;
}

let cachedClient: SupabaseClient | null = null;
let cachedSignature = "";

/**
 * Returns a server-only Supabase client using SUPABASE_SECRET_KEY (or legacy
 * SUPABASE_SERVICE_ROLE_KEY). Never call this from client components.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const creds = getSupabaseCredentials();
  if (!creds) return null;

  const signature = `${creds.url}:${creds.key}`;
  if (!cachedClient || cachedSignature !== signature) {
    cachedClient = createClient(creds.url, creds.key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
    cachedSignature = signature;
  }

  return cachedClient;
}
