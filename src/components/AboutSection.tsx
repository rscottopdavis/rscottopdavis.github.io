import { ABOUT_CONTENT, PORTFOLIO_ASSETS, SITE_PROFILE } from '../data/portfolioContent';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#142D30]/12 bg-[#F5F1E8]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#315D58]">
              {ABOUT_CONTENT.sectionLabel}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-medium leading-[1.2] text-[#142D30] sm:text-4xl">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-8 max-w-2xl space-y-5 text-[15px] leading-[1.75] text-[#142D30]/85">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Leadership Philosophy Values */}
            <div className="mt-12 border-t border-[#142D30]/15 pt-10">
              <h3 className="font-editorial text-xl font-medium text-[#142D30]">
                Leadership Philosophy
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
                {ABOUT_CONTENT.leadershipValues.map((value) => (
                  <div key={value.index}>
                    <span className="font-mono text-xs tabular-nums text-[#315D58]">
                      {value.index}.
                    </span>
                    <h4 className="mt-1.5 text-sm font-semibold text-[#142D30]">
                      {value.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#142D30]/75">
                      {value.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          
          <div className="flex flex-col gap-8 lg:col-span-5">
            <EditorialImage
              src={PORTFOLIO_ASSETS.headshot}
              alt="Portrait of Scott Davis in a dark suit and striped tie, smiling, against a white background"
              caption="Scott Davis · Berlin"
              fallbackTitle="Scott Davis"
              aspectClassName="aspect-[4/3]"
            />

            {/* Languages & Academic Roots */}
            <div className="border border-[#142D30]/15 bg-[#FCFAF5] p-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#315D58]">
                Education &amp; Languages
              </p>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between gap-4 border-b border-[#142D30]/10 pb-2.5">
                  <dt className="text-[#315D58]">MBA Program</dt>
                  <dd className="text-right font-medium text-[#142D30]">ESMT Berlin (full-time, 01/26 – present)</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#142D30]/10 pb-2.5">
                  <dt className="text-[#315D58]">Undergraduate</dt>
                  <dd className="text-right font-medium text-[#142D30]">Berklee College of Music (B.M., Cum Laude)</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#315D58]">Languages</dt>
                  <dd className="text-right font-medium text-[#142D30]">
                    {SITE_PROFILE.languages
                      .map((l) => `${l.language} (${l.proficiency})`)
                      .join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
