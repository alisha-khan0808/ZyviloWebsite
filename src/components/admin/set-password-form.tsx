"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createBrowserSupabase } from "@/lib/supabase/browser";

const MIN_LENGTH = 10;

/**
 * Handles both link styles Supabase sends:
 *  - invitations: tokens in the URL fragment (#access_token=…&refresh_token=…)
 *  - password resets started from this site: a one-time ?code= (PKCE)
 * then lets the user choose a password.
 */
export function SetPasswordForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"checking" | "ready" | "invalid">("checking");
  const [email, setEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const supabase = createBrowserSupabase();
    (async () => {
      const hash = new URLSearchParams(window.location.hash.slice(1));
      const code = new URLSearchParams(window.location.search).get("code");
      if (hash.get("error_description")) {
        setError(hash.get("error_description"));
        setStatus("invalid");
        return;
      }
      const access_token = hash.get("access_token");
      const refresh_token = hash.get("refresh_token");
      if (access_token && refresh_token) {
        const { error: e } = await supabase.auth.setSession({ access_token, refresh_token });
        if (e) setError(e.message);
      } else if (code) {
        const { error: e } = await supabase.auth.exchangeCodeForSession(code);
        if (e) setError("This link has expired or was opened in a different browser. Request a new one.");
      }
      // Remove tokens from the address bar.
      window.history.replaceState(null, "", window.location.pathname);
      const { data } = await supabase.auth.getUser();
      setEmail(data.user?.email ?? null);
      setStatus(data.user ? "ready" : "invalid");
    })();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") ?? "");
    if (password.length < MIN_LENGTH) return setError(`Use at least ${MIN_LENGTH} characters.`);
    if (password !== form.get("confirm")) return setError("The two passwords don't match.");
    setSaving(true);
    setError(null);
    const { error: err } = await createBrowserSupabase().auth.updateUser({ password });
    if (err) {
      setSaving(false);
      return setError(err.message);
    }
    router.replace("/admin");
    router.refresh();
  }

  if (status === "checking") {
    return (
      <p className="mt-4 flex items-center gap-2 text-sm text-muted">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Checking your link…
      </p>
    );
  }
  if (status === "invalid") {
    return (
      <div className="mt-3 space-y-3 text-sm">
        <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-red-700">
          {error ?? "This link is invalid or has expired."}
        </p>
        <a href="/admin/forgot-password" className="btn-secondary w-full">Request a new link</a>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="mt-4 space-y-4">
      {email && <p className="text-sm text-muted">For {email}</p>}
      <div>
        <label htmlFor="password" className="label">New password</label>
        <input id="password" name="password" type="password" autoComplete="new-password" minLength={MIN_LENGTH} required className="input" />
        <p className="mt-1 text-xs text-muted">At least {MIN_LENGTH} characters.</p>
      </div>
      <div>
        <label htmlFor="confirm" className="label">Confirm password</label>
        <input id="confirm" name="confirm" type="password" autoComplete="new-password" required className="input" />
      </div>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <button className="btn-primary w-full" disabled={saving}>
        {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} Save password and sign in
      </button>
    </form>
  );
}
