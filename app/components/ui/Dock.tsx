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
  mouseX: MotionValue<number>;
  children: React.ReactNode;
  label: string;
  className?: string;
  onClick?: () => void;
}

const DockItem = ({ mouseX, children, label, className = '', onClick }: DockItemProps) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 72, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={label}
      style={{ width }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`relative aspect-square rounded-full flex items-center justify-center cursor-pointer bg-zinc-800/80 border border-white/15 backdrop-blur-md shadow-lg text-zinc-200 hover:bg-zinc-700/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 transition-colors ${className}`}
      onClick={onClick}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-900 border border-zinc-700 px-2.5 py-1 text-xs font-medium text-zinc-100 shadow-lg"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      <div className="w-full h-full p-2 flex items-center justify-center">
        {children}
      </div>
    </motion.button>
  );
};

interface DockProps {
  items: { icon: React.ReactNode; label: string; onClick: () => void }[];
  className?: string;
}

export const Dock = ({ items, className = '' }: DockProps) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <nav
      aria-label="Section navigation"
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={`flex h-16 items-end gap-4 rounded-2xl bg-neutral-900/75 px-4 pb-3 border border-neutral-800 backdrop-blur-xl shadow-2xl ${className}`}
    >
      {items.map((item) => (
        <DockItem key={item.label} mouseX={mouseX} label={item.label} onClick={item.onClick}>
          {item.icon}
        </DockItem>
      ))}
    </nav>
  );
};
