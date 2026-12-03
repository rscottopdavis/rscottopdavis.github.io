import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  CASE_CLASSIFICATIONS,
  CASE_STUDIES,
  type CaseClassification,
  type CaseStudyPreview,
} from '../data/portfolioContent';

export function ConsultingSection() {
  const [selected, setSelected] = useState<CaseClassification>('All');

  const visible =
    selected === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.classification === selected);
  const groups: Array<{ label?: string; items: CaseStudyPreview[] }> =
    selected === 'All'
      ? [
          { label: 'Featured cases', items: CASE_STUDIES.filter((c) => c.featured) },
          { label: 'More cases', items: CASE_STUDIES.filter((c) => !c.featured) },
        ]
      : [{ items: visible }];

  return (
    <section id="consulting" className="border-b border-[#142D30]/12 bg-[#F5F1E8]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 border-b border-[#142D30]/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#315D58]">
              02. Consulting &amp; Transformation Portfolio
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-medium text-[#142D30] sm:text-4xl">
              Six Case Previews
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#142D30]/80">
              Each case is labeled by origin: professional experience, academic consulting at ESMT
              Berlin, or independent applied innovation. Client and employer details are shared only
              where cleared for publication.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter cases by origin"
            className="inline-flex flex-wrap items-center gap-1 self-start border border-[#142D30]/15 bg-[#FCFAF5] p-1"
          >
            {CASE_CLASSIFICATIONS.map((classification) => (
              <button
                key={classification}
                type="button"
                onClick={() => setSelected(classification)}
                aria-pressed={selected === classification}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#142D30] ${
                  selected === classification
                    ? 'bg-[#142D30] text-[#FCFAF5]'
                    : 'text-[#142D30]/75 hover:text-[#142D30]'
                }`}
              >
                {classification}
              </button>
            ))}
          </div>
        </div>

        {groups.map((group) => (
          <div key={group.label ?? 'all'} className="mt-12">
            {group.label && (
              <h3 className="mb-6 font-sans text-xs font-medium tracking-[0.14em] text-[#315D58]">
                {group.label}
              </h3>
            )}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((study) => (
                <CaseCard key={study.id} study={study} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CaseCard({ study }: { study: CaseStudyPreview }) {
  return (
    <article
      id={study.id}
      className="flex scroll-mt-24 flex-col justify-between border border-[#142D30]/15 bg-[#FCFAF5] p-7 transition-colors duration-150 hover:border-[#142D30]/45"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#315D58]">
          <span className="font-mono tabular-nums">Case {study.index}</span>
          <span>{study.classification}</span>
        </div>

        <h3 className="mt-4 font-editorial text-2xl font-medium leading-snug text-[#142D30]">
          {study.title}
        </h3>
        {study.subtitle && (
          <p className="mt-2 font-editorial text-base italic leading-snug text-[#142D30]/85">
            {study.subtitle}
          </p>
        )}
        <p className="mt-1.5 text-xs font-semibold text-[#315D58]">{study.context}</p>

        <div className="mt-4 space-y-3 text-sm leading-[1.7] text-[#142D30]/80">
          {study.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {study.note && (
          <p className="mt-4 border-l-2 border-[#D8B77A] pl-3 text-xs leading-relaxed text-[#142D30]/75">
            {study.note}
          </p>
        )}
      </div>

      <div className="mt-6 border-t border-[#142D30]/12 pt-4">
        {study.links ? (
          <div className="flex flex-col gap-2.5">
            {study.links.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  idx === 0
                    ? 'inline-flex w-full items-center justify-between bg-[#142D30] px-5 py-3 text-xs font-medium text-[#FCFAF5] transition-colors duration-150 hover:bg-[#315D58] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]'
                    : 'inline-flex w-full items-center justify-between border border-[#142D30]/25 px-5 py-3 text-xs font-medium text-[#142D30] transition-colors duration-150 hover:border-[#142D30] hover:bg-[#F5F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]'
                }
              >
                <span>{link.label}</span>
                <ExternalLink
                  className={`h-4 w-4 ${idx === 0 ? 'text-[#D8B77A]' : 'text-[#315D58]'}`}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        ) : (
          <p className="text-xs font-medium text-[#315D58]">{study.status}</p>
        )}
      </div>
    </article>
  );
}
