import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FileText, Printer, X } from 'lucide-react';
import {
  COMMUNITY_INVOLVEMENT,
  EXPERIENCE_TIMELINE,
  SITE_PROFILE,
} from '../data/portfolioContent';

type TimelineFilter = 'All' | 'Commercial & Operations' | 'Education';

const FILTERS: TimelineFilter[] = ['All', 'Commercial & Operations', 'Education'];

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<TimelineFilter>('All');
  const [cvOpen, setCvOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!cvOpen) return;
    document.body.classList.add('cv-open');
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCvOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.classList.remove('cv-open');
      document.body.style.overflow = '';
      openerRef.current?.focus();
    };
  }, [cvOpen]);

  const filteredEntries =
    activeFilter === 'All'
      ? EXPERIENCE_TIMELINE
      : EXPERIENCE_TIMELINE.filter((entry) => entry.category === activeFilter);

  const openAndPrint = () => {
    setCvOpen(true);
    window.setTimeout(() => window.print(), 150);
  };

  return (
    <section id="experience" className="border-b border-[#142D30]/12 bg-[#FCFAF5]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 border-b border-[#142D30]/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#315D58]">01. Experience</p>
            <h2 className="mt-3 font-editorial text-3xl font-medium text-[#142D30] sm:text-4xl">
              Career, Leadership &amp; Education
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#142D30]/75">
              More than ten years of commercial leadership across territory growth, national
              accounts, post-acquisition integration and international expansion, now continuing
              with a full-time MBA at ESMT Berlin.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter career timeline"
            className="inline-flex flex-wrap items-center gap-1 self-start border border-[#142D30]/15 bg-[#F5F1E8] p-1"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#142D30] ${
                  activeFilter === filter
                    ? 'bg-[#142D30] text-[#FCFAF5]'
                    : 'text-[#142D30]/75 hover:text-[#142D30]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#142D30]/12 border-t border-b border-[#142D30]/12">
              {filteredEntries.map((entry) => (
                <article key={entry.id} className="py-8 first:pt-6 last:pb-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#315D58]">
                    <span className="font-mono font-medium tabular-nums">{entry.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.location}</span>
                    {entry.engagement && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="border border-[#D8B77A] bg-[#F5F1E8] px-2 py-0.5 font-medium text-[#142D30]">
                          {entry.engagement}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 font-editorial text-xl font-medium text-[#142D30] sm:text-2xl">
                    {entry.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#315D58]">
                    {entry.organization}
                    {entry.organizationNote && (
                      <span className="font-normal text-[#142D30]/70"> · {entry.organizationNote}</span>
                    )}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#142D30]/80">{entry.scope}</p>

                  {entry.accomplishments.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm leading-[1.65] text-[#142D30]/85">
                      {entry.accomplishments.slice(0, 2).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D8B77A]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.accomplishments.length > 2 && (
                    <details className="mt-2 text-sm leading-[1.65] text-[#142D30]/85">
                      <summary className="cursor-pointer py-1 text-xs font-medium text-[#315D58] underline decoration-[#D8B77A] underline-offset-4 hover:text-[#142D30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]">
                        {entry.accomplishments.length - 2} more {entry.accomplishments.length - 2 === 1 ? 'accomplishment' : 'accomplishments'}
                      </summary>
                      <ul className="mt-2 space-y-2">
                        {entry.accomplishments.slice(2).map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D8B77A]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}

                  <p className="mt-5 text-xs leading-relaxed text-[#315D58]">
                    <span className="font-medium text-[#142D30]">Capabilities: </span>
                    {entry.capabilities.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div className="border border-[#142D30]/15 bg-[#F5F1E8] p-7">
                <p className="text-xs font-medium tracking-[0.14em] text-[#315D58]">Curriculum Vitae</p>
                <h3 className="mt-2 font-editorial text-2xl font-medium text-[#142D30]">
                  {SITE_PROFILE.name}
                </h3>

                <dl className="mt-5 space-y-3 border-t border-[#142D30]/12 pt-5 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#315D58]">Education</dt>
                    <dd className="text-right font-medium text-[#142D30]">MBA · ESMT Berlin</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#315D58]">Based in</dt>
                    <dd className="text-right font-medium text-[#142D30]">{SITE_PROFILE.location}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#315D58]">Languages</dt>
                    <dd className="text-right font-medium text-[#142D30]">
                      {SITE_PROFILE.languages.map((l) => `${l.language} (${l.proficiency})`).join(' · ')}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    ref={openerRef}
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="inline-flex items-center justify-center gap-2 bg-[#142D30] px-5 py-3 text-xs font-medium text-[#FCFAF5] transition-colors hover:bg-[#315D58] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
                  >
                    <FileText className="h-4 w-4 text-[#D8B77A]" aria-hidden="true" />
                    <span>View CV</span>
                  </button>
                  <button
                    type="button"
                    onClick={openAndPrint}
                    className="inline-flex items-center justify-center gap-2 border border-[#142D30]/25 bg-[#FCFAF5] px-5 py-3 text-xs font-medium text-[#142D30] transition-colors hover:border-[#142D30] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
                  >
                    <Printer className="h-4 w-4 text-[#315D58]" aria-hidden="true" />
                    <span>Print or save as PDF</span>
                  </button>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#142D30]/70">
                  A full PDF CV is available on request via{' '}
                  <a
                    href={SITE_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#D8B77A] underline-offset-4 hover:text-[#142D30]"
                  >
                    LinkedIn
                  </a>{' '}
                  or <a href="#contact" className="underline decoration-[#D8B77A] underline-offset-4 hover:text-[#142D30]">email</a>.
                </p>
              </div>

              <div className="border border-[#142D30]/15 bg-[#FCFAF5] p-6">
                <p className="text-xs font-medium tracking-[0.12em] text-[#315D58]">
                  ESMT Leadership &amp; Community
                </p>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#142D30]/85">
                  {COMMUNITY_INVOLVEMENT.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {cvOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-title"
            className="cv-dialog fixed inset-0 z-50 flex items-center justify-center bg-[#142D30]/70 p-4 sm:p-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) setCvOpen(false);
            }}
          >
            <div className="cv-dialog-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#142D30]/20 bg-[#FCFAF5] p-6 sm:p-10">
              <div className="flex items-start justify-between gap-4 border-b border-[#142D30]/15 pb-5">
                <div>
                  <h3 id="cv-title" className="font-editorial text-3xl font-medium text-[#142D30]">
                    {SITE_PROFILE.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#315D58]">{SITE_PROFILE.positioning}</p>
                  <p className="mt-1 text-xs text-[#315D58]">
                    {SITE_PROFILE.location} · {SITE_PROFILE.email} · {SITE_PROFILE.linkedinLabel}
                  </p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setCvOpen(false)}
                  aria-label="Close CV"
                  className="no-print inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#142D30]/15 text-[#142D30] hover:bg-[#F5F1E8]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm text-[#142D30]">
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div key={item.id} className="border-b border-[#142D30]/10 pb-4 last:border-b-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-[#142D30]">{item.role}</h4>
                      <span className="font-mono text-xs tabular-nums text-[#315D58]">{item.period}</span>
                    </div>
                    <p className="text-xs font-medium text-[#315D58]">
                      {item.organization} · {item.location}
                      {item.engagement ? ` · ${item.engagement}` : ''}
                    </p>
                    {item.accomplishments.length > 0 && (
                      <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[#142D30]/85">
                        {item.accomplishments.map((bullet) => (
                          <li key={bullet}>• {bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                <div className="border-t border-[#142D30]/12 pt-4 text-xs leading-relaxed text-[#142D30]/85">
                  <p>
                    <span className="font-semibold text-[#142D30]">Languages: </span>
                    {SITE_PROFILE.languages.map((l) => `${l.language} (${l.proficiency})`).join(' · ')}
                  </p>
                  <p className="mt-1">
                    <span className="font-semibold text-[#142D30]">Community: </span>
                    {COMMUNITY_INVOLVEMENT.join(' · ')}
                  </p>
                </div>

                <div className="no-print flex flex-wrap items-center justify-end gap-3 border-t border-[#142D30]/15 pt-5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 bg-[#142D30] px-5 py-2.5 text-xs font-medium text-[#FCFAF5] hover:bg-[#315D58]"
                  >
                    <Printer className="h-4 w-4 text-[#D8B77A]" aria-hidden="true" />
                    <span>Print or save as PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCvOpen(false)}
                    className="border border-[#142D30]/20 px-5 py-2.5 text-xs font-medium text-[#142D30] hover:bg-[#F5F1E8]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
