import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT, HOME_DESTINATIONS, PORTFOLIO_ASSETS, SELECTED_CV_ACHIEVEMENTS, SITE_PROFILE } from '../data/portfolioContent';
import { EditorialImage } from '../components/EditorialImage';

/** Sprint 2 home: who Scott is in one glance, then a choice of three equal destinations. No full CV, no repeated grids. */
export function HomePage() {
  return (
    <section id="home" className="bg-[#FCFAF5]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-10">
          <div className="lg:col-span-7">
            <p className="font-editorial text-2xl font-medium text-[#142D30] sm:text-[1.7rem]">{SITE_PROFILE.name}</p>
            <p className="mt-1.5 text-sm font-medium text-[#315D58]">
              {SITE_PROFILE.academicAffiliation} <span aria-hidden="true">·</span> {SITE_PROFILE.location}
            </p>

            <h1 className="mt-7 font-editorial text-4xl font-medium leading-[1.1] tracking-tight text-[#142D30] sm:text-5xl lg:text-[3.4rem]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-[1.75] text-[#142D30]/85 sm:text-[17px]">{HERO_CONTENT.lead}</p>
          </div>



        {/* Three equal destinations: the visitor chooses where to go instead of scrolling a full CV. */}
        <nav aria-label="Choose a destination" className="row-start-2 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-12">
          {HOME_DESTINATIONS.map((d) => (
            <a
              key={d.href}
              href={d.href}
              className="group flex items-center justify-between gap-4 border border-[#142D30]/20 bg-[#142D30] px-6 py-5 text-[#FCFAF5] transition-colors duration-150 hover:bg-[#315D58] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
            >
              <span>
                <span className="block font-editorial text-lg font-medium">{d.label}</span>
                <span className="mt-1 block text-xs text-[#F5F1E8]/80">{d.detail}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#D8B77A] transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          ))}
        </nav>
          <div className="row-start-3 max-w-[260px] sm:max-w-xs lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:max-w-none">
            <EditorialImage
              src={PORTFOLIO_ASSETS.headshot}
              alt="Portrait of Scott Davis in a dark suit and striped tie, smiling, against a white background"
              fallbackTitle="Scott Davis"
              aspectClassName="aspect-[4/3]"
              priority
            />
          </div>
        </div>

        {/* Career proof points: owner-reported CV results only, never mixed with hypothetical lab benefits. */}
        <div className="mt-12 border-t border-[#142D30]/15 pt-8">
          <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-[#315D58]">Selected career results</h2>
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
            {SELECTED_CV_ACHIEVEMENTS.map((item) => (
              <div key={item.label} className="border-l-2 border-[#D8B77A] pl-4">
                <dt className="text-xs font-semibold text-[#315D58]">{item.label}</dt>
                <dd className="mt-1 font-editorial text-2xl font-medium tabular-nums text-[#142D30]">{item.figure}</dd>
                <dd className="mt-1 text-xs text-[#142D30]/70">{item.company}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
