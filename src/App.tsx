import { Navbar } from './components/Navbar';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ConsultingPage } from './pages/ConsultingPage';
import { CasePage } from './pages/CasePage';
import { EnterpriseLabPage } from './pages/EnterpriseLabPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CASE_STUDIES } from './data/portfolioContent';

/** Each route is a real static file (see src/routes.ts and vite.config.ts); the app only picks the page for the path. */
function pageFor(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/experience/') return <ExperiencePage />;
  if (path === '/consulting/') return <ConsultingPage />;
  if (path === '/enterprise-lab/') return <EnterpriseLabPage />;
  if (path === '/about/') return <AboutPage />;
  const caseMatch = path.match(/^\/consulting\/([a-z0-9-]+)\/$/);
  if (caseMatch) {
    const study = CASE_STUDIES.find((c) => c.slug === caseMatch[1]);
    if (study) return <CasePage study={study} />;
  }
  return <NotFoundPage />;
}

export default function App({ path }: { path: string }) {
  return (
    <div className="min-h-screen bg-[#FCFAF5] text-[#142D30]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#142D30] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#FCFAF5]"
      >
        Skip to main content
      </a>

      <Navbar path={path} />

      <main id="main-content">{pageFor(path)}</main>

      <ContactSection />
      <Footer />
    </div>
  );
}
