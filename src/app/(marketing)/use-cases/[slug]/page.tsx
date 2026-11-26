import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CheckCircle2, Lightbulb, Users, X } from "lucide-react";
import { BreadcrumbJsonLd, PageHero } from "@/components/marketing/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { Icon } from "@/components/ui/icon";
import { FinalCta, UseCaseGrid } from "@/components/marketing/home/sections";
import { WorkflowDiagram } from "@/components/workflows/workflow-diagram";
import { getUseCase, listIndustries, listServices, listUseCases } from "@/lib/content/repo";
import { SITE_URL } from "@/lib/config";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await listUseCases()).map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const u = await getUseCase(params.slug);
  if (!u) return {};
  return {
    title: u.seo_json.title || u.title,
    description: u.seo_json.description || u.summary,
    alternates: { canonical: `/use-cases/${u.slug}` },
  };
}

export default async function UseCasePage({ params }: { params: { slug: string } }) {
  const u = await getUseCase(params.slug);
  if (!u) notFound();
  const [services, industries, all] = await Promise.all([listServices(), listIndustries(), listUseCases()]);
  const solutions = u.solution_slugs.map((s) => services.find((x) => x.slug === s)).filter((x) => !!x);
  const inds = u.industry_slugs.map((s) => industries.find((x) => x.slug === s)).filter((x) => !!x);
  const others = all.filter((x) => x.slug !== u.slug).slice(0, 3);
  const cta = `/request-automation${solutions[0] ? `?solution=${solutions[0].slug}` : ""}`;

  return (
    <>
      <PageHero eyebrow="Use case" title={u.title} intro={u.summary} crumbs={[{ label: "Use cases", href: "/use-cases" }, { label: u.title, href: `/use-cases/${u.slug}` }]}>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-sm text-navy">
          <Users className="h-4 w-4 text-purple" aria-hidden /> Good fit for: {u.audience}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={cta} className="btn-primary">
            Build This for My Business <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a href="#how-it-works" className="btn-secondary">See how it works</a>
        </div>
      </PageHero>

      <Section className="!pt-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-7">
            <p className="eyebrow">The problem</p>
            <p className="mt-3 text-lg leading-relaxed text-navy">{u.problem}</p>
          </div>
          <div className="card p-7">
            <p className="eyebrow">How Zyvilo solves it</p>
            <p className="mt-3 leading-relaxed text-muted">{u.approach}</p>
          </div>
        </div>
      </Section>

      <Section id="how-it-works" tone="lavender">
        <SectionHeader eyebrow="Step by step" heading="How the automation works" intro="Press play to watch each step, or select any step to read what happens." align="left" />
        <div className="card p-5 sm:p-8">
          <WorkflowDiagram steps={u.workflow_json} title={`${u.title} workflow`} scenario={`use-case-${u.slug}`} autoplay />
          <p className="mt-4 text-xs text-muted">Illustrative example — we tailor every workflow to your tools, rules and approvals.</p>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Before & after" heading="What changes day to day" align="left" />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-bg p-7">
            <h3 className="text-lg font-bold text-navy/70">Today</h3>
            <ul className="mt-4 space-y-3">
              {u.before.map((b) => (
                <li key={b} className="flex gap-3 text-muted">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden /> {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-7">
            <h3 className="text-lg font-bold">With Zyvilo</h3>
            <ul className="mt-4 space-y-3">
              {u.after.map((a) => (
                <li key={a} className="flex gap-3 text-navy">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-purple" aria-hidden /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <div className="card p-7">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Lightbulb className="h-5 w-5 text-purple" aria-hidden /> Example
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{u.example}</p>
          </div>
          <div className="card p-7">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <CheckCircle2 className="h-5 w-5 text-purple" aria-hidden /> Key benefits
            </h3>
            <ul className="mt-3 space-y-2 text-navy">
              {u.benefits.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {(solutions.length > 0 || inds.length > 0) && (
        <Section tone="lavender" className="!py-16">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            {solutions.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold">Solutions behind this</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {solutions.map((s) => (
                    <Link key={s.slug} href={`/solutions/${s.slug}`} className="card group flex gap-4 p-5 transition hover:border-lilac">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple to-lilac text-white">
                        <Icon name={s.icon} className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-bold group-hover:text-purple">{s.name}</span>
                        <span className="block text-sm text-muted">{s.tagline}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {inds.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold">Popular in</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {inds.map((i) => (
                    <li key={i.slug}>
                      <Link href={`/industries/${i.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium hover:border-purple hover:text-purple">
                        <Icon name={i.icon} className="h-4 w-4" /> {i.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {others.length > 0 && (
        <Section>
          <SectionHeader eyebrow="More use cases" heading="Other things you could automate" />
          <UseCaseGrid useCases={others} />
        </Section>
      )}

      <FinalCta heading="Want this running in your business?" intro="Tell us how your process works today and we'll map the right setup." cta={{ label: "Build This for My Business", href: cta }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Use cases", url: `${SITE_URL}/use-cases` },
          { name: u.title, url: `${SITE_URL}/use-cases/${u.slug}` },
        ]}
      />
    </>
  );
}
