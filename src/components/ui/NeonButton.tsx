import React from 'react';
import { clsx } from 'clsx';

type NeonButtonVariant = 'cyan' | 'pink' | 'green' | 'ghost' | 'outline';
type NeonButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NeonButtonVariant;
  size?: NeonButtonSize;
  glow?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<NeonButtonVariant, string> = {
  cyan: 'bg-neon-cyan/10 text-neon-cyan border-neon-cyan hover:bg-neon-cyan/20 hover:shadow-neon-sm-cyan',
  pink: 'bg-neon-pink/10 text-neon-pink border-neon-pink hover:bg-neon-pink/20 hover:shadow-neon-sm-pink',
  green: 'bg-neon-green/10 text-neon-green border-neon-green hover:bg-neon-green/20 hover:shadow-[0_0_10px_#00ff88]',
  ghost: 'bg-transparent text-slate-300 border-slate-600 hover:bg-white/5 hover:border-slate-400 hover:text-white',
  outline: 'bg-transparent text-neon-cyan border-neon-cyan/50 hover:border-neon-cyan hover:bg-neon-cyan/10',
};

const sizeClasses: Record<NeonButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm font-medium',
  md: 'px-5 py-2.5 text-sm font-semibold',
  lg: 'px-7 py-3.5 text-base font-bold',
  xl: 'px-10 py-4 text-lg font-bold',
};

export const NeonButton: React.FC<NeonButtonProps> = ({
  variant = 'cyan',
  size = 'md',
  glow = false,
  className,
  children,
  disabled,
  ...props
}) => {
  return (
    <button
      className={clsx(
        'relative inline-flex items-center justify-center',
        'rounded-lg border-2 font-display tracking-wider uppercase',
        'transition-all duration-300 ease-out',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none',
        'active:scale-95 transform',
        variantClasses[variant],
        sizeClasses[size],
        glow && variant !== 'ghost' && 'animate-pulse-glow',
        className
      )}
      disabled={disabled}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
};
