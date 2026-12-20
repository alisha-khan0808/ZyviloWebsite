import Image from "next/image";
import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/config";
import { SetPasswordForm } from "@/components/admin/set-password-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Set your password" };

/** Landing page for Supabase invitation and password-reset links. */
export default function SetPasswordPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-aurora px-4">
      <div className="w-full max-w-sm">
        <Image src="/brand/zyvilo-logo.png" alt="Zyvilo" width={1205} height={311} className="mx-auto h-12 w-auto" priority />
        <div className="card mt-8 p-7">
          <h1 className="text-xl font-bold">Set your password</h1>
          {isSupabaseConfigured() ? (
            <SetPasswordForm />
          ) : (
            <p className="mt-2 text-sm text-muted">Not available in local mode — passwords come from .env.local.</p>
          )}
        </div>
        <p className="mt-4 text-center text-sm">
          <Link href="/admin/login" className="text-purple hover:underline">Back to sign in</Link>
        </p>
      </div>
    </main>
  );
}
