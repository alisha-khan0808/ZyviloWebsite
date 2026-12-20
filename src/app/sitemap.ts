import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { listIndustries, listServices, listUseCases } from "@/lib/content/repo";
import { showcases } from "@/lib/content/showcases";


export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, industries, useCases] = await Promise.all([listServices(), listIndustries(), listUseCases()]);
  const staticRoutes = ["", "/solutions", "/industries", "/use-cases", "/work", "/how-it-works", "/about", "/contact", "/request-automation", "/privacy", "/terms"];
  return [
    ...staticRoutes.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${SITE_URL}/solutions/${s.slug}`, lastModified: s.updated_at, priority: 0.8 })),
    ...showcases.map((s) => ({ url: `${SITE_URL}/work/${s.slug}`, priority: 0.8 })),
    ...useCases.map((u) => ({ url: `${SITE_URL}/use-cases/${u.slug}`, lastModified: u.updated_at, priority: 0.8 })),
    ...industries.map((i) => ({ url: `${SITE_URL}/industries/${i.slug}`, lastModified: i.updated_at, priority: 0.8 })),
  ];
}
