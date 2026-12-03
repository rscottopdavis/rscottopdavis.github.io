import { IEL_LINKS, SITE_PROFILE } from '../data/portfolioContent';

const linkClass = 'hover:text-[#D8B77A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B77A]';

export function Footer() {
  return (
    <footer className="no-print border-t border-[#142D30]/15 bg-[#142D30] text-[#F5F1E8]">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-editorial text-lg font-medium text-[#FCFAF5]">{SITE_PROFILE.name}</p>
            <p className="mt-1 text-xs text-[#F5F1E8]/75">{SITE_PROFILE.positioning}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F5F1E8]/80">
            <a href="#experience" className={linkClass}>Experience</a>
            <a href="#consulting" className={linkClass}>Consulting</a>
            <a href="#enterprise-lab" className={linkClass}>Enterprise Lab</a>
            <a href="#about" className={linkClass}>About</a>
            <a href="#contact" className={linkClass}>Contact</a>
            <a href={SITE_PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#F5F1E8]/12 pt-6 text-xs text-[#F5F1E8]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_PROFILE.name}</p>
          <p>
            The{' '}
            <a href={IEL_LINKS.portfolio} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 ${linkClass}`}>
              Intelligent Enterprise Lab
            </a>{' '}
            uses a fictional company and synthetic data.
          </p>
        </div>
      </div>
    </footer>
  );
}
