import React from 'react';
import { clsx } from 'clsx';

type GlowTextColor = 'cyan' | 'pink' | 'green' | 'red' | 'yellow' | 'white';

interface GlowTextProps {
  color?: GlowTextColor;
  className?: string;
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
}

const colorClasses: Record<GlowTextColor, string> = {
  cyan: 'neon-text-cyan',
  pink: 'neon-text-pink',
  green: 'neon-text-green',
  red: 'neon-text-red',
  yellow: 'text-neon-yellow [text-shadow:0_0_5px_#ffdd00,0_0_10px_#ffdd00]',
  white: 'text-white [text-shadow:0_0_10px_rgba(255,255,255,0.5),0_0_20px_rgba(255,255,255,0.3)]',
};

export const GlowText: React.FC<GlowTextProps> = ({
  color = 'cyan',
  className,
  children,
  as: Component = 'span',
}) => {
  return (
    <Component className={clsx('font-display', colorClasses[color], className)}>
      {children}
    </Component>
  );
};
