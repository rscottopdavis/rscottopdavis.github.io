import { ExternalLink } from 'lucide-react';
import { ENTERPRISE_LAB_CONTENT, IEL_LINKS, PORTFOLIO_ASSETS } from '../data/portfolioContent';
import { EditorialImage } from '../components/EditorialImage';
import { PageIntro } from '../components/PageIntro';

/** Concise lab overview: what it is, the three business challenges, then one prominent route into the lab. */
export function EnterpriseLabPage() {
  return (
    <section id="enterprise-lab" className="bg-[#142D30] text-[#F5F1E8]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <PageIntro label={ENTERPRISE_LAB_CONTENT.sectionLabel} title={ENTERPRISE_LAB_CONTENT.title} dark>
          <p className="text-xs font-medium tracking-wide text-[#D8B77A]/90 sm:text-sm">{ENTERPRISE_LAB_CONTENT.subtitle}</p>
          <p className="mt-4">{ENTERPRISE_LAB_CONTENT.overview}</p>
        </PageIntro>

        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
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

            <div className="mt-8">
              <a
                href={IEL_LINKS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#D8B77A] px-7 py-4 text-base font-semibold text-[#142D30] transition-colors duration-150 hover:bg-[#F5F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B77A]"
              >
                <span>Explore the Intelligent Enterprise Lab</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-3 max-w-xl text-sm italic leading-relaxed text-[#F5F1E8]/80">{ENTERPRISE_LAB_CONTENT.hostingNote}</p>
              <p className="mt-2 text-sm text-[#F5F1E8]/80">
                Prefer a guided demo?{' '}
                <a
                  href={IEL_LINKS.commandCenter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#F5F1E8] underline decoration-[#D8B77A] underline-offset-4 hover:text-[#D8B77A]"
                >
                  Open the Enterprise Command Center
                </a>
                .
              </p>
            </div>

            <p className="mt-8 border-t border-[#F5F1E8]/15 pt-6 text-sm leading-[1.75] text-[#F5F1E8]/80">
              {ENTERPRISE_LAB_CONTENT.demonstrations}
            </p>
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

        <div className="mt-14 border-t border-[#F5F1E8]/15 pt-10">
          <p className="text-xs font-medium tracking-[0.14em] text-[#D8B77A]">Evidence boundaries</p>
          <h2 className="mt-2 font-editorial text-2xl font-medium text-[#FCFAF5]">{ENTERPRISE_LAB_CONTENT.distinctionHeading}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {ENTERPRISE_LAB_CONTENT.distinctionLayers.map((layer) => (
              <div key={layer.index} className="flex flex-col justify-between border border-[#F5F1E8]/15 bg-[#1b3a3e]/70 p-5">
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#D8B77A]">{layer.index}.</span>
                  <h3 className="mt-2 font-editorial text-base font-medium leading-snug text-[#FCFAF5]">{layer.classification}</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#F5F1E8]/80">{layer.description}</p>
                </div>
                <p className="mt-4 border-t border-[#F5F1E8]/12 pt-3 text-[11px] text-[#D8B77A]/90">{layer.boundaryNote}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
