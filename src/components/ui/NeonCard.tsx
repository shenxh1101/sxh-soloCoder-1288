import React from 'react';
import { clsx } from 'clsx';

type NeonCardVariant = 'cyan' | 'pink' | 'default' | 'gradient';

interface NeonCardProps {
  variant?: NeonCardVariant;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  hover?: boolean;
  selected?: boolean;
}

const variantClasses: Record<NeonCardVariant, string> = {
  cyan: 'border-neon-cyan/40 hover:border-neon-cyan/80',
  pink: 'border-neon-pink/40 hover:border-neon-pink/80',
  default: 'border-white/10 hover:border-white/20',
  gradient: 'border-transparent bg-gradient-to-br from-neon-cyan/10 to-neon-pink/10 hover:from-neon-cyan/20 hover:to-neon-pink/20',
};

export const NeonCard: React.FC<NeonCardProps> = ({
  variant = 'default',
  className,
  children,
  onClick,
  hover = true,
  selected = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'glass-card rounded-2xl p-6 border',
        'transition-all duration-300 ease-out',
        variantClasses[variant],
        hover && 'hover:scale-[1.02] hover:-translate-y-1 cursor-pointer',
        selected && variant === 'cyan' && 'shadow-neon-sm-cyan border-neon-cyan scale-[1.02] -translate-y-1',
        selected && variant === 'pink' && 'shadow-neon-sm-pink border-neon-pink scale-[1.02] -translate-y-1',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
};
