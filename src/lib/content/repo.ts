import "server-only";
import { cache } from "react";
import { draftMode } from "next/headers";
import { publicStore, userStore } from "@/lib/data";
import type { Store } from "@/lib/data";
import type { Query, TableName } from "@/lib/data/store";
import type { UseCase, CaseStudy, Faq, HomeContent, Industry, PageRow, Service, SiteSettings, SiteSettingRow, Testimonial } from "@/types";
import { buildSeedRows } from "@/lib/data/seed-rows";
import { seedHome, seedSiteSettings } from "./seed";

/** Draft mode is enabled only through /api/preview after an admin permission check. */
const isPreview = cache(async () => {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
});

async function store(): Promise<Store> {
  return (await isPreview()) ? userStore() : publicStore();
}

async function safe<T>(fn: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    console.error("[content] read failed, using seed fallback:", (err as Error).message);
    return fallback();
  }
}

const seedRows = <T>(table: TableName) => (buildSeedRows()[table] ?? []) as unknown as T[];

/** Reads a CMS collection: published rows for visitors, everything (incl. drafts) in preview. */
async function readCollection<T extends { published: boolean }>(table: TableName, q: Query, fallback: () => T[]): Promise<T[]> {
  const preview = await isPreview();
  const rows = await safe(async () => (await store()).list<T>(table, q), fallback);
  return preview ? rows : rows.filter((r) => r.published);
}

const bySortOrder: Query = { order: { column: "sort_order" } };

export const getHome = cache(async (): Promise<HomeContent> => {
  const preview = await isPreview();
  // Anonymous readers may only select published columns (see migration column grants).
  const cols = preview ? "*" : "id,slug,published_json,seo_json,published_at,updated_at";
  const page = await safe(async () => (await store()).first<PageRow>("pages", { slug: "home" }, cols), () => null);
  const content = page ? (preview ? page.draft_json : page.published_json) : seedHome;
  return { ...content, sections: withNewSections(content.sections) };
});

/** Inserts sections added to the seed after this content was saved, right after their seed predecessor. */
function withNewSections(sections: HomeContent["sections"]) {
  const out = [...sections];
  seedHome.sections.forEach((s, i) => {
    if (out.some((x) => x.id === s.id)) return;
    const prev = seedHome.sections[i - 1]?.id;
    const at = prev ? out.findIndex((x) => x.id === prev) + 1 : 0;
    out.splice(at, 0, s);
  });
  return out;
}

export const getSettings = cache(async (): Promise<SiteSettings> => {
  const row = await safe(async () => (await publicStore()).first<SiteSettingRow>("site_settings", { key: "site" }), () => null);
  return { ...seedSiteSettings, ...((row?.value_json as Partial<SiteSettings>) ?? {}) };
});

export const listUseCases = cache(() => readCollection<UseCase>("use_cases", bySortOrder, () => seedRows("use_cases")));
export const getUseCase = cache(async (slug: string) => (await listUseCases()).find((u) => u.slug === slug) ?? null);

export const listServices = cache(() => readCollection<Service>("services", bySortOrder, () => seedRows("services")));
export const getService = cache(async (slug: string) => (await listServices()).find((s) => s.slug === slug) ?? null);

export const listIndustries = cache(() => readCollection<Industry>("industries", bySortOrder, () => seedRows("industries")));
export const getIndustry = cache(async (slug: string) => (await listIndustries()).find((s) => s.slug === slug) ?? null);

export const listFaqs = cache((scope: string) =>
  readCollection<Faq>("faqs", { eq: { scope }, ...bySortOrder }, () => seedRows<Faq>("faqs").filter((f) => f.scope === scope)),
);

export const listTestimonials = cache(() => readCollection<Testimonial>("testimonials", bySortOrder, () => []));
export const listCaseStudies = cache(() => readCollection<CaseStudy>("case_studies", bySortOrder, () => []));
