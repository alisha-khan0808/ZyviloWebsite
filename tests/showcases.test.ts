import { describe, expect, it } from "vitest";
import { showcases } from "@/lib/content/showcases";
import { seedServices } from "@/lib/content/seed";
import { ICON_NAMES } from "@/components/ui/icon";

describe("proof-of-work showcases", () => {
  it("have unique, URL-safe slugs", () => {
    const slugs = showcases.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it("link their CTA to a real service and use registered icons", () => {
    const services = new Set(seedServices.map((s) => s.slug));
    for (const s of showcases) {
      expect(services.has(s.solutionSlug), s.slug).toBe(true);
      expect(ICON_NAMES, s.slug).toContain(s.icon);
    }
  });

  it("include every evidence panel and at least one human approval", () => {
    for (const s of showcases) {
      expect(s.chat.messages.length, s.slug).toBeGreaterThan(2);
      expect(s.log.length, s.slug).toBeGreaterThan(2);
      expect(s.dashboard.kpis.length, s.slug).toBeGreaterThan(0);
      expect(s.journey.length, s.slug).toBeGreaterThan(2);
      expect(s.approvals.length, s.slug).toBeGreaterThan(0);
      expect(s.workflow.length, s.slug).toBeGreaterThanOrEqual(2);
    }
  });
});
