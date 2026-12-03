import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudyPreview } from '../data/portfolioContent';
import { PageIntro } from '../components/PageIntro';
import { OutcomeBadge } from './CasePage';

/** One concise card per case, each linking to its own page. Old #case-... anchors stay on the cards. */
export function ConsultingPage() {
  return (
    <section id="consulting" className="bg-[#F5F1E8]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <PageIntro label="Consulting & Transformation Portfolio" title="Six cases, labelled by origin">
          <p>
            Each case is labelled by origin: professional experience, academic consulting at ESMT Berlin, or an
            independent project. Each also says what kind of result it reports, so realized outcomes, recommendations
            and prototypes are never mixed. Client and employer details are shared only where cleared for publication.
          </p>
        </PageIntro>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <CaseCard key={study.id} study={study} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseCard({ study }: { study: CaseStudyPreview }) {
  const lead = study.sections?.businessProblem ?? study.summary[0];
  return (
    <a
      id={study.id}
      href={`/consulting/${study.slug}/`}
      className="group flex scroll-mt-24 flex-col justify-between border border-[#142D30]/15 bg-[#FCFAF5] p-6 transition-colors duration-150 hover:border-[#142D30]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#315D58]">
          <span className="font-mono tabular-nums">Case {study.index}</span>
          <span className="font-medium">{study.classification}</span>
        </div>
        <h2 className="mt-3 font-editorial text-xl font-medium leading-snug text-[#142D30]">{study.title}</h2>
        <p className="mt-1.5 text-xs font-semibold text-[#315D58]">{study.context}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#142D30]/80">{lead}</p>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#142D30]/12 pt-4">
        <OutcomeBadge kind={study.outcomeKind} />
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#142D30]">
          {study.outcomeKind === 'Preview' ? 'Read preview' : 'Read case'}
          <ArrowRight className="h-3.5 w-3.5 text-[#315D58] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
