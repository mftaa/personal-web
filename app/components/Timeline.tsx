'use client';
import React from 'react';
import { portfolioData } from '../data/portfolio';
import { motion } from 'framer-motion';
import { Briefcase, Building2, GraduationCap } from 'lucide-react';

export const Timeline = () => {
  return (
    <section className="relative py-32 border-t border-zinc-800/50 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-20 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-black text-zinc-100 mb-4 tracking-tight">
          Journey & <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">Experience</span>
        </h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
          My professional path and leadership roles in technology and organizations.
        </p>
      </motion.div>
      
      <div className="max-w-4xl mx-auto relative z-10 px-4">
        <h3 className="text-2xl font-bold mb-10 text-zinc-200 flex items-center">
          <Briefcase className="w-6 h-6 mr-3 text-rose-500" />
          Professional Experience
        </h3>
        <div className="space-y-12 mb-20 relative">
          <div className="absolute left-[19px] md:left-[39px] top-4 bottom-4 w-px bg-gradient-to-b from-rose-500/50 via-zinc-800 to-transparent"></div>
          
          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-12 md:pl-24"
            >
              <div className="absolute left-0 md:left-5 top-1.5 w-10 h-10 rounded-full bg-zinc-950 border-2 border-rose-500 flex items-center justify-center shadow-[0_0_15px_rgba(225,29,72,0.5)]">
                 <Building2 className="w-4 h-4 text-rose-400" />
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center mb-2 gap-2 md:gap-4">
                <h4 className="text-xl font-bold text-zinc-100">{exp.role}</h4>
                <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
                <span className="text-rose-400 font-semibold">{exp.company}</span>
              </div>
              
              <span className="inline-block px-3 py-1 bg-zinc-900 text-zinc-400 rounded-md text-xs font-medium mb-4 border border-zinc-800">
                {exp.period}
              </span>
              
              <p className="text-zinc-400 leading-relaxed text-base">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mb-10 text-zinc-200 flex items-center mt-24">
          <GraduationCap className="w-6 h-6 mr-3 text-emerald-500" />
          Organization & Leadership
        </h3>
        <div className="space-y-12 relative">
          <div className="absolute left-[19px] md:left-[39px] top-4 bottom-4 w-px bg-gradient-to-b from-emerald-500/50 via-zinc-800 to-transparent"></div>
          
          {portfolioData.organizations.map((org, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-12 md:pl-24"
            >
              <div className="absolute left-0 md:left-5 top-1.5 w-10 h-10 rounded-full bg-zinc-950 border-2 border-emerald-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                 <Building2 className="w-4 h-4 text-emerald-400" />
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center mb-2 gap-2 md:gap-4">
                <h4 className="text-xl font-bold text-zinc-100">{org.role}</h4>
                <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
                <span className="text-emerald-400 font-semibold">{org.name}</span>
              </div>
              
              <span className="inline-block px-3 py-1 bg-zinc-900 text-zinc-400 rounded-md text-xs font-medium mb-4 border border-zinc-800">
                {org.period}
              </span>
              
              <p className="text-zinc-400 leading-relaxed text-base">
                {org.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
