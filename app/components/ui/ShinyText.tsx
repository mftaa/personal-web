'use client';
import { CSSProperties, FC } from 'react';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

export const ShinyText: FC<ShinyTextProps> = ({
  text,
  disabled = false,
  speed = 5,
  className = '',
}) => {
  const animationDuration = `${speed}s`;

  return (
    <div
      className={`relative inline-block text-transparent bg-clip-text ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(120deg, rgba(161, 161, 170, 0.85) 40%, rgba(255, 255, 255, 1) 50%, rgba(161, 161, 170, 0.85) 60%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        animation: !disabled ? `shine ${animationDuration} linear infinite` : 'none',
      } as CSSProperties}
    >
      {text}
      <style jsx>{`
        @keyframes shine {
          0% {
            background-position: 100%;
          }
          100% {
            background-position: -100%;
          }
        }
      `}</style>
    </div>
  );
};
