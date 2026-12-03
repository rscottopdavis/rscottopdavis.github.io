import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ConsultingSection } from './components/ConsultingSection';
import { EnterpriseLabSection } from './components/EnterpriseLabSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FCFAF5] text-[#142D30]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#142D30] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#FCFAF5]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <ExperienceSection />
        <ConsultingSection />
        <EnterpriseLabSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
