import { AgentsOverlay } from './components/AgentsOverlay';
import { CampusAndAthleticsSection } from './components/CampusAndAthleticsSection';
import { ContactFooter } from './components/ContactFooter';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { AgentTimelineProvider } from './context/AgentTimelineContext';

export default function App() {
  return (
    <AgentTimelineProvider>
      <div className="min-h-screen bg-[#060606] text-white">
        <AgentsOverlay />
        <Navbar />
        <main>
          <HeroSection />
          <ProjectsSection />
          <CampusAndAthleticsSection />
          <GallerySection />
        </main>
        <ContactFooter />
      </div>
    </AgentTimelineProvider>
  );
}
