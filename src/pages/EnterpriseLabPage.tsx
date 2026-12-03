import { ArrowRight } from 'lucide-react';
import { ENTERPRISE_LAB_CONTENT, IEL_LINKS, PORTFOLIO_ASSETS } from '../data/portfolioContent';
import { EditorialImage } from '../components/EditorialImage';
import { PageIntro } from '../components/PageIntro';

/**
 * Sprint 4 gateway (UX-035, UX-041, UX-043): the canonical public entry into the lab for a first-time visitor.
 * What the lab is → one plain "important to know" sentence → one prominent button into the lab, above the fold.
 * Then what the lab shows and the fictional company. Detailed evidence stays on the lab's own pages.
 */
export function EnterpriseLabPage() {
  return (
    <section id="enterprise-lab" className="bg-[#142D30] text-[#F5F1E8]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <PageIntro label={ENTERPRISE_LAB_CONTENT.sectionLabel} title={ENTERPRISE_LAB_CONTENT.title} dark>
          <p>{ENTERPRISE_LAB_CONTENT.overview}</p>
        </PageIntro>

        <div className="mt-8 max-w-3xl">
          <p className="border-l-2 border-[#D8B77A] pl-4 text-[15px] leading-[1.7] text-[#FCFAF5]">
            <span className="block text-xs font-medium tracking-[0.12em] text-[#D8B77A]">Important to know</span>
            {ENTERPRISE_LAB_CONTENT.importantToKnow}
          </p>

          <div className="mt-8">
            <a
              href={IEL_LINKS.portfolio}
              className="inline-flex items-center gap-3 bg-[#D8B77A] px-7 py-4 text-base font-semibold text-[#142D30] transition-colors duration-150 hover:bg-[#F5F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B77A]"
            >
              <span>{ENTERPRISE_LAB_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F5F1E8]/85">{ENTERPRISE_LAB_CONTENT.startHint}</p>
            <p className="mt-1 max-w-xl text-sm italic leading-relaxed text-[#F5F1E8]/70">{ENTERPRISE_LAB_CONTENT.hostingNote}</p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 border-t border-[#F5F1E8]/15 pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 className="font-sans text-xs font-medium tracking-[0.12em] text-[#D8B77A]">
              {ENTERPRISE_LAB_CONTENT.businessChallengesHeading}
            </h2>
            <div className="mt-4 space-y-4">
              {ENTERPRISE_LAB_CONTENT.businessChallenges.map((item) => (
                <div key={item.index} className="border-b border-[#F5F1E8]/10 pb-4 last:border-b-0">
                  <h3 className="font-sans text-base font-semibold text-[#FCFAF5]">
                    <span className="mr-2 font-mono text-xs tabular-nums text-[#D8B77A]">{item.index}.</span>
                    {item.challenge}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F5F1E8]/80">{item.capability}</p>
                </div>
              ))}
            </div>
            <a
              href={IEL_LINKS.portfolio}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#FCFAF5] underline decoration-[#D8B77A] underline-offset-4 hover:text-[#D8B77A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B77A]"
            >
              {ENTERPRISE_LAB_CONTENT.primaryCta}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <EditorialImage
              src={PORTFOLIO_ASSETS.ielDesk}
              alt="Strategy workspace with a notebook, pen and dark teal portfolio"
              fallbackTitle="The Intelligent Enterprise Lab"
              aspectClassName="aspect-[16/10]"
              darkSurface
            />
            <div className="border border-[#D8B77A]/25 bg-[#1b3a3e] p-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#D8B77A]">Fictional company · Synthetic data</p>
              <h2 className="mt-1.5 font-editorial text-xl font-medium text-[#FCFAF5]">{ENTERPRISE_LAB_CONTENT.commonChordTitle}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F1E8]/80">{ENTERPRISE_LAB_CONTENT.commonChordDescription}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
