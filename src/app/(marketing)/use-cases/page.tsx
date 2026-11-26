import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/ui/section";
import { FinalCta, UseCaseGrid } from "@/components/marketing/home/sections";
import { listUseCases } from "@/lib/content/repo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "AI Automation Use Cases",
  description: "Practical jobs Zyvilo's AI agents handle: after-hours enquiries, lead qualification, bookings and reminders, support triage, document intake and quote-to-booking.",
  alternates: { canonical: "/use-cases" },
};

export default async function UseCasesPage() {
  const useCases = await listUseCases();
  return (
    <>
      <PageHero
        eyebrow="Use cases"
        title="What could run on its own in your business?"
        intro="Each use case shows the problem, how the automation works step by step, and where your team stays in control."
        crumbs={[{ label: "Use cases", href: "/use-cases" }]}
      />
      <Section className="!pt-4">
        <UseCaseGrid useCases={useCases} />
      </Section>
      <FinalCta heading="Have a different process in mind?" intro="Tell us how it works today and we'll map what can be automated." cta={{ label: "Tell Us What You Need", href: "/request-automation" }} />
    </>
  );
}
