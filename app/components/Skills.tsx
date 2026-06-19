'use client';
import React from 'react';
import { portfolioData } from '../data/portfolio';
import { motion } from 'framer-motion';
import { SpotlightCard } from './ui/SpotlightCard';
import { LayoutGrid, Smartphone, Cpu, BrainCircuit, Gamepad2, Database, Wrench, Users } from 'lucide-react';

const icons: Record<string, React.ReactNode> = {
  "Web Development": <LayoutGrid className="w-8 h-8 mb-4 text-[#059669]" />,
  "Mobile App": <Smartphone className="w-8 h-8 mb-4 text-blue-500" />,
  "Internet of Things": <Cpu className="w-8 h-8 mb-4 text-orange-500" />,
  "Artificial Intelligence": <BrainCircuit className="w-8 h-8 mb-4 text-purple-500" />,
  "Game Development": <Gamepad2 className="w-8 h-8 mb-4 text-pink-500" />,
  "Databases": <Database className="w-8 h-8 mb-4 text-indigo-500" />,
  "Tools & DevOps": <Wrench className="w-8 h-8 mb-4 text-yellow-500" />,
  "Soft Skills": <Users className="w-8 h-8 mb-4 text-teal-500" />
};

const SkillCard = ({ title, skills, className, index }: { title: string; skills: string[]; className?: string; index: number }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95, y: 10 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.05 }}
    className={`h-full ${className}`}
  >
    <SpotlightCard 
      className="p-6 md:p-8 h-full rounded-3xl bg-zinc-50 border border-zinc-200 dark:bg-zinc-900/40 dark:border-zinc-800 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow"
      spotlightColor="rgba(255, 255, 255, 0.05)"
    >
      <div className="relative z-10 flex flex-col h-full">
        {icons[title]}
        <h3 className="text-xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">{title}</h3>
        <div className="flex flex-wrap gap-2 mt-auto">
          {skills.map((skill, idx) => (
            <span key={idx} className="px-3 py-1.5 bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg text-sm font-medium shadow-sm">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </SpotlightCard>
  </motion.div>
);

export const Skills = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center mb-4 tracking-tight">
          <span className="w-10 h-1.5 bg-[#059669] mr-4 rounded-full"></span>
          Technical Arsenal
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl text-lg pl-14">
          A comprehensive toolkit I use to build scalable, high-performance applications across web, mobile, and IoT platforms.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 relative z-10 auto-rows-[minmax(200px,auto)]">
        <SkillCard 
          index={0}
          title="Web Development" 
          skills={portfolioData.skills.web} 
          className="md:col-span-2 md:row-span-2"
        />
        <SkillCard 
          index={1} 
          title="Mobile App" 
          skills={portfolioData.skills.mobile} 
          className="md:col-span-1 md:row-span-1"
        />
        <SkillCard 
          index={2} 
          title="Internet of Things" 
          skills={portfolioData.skills.IoT} 
          className="md:col-span-1 md:row-span-1"
        />
        <SkillCard 
          index={3} 
          title="Artificial Intelligence" 
          skills={portfolioData.skills.ai} 
          className="md:col-span-1 md:row-span-2"
        />
        <SkillCard 
          index={4} 
          title="Databases" 
          skills={portfolioData.skills.databases} 
          className="md:col-span-1 md:row-span-1"
        />
        <SkillCard 
          index={5} 
          title="Tools & DevOps" 
          skills={portfolioData.skills.tools} 
          className="md:col-span-2 md:row-span-1"
        />
        <SkillCard 
          index={6} 
          title="Game Development" 
          skills={portfolioData.skills.game} 
          className="md:col-span-1 md:row-span-1"
        />
        <SkillCard 
          index={7} 
          title="Soft Skills" 
          skills={portfolioData.skills.soft} 
          className="md:col-span-3 md:row-span-1"
        />
      </div>
    </section>
  );
};