import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CASE_STUDIES, IEL_LINKS, type CaseOutcomeKind, type CaseSections, type CaseStudyPreview } from '../data/portfolioContent';
import { textLink } from '../components/PageIntro';

const SECTION_ORDER: Array<[keyof CaseSections, string]> = [
  ['businessProblem', 'Business problem'],
  ['myRole', 'My role'],
  ['approach', 'Approach'],
  ['solution', 'Solution / deliverables'],
  ['impact', 'Impact or recommendations'],
  ['keyLearning', 'Key learning'],
];

const BADGE_STYLE: Record<CaseOutcomeKind, string> = {
  'Realized outcome': 'border-[#315D58] bg-[#315D58] text-[#FCFAF5]',
  'Recommendations delivered': 'border-[#D8B77A] bg-[#F5F1E8] text-[#142D30]',
  'Prototype on synthetic data': 'border-[#142D30]/40 bg-[#FCFAF5] text-[#142D30]',
  Preview: 'border-dashed border-[#142D30]/40 bg-transparent text-[#142D30]/80',
};

export function OutcomeBadge({ kind }: { kind: CaseOutcomeKind }) {
  return <span className={`inline-block border px-2 py-0.5 text-[11px] font-medium ${BADGE_STYLE[kind]}`}>{kind}</span>;
}

export function CasePage({ study }: { study: CaseStudyPreview }) {
  const sections = SECTION_ORDER.filter(([key]) => study.sections?.[key]);
  const others = CASE_STUDIES.filter((c) => c.id !== study.id);

  return (
    <article className="bg-[#FCFAF5]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-14">
        <a href={`/consulting/#${study.id}`} className={`inline-flex items-center gap-1.5 text-xs font-medium text-[#315D58] ${textLink}`}>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All cases
        </a>

        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#315D58]">
              <span className="font-mono tabular-nums">Case {study.index}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium">{study.classification}</span>
              <OutcomeBadge kind={study.outcomeKind} />
            </div>
            <h1 className="mt-4 font-editorial text-3xl font-medium leading-[1.15] text-[#142D30] sm:text-4xl">{study.title}</h1>
            {study.subtitle && <p className="mt-3 font-editorial text-lg italic leading-snug text-[#142D30]/85">{study.subtitle}</p>}
            <p className="mt-3 text-sm font-semibold text-[#315D58]">{study.context}</p>

            {sections.length > 0 ? (
              <dl className="mt-8 divide-y divide-[#142D30]/12 border-y border-[#142D30]/12">
                {sections.map(([key, label]) => (
                  <div key={key} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-4 sm:gap-6">
                    <dt className="text-xs font-semibold tracking-[0.06em] text-[#315D58] sm:pt-0.5">{label}</dt>
                    <dd className="text-[15px] leading-[1.7] text-[#142D30]/85 sm:col-span-3">{study.sections![key]}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="mt-8 space-y-4 text-[15px] leading-[1.75] text-[#142D30]/85">
                {study.summary.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="border border-dashed border-[#142D30]/30 bg-[#F5F1E8]/60 px-4 py-3 text-sm text-[#142D30]/80">
                  {study.status}. This preview shows the scope only; no outcomes are claimed yet.
                </p>
              </div>
            )}

            {study.note && (
              <p className="mt-6 border-l-2 border-[#D8B77A] pl-3 text-sm leading-relaxed text-[#142D30]/75">{study.note}</p>
            )}

            {study.links && (
              <div className="mt-8 flex flex-wrap gap-3">
                {study.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-2.5 bg-[#142D30] px-6 py-3.5 text-sm font-medium text-[#FCFAF5] transition-colors hover:bg-[#315D58] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#D8B77A]" aria-hidden="true" />
                  </a>
                ))}
                <a href={IEL_LINKS.portfolio} className={`self-center text-sm font-medium text-[#142D30] ${textLink}`}>
                  Go straight to the lab
                </a>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <nav aria-label="Other cases" className="border border-[#142D30]/15 bg-[#F5F1E8] p-6 lg:sticky lg:top-24">
              <h2 className="text-xs font-medium tracking-[0.12em] text-[#315D58]">Other cases</h2>
              <ul className="mt-4 space-y-3">
                {others.map((c) => (
                  <li key={c.id}>
                    <a href={`/consulting/${c.slug}/`} className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315D58]">
                      <span className="block text-sm font-medium leading-snug text-[#142D30] group-hover:text-[#315D58]">{c.title}</span>
                      <span className="block text-[11px] text-[#315D58]">
                        {c.classification} · {c.outcomeKind}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </div>
    </article>
  );
}
