import { Download, FileText } from 'lucide-react';
import {
  COMMUNITY_INVOLVEMENT,
  EXPERIENCE_TIMELINE,
  INDEPENDENT_PROJECT,
  SITE_PROFILE,
  type TimelineEntry,
} from '../data/portfolioContent';
import { PageIntro, textLink } from '../components/PageIntro';

const professional = EXPERIENCE_TIMELINE.filter((e) => e.category === 'Commercial & Operations');
const education = EXPERIENCE_TIMELINE.filter((e) => e.category === 'Education');

function CvButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={SITE_PROFILE.cvPdf}
        target="_blank"
        rel="noopener"
        className="inline-flex items-center justify-center gap-2 bg-[#142D30] px-5 py-3 text-xs font-medium text-[#FCFAF5] transition-colors hover:bg-[#315D58] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
      >
        <FileText className="h-4 w-4 text-[#D8B77A]" aria-hidden="true" />
        <span>View CV</span>
        <span className="sr-only">(PDF, opens in a new tab)</span>
      </a>
      <a
        href={SITE_PROFILE.cvPdf}
        download={SITE_PROFILE.cvDownloadName}
        className="inline-flex items-center justify-center gap-2 border border-[#142D30]/25 bg-[#FCFAF5] px-5 py-3 text-xs font-medium text-[#142D30] transition-colors hover:border-[#142D30] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
      >
        <Download className="h-4 w-4 text-[#315D58]" aria-hidden="true" />
        <span>Download CV</span>
        <span className="sr-only">(PDF)</span>
      </a>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-4 space-y-2 text-sm leading-[1.65] text-[#142D30]/85">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D8B77A]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Role({ entry, bullets }: { entry: TimelineEntry; bullets: string[] }) {
  return (
    <article id={entry.id} className="scroll-mt-24 py-8 first:pt-6 last:pb-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#315D58]">
        <span className="font-mono font-medium tabular-nums">{entry.period}</span>
        <span aria-hidden="true">·</span>
        <span>{entry.location}</span>
        {entry.engagement && (
          <>
            <span aria-hidden="true">·</span>
            <span className="border border-[#D8B77A] bg-[#F5F1E8] px-2 py-0.5 font-medium text-[#142D30]">{entry.engagement}</span>
          </>
        )}
      </div>
      <h3 className="mt-2 font-editorial text-xl font-medium text-[#142D30] sm:text-2xl">{entry.role}</h3>
      <p className="mt-1 text-sm font-semibold text-[#315D58]">
        {entry.organization}
        {entry.organizationNote && <span className="font-normal text-[#142D30]/70"> · {entry.organizationNote}</span>}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-[#142D30]/80">{entry.scope}</p>
      <Bullets items={bullets} />
    </article>
  );
}

const sectionHeading = 'font-sans text-xs font-medium tracking-[0.14em] text-[#315D58]';

export function ExperiencePage() {
  return (
    <section id="experience" className="bg-[#FCFAF5]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <PageIntro label="Experience & CV" title="Career, Leadership & Education" aside={<CvButtons />}>
          <p>
            More than ten years of commercial leadership across territory growth, national accounts, post-acquisition
            integration and international expansion, now continuing with a full-time MBA at ESMT Berlin.
          </p>
        </PageIntro>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className={sectionHeading}>Professional experience</h2>
            <div className="mt-2 divide-y divide-[#142D30]/12 border-b border-[#142D30]/12">
              {professional.map((entry) => (
                <Role key={entry.id} entry={entry} bullets={entry.accomplishments} />
              ))}
            </div>

            <h2 id="education" className={`${sectionHeading} mt-12 scroll-mt-24`}>Education</h2>
            <div className="mt-2 divide-y divide-[#142D30]/12 border-b border-[#142D30]/12">
              {education.map((entry) => (
                // The MBA keeps its consulting-team result; community roles are listed once, in the sidebar.
                <Role key={entry.id} entry={entry} bullets={entry.id === 'esmt-mba' ? entry.accomplishments.slice(0, 1) : entry.accomplishments} />
              ))}
            </div>

            <h2 id="independent-project" className={`${sectionHeading} mt-12 scroll-mt-24`}>Independent project</h2>
            <div className="mt-4 border border-[#142D30]/15 bg-[#F5F1E8]/60 p-6">
              <p className="text-xs text-[#315D58]">
                <span className="font-mono font-medium tabular-nums">{INDEPENDENT_PROJECT.period}</span> · {INDEPENDENT_PROJECT.kind}
              </p>
              <h3 className="mt-1.5 font-editorial text-xl font-medium text-[#142D30]">{INDEPENDENT_PROJECT.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#142D30]/80">{INDEPENDENT_PROJECT.summary}</p>
              <a href="/enterprise-lab/" className={`mt-3 inline-block text-xs font-medium text-[#142D30] ${textLink}`}>
                About the lab
              </a>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div className="border border-[#142D30]/15 bg-[#F5F1E8] p-7">
                <p className="text-xs font-medium tracking-[0.14em] text-[#315D58]">Curriculum Vitae</p>
                <p className="mt-2 font-editorial text-2xl font-medium text-[#142D30]">{SITE_PROFILE.name}</p>
                <dl className="mt-5 space-y-3 border-t border-[#142D30]/12 pt-5 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#315D58]">Education</dt>
                    <dd className="text-right font-medium text-[#142D30]">MBA · ESMT Berlin (Class of 2027)</dd>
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
                <div className="mt-6">
                  <CvButtons />
                </div>
                <p className="mt-3 text-xs text-[#142D30]/65">One-page PDF, the same file for viewing and download.</p>
              </div>

              <div className="border border-[#142D30]/15 bg-[#FCFAF5] p-6">
                <h2 className="text-xs font-medium tracking-[0.12em] text-[#315D58]">ESMT Leadership &amp; Community</h2>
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
    </section>
  );
}
