import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { Gallery } from './components/Gallery';
import { FloatingDock } from './components/FloatingDock';
import { AOSInit } from './components/AOSInit';
import { Squares } from './components/ui/Squares';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 selection:bg-sky-500/30 relative isolate overflow-x-clip">
      <AOSInit />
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
            Built with Next.js &amp; Tailwind CSS
          </p>
        </footer>
      </div>

      <FloatingDock />
    </main>
  );
}
