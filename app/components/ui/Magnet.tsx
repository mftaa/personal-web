'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import React, { useRef } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  disabled?: boolean;
  magnetStrength?: number;
  activeTransition?: any;
  inactiveTransition?: any;
  wrapperClassName?: string;
  innerClassName?: string;
}

export const Magnet = ({
  children,
  padding = 100,
  disabled = false,
  magnetStrength = 2,
  activeTransition = { type: 'spring', damping: 15, stiffness: 400 },
  inactiveTransition = { type: 'spring', damping: 15, stiffness: 150 },
  wrapperClassName = '',
  innerClassName = '',
}: MagnetProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, activeTransition);
  const mouseY = useSpring(y, activeTransition);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;

    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;

    if (Math.abs(distX) < width / 2 + padding && Math.abs(distY) < height / 2 + padding) {
      x.set(distX / magnetStrength);
      y.set(distY / magnetStrength);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: mouseX, y: mouseY }}
      transition={inactiveTransition}
      className={`${wrapperClassName}`}
    >
       <div className={innerClassName}>
        {children}
       </div>
    </motion.div>
  );
};
