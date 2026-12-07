'use client';
import { useEffect, useState, useRef, useCallback } from 'react';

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
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const revealedIndices = useRef(new Set<number>());
  const iterationCount = useRef(0);

  const getNextRevealIndex = useCallback(
    (revealed: Set<number>): number | null => {
      const length = text.length;
      if (revealDirection === 'start') {
        for (let i = 0; i < length; i++) {
          if (!revealed.has(i) && text[i] !== ' ') return i;
        }
      } else if (revealDirection === 'end') {
        for (let i = length - 1; i >= 0; i--) {
          if (!revealed.has(i) && text[i] !== ' ') return i;
        }
      } else {
        const center = Math.floor(length / 2);
        for (let offset = 0; offset <= length; offset++) {
          const left = center - offset;
          const right = center + offset;
          if (left >= 0 && !revealed.has(left) && text[left] !== ' ') return left;
          if (right < length && !revealed.has(right) && text[right] !== ' ') return right;
        }
      }
      return null;
    },
    [text, revealDirection]
  );

  const startScrambling = useCallback(() => {
    iterationCount.current = 0;
    revealedIndices.current.clear();

    if (intervalRef.current) clearInterval(intervalRef.current);

    const charPool = useOriginalCharsOnly
      ? Array.from(new Set(text.replace(/\s+/g, '').split(''))).join('') || characters
      : characters;

    const nonSpaceCount = text.replace(/\s+/g, '').length;

    intervalRef.current = setInterval(() => {
      iterationCount.current += 1;

      if (sequential) {
        const nextIdx = getNextRevealIndex(revealedIndices.current);
        if (nextIdx !== null) {
          revealedIndices.current.add(nextIdx);
        }
      } else if (iterationCount.current >= maxIterations) {
        const nextIdx = getNextRevealIndex(revealedIndices.current);
        if (nextIdx !== null) {
          revealedIndices.current.add(nextIdx);
        }
      }

      const nextText = text
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (revealedIndices.current.has(index)) return char;
          if (!sequential && iterationCount.current >= maxIterations && Math.random() < 0.25) {
            revealedIndices.current.add(index);
            return char;
          }
          return charPool[Math.floor(Math.random() * charPool.length)];
        })
        .join('');

      setDisplayText(nextText);

      if (revealedIndices.current.size >= nonSpaceCount) {
        setDisplayText(text);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }
    }, speed);
  }, [text, speed, maxIterations, sequential, useOriginalCharsOnly, characters, getNextRevealIndex]);

  useEffect(() => {
    if (animateOn === 'view') {
      startScrambling();
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [animateOn, startScrambling]);

  return (
    <span
      className={`inline-block whitespace-pre-wrap ${parentClassName}`}
      onMouseEnter={animateOn === 'hover' ? startScrambling : undefined}
    >
      <span className={className}>{displayText}</span>
    </span>
  );
};
