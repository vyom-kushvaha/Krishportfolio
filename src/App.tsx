import { MotionConfig } from 'motion/react';
import { HeroAboutStage } from './components/HeroAboutStage';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactFooter } from './components/ContactFooter';
import { SectionRail } from './components/SectionRail';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-studio"
      >
        Skip to content
      </a>

      <SectionRail />

      <main id="main-content" tabIndex={-1} className="relative">
        <div className="relative">
          <HeroAboutStage />

          <div className="relative z-20">
            <ProjectsSection />
            <ServicesSection />
          </div>
        </div>
      </main>

      <ContactFooter />
    </MotionConfig>
  );
}

export default App;
