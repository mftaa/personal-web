'use client';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { Gallery } from './components/Gallery';
import { Dock } from './components/ui/Dock';
import { Squares } from './components/ui/Squares';
import { Home as HomeIcon, Zap, Briefcase, Grid3X3 } from 'lucide-react';

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const dockItems = [
    {
      icon: <HomeIcon className="w-5 h-5" />,
      label: 'Home',
      onClick: () => scrollToSection('home'),
    },
    {
      icon: <Zap className="w-5 h-5" />,
      label: 'Skills',
      onClick: () => scrollToSection('skills'),
    },
    {
      icon: <Briefcase className="w-5 h-5" />,
      label: 'Experience',
      onClick: () => scrollToSection('experience'),
    },
    {
      icon: <Grid3X3 className="w-5 h-5" />,
      label: 'Projects',
      onClick: () => scrollToSection('projects'),
    },
  ];

  return (
    <main className="min-h-screen bg-zinc-950 selection:bg-sky-500/30 relative isolate">
      <div className="fixed inset-0 -z-20 h-full w-full">
         <Squares 
            direction="diagonal"
            speed={0.3}
            squareSize={50}
            borderColor="rgba(255,255,255,0.02)" 
            hoverFillColor="rgba(255,255,255,0.05)"
            className="opacity-100"
         />
      </div>
      
      {/* Global Gradient Overlays */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(56,189,248,0.1),rgba(255,255,255,0))] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pb-32">
        <div id="home">
          <Hero />
        </div>
        <div id="skills" className="pt-10">
          <Skills />
        </div>
        <div id="experience" className="pt-10">
          <Timeline />
        </div>
        <div id="projects" className="pt-10">
          <Gallery />
        </div>
        
        <footer className="py-12 mt-20 text-center text-sm text-zinc-500 border-t border-zinc-800/50">
          <p className="flex items-center justify-center gap-2">
             &copy; {new Date().getFullYear()} Miftachussurur.
             <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
             Built with Next.js & Tailwind CSS
          </p>
        </footer>
      </div>
      
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]">
        <Dock items={dockItems} />
      </div>
    </main>
  );
}