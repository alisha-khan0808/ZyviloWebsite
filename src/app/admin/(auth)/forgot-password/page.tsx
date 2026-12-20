import Image from "next/image";
import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/config";
import { ForgotPasswordForm } from "@/components/admin/forgot-password-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Reset password" };

export default function ForgotPasswordPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-aurora px-4">
      <div className="w-full max-w-sm">
        <Image src="/brand/zyvilo-logo.png" alt="Zyvilo" width={1205} height={311} className="mx-auto h-12 w-auto" priority />
        <div className="card mt-8 p-7">
          <h1 className="text-xl font-bold">Reset your password</h1>
          {isSupabaseConfigured() ? (
            <ForgotPasswordForm />
          ) : (
            <p className="mt-2 text-sm text-muted">Not available in local mode — change LOCAL_ADMIN_PASSWORD in .env.local.</p>
          )}
        </div>
        <p className="mt-4 text-center text-sm">
          <Link href="/admin/login" className="text-purple hover:underline">Back to sign in</Link>
        </p>
      </div>
    </main>
  );
}
