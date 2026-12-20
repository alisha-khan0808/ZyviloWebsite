import type { Metadata } from "next";
import { FlaskConical } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/ui/section";
import { FinalCta } from "@/components/marketing/home/sections";
import { ShowcaseCard } from "@/components/work/evidence";
import { showcases } from "@/lib/content/showcases";

export const metadata: Metadata = {
  title: "Our Work — Showcase Builds",
  description:
    "See complete AI automation systems built by Zyvilo: a two-wheeler showroom task bot, healthcare operations automation, a gym operations system, a real estate and interiors customer journey platform, and more.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Proof of work"
        title="Complete systems, not slideware"
        intro="Each showcase is a working Zyvilo build. Open one to see the real conversation flow, the automation log, the staff dashboard, the customer journey and the agent architecture behind it."
        crumbs={[{ label: "Our work", href: "/work" }]}
      >
        <p className="mt-6 flex max-w-2xl items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-900">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          These are demo builds run on synthetic data to show what we build. Names, numbers and conversations are samples, not client results.
        </p>
      </PageHero>
      <Section className="!pt-4">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {showcases.map((s) => (
            <li key={s.slug}>
              <ShowcaseCard s={s} />
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta heading="Want one of these for your business?" intro="Tell us how you work today and we'll adapt the closest build to your tools and team." cta={{ label: "Build This for My Business", href: "/request-automation" }} />
    </>
  );
}
