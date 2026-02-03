'use client';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { Gallery } from './components/Gallery';
import { Dock } from './components/ui/Dock';
import { Squares } from './components/ui/Squares';

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const dockItems = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      ),
      label: 'Home',
      onClick: () => scrollToSection('home'),
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 21a8 8 0 0 1 13.292-6"/><circle cx="10" cy="8" r="5"/><path d="M22 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/></svg>
      ),
      label: 'Skills',
      onClick: () => scrollToSection('skills'),
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
      ),
      label: 'Experience',
      onClick: () => scrollToSection('experience'),
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>
      ),
      label: 'Projects',
      onClick: () => scrollToSection('projects'),
    },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-black selection:bg-indigo-200 dark:selection:bg-indigo-900 relative isolate ">
      <div className="absolute inset-0 -z-20 h-full w-full">
         <Squares 
            direction="diagonal"
            speed={0.5}
            squareSize={40}
            borderColor="#999" 
            hoverFillColor="#555"
            className="opacity-20"
         />
      </div>
      <div className="max-w-6xl mx-auto px-6 sm:px-8 pb-32">
        <div id="home">
          <div className="section-blob bg-primary -top-20 -left-20"></div>
          <Hero />
        </div>
        <div id="skills">
          <div className="section-blob bg-[#059669] -right-20 opacity-10"></div>
          <Skills />
        </div>
        <div className="section-blob bg-[#e11d48] top-1/2 -left-40 opacity-10"></div>
        <div id="experience">
          <Timeline />
        </div>
        <div id="projects">
          <Gallery />
        </div>
        <footer className="py-10 text-center text-sm text-zinc-500 border-t border-zinc-100 dark:border-zinc-800">
          <p>&copy; {new Date().getFullYear()} Miftachussurur. Built with Next.js & Tailwind CSS.</p>
        </footer>
      </div>
      
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <Dock items={dockItems} />
      </div>
    </main>
  );
}