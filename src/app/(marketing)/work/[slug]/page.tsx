import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Layers, Plug, Radio } from "lucide-react";
import { BreadcrumbJsonLd, PageHero } from "@/components/marketing/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { FinalCta } from "@/components/marketing/home/sections";
import { WorkflowDiagram } from "@/components/workflows/workflow-diagram";
import {
  ApprovalsList,
  Architecture,
  AutomationLog,
  ChatTranscript,
  DemoBadge,
  DemoDashboard,
  JourneyTimeline,
  ShowcaseCard,
} from "@/components/work/evidence";
import { getShowcase, showcases } from "@/lib/content/showcases";
import { SITE_URL } from "@/lib/config";

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const s = getShowcase(slug);
  if (!s) return {};
  return { title: `${s.title} — Showcase Build`, description: s.summary, alternates: { canonical: `/work/${s.slug}` } };
}

export default async function ShowcasePage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const s = getShowcase(slug);
  if (!s) notFound();
  const others = showcases.filter((x) => x.slug !== s.slug).slice(0, 3);
  const cta = `/request-automation?solution=${s.solutionSlug}`;

  return (
    <>
      <PageHero eyebrow={`Showcase build · ${s.industry}`} title={s.title} intro={s.summary} crumbs={[{ label: "Our work", href: "/work" }, { label: s.title, href: `/work/${s.slug}` }]}>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <DemoBadge />
          {s.channels.map((c) => (
            <span key={c} className="inline-flex items-center gap-1 rounded-full border border-line bg-white/70 px-2.5 py-1 text-xs text-navy">
              <Radio className="h-3 w-3 text-purple" aria-hidden /> {c}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={cta} className="btn-primary">
            Build This for My Business <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a href="#evidence" className="btn-secondary">Jump to the evidence</a>
        </div>
      </PageHero>

      <Section className="!pt-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="card p-7">
            <p className="eyebrow">The problem</p>
            <p className="mt-3 text-lg leading-relaxed text-navy">{s.challenge}</p>
          </div>
          <div className="card p-7">
            <p className="eyebrow">What we built</p>
            <p className="mt-3 leading-relaxed text-muted">{s.solution}</p>
          </div>
        </div>
      </Section>

      <Section tone="lavender">
        <SectionHeader eyebrow="Modules" heading="What the system does" align="left" />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.modules.map((m) => (
            <li key={m.title} className="card p-5">
              <Layers className="h-5 w-5 text-purple" aria-hidden />
              <h3 className="mt-3 font-bold">{m.title}</h3>
              <p className="mt-1 text-sm text-muted">{m.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="evidence">
        <SectionHeader
          eyebrow="Evidence"
          heading="See the build working"
          intro="Captured from the demo environment. Every panel uses synthetic sample data."
          align="left"
        />
        <div className="card mb-6 p-5 sm:p-8">
          <p className="mb-5 text-sm font-semibold">The workflow — press play</p>
          <WorkflowDiagram steps={s.workflow} title={`${s.title} workflow`} scenario={`work-${s.slug}`} autoplay />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <ChatTranscript chat={s.chat} />
          <div className="flex flex-col gap-6">
            <AutomationLog log={s.log} />
            <Architecture architecture={s.architecture} />
          </div>
        </div>
        <div className="mt-6">
          <DemoDashboard dashboard={s.dashboard} />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <JourneyTimeline journey={s.journey} />
          <div className="flex flex-col gap-6">
            <div className="card p-6">
              <h3 className="flex items-center gap-2 font-bold">
                <Plug className="h-5 w-5 text-purple" aria-hidden /> Built with
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.stack.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-bg px-3 py-1.5 text-sm">{t}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted">Your version connects to the tools you already use.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">Where people stay in control</h3>
              <div className="mt-3">
                <ApprovalsList approvals={s.approvals} />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="lavender">
        <SectionHeader eyebrow="More builds" heading="Other systems we've built" />
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <ShowcaseCard s={o} />
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta heading={`Want a ${s.industry.toLowerCase()} system like this?`} intro="We adapt this build to your process, tools and approvals." cta={{ label: "Build This for My Business", href: cta }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Our work", url: `${SITE_URL}/work` },
          { name: s.title, url: `${SITE_URL}/work/${s.slug}` },
        ]}
      />
    </>
  );
}
