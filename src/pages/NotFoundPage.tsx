import { HOME_DESTINATIONS } from '../data/portfolioContent';
import { PageIntro, textLink } from '../components/PageIntro';

export function NotFoundPage() {
  return (
    <section className="bg-[#FCFAF5]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <PageIntro label="Page not found" title="This page does not exist.">
          <p>
            It may have moved when the site was reorganized. Try one of these, or the{' '}
            <a href="/" className={textLink}>home page</a>.
          </p>
        </PageIntro>
        <ul className="mt-8 space-y-3 text-sm">
          {HOME_DESTINATIONS.map((d) => (
            <li key={d.href}>
              <a href={d.href} className={`font-medium text-[#142D30] ${textLink}`}>{d.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
