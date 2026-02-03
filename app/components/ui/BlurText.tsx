'use client';
import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useAnimation, Variant } from 'framer-motion';

interface BlurTextProps {
  text: string;
  className?: string;
  variant?: {
    hidden: { filter: string; opacity: number; y: number };
    visible: { filter: string; opacity: number; y: number };
  };
  duration?: number;
  delay?: number;
  threshold?: number;
  once?: boolean;
}

const defaultVariants = {
  hidden: { filter: 'blur(10px)', opacity: 0, y: 20 },
  visible: { filter: 'blur(0px)', opacity: 1, y: 0 },
};

export const BlurText = ({
  text,
  className = '',
  variant = defaultVariants,
  duration = 0.4,
  delay = 0.1,
  threshold = 0.1,
  once = true,
}: BlurTextProps) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { amount: threshold, once });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else if (!once) {
      controls.start('hidden');
    }
  }, [inView, controls, once]);

  const words = text.split(' ');

  return (
    <motion.h2
      ref={ref}
      initial="hidden"
      animate={controls}
      className={className}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block mr-[0.25em]">
          {word.split('').map((char, index) => (
            <motion.span
              key={index}
              variants={variant as any}
              transition={{
                duration,
                delay: i * delay + index * 0.05,
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h2>
  );
};
