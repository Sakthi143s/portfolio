import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import { BootSequence } from './components/BootSequence';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { SkillsRadar } from './components/SkillsRadar';
import { StatsSection } from './components/StatsSection';
import { ContactCTA } from './components/ContactCTA';

function App() {
  const [booting, setBooting] = useState(true);

  return (
    <>
      <AnimatePresence>
        {booting && <BootSequence key="boot" onComplete={() => setBooting(false)} />}
      </AnimatePresence>

      {!booting && (
        <>
          <ParticleBackground />
          <Navbar />
          <main>
            <HeroSection />
            <ExperienceTimeline />
            <EducationSection />
            <ProjectsSection />
            <CertificationsSection />
            <SkillsRadar />
            <StatsSection />
            <ContactCTA />
          </main>
        </>
      )}
    </>
  );
}

export default App;
