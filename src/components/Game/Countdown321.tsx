import React from 'react';
import { clsx } from 'clsx';

interface Countdown321Props {
  value: number;
  showGo?: boolean;
}

export const Countdown321: React.FC<Countdown321Props> = ({ value, showGo = false }) => {
  const displayValue = showGo ? 'GO!' : value;
  const isGo = showGo || value <= 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/90 backdrop-blur-sm">
      <div className="relative">
        <div
          key={`${value}-${showGo}`}
          className={clsx(
            'animate-countdown-pop font-display font-black',
            'text-[180px] md:text-[240px] leading-none',
            isGo
              ? 'neon-text-green'
              : value === 3
              ? 'neon-text-cyan'
              : value === 2
              ? 'neon-text-pink'
              : 'neon-text-yellow'
          )}
          style={{ textShadow: isGo
            ? '0 0 20px #00ff88, 0 0 40px #00ff88, 0 0 80px #00ff88'
            : undefined
          }}
        >
          {displayValue}
        </div>
        <div className="absolute -inset-20 rounded-full opacity-30 animate-pulse"
          style={{
            background: isGo
              ? 'radial-gradient(circle, rgba(0,255,136,0.3) 0%, transparent 70%)'
              : value === 3
              ? 'radial-gradient(circle, rgba(0,240,255,0.3) 0%, transparent 70%)'
              : value === 2
              ? 'radial-gradient(circle, rgba(255,0,170,0.3) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(255,221,0,0.3) 0%, transparent 70%)'
          }}
        />
      </div>
    </div>
  );
};
