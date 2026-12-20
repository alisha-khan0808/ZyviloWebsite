import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, CheckCheck, FlaskConical, Network, ShieldCheck, Terminal, UserCheck } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import type { Showcase } from "@/lib/content/showcases";

/** Shown on every evidence panel so sample data is never mistaken for client results. */
export function DemoBadge({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200", className)}>
      <FlaskConical className="h-3 w-3" aria-hidden /> Demo build · sample data
    </span>
  );
}

export function EvidencePanel({
  title,
  label,
  children,
  className,
  dark,
}: {
  title: string;
  label: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <figure className={clsx("m-0 flex flex-col overflow-hidden rounded-3xl border shadow-card", dark ? "border-navy bg-navy" : "border-line bg-white", className)}>
      <figcaption className={clsx("flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5", dark ? "border-white/10" : "border-line")}>
        <span>
          <span className={clsx("block text-[11px] font-semibold uppercase tracking-wider", dark ? "text-lilac" : "text-purple")}>{label}</span>
          <span className={clsx("block text-sm font-semibold", dark ? "text-white" : "text-navy")}>{title}</span>
        </span>
        <DemoBadge />
      </figcaption>
      <div className="flex-1">{children}</div>
    </figure>
  );
}

export function ChatTranscript({ chat }: { chat: Showcase["chat"] }) {
  return (
    <EvidencePanel label={`Conversation · ${chat.channel}`} title={chat.title}>
      <div className="bg-[#EFE7DD] bg-[radial-gradient(rgba(0,0,0,0.035)_1px,transparent_1px)] [background-size:14px_14px]">
        <div className="flex items-center gap-3 bg-[#075E54] px-4 py-2.5 text-white">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-xs font-bold">Z</span>
          <span>
            <span className="block text-sm font-semibold">{chat.contact}</span>
            <span className="block text-[11px] text-white/70">automated assistant · replies instantly</span>
          </span>
        </div>
        <ol className="space-y-2 p-3 sm:p-4" aria-label="Conversation transcript">
          {chat.messages.map((m, i) => {
            if (m.from === "system") {
              return (
                <li key={i} className="mx-auto w-fit max-w-[95%] rounded-lg bg-[#FFF5C4] px-3 py-1.5 text-center text-[11px] font-medium text-[#5b4a00] shadow-sm">
                  {m.text}
                </li>
              );
            }
            const mine = m.from === "customer";
            return (
              <li key={i} className={clsx("flex", mine ? "justify-end" : "justify-start")}>
                <div className={clsx("max-w-[85%] rounded-xl px-3 py-2 text-[13px] leading-snug shadow-sm", mine ? "rounded-tr-sm bg-[#D9FDD3]" : "rounded-tl-sm bg-white")}>
                  {m.from === "staff" && <span className="mb-0.5 block text-[11px] font-semibold text-emerald-700">Staff member</span>}
                  <span className="sr-only">{mine ? "Customer: " : m.from === "staff" ? "Staff: " : "Assistant: "}</span>
                  {m.text}
                  {m.chips && (
                    <span className="mt-2 flex flex-wrap gap-1.5">
                      {m.chips.map((c) => (
                        <span key={c} className="rounded-full border border-[#25D366]/40 bg-[#F0FFF4] px-2 py-0.5 text-[11px] font-medium text-[#075E54]">
                          {c}
                        </span>
                      ))}
                    </span>
                  )}
                  <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-navy/45">
                    {m.time}
                    {mine && <CheckCheck className="h-3 w-3 text-sky-500" aria-hidden />}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </EvidencePanel>
  );
}

const STATUS_DOT = { ok: "bg-emerald-400", wait: "bg-amber-300", human: "bg-lilac" } as const;

export function AutomationLog({ log }: { log: Showcase["log"] }) {
  return (
    <EvidencePanel label="Automation log" title="What the agents did, step by step" dark>
      <div className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed sm:p-5">
        <ol className="min-w-[520px] space-y-1.5" aria-label="Automation log entries">
          {log.map((l, i) => (
            <li key={i} className="flex gap-3 text-white/85">
              <span className="shrink-0 text-white/40">{l.time}</span>
              <span className={clsx("mt-1.5 h-2 w-2 shrink-0 rounded-full", STATUS_DOT[l.status ?? "ok"])} aria-hidden />
              <span className="w-32 shrink-0 font-semibold text-lilac">{l.actor}</span>
              <span>{l.event}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/50">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden /> automated</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-300" aria-hidden /> scheduled</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-lilac" aria-hidden /> handed to a person</span>
        </p>
      </div>
    </EvidencePanel>
  );
}

export function DemoDashboard({ dashboard }: { dashboard: Showcase["dashboard"] }) {
  const max = Math.max(...dashboard.chart.bars.map((b) => b.value), 1);
  return (
    <EvidencePanel label="Staff dashboard" title={dashboard.title}>
      <div className="space-y-5 bg-[#F8F6FC] p-4 sm:p-5">
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {dashboard.kpis.map((k) => (
            <div key={k.label} className="rounded-2xl border border-line bg-white p-3.5">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">{k.label}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-navy">{k.value}</dd>
              <dd className="text-[11px] text-muted">{k.note}</dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="rounded-2xl border border-line bg-white p-4">
            <p className="text-sm font-semibold">{dashboard.chart.title}</p>
            <ul className="mt-3 space-y-2.5">
              {dashboard.chart.bars.map((b) => (
                <li key={b.label}>
                  <div className="flex justify-between text-xs">
                    <span className="text-navy/80">{b.label}</span>
                    <span className="font-semibold tabular-nums">{b.value}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-lavender" aria-hidden>
                    <div className="h-2 rounded-full bg-gradient-to-r from-purple to-lilac" style={{ width: `${(b.value / max) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <p className="border-b border-line px-4 py-3 text-sm font-semibold">{dashboard.table.title}</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-xs">
                <thead className="bg-bg text-[10px] uppercase tracking-wider text-muted">
                  <tr>
                    {dashboard.table.columns.map((c) => (
                      <th key={c} scope="col" className="px-3 py-2 font-semibold">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {dashboard.table.rows.map((r, i) => (
                    <tr key={i}>
                      {r.map((cell, j) => (
                        <td key={j} className={clsx("px-3 py-2.5", j === r.length - 1 ? "font-semibold" : "text-navy/80")}>
                          {j === r.length - 1 ? <StatusPill text={cell} /> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </EvidencePanel>
  );
}

function StatusPill({ text }: { text: string }) {
  const t = text.toLowerCase();
  const tone = /flag|overdue|urgent/.test(t)
    ? "bg-red-50 text-red-700"
    : /pending|manager|awaiting|call back|open|reminder|in progress|ready/.test(t)
      ? "bg-amber-50 text-amber-800"
      : "bg-emerald-50 text-emerald-700";
  return <span className={clsx("inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold", tone)}>{text}</span>;
}

export function JourneyTimeline({ journey }: { journey: Showcase["journey"] }) {
  return (
    <EvidencePanel label="Customer journey" title="One customer, start to finish">
      <ol className="relative space-y-5 p-5 pl-9 sm:p-6 sm:pl-10">
        <span className="absolute bottom-8 left-[1.45rem] top-8 w-0.5 bg-gradient-to-b from-purple to-lilac sm:left-[1.7rem]" aria-hidden />
        {journey.map((j, i) => (
          <li key={j.stage} className="relative">
            <span className="absolute -left-[1.45rem] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-purple text-[10px] font-bold text-white ring-4 ring-white sm:-left-[1.55rem]">
              {i + 1}
            </span>
            <p className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-semibold text-navy">{j.stage}</span>
              <span className="text-xs text-muted">{j.when}</span>
            </p>
            <p className="text-sm text-muted">{j.detail}</p>
          </li>
        ))}
      </ol>
    </EvidencePanel>
  );
}

export function Architecture({ architecture }: { architecture: Showcase["architecture"] }) {
  return (
    <EvidencePanel label="Agent architecture" title="Who does what">
      <div className="flex flex-col items-center gap-3 p-5 sm:p-6">
        <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-br from-purple to-lilac px-4 py-2.5 text-sm font-semibold text-white shadow-glow">
          <Network className="h-4 w-4" aria-hidden /> {architecture.supervisor}
        </div>
        <span className="h-4 w-0.5 bg-lilac" aria-hidden />
        <ul className="grid w-full gap-2.5 sm:grid-cols-2">
          {architecture.specialists.map((s) => (
            <li key={s.name} className="rounded-2xl border border-dashed border-lilac bg-lavender/50 p-3">
              <span className="block text-sm font-semibold text-navy">{s.name}</span>
              <span className="block text-xs text-muted">{s.job}</span>
            </li>
          ))}
        </ul>
        <span className="h-4 w-0.5 bg-lilac" aria-hidden />
        <div className="flex w-full items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
          <UserCheck className="h-4 w-4 shrink-0" aria-hidden /> {architecture.human}
        </div>
      </div>
    </EvidencePanel>
  );
}

export function ShowcaseCard({ s }: { s: Showcase }) {
  return (
    <Link href={`/work/${s.slug}`} className="card group relative flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-lilac">
      {/* Mini evidence preview: first lines of the automation log */}
      <div className="relative bg-navy p-4 font-mono text-[11px] leading-relaxed text-white/80" aria-hidden>
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-lilac">
            <Terminal className="h-3.5 w-3.5" /> automation log
          </span>
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </span>
        </div>
        {s.log.slice(0, 3).map((l, i) => (
          <p key={i} className="truncate">
            <span className="text-white/40">{l.time}</span> <span className="text-lilac">{l.actor}</span> {l.event}
          </p>
        ))}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-purple to-lilac text-white">
            <Icon name={s.icon} className="h-5 w-5" />
          </span>
          <DemoBadge />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-purple">{s.industry}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug">{s.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{s.tagline}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {[`${s.modules.length} modules`, `${s.architecture.specialists.length} agents`, ...s.channels.slice(0, 2)].map((t) => (
            <li key={t} className="rounded-full bg-lavender px-2.5 py-1 text-[11px] font-medium text-navy/80">{t}</li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-purple">
          See the build & evidence <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function ApprovalsList({ approvals }: { approvals: string[] }) {
  return (
    <ul className="space-y-2">
      {approvals.map((a) => (
        <li key={a} className="flex gap-2.5 text-sm text-navy">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> {a}
        </li>
      ))}
    </ul>
  );
}
