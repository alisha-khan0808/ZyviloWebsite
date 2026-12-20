"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { isSupabaseConfigured, SITE_URL } from "@/lib/config";
import { createUserClient } from "@/lib/supabase/server";
import { local } from "@/lib/data";
import { clientIp, rateLimit } from "@/lib/security/rate-limit";
import { audit } from "@/lib/admin/audit";
import type { Profile } from "@/types";
import { ensureBootstrapOwner, LOCAL_SESSION_COOKIE, signSession, verifyPassword } from "./local-auth";

const schema = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1).max(200) });

export async function loginAction(_: unknown, form: FormData): Promise<{ error?: string }> {
  const ip = clientIp(await headers());
  if (!rateLimit(`login:${ip}`, 10, 15 * 60_000).ok) return { error: "Too many attempts. Try again in a few minutes." };
  const parsed = schema.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!parsed.success) return { error: "Enter your email and password." };
  const { email, password } = parsed.data;
  const generic = "Email or password is incorrect, or the account is not active.";

  if (isSupabaseConfigured()) {
    const supabase = await createUserClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) return { error: generic };
    const { data: profile } = await supabase.from("profiles").select("active").eq("id", data.user.id).maybeSingle();
    if (!profile?.active) {
      await supabase.auth.signOut();
      return { error: generic };
    }
    await audit(data.user.id, "auth.login", "profile", data.user.id);
  } else {
    let profile: Profile | null;
    try {
      await ensureBootstrapOwner();
      profile = await local().first<Profile>("profiles", { email });
    } catch (err) {
      console.error("[login]", (err as Error).message);
      return { error: "Sign-in is unavailable: the database is not configured yet." };
    }
    if (!profile?.active || !profile.password_hash || !verifyPassword(password, profile.password_hash)) return { error: generic };
    (await cookies()).set(LOCAL_SESSION_COOKIE, signSession(profile.id), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    await audit(profile.id, "auth.login", "profile", profile.id);
  }
  redirect("/admin");
}

export async function logoutAction() {
  if (isSupabaseConfigured()) await (await createUserClient()).auth.signOut();
  (await cookies()).delete(LOCAL_SESSION_COOKIE);
  redirect("/admin/login");
}

/** Sends a Supabase password-reset email. Always reports success so emails can't be probed. */
export async function requestPasswordResetAction(_: unknown, form: FormData): Promise<{ sent?: boolean; error?: string }> {
  if (!isSupabaseConfigured()) return { error: "Password reset is only available when Supabase is configured." };
  const ip = clientIp(await headers());
  if (!rateLimit(`reset:${ip}`, 5, 15 * 60_000).ok) return { error: "Too many requests. Try again in a few minutes." };
  const email = z.string().trim().toLowerCase().email().safeParse(form.get("email"));
  if (!email.success) return { error: "Enter a valid email address." };
  const supabase = await createUserClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email.data, { redirectTo: `${SITE_URL}/admin/set-password` });
  if (error) console.error("[reset]", error.message); // not shown to the visitor
  return { sent: true };
}
