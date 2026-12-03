import { ArrowRight, ArrowDownRight, ExternalLink } from 'lucide-react';
import {
  HERO_CONTENT,
  SELECTED_CV_ACHIEVEMENTS,
  CORE_CAPABILITIES,
  CASE_STUDIES,
  PORTFOLIO_ASSETS,
  SITE_PROFILE,
  IEL_LINKS,
} from '../data/portfolioContent';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  const featuredCases = CASE_STUDIES.filter((study) => study.featured);

  return (
    <section id="home" className="border-b border-[#142D30]/12 bg-[#FCFAF5]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-14">
        {/* Professional identity */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#315D58]">
                {HERO_CONTENT.kicker}
              </p>

              <h1 className="mt-5 font-editorial text-4xl font-medium leading-[1.12] tracking-tight text-[#142D30] sm:text-5xl lg:text-[3.25rem]">
                {HERO_CONTENT.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[#142D30]/85 sm:text-[17px]">
                {HERO_CONTENT.lead}
              </p>
            </div>

            <div className="mt-8 border-t border-[#142D30]/12 pt-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#experience"
                  className="inline-flex items-center gap-2.5 bg-[#142D30] px-6 py-3.5 text-sm font-medium text-[#FCFAF5] transition-colors duration-150 hover:bg-[#315D58] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4 text-[#D8B77A]" aria-hidden="true" />
                </a>

                <a
                  href="#consulting"
                  className="inline-flex items-center gap-2 border border-[#142D30]/25 bg-transparent px-6 py-3.5 text-sm font-medium text-[#142D30] transition-colors duration-150 hover:border-[#142D30] hover:bg-[#F5F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4 text-[#315D58]" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#315D58]">
                <span>{SITE_PROFILE.academicAffiliation}</span>
                <span aria-hidden="true">·</span>
                <span>{SITE_PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#D8B77A] underline-offset-4 hover:text-[#142D30]"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="#contact"
                  className="underline decoration-[#D8B77A] underline-offset-4 hover:text-[#142D30]"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>

          <div className="order-first max-w-[280px] sm:max-w-sm lg:order-none lg:col-span-5 lg:max-w-none">
            {/* UX-008: the approved CV portrait leads; Berlin architecture moves to About as secondary imagery. */}
            <EditorialImage
              src={PORTFOLIO_ASSETS.headshot}
              alt="Portrait of Scott Davis in a dark suit and striped tie, smiling, against a white background"
              caption={HERO_CONTENT.imageCaption}
              fallbackTitle="Scott Davis"
              aspectClassName="aspect-[4/3]"
              priority
            />
          </div>
        </div>

        {/* Selected accomplishments */}
        <div className="mt-10 border-t border-[#142D30]/15 pt-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-[#315D58]">
              Selected Professional Accomplishments
            </h2>
            <a
              href="#experience"
              className="text-xs font-medium text-[#142D30] underline decoration-[#D8B77A] underline-offset-4 hover:text-[#315D58]"
            >
              See full experience
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SELECTED_CV_ACHIEVEMENTS.map((item) => (
              <div key={item.label} className="border border-[#142D30]/12 bg-[#F5F1E8]/65 p-5">
                <p className="font-editorial text-2xl font-medium tabular-nums text-[#142D30]">
                  {item.figure}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#315D58]">{item.label}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#142D30]/75">{item.context}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership capabilities */}
        <div className="mt-14 border-t border-[#142D30]/15 pt-10">
          <h2 className="mb-6 font-sans text-xs font-medium tracking-[0.14em] text-[#315D58]">
            Leadership &amp; Transformation Capabilities
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_CAPABILITIES.map((pillar) => (
              <div key={pillar.index} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs tabular-nums text-[#315D58]">
                      {pillar.index}.
                    </span>
                    <h3 className="font-editorial text-lg font-medium leading-snug text-[#142D30]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#142D30]/80">{pillar.summary}</p>
                </div>
                <p className="mt-4 border-t border-[#142D30]/10 pt-3 text-xs leading-relaxed text-[#315D58]">
                  {pillar.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Consulting previews + flagship initiative */}
        <div className="mt-14 border-t border-[#142D30]/15 pt-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-[#315D58]">
                  Featured Cases
                </h2>
                <a
                  href="#consulting"
                  className="text-xs font-medium text-[#142D30] underline decoration-[#D8B77A] underline-offset-4 hover:text-[#315D58]"
                >
                  View all six cases
                </a>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {featuredCases.map((study) => (
                  <a
                    key={study.id}
                    href={`#${study.id}`}
                    className="flex flex-col justify-between border border-[#142D30]/12 bg-[#F5F1E8]/45 p-4 transition-colors duration-150 hover:border-[#142D30]/40 hover:bg-[#F5F1E8]"
                  >
                    <div>
                      <p className="text-[11px] font-medium text-[#315D58]">{study.classification}</p>
                      <h3 className="mt-1.5 font-editorial text-base font-medium leading-snug text-[#142D30]">
                        {study.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs text-[#315D58]">{study.context}</p>
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between border border-[#142D30]/20 bg-[#142D30] p-6 text-[#F5F1E8]">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.12em] text-[#D8B77A]">
                    {HERO_CONTENT.ielSummaryLabel}
                  </p>
                  <h3 className="mt-2 font-editorial text-xl font-medium text-[#FCFAF5]">
                    {HERO_CONTENT.ielSummaryTitle}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#F5F1E8]/85">
                    {HERO_CONTENT.ielSummaryCopy}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 border-t border-[#F5F1E8]/15 pt-4">
                  <a
                    href={IEL_LINKS.commandCenter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#D8B77A] hover:text-[#FCFAF5]"
                  >
                    <span>Try the Enterprise Command Center (interactive demo)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={IEL_LINKS.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#D8B77A] hover:text-[#FCFAF5]"
                  >
                    <span>Read the case studies in the IEL portfolio</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="#enterprise-lab"
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#F5F1E8]/80 hover:text-[#FCFAF5]"
                  >
                    <span>Read more about the lab</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
