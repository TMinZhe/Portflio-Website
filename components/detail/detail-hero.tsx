import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Chips } from "./detail-body";

type Meta = { label: string; value: ReactNode };

type Props = {
  back: { href: string; label: string };
  eyebrow: string;
  title: string;
  /** Optional line between the title and the summary. */
  headline?: string;
  /** Optional supporting line under the headline. */
  subline?: string;
  summary: string;
  meta: Meta[];
  chips?: string[];
  /** A headline figure, e.g. an outcome. */
  figure?: { value: string; label: string };
  /** Up to three proof figures with one source note; replaces `figure`. */
  proof?: { stats: { value: string; label: string }[]; note: string };
  actions?: ReactNode;
  draft?: boolean;
  /** Work-in-progress badge, e.g. "In development · Applied AI R&D". */
  status?: string;
};

/** Opening of a project or experience page: identity left, facts right. */
export function DetailHero({ back, eyebrow, title, headline, subline, summary, meta, chips, figure, proof, actions, draft, status }: Props) {
  return (
    <header className="shell grid-12 gap-y-10 pt-[calc(var(--nav-h)+clamp(2rem,6vh,4.5rem))]">
      <div className="col-span-full lg:col-span-8">
        {draft && <DraftBanner />}
        <a
          href={back.href}
          className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] text-ink-2 transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} aria-hidden />
          {back.label}
        </a>
        <p className="t-meta mt-8">{eyebrow}</p>
        {status && (
          <p className="mt-4">
            <DevelopmentBadge>{status}</DevelopmentBadge>
          </p>
        )}
        <h1 className="t-h1 mt-4 max-w-[18ch]">{title}</h1>
        {headline && <p className="t-h3 mt-6 max-w-[30ch] text-ink">{headline}</p>}
        {subline && <p className="mt-3 max-w-[44ch] text-[clamp(1.0625rem,1rem+0.4vw,1.25rem)] leading-snug text-ink-2">{subline}</p>}
        <p className="t-lead mt-5 max-w-[56ch] text-ink">{summary}</p>
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>

      <aside aria-label="Key facts" className="col-span-full self-end lg:col-span-4 lg:col-start-9">
        {proof && (
          <div className="mb-6">
            <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-line">
              {proof.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end gap-1.5 lg:flex-row-reverse lg:items-baseline lg:justify-end lg:gap-4 lg:py-2.5">
                  <dt className="text-[0.8125rem] leading-snug text-ink lg:text-[0.9375rem]">{s.label}</dt>
                  <dd className="font-display text-[clamp(1.375rem,1rem+2vw,2.5rem)] leading-none tabular-nums tracking-[var(--track-display)] text-lime lg:w-[4.6em] lg:shrink-0">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.8125rem] text-ink-2">{proof.note}</p>
          </div>
        )}
        {!proof && figure && (
          <p className="mb-6 flex items-baseline gap-4">
            <span className="font-display text-[clamp(3.5rem,2.5rem+4vw,6rem)] leading-none tracking-[var(--track-display)] text-lime">
              {figure.value}
            </span>
            <span className="max-w-[16ch] text-[1rem] text-ink">{figure.label}</span>
          </p>
        )}
        <dl className="divide-y divide-line border-y border-line">
          {meta.map((m) => (
            <div key={m.label} className="grid grid-cols-[7rem_1fr] gap-4 py-3">
              <dt className="text-[0.875rem] text-ink-2">{m.label}</dt>
              <dd className="text-[0.9375rem]">{m.value}</dd>
            </div>
          ))}
        </dl>
        {chips && chips.length > 0 && (
          <div className="mt-5">
            <Chips items={chips} label="Technologies" />
          </div>
        )}
      </aside>
    </header>
  );
}

/** Marks active, unfinished work. Shared by the hero and the homepage cards. */
export function DevelopmentBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-[var(--r-pill)] border border-[var(--c-warn)]/50 px-3 py-1 text-[0.8125rem] text-[var(--c-warn)] ${className}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-[var(--c-warn)]" />
      {children}
    </span>
  );
}

function DraftBanner() {
  return (
    <p className="mb-6 inline-flex rounded-[var(--r-xs)] border border-dashed border-[var(--c-warn)]/60 px-3 py-1.5 text-[0.875rem] text-[var(--c-warn)]">
      Draft: visible in development only. Not linked, not indexed.
    </p>
  );
}
