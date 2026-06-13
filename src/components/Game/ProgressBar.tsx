import React from 'react';
import { clsx } from 'clsx';
import { Zap } from 'lucide-react';

interface ProgressBarProps {
  player1Progress: number;
  player2Progress: number;
  ghostProgress: number;
  mode: 'solo' | 'dual';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  player1Progress,
  player2Progress,
  ghostProgress,
  mode,
}) => {
  return (
    <div className="space-y-3">
      <div className="relative h-5 bg-dark-800/80 rounded-full overflow-hidden border border-white/10">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-cyan/70 to-neon-cyan transition-all duration-300 ease-out"
          style={{ width: `${Math.min(100, player1Progress)}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-display font-bold text-white/90 flex items-center gap-1">
            <span className="text-neon-cyan">P1</span>
            <span>{player1Progress}%</span>
          </span>
        </div>
      </div>

      {mode === 'solo' && ghostProgress > 0 && (
        <div className="relative h-3 bg-dark-800/50 rounded-full overflow-hidden border border-dashed border-white/10">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-purple/50 to-neon-purple/30 transition-all duration-500 ease-out"
            style={{ width: `${Math.min(100, ghostProgress)}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-display text-neon-purple/80 flex items-center gap-1">
              <Zap size={10} />
              GHOST {ghostProgress}%
            </span>
          </div>
        </div>
      )}

      {mode === 'dual' && (
        <div className="relative h-5 bg-dark-800/80 rounded-full overflow-hidden border border-white/10">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-pink/70 to-neon-pink transition-all duration-300 ease-out"
            style={{ width: `${Math.min(100, player2Progress)}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-display font-bold text-white/90 flex items-center gap-1">
              <span className="text-neon-pink">P2</span>
              <span>{player2Progress}%</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
