'use client';
import {
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import { useRef, useState } from 'react';

interface DockItemProps {
  mouseX: MotionValue;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const DockItem = ({ mouseX, children, className, onClick }: DockItemProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className={`aspect-square rounded-full flex items-center justify-center cursor-pointer bg-white/10 border border-white/20 backdrop-blur-md shadow-lg hover:bg-white/20 dark:bg-black/10 dark:border-white/10 dark:hover:bg-white/10 ${className}`}
      onClick={onClick}
    >
      <div className="w-full h-full p-2 flex items-center justify-center">
        {children}
      </div>
    </motion.div>
  );
};

interface DockProps {
  items: { icon: React.ReactNode; label: string; onClick: () => void }[];
  className?: string;
}

export const Dock = ({ items, className }: DockProps) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={`flex h-16 items-end gap-4 rounded-2xl bg-gray-50/50 px-4 pb-3 border border-gray-200 dark:bg-neutral-900/50 dark:border-neutral-800 backdrop-blur-xl ${className}`}
    >
      {items.map((item, idx) => (
        <DockItem key={idx} mouseX={mouseX} onClick={item.onClick}>
           {/* Tooltip logic can be added here */}
          {item.icon}
        </DockItem>
      ))}
    </motion.div>
  );
};
