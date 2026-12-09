import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolioContent';

const NAV_LINKS = [
  { label: 'Experience', href: '/experience/' },
  { label: 'Consulting', href: '/consulting/' },
  { label: 'Enterprise Lab', href: '/enterprise-lab/' },
  { label: 'About', href: '/about/' },
];

const isActive = (path: string, href: string) => path === href || path.startsWith(href);

export function Navbar({ path }: { path: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#142D30]/12 bg-[#FCFAF5]/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
        <a
          href="/"
          aria-current={path === '/' ? 'page' : undefined}
          className="font-editorial text-xl font-semibold tracking-tight text-[#142D30] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315D58]"
        >
          {SITE_PROFILE.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#142D30]/80">
          {NAV_LINKS.map((link) => {
            const active = isActive(path, link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? (path === link.href ? 'page' : 'location') : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#142D30] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#D8B77A] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315D58] ${
                  active ? 'text-[#142D30] after:w-full' : 'after:w-0'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center bg-[#142D30] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FCFAF5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#315D58] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
          >
            Contact
          </a>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#142D30]/15 text-[#142D30] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-[#142D30]/10 bg-[#FCFAF5] px-6 py-5 md:hidden">
          <div className="flex flex-col space-y-1">
            {[{ label: 'Home', href: '/' }, ...NAV_LINKS].map((link) => {
              const active = link.href === '/' ? path === '/' : isActive(path, link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? (path === link.href ? 'page' : 'location') : undefined}
                  className={`py-2.5 text-base font-medium hover:text-[#315D58] ${
                    active ? 'text-[#142D30] underline decoration-[#D8B77A] decoration-2 underline-offset-8' : 'text-[#142D30]/85'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center bg-[#142D30] px-5 py-3 text-sm font-medium text-[#FCFAF5] hover:bg-[#315D58]"
              >
                Contact
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
