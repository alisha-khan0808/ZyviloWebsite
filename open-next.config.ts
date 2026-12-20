import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Public pages render per request (see src/app/(marketing)/layout.tsx), so no R2 page cache is needed.
export default defineCloudflareConfig();
