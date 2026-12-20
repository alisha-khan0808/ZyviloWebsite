// Production build for Cloudflare that never bakes secrets into the Worker bundle.
//
// OpenNext copies every value from .env* files into the uploaded server code. .env.local holds
// secrets (Supabase secret key, database password, local admin password), so this script hides
// it during the build and passes only the PUBLIC values through. Runtime secrets are set
// separately with `npx wrangler secret put` (encrypted by Cloudflare).
import { existsSync, readFileSync, renameSync } from "node:fs";
import { spawnSync } from "node:child_process";

const PUBLIC_KEYS = ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "NEXT_PUBLIC_TURNSTILE_SITE_KEY", "NEXT_PUBLIC_ANALYTICS_ENABLED"];
const ENV_FILES = [".env", ".env.local", ".env.production", ".env.production.local"];

function parse(file) {
  const out = {};
  if (!existsSync(file)) return out;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) out[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

const local = { ...parse(".env"), ...parse(".env.local") };
const env = { ...process.env };
for (const k of PUBLIC_KEYS) if (!env[k] && local[k]) env[k] = local[k];
// Production address: PRODUCTION_SITE_URL in .env.local, or NEXT_PUBLIC_SITE_URL set in the shell/CI.
env.NEXT_PUBLIC_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || local.PRODUCTION_SITE_URL;
if (!env.NEXT_PUBLIC_SITE_URL || env.NEXT_PUBLIC_SITE_URL.includes("localhost")) {
  console.error("Set PRODUCTION_SITE_URL in .env.local (e.g. https://zyvilo-website.zyvilo.workers.dev).");
  process.exit(1);
}

const hidden = [];
try {
  for (const f of ENV_FILES) {
    if (existsSync(f)) {
      renameSync(f, `${f}.cf-build-hidden`);
      hidden.push(f);
    }
  }
  const res = spawnSync("npx", ["opennextjs-cloudflare", "build"], { stdio: "inherit", env, shell: process.platform === "win32" });
  process.exitCode = res.status ?? 1;
} finally {
  for (const f of hidden) renameSync(`${f}.cf-build-hidden`, f);
}
