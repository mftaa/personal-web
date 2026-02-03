'use client';
import React from 'react';
import { portfolioData } from '../data/portfolio';
import { motion } from 'framer-motion';
import { BlurText } from './ui/BlurText'; // Keeping it if needed for other parts, but replacing name with DecryptedText
import { DecryptedText } from './ui/DecryptedText';
import { ShinyText } from './ui/ShinyText';
import { TiltedCard } from './ui/TiltedCard';
import { Magnet } from './ui/Magnet';
import { Particles } from './ui/Particles';

export const Hero = () => {
  return (
    <section className="relative flex flex-col-reverse md:flex-row items-center justify-between min-h-[80vh] py-20 gap-10 overflow-hidden ">
      <Particles className="absolute inset-0 -z-10 opacity-30 dark:opacity-50" quantity={50} staticity={40} ease={50} />
      
      
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 flex flex-col items-start space-y-6 z-10"
      >
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex flex-wrap gap-x-3">
          Hello, I'm 
          <span className="text-primary inline-block">
             <DecryptedText 
                text={portfolioData.personal.name} 
                speed={100}
                maxIterations={20}
                revealDirection="center"
                animateOn="view"
                className="text-primary font-bold"
                parentClassName="inline-block"
             />
          </span>
        </h1>
        
        <div className="text-2xl sm:text-3xl font-medium text-zinc-700 dark:text-zinc-300">
           <ShinyText 
              text={portfolioData.personal.role} 
              speed={3} 
              className="font-medium"
           />
        </div>

        <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
          {portfolioData.personal.subHeadline}
        </p>
        <div className="flex gap-4 pt-4">
          <Magnet padding={50} magnetStrength={3}>
            <a
              href={portfolioData.personal.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/25 inline-block"
            >
              GitHub
            </a>
          </Magnet>
          
          <Magnet padding={50} magnetStrength={3}>
            <a
              href={portfolioData.personal.contact.email}
              className="px-6 py-3 rounded-full border-2 border-zinc-200 text-zinc-900 font-medium hover:border-primary hover:text-primary transition-colors dark:border-zinc-800 dark:text-zinc-100 dark:hover:border-primary dark:hover:text-primary inline-block"
            >
              Contact Me
            </a>
          </Magnet>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="flex-1 flex justify-center md:justify-end"
      >
        <TiltedCard className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
          <div className="absolute inset-0 rounded-full blur-2xl transform translate-x-4 translate-y-4 "></div>
          <img
            src={portfolioData.personal.avatar}
            alt={portfolioData.personal.name}
            className="relative w-full h-full object-cover rounded-full border-4 border-white dark:border-zinc-900 shadow-md"
          />
        </TiltedCard>
      </motion.div>
    </section>
  );
};
