import "server-only";
import { isSupabaseConfigured } from "@/lib/config";
import { createAnonClient, createServiceClient, createUserClient } from "@/lib/supabase/server";
import { localStore } from "./local-store";
import { supabaseStore } from "./supabase-store";
import type { Store } from "./store";

/** True when running inside Cloudflare Workers (no persistent filesystem). */
const onWorkers = typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";

/**
 * The local JSON store writes to disk, which doesn't persist on Cloudflare Workers.
 * Fail loudly there instead of silently losing leads or CMS edits.
 */
export function local(): Store {
  if (onWorkers) {
    throw new Error("Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.");
  }
  return localStore;
}

/** Public, RLS-restricted reads (published content only). */
export function publicStore(): Store {
  return isSupabaseConfigured() ? supabaseStore(createAnonClient()) : local();
}

/** Acts as the signed-in admin; database RLS enforces their role in Supabase mode. */
export async function userStore(): Promise<Store> {
  return isSupabaseConfigured() ? supabaseStore(await createUserClient()) : local();
}

/** Privileged server-side access (lead intake, notification worker). Never expose to the browser. */
export function serviceStore(): Store {
  return isSupabaseConfigured() ? supabaseStore(createServiceClient()) : local();
}

export type { Store } from "./store";
