import { ExternalLink } from 'lucide-react';
import { ENTERPRISE_LAB_CONTENT, IEL_LINKS, PORTFOLIO_ASSETS } from '../data/portfolioContent';
import { EditorialImage } from './EditorialImage';

export function EnterpriseLabSection() {
  return (
    <section id="enterprise-lab" className="border-b border-[#D8B77A]/20 bg-[#142D30] text-[#F5F1E8]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#D8B77A]">
                {ENTERPRISE_LAB_CONTENT.sectionLabel}
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium leading-[1.15] tracking-wide text-[#FCFAF5] sm:text-4xl lg:text-[2.65rem]">
                {ENTERPRISE_LAB_CONTENT.title}
              </h2>
              <p className="mt-3 text-xs font-medium tracking-wide text-[#D8B77A]/90 sm:text-sm">
                {ENTERPRISE_LAB_CONTENT.subtitle}
              </p>
              <p className="mt-6 text-[15px] leading-[1.75] text-[#F5F1E8]/85">
                {ENTERPRISE_LAB_CONTENT.overview}
              </p>

              {/* UX-001/UX-009: the two routes sit directly under the introduction, labelled by what they are. */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={IEL_LINKS.commandCenter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#D8B77A] px-6 py-3.5 text-sm font-semibold text-[#142D30] transition-colors duration-150 hover:bg-[#F5F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B77A]"
                >
                  <span>Try the Enterprise Command Center</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={IEL_LINKS.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 border border-[#D8B77A]/60 px-6 py-3.5 text-sm font-semibold text-[#F5F1E8] transition-colors duration-150 hover:border-[#D8B77A] hover:text-[#D8B77A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B77A]"
                >
                  <span>Read the case studies</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-3 space-y-1 text-xs leading-relaxed text-[#F5F1E8]/75">
                <li>
                  <span className="font-semibold text-[#F5F1E8]">Command Center:</span> an interactive, guided demo on
                  synthetic data. It runs on free hosting and may take up to a minute to wake on first visit.
                </li>
                <li>
                  <span className="font-semibold text-[#F5F1E8]">IEL portfolio:</span> static case studies with links
                  to every public demo. It loads instantly.
                </li>
              </ul>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#F5F1E8]/85">
                {ENTERPRISE_LAB_CONTENT.demonstrations}
              </p>

              <div className="mt-8 border-t border-[#F5F1E8]/15 pt-6">
                <h3 className="font-sans text-xs font-medium tracking-[0.12em] text-[#D8B77A]">
                  {ENTERPRISE_LAB_CONTENT.businessChallengesHeading}
                </h3>
                <div className="mt-4 space-y-4">
                  {ENTERPRISE_LAB_CONTENT.businessChallenges.map((item) => (
                    <div key={item.index} className="border-b border-[#F5F1E8]/10 pb-3.5 last:border-b-0 last:pb-0">
                      <p className="text-sm font-semibold text-[#FCFAF5]">
                        <span className="mr-2 font-mono text-xs tabular-nums text-[#D8B77A]">{item.index}.</span>
                        {item.challenge}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#F5F1E8]/80">{item.capability}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <EditorialImage
              src={PORTFOLIO_ASSETS.ielDesk}
              alt="Strategy workspace with a notebook, pen and dark teal portfolio"
              caption="Designed from a business leader’s perspective: each prototype starts from a commercial or organizational problem."
              fallbackTitle="The Intelligent Enterprise Lab"
              aspectClassName="aspect-[16/10]"
              darkSurface
            />

            <div className="border border-[#D8B77A]/25 bg-[#1b3a3e] p-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#D8B77A]">Fictional company · Synthetic data</p>
              <h3 className="mt-1.5 font-editorial text-xl font-medium text-[#FCFAF5]">
                {ENTERPRISE_LAB_CONTENT.commonChordTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F1E8]/80">
                {ENTERPRISE_LAB_CONTENT.commonChordDescription}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[#F5F1E8]/15 pt-10">
          <div className="mb-8">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D8B77A]">Evidence boundaries</p>
            <h3 className="mt-2 font-editorial text-2xl font-medium text-[#FCFAF5]">
              {ENTERPRISE_LAB_CONTENT.distinctionHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {ENTERPRISE_LAB_CONTENT.distinctionLayers.map((layer) => (
              <div key={layer.index} className="flex flex-col justify-between border border-[#F5F1E8]/15 bg-[#1b3a3e]/70 p-5">
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#D8B77A]">{layer.index}.</span>
                  <h4 className="mt-2 font-editorial text-base font-medium leading-snug text-[#FCFAF5]">
                    {layer.classification}
                  </h4>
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
