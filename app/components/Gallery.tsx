'use client';
import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { motion, AnimatePresence } from 'framer-motion';
import { SpotlightCard } from './ui/SpotlightCard';
import { StarBorder } from './ui/StarBorder';
import { Award } from 'lucide-react';

type Project = typeof portfolioData.projects[0];
type Achievement = typeof portfolioData.achievements[0];

export const Gallery = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  return (
    <section className="relative py-20">

      {/* Achievements Section */}
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold mb-10 text-zinc-900 dark:text-zinc-100 flex items-center"
      >
        <span className="w-8 h-1 bg-[#d97706] mr-4 rounded-full"></span>
        Achievements
      </motion.h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 relative z-10">
        {portfolioData.achievements.map((ach, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="h-full cursor-pointer group"
            onClick={() => setSelectedAchievement(ach)}
          >
             <SpotlightCard 
                className="p-6 h-full rounded-2xl bg-white border border-zinc-200 shadow-sm dark:bg-zinc-900/50 dark:border-zinc-800 transition-all hover:scale-[1.02] hover:shadow-md"
                spotlightColor="rgba(217, 119, 6, 0.2)"
             >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm text-[#d97706] uppercase tracking-wider font-bold bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-full">{ach.result}</div>
                  <Award className="w-6 h-6 text-[#d97706] opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-[#d97706] transition-colors">{ach.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm font-medium mb-3">{ach.event}</p>
                <p className="text-zinc-500 text-sm leading-relaxed">{ach.description}</p>
             </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Projects Section */}
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold mb-10 text-zinc-900 dark:text-zinc-100 flex items-center"
      >
        <span className="w-8 h-1 bg-[#0284c7] mr-4 rounded-full"></span>
        Featured Projects
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {portfolioData.projects.map((project, index) => (
          <motion.div 
            key={index} 
            onClick={() => setSelectedProject(project)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group cursor-pointer h-full"
          >
            <SpotlightCard 
               className="h-full rounded-3xl overflow-hidden border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 p-0 shadow-sm hover:shadow-lg transition-all"
               spotlightColor="rgba(2, 132, 199, 0.2)"
            >
                <div className="aspect-video bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative">
                   <img 
                     src={project.thumbnail} 
                     alt={project.title} 
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <span className="text-white text-sm font-semibold flex items-center">
                        View Case Study
                        <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                   </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-3">
                     <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider bg-sky-50 dark:bg-sky-900/20 px-3 py-1 rounded-full">{project.category}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-[#0284c7] transition-colors">{project.title}</h3>
                  <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed line-clamp-2">{project.description}</p>
                </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-900/80 backdrop-blur-sm" 
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-zinc-950 rounded-[2rem] max-w-3xl w-full overflow-hidden shadow-2xl relative border border-zinc-200 dark:border-zinc-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-64 bg-zinc-100 dark:bg-zinc-900 relative">
                <img src={selectedProject.thumbnail} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent"></div>
                <button 
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2.5 bg-black/20 hover:bg-black/40 rounded-full text-white backdrop-blur-md transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
              </div>
              
              <div className="p-8 md:p-12 bg-white dark:bg-zinc-950 relative -mt-6 rounded-t-[2rem]">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 text-xs font-bold mb-4 uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-8">{selectedProject.title}</h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-8">
                      {'role' in selectedProject && selectedProject.role && (
                        <div className="inline-flex items-center px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg font-semibold text-sm">
                          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                          Role: {selectedProject.role}
                        </div>
                      )}
                      <div>
                        <h4 className="flex items-center text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                           <span className="w-4 h-1 bg-sky-500 rounded-full mr-2"></span>
                           About the Project
                        </h4>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-base">{selectedProject.description}</p>
                      </div>

                      <div className="p-6 bg-sky-50/50 dark:bg-sky-900/10 rounded-2xl border border-sky-100/50 dark:border-sky-900/20">
                        <h4 className="text-sm font-bold text-sky-700 dark:text-sky-400 mb-2">Outcome & Impact</h4>
                        <p className="text-zinc-700 dark:text-zinc-300 font-medium">{selectedProject.outcome}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 mb-4 uppercase tracking-widest">Technologies</h4>
                      <div className="flex flex-col gap-2">
                        {selectedProject.tech.map((t, i) => (
                          <span key={i} className="px-4 py-2 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-xl text-sm font-semibold border border-zinc-200/60 dark:border-zinc-800/60 flex items-center">
                            <span className="w-1.5 h-1.5 bg-zinc-300 dark:bg-zinc-600 rounded-full mr-3"></span>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievement Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-900/80 backdrop-blur-sm" 
            onClick={() => setSelectedAchievement(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-zinc-950 rounded-[2rem] max-w-4xl w-full overflow-hidden shadow-2xl relative border border-zinc-200 dark:border-zinc-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col md:flex-row">
                {/* Certificate Image Side */}
                <div className="w-full md:w-3/5 bg-zinc-100 dark:bg-zinc-900 relative min-h-[300px] md:min-h-[500px] flex items-center justify-center p-8">
                  <button 
                      onClick={() => setSelectedAchievement(null)}
                      className="absolute top-4 right-4 md:hidden p-2.5 bg-black/20 hover:bg-black/40 rounded-full text-white backdrop-blur-md z-10"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                  </button>
                  <img 
                    src={selectedAchievement.certificate} 
                    alt={`Certificate for ${selectedAchievement.title}`} 
                    className="w-full h-auto max-h-full object-contain rounded-lg shadow-xl" 
                  />
                </div>
                
                {/* Content Side */}
                <div className="w-full md:w-2/5 p-8 md:p-10 flex flex-col justify-center relative bg-white dark:bg-zinc-950">
                   <button 
                      onClick={() => setSelectedAchievement(null)}
                      className="hidden md:block absolute top-6 right-6 p-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-full text-zinc-500 transition-all"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                  </button>

                  <div className="text-sm text-[#d97706] uppercase tracking-wider font-bold mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    {selectedAchievement.result}
                  </div>
                  <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">{selectedAchievement.title}</h3>
                  <p className="text-zinc-800 dark:text-zinc-200 font-medium mb-6 text-lg border-l-4 border-[#d97706] pl-4">{selectedAchievement.event}</p>
                  
                  <div className="mb-8">
                    <h4 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 mb-2 uppercase tracking-widest">Details</h4>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{selectedAchievement.description}</p>
                  </div>

                  <p className="text-xs text-zinc-400 italic mt-auto pt-8">
                    *Placeholder certificate shown. Update in portfolioData.ts when real certificate is ready.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
