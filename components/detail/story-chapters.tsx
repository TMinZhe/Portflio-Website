import { ArrowRight } from "lucide-react";
import type { CaseStudyStory, Experience, Project, StoryDemo } from "@/content/types";
import { experienceHref, known, knownList, visibleMedia } from "@/lib/content";
import { formatRange } from "@/lib/format";
import { demos } from "@/components/showcases/demos";
import { SchematicLabel } from "@/components/ui/schematic-label";
import { Action } from "@/components/ui/action";
import { Prose, type DetailSection } from "./detail-body";
import { CapabilityGrid, DecisionList, Disclosure, FeatureList, confirmedDecisions, confirmedFeatures } from "./structured";
import { RelatedCards } from "./related-nav";
import { PlatformTour } from "./platform-tour";

/*
 * Story-arc layout for a project with a `story`: why it matters, what could go
 * wrong, the decisions that solved it (each with a guided demo), the product,
 * the evidence, where it goes next, engineering depth behind disclosures, and
 * a reflection. Recruiter-readable on top; the mechanism is one click down.
 */

const DEMO_NOTE = "Guided demonstration with made-up data, simplified from the production logic.";
const pad = (n: number) => String(n).padStart(2, "0");

/** The technical text of a deep dive, with its advanced demo, steps and limitations. */
function Mechanism({ project, diveId, demoLabel }: { project: Project; diveId: string; demoLabel?: string }) {
  const dive = project.deepDives?.find((d) => d.id === diveId);
  if (!dive) return null;
  const Demo = dive.demo ? demos[dive.demo] : null;
  const steps = knownList(dive.steps?.items);
  const limits = knownList(dive.limitations);
  return (
    <div className="space-y-6 pt-2">
      <Prose paragraphs={knownList(dive.intro)} lead={false} />
      {Demo && (
        <div>
          <div className="mb-3">
            <SchematicLabel>{demoLabel ?? dive.demoLabel ?? "Interactive technical demonstration. Synthetic and simplified."}</SchematicLabel>
          </div>
          <Demo />
        </div>
      )}
      {steps.length > 0 && (
        <div>
          <p className="t-meta mb-3">{dive.steps!.title}</p>
          <ol className="max-w-[62ch] space-y-2.5">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-3 text-[0.9375rem]">
                <span className="t-meta w-6 shrink-0 pt-0.5 text-ice">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      )}
      {limits.length > 0 && (
        <aside aria-label="Current limitations" className="max-w-[62ch] border-l-2 border-[var(--c-warn)]/60 pl-4">
          <p className="t-meta mb-1">Current limitations</p>
          {limits.map((l) => (
            <p key={l} className="text-[0.9375rem]">
              {l}
            </p>
          ))}
        </aside>
      )}
    </div>
  );
}

/** Problem → naive approach → decision → edge cases → evidence, as labelled rows. */
function Anatomy({ a }: { a: StoryDemo["anatomy"] }) {
  const row = "grid gap-x-8 gap-y-1.5 border-t border-line py-4 md:grid-cols-[9.5rem_1fr]";
  return (
    <dl className="max-w-[68ch] border-b border-line">
      <div className={row} data-reveal>
        <dt className="t-meta pt-0.5">The problem</dt>
        <dd>{a.problem}</dd>
      </div>
      <div className={row} data-reveal>
        <dt className="t-meta pt-0.5 text-[var(--c-warn)]">Obvious fix, and why it fails</dt>
        <dd className="text-ink-2">{a.naive}</dd>
      </div>
      <div className={row} data-reveal>
        <dt className="t-meta pt-0.5 text-lime">What I chose</dt>
        <dd>{a.decision}</dd>
      </div>
      <div className={row} data-reveal>
        <dt className="t-meta pt-0.5">Edge cases</dt>
        <dd>
          <ul className="space-y-2">
            {a.edgeCases.map((e) => (
              <li key={e} className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-ice" />
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </dd>
      </div>
      <div className={row} data-reveal>
        <dt className="t-meta pt-0.5">Evidence</dt>
        <dd>{a.evidence}</dd>
      </div>
    </dl>
  );
}

/** Unnumbered grid before the impact block: one line per module, each linked to its screen or decision. */
export function StoryModules({ modules }: { modules: NonNullable<CaseStudyStory["modules"]> }) {
  return (
    <section aria-labelledby="modules-title" className="border-t border-line pb-[clamp(3.5rem,7vw,6rem)] pt-6">
      <h2 id="modules-title" className="t-h3 mb-6">
        {modules.title}
      </h2>
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {modules.items.map((m) => (
          <li key={m.name} className="border-t border-line pt-3">
            <p className="text-[0.9375rem] font-medium leading-snug">{m.name}</p>
            <p className="mt-1 text-[0.875rem] text-ink-2">{m.text}</p>
            <a
              href={m.link.href}
              className="t-meta inline-flex min-h-11 items-center gap-1.5 text-ice underline-offset-4 hover:underline"
            >
              <ArrowRight size={14} aria-hidden />
              {m.link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Unnumbered block before the first chapter: what changed for the business, each line linked to the decision behind it. */
export function StoryImpact({ impact }: { impact: NonNullable<CaseStudyStory["impact"]> }) {
  return (
    <section aria-labelledby="impact-title" className="border-t border-line pb-[clamp(3.5rem,7vw,6rem)] pt-6">
      <h2 id="impact-title" className="t-h3 mb-8">
        {impact.title}
      </h2>
      <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        {impact.items.map((it) => (
          <li key={it.title} data-reveal className="border-l-2 border-lime pl-4">
            <p className="font-medium">{it.title}</p>
            <p className="mt-1 text-[0.9375rem] text-ink-2">{it.text}</p>
            <p className="mt-1 flex flex-wrap gap-x-4">
              {it.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="t-meta inline-flex min-h-11 items-center gap-1.5 text-ice underline-offset-4 hover:underline"
                >
                  <ArrowRight size={14} aria-hidden />
                  {l.label}
                </a>
              ))}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-[62ch] text-[0.8125rem] text-ink-2">{impact.note}</p>
    </section>
  );
}

export function storySections(p: Project, roles: Experience[]): DetailSection[] {
  const story = p.story!;
  const h = story.headings;
  const ownership = confirmedFeatures(p.ownership ?? []);
  const decisions = confirmedDecisions(p.decisions);
  const capabilities = confirmedFeatures(p.capabilities ?? []);
  const limits = confirmedFeatures(p.nextSteps ?? []);
  const testing = confirmedFeatures(story.testing);
  const Problem = p.problemFigure ? demos[p.problemFigure] : null;
  const Architecture = p.architectureFigure ? demos[p.architectureFigure] : null;
  const StaleLead = story.staleLead ? demos[story.staleLead] : null;

  // Only approved (or, in dev, pending) screens; never an empty media panel.
  const screens = (p.walkthrough ?? [])
    .filter((w) => visibleMedia([w.media]).length > 0 && w.media.approved)
    .map((w) => ({ media: w.media, title: w.media.title ?? w.title, caption: story.tourCaptions[w.media.id] ?? (w.does as string) }));
  const featured = story.tourFeatured.map((id) => screens.find((s) => s.media.id === id)).filter((s) => !!s);
  const more = screens.filter((s) => !story.tourFeatured.includes(s.media.id));

  return [
    {
      id: "purpose",
      title: "Why it matters",
      heading: h.purpose,
      body: (
        <div className="space-y-8">
          <Prose paragraphs={story.purpose} />
          {known(p.role) && (
            <div className="max-w-[62ch] border-l-2 border-lime pl-4">
              <p className="t-meta mb-1">My part</p>
              <p>{p.role}</p>
            </div>
          )}
          {ownership.length > 0 && (
            <div className="border-b border-line">
              <Disclosure summary="What I own">
                <FeatureList features={ownership} />
              </Disclosure>
            </div>
          )}
        </div>
      ),
    },
    {
      id: "problem",
      title: "The problem",
      heading: h.problem,
      body: (
        <div className="space-y-8">
          <Prose paragraphs={knownList(p.problem)} lead={false} />
          {Problem && (
            <div data-reveal>
              <Problem />
            </div>
          )}
          <ul className="grid gap-3 md:grid-cols-3">
            {story.problemPoints.map((pt, i) => (
              <li key={pt.title} data-reveal className="rounded-[var(--r-md)] border border-line p-4">
                <p className="t-meta text-[var(--c-warn)]">{pad(i + 1)}</p>
                <p className="mt-2 font-medium">{pt.title}</p>
                <p className="mt-1 text-[0.9375rem] text-ink-2">{pt.text}</p>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "solution",
      title: "How I solved it",
      heading: h.solution,
      body: (
        <div className="space-y-[clamp(3.5rem,7vw,5.5rem)]">
          <p className="max-w-[62ch] text-ink-2">{story.solutionIntro}</p>
          {story.demos.map((d, n) => {
            const Guided = demos[d.guided];
            return (
              <article key={d.id} id={d.id} aria-labelledby={`${d.id}-t`} className="scroll-mt-[calc(var(--nav-h)+1.5rem)]">
                <p className="t-meta text-lime">Decision {pad(n + 1)}</p>
                <h3 id={`${d.id}-t`} className="mt-2 max-w-[28ch] text-[clamp(1.375rem,1.1rem+1vw,1.75rem)] font-medium leading-tight">
                  {d.title}
                </h3>
                <div className="mt-6">
                  <Anatomy a={d.anatomy} />
                </div>
                <div className="mt-10 rounded-[var(--r-md)] border border-line p-4 sm:p-5" data-reveal>
                  <p className="t-meta">The question this demo answers</p>
                  <p className="mt-2 max-w-[48ch] text-[1.125rem] font-medium leading-snug">{d.question}</p>
                  <p className="mt-2 max-w-[60ch] text-[0.9375rem] text-ink-2">{d.context}</p>
                  <div className="mt-5">
                    <div className="mb-3">
                      <SchematicLabel>{DEMO_NOTE}</SchematicLabel>
                    </div>
                    <Guided />
                  </div>
                </div>
                <div className="mt-6 border-b border-line">
                  <Disclosure summary={d.advancedLabel}>
                    <Mechanism project={p} diveId={d.deepDive} />
                  </Disclosure>
                </div>
              </article>
            );
          })}
        </div>
      ),
    },
    {
      id: "platform",
      title: "Inside the platform",
      heading: h.platform,
      body: featured.length > 0 && <PlatformTour featured={featured} more={more} />,
    },
    {
      id: "outcome",
      title: "Outcome",
      heading: h.outcome,
      body: (
        <div className="space-y-10">
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {story.outcome.facts.map((f) => (
              <li key={f.label} data-reveal className="border-t border-line pt-4">
                <p className="font-display text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none tabular-nums tracking-[var(--track-display)]">{f.value}</p>
                <p className="mt-2 text-ink">{f.label}</p>
                <p className="mt-1 text-[0.8125rem] text-ink-2">{f.source}</p>
              </li>
            ))}
          </ul>
          <Prose paragraphs={story.outcome.why} lead={false} />
          <div>
            <p className="t-meta mb-3">What I&apos;d measure next</p>
            <ul className="max-w-[62ch] space-y-2">
              {story.outcome.measureNext.map((m) => (
                <li key={m} className="flex gap-3 text-[0.9375rem]">
                  <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-ice" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "vision",
      title: "Where it goes next",
      heading: h.vision,
      body: (
        <div className="space-y-6">
          <p className="max-w-[62ch] text-ink-2">{story.visionIntro}</p>
          <ol className="border-b border-line">
            {story.vision.map((v, i) => (
              <li key={v.idea} data-reveal className="grid gap-x-8 gap-y-3 border-t border-line py-6 md:grid-cols-[minmax(0,14rem)_1fr]">
                <div>
                  <p className="t-meta text-ice">{pad(i + 1)} · Planned</p>
                  <h3 className="mt-2 text-[1.125rem] font-medium leading-snug">{v.idea}</h3>
                </div>
                <div className="max-w-[56ch] space-y-3">
                  <p>{v.why}</p>
                  <p className="text-[0.9375rem] text-ink-2">
                    <span className="t-meta mb-1 block text-lime">What already enables it</span>
                    {v.enabledBy}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    {
      id: "engineering",
      title: "For engineers",
      heading: h.engineering,
      body: (
        <div>
          <p className="mb-6 max-w-[62ch] text-ink-2">{story.engineeringIntro}</p>
          <div className="border-b border-line">
            {Architecture && (
              <Disclosure summary="Architecture">
                <Architecture />
              </Disclosure>
            )}
            {story.staleDive && (
              <Disclosure summary="Stale snapshots: the plan is only a ceiling">
                <div className="space-y-6">
                  {StaleLead && (
                    <div>
                      <div className="mb-3">
                        <SchematicLabel>{DEMO_NOTE}</SchematicLabel>
                      </div>
                      <StaleLead />
                    </div>
                  )}
                  <div className="rounded-[var(--r-md)] border border-line px-4">
                    <Disclosure summary="Placement and concurrency detail">
                      <Mechanism project={p} diveId={story.staleDive} />
                    </Disclosure>
                  </div>
                </div>
              </Disclosure>
            )}
            {decisions.length > 0 && (
              <Disclosure summary="Decisions and trade-offs">
                <DecisionList decisions={decisions} />
              </Disclosure>
            )}
            {testing.length > 0 && (
              <Disclosure summary="Testing">
                <FeatureList features={testing} />
              </Disclosure>
            )}
            {capabilities.length > 0 && (
              <Disclosure summary="Everything else the platform does">
                <CapabilityGrid items={capabilities} />
              </Disclosure>
            )}
            {limits.length > 0 && (
              <Disclosure summary="Known limitations">
                <FeatureList features={limits} />
              </Disclosure>
            )}
          </div>
        </div>
      ),
    },
    {
      id: "reflection",
      title: "Reflection",
      heading: h.reflection,
      body: (
        <div className="space-y-10">
          <ol className="max-w-[62ch] space-y-6">
            {story.reflection.map((r, i) => (
              <li key={r} data-reveal className="flex gap-4">
                <span className="t-meta w-6 shrink-0 pt-1 text-lime">{pad(i + 1)}</span>
                <p>{r}</p>
              </li>
            ))}
          </ol>
          <div className="flex max-w-[62ch] flex-col items-start gap-4 rounded-[var(--r-md)] bg-graphite p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[1.0625rem]">{story.cta}</p>
            <Action href="/#contact" variant="primary">
              Get in touch
            </Action>
          </div>
          {roles.length > 0 && (
            <div>
              <p className="t-meta mb-4">Where this was built</p>
              <RelatedCards
                items={roles.map((e) => ({
                  href: experienceHref(e),
                  eyebrow: formatRange(e.start, e.end),
                  title: e.organisation,
                  text: `${e.role}. ${e.summary}`,
                }))}
              />
            </div>
          )}
        </div>
      ),
    },
  ];
}
