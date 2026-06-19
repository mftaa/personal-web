'use client';
import React from 'react';
import { portfolioData } from '../data/portfolio';
import { motion } from 'framer-motion';
import { DecryptedText } from './ui/DecryptedText';
import { ShinyText } from './ui/ShinyText';
import { Magnet } from './ui/Magnet';
import { Particles } from './ui/Particles';
import { StarBorder } from './ui/StarBorder';
import { Mail, ArrowDown, Download } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[95vh] pt-20 pb-10 overflow-hidden">
      <Particles className="absolute inset-0 -z-10 opacity-40" quantity={80} staticity={30} ease={50} color="#38bdf8" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-sky-500/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", type: "spring", bounce: 0.4 }}
        className="relative mb-10 z-10"
      >
        <div className="w-40 h-40 md:w-52 md:h-52 rounded-full p-1.5 md:p-2 bg-gradient-to-br from-sky-400 via-indigo-500 to-purple-600 shadow-2xl shadow-sky-500/30">
          <img
            src={portfolioData.personal.avatar}
            alt={portfolioData.personal.name}
            className="w-full h-full object-cover rounded-full border-4 border-zinc-950"
          />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="flex flex-col items-center text-center space-y-6 z-10 max-w-4xl px-4"
      >
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-md">
           <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-3"></span>
           <span className="text-sm font-medium text-zinc-300">Available for new opportunities</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-zinc-100 flex flex-col gap-2">
          <span>Hello, I'm</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 pb-2">
             <DecryptedText 
                text={portfolioData.personal.name} 
                speed={80}
                maxIterations={15}
                revealDirection="center"
                animateOn="view"
                className="font-black"
             />
          </span>
        </h1>
        
        <div className="text-xl md:text-3xl font-medium text-zinc-400 mt-2">
           <ShinyText 
              text={portfolioData.personal.role} 
              speed={3} 
              className="font-medium"
           />
        </div>

        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed mt-6">
          {portfolioData.personal.subHeadline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 pt-10">
          <Magnet padding={50} magnetStrength={5}>
            <a href={portfolioData.personal.contact.resume} target="_blank" rel="noopener noreferrer" className="block">
              <StarBorder as="div" color="#10b981" speed="3s">
                <div className="px-6 py-3 md:px-8 md:py-4 font-bold text-white flex items-center gap-3">
                  <Download className="w-5 h-5" />
                  Download CV
                </div>
              </StarBorder>
            </a>
          </Magnet>

          <Magnet padding={50} magnetStrength={5}>
            <a href={portfolioData.personal.contact.linkedin} target="_blank" rel="noopener noreferrer" className="block">
              <StarBorder as="div" color="#0ea5e9" speed="3s">
                <div className="px-6 py-3 md:px-8 md:py-4 font-semibold text-white flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                  LinkedIn
                </div>
              </StarBorder>
            </a>
          </Magnet>

          <Magnet padding={50} magnetStrength={5}>
            <a href={portfolioData.personal.contact.github} target="_blank" rel="noopener noreferrer" className="block">
              <StarBorder as="div" color="#a855f7" speed="3s">
                <div className="px-6 py-3 md:px-8 md:py-4 font-semibold text-white flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  GitHub
                </div>
              </StarBorder>
            </a>
          </Magnet>
          
          <Magnet padding={50} magnetStrength={5}>
            <a
              href={portfolioData.personal.contact.email}
              className="px-6 py-3 md:px-8 md:py-4 rounded-[20px] bg-white text-zinc-950 font-bold hover:bg-zinc-200 transition-colors shadow-xl shadow-white/10 flex items-center gap-3"
            >
              <Mail className="w-5 h-5" />
              Email
            </a>
          </Magnet>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-28 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer z-20"
        onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-900/80 backdrop-blur-sm text-zinc-400 hover:text-sky-400 hover:border-sky-500/50 transition-colors shadow-lg">
           <ArrowDown className="w-6 h-6" />
        </div>
      </motion.div>
    </section>
  );
};
