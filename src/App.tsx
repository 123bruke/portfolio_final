import { useState } from 'react';
import './portfolio-cleanup.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import JourneyTimeline from './components/JourneyTimeline';
import SkillsSection from './components/SkillsSection';
import FeaturedProjects from './components/FeaturedProjects';
import FullStackArchitecture from './components/FullStackArchitecture';
import ProblemSolver from './components/ProblemSolver';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import DevConsoleWidget from './components/DevConsoleWidget';
import { Project } from './types';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen relative flex flex-col transition-colors duration-200 overflow-x-hidden ${theme === 'dark' ? 'bg-zinc-950 text-white bg-clean-grid-dark selection:bg-white selection:text-black' : 'bg-[#fafafa] text-black bg-clean-grid-light selection:bg-black selection:text-white'}`}>
      <Navbar onOpenResume={() => setIsResumeOpen(true)} onOpenConsole={() => setIsConsoleOpen(true)} />
      <main className="flex-grow relative z-10">
        <Hero onOpenResume={() => setIsResumeOpen(true)} onOpenConsole={() => setIsConsoleOpen(true)} />
        <About />
        <JourneyTimeline />
        <SkillsSection />
        <FeaturedProjects onSelectProject={(project) => setSelectedProject(project)} />
        <FullStackArchitecture />
        <ProblemSolver />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      <DevConsoleWidget isOpen={isConsoleOpen} onClose={() => setIsConsoleOpen(false)} onOpenResume={() => { setIsConsoleOpen(false); setIsResumeOpen(true); }} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
