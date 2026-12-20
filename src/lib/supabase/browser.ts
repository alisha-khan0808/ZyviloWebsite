"use client";

import { createBrowserClient } from "@supabase/ssr";

/** Browser client (publishable key only). Used for the set-password flow; RLS still applies. */
export function createBrowserSupabase() {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
}
