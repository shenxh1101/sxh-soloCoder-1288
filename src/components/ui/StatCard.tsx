import React from 'react';
import { clsx } from 'clsx';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  color: 'cyan' | 'pink' | 'green' | 'yellow';
  valueClassName?: string;
  animateChange?: boolean;
}

const colorMap = {
  cyan: {
    border: 'border-neon-cyan/30',
    glow: 'hover:shadow-neon-sm-cyan',
    label: 'text-neon-cyan/80',
    value: 'neon-text-cyan',
    unit: 'text-neon-cyan/60',
  },
  pink: {
    border: 'border-neon-pink/30',
    glow: 'hover:shadow-neon-sm-pink',
    label: 'text-neon-pink/80',
    value: 'neon-text-pink',
    unit: 'text-neon-pink/60',
  },
  green: {
    border: 'border-neon-green/30',
    glow: 'hover:shadow-[0_0_15px_#00ff8866]',
    label: 'text-neon-green/80',
    value: 'neon-text-green',
    unit: 'text-neon-green/60',
  },
  yellow: {
    border: 'border-neon-yellow/30',
    glow: 'hover:shadow-[0_0_15px_#ffdd0066]',
    label: 'text-neon-yellow/80',
    value: 'text-neon-yellow [text-shadow:0_0_5px_#ffdd00]',
    unit: 'text-neon-yellow/60',
  },
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  unit,
  color,
  valueClassName,
}) => {
  const c = colorMap[color];

  return (
    <div
      className={clsx(
        'glass-card rounded-xl p-4 border',
        'transition-all duration-300',
        c.border,
        c.glow
      )}
    >
      <div className={clsx('text-xs uppercase tracking-widest mb-1 font-display', c.label)}>
        {label}
      </div>
      <div className="flex items-baseline gap-1">
        <span className={clsx('text-3xl font-display font-bold', c.value, valueClassName)}>
          {value}
        </span>
        {unit && <span className={clsx('text-sm', c.unit)}>{unit}</span>}
      </div>
    </div>
  );
};
