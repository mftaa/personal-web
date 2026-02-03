'use client';
import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  sequential?: boolean;
  revealDirection?: 'start' | 'end' | 'center';
  useOriginalCharsOnly?: boolean;
  characters?: string;
  className?: string;  
  parentClassName?: string;
  animateOn?: 'view' | 'hover';
}

export const DecryptedText = ({
  text,
  speed = 50,
  maxIterations = 10,
  sequential = false,
  revealDirection = 'start',
  useOriginalCharsOnly = false,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+',
  className = '',
  parentClassName = '',
  animateOn = 'hover',
}: DecryptedTextProps) => {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const [isScrambling, setIsScrambling] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const revealedIndices = useRef(new Set<number>());
  const iterationCount = useRef(0);

  useEffect(() => {
    const handleMouseOver = () => {
      setIsHovering(true);
      if (!isScrambling) startScrambling();
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      // Optional: Stop scrambling immediately or let it finish
    };

    if (animateOn === 'view') {
        startScrambling();
    }
    
    // We only attach hover listeners if animateOn is hover. 
    // However, the parent usually handles the trigger, but here we can return handlers.
    // For simplicity, we'll expose a wrapper.

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [text, animateOn]);

  const startScrambling = () => {
    setIsScrambling(true);
    iterationCount.current = 0;
    revealedIndices.current.clear();

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText((currentText) => {
        const nextText = text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (revealedIndices.current.has(index)) return char;

            if (Math.random() < 0.1) { // Chance to reveal
                // Logic to reveal based on direction could be added here
                // For now simple random reveal
                if(iterationCount.current < maxIterations) {
                     return characters[Math.floor(Math.random() * characters.length)];
                }
                revealedIndices.current.add(index);
                return char;
            }
            
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('');

        iterationCount.current++;
        
        if (revealedIndices.current.size === text.length) {
            setIsScrambling(false);
            if(intervalRef.current) clearInterval(intervalRef.current);
        }

        return nextText;
      });
    }, speed);
  };

  return (
    <span 
        className={`inline-block whitespace-pre-wrap ${parentClassName}`}
        onMouseEnter={animateOn === 'hover' ? startScrambling : undefined}
    >
      <span className={className}>{displayText}</span>
    </span>
  );
};
