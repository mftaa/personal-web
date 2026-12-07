'use client';
import { Home as HomeIcon, Zap, Briefcase, Grid3X3 } from 'lucide-react';
import { Dock } from './ui/Dock';

export const FloatingDock = () => {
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
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]">
      <Dock items={dockItems} />
    </div>
  );
};

