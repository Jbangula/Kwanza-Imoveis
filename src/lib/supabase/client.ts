/**
 * Cliente Supabase (chave pública / anon apenas).
 * Nunca colocar a chave service_role aqui.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { DATA_SOURCE } from "@/lib/backend";

const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const anonKey = import.meta.env["VITE_SUPABASE_ANON_KEY"] as string | undefined;

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (DATA_SOURCE !== "supabase") return null;
  if (!url || !anonKey) {
    console.warn(
      "[kwanza] DATA_SOURCE=supabase mas VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY em falta.",
    );
    return null;
  }
  if (!client) {
    client = createClient(url, anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
  }
  return client;
}

export function isSupabaseReady(): boolean {
  return getSupabase() !== null;
}
