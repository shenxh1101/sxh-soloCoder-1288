import React from 'react';
import { clsx } from 'clsx';
import { StatCard } from '@/components/ui/StatCard';
import { Target, Clock } from 'lucide-react';
import type { PlayerState } from '@/types';
import { formatTime } from '@/utils/calculate';

interface PlayerStatsProps {
  player: PlayerState;
  color: 'cyan' | 'pink';
  label: string;
  elapsedSeconds: number;
}

export const PlayerStats: React.FC<PlayerStatsProps> = ({
  player,
  color,
  label,
  elapsedSeconds,
}) => {
  const displayTime = player.endTime && player.startTime
    ? Math.round((player.endTime - player.startTime) / 1000)
    : player.startTime
    ? elapsedSeconds
    : 0;

  const statColor = color;

  return (
    <div className="space-y-3">
      <div className={clsx(
        'flex items-center gap-2 pb-2 border-b-2',
        color === 'cyan' ? 'border-neon-cyan/30' : 'border-neon-pink/30'
      )}>
        <div className={clsx(
          'w-3 h-3 rounded-full animate-pulse',
          color === 'cyan' ? 'bg-neon-cyan shadow-neon-sm-cyan' : 'bg-neon-pink shadow-neon-sm-pink'
        )} />
        <span className={clsx(
          'font-display font-bold text-lg uppercase tracking-wider',
          color === 'cyan' ? 'neon-text-cyan' : 'neon-text-pink'
        )}>
          {label}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="速度"
          value={player.wpm}
          unit="WPM"
          color={statColor}
        />
        <StatCard
          label="准确率"
          value={player.accuracy}
          unit="%"
          color={statColor === 'cyan' ? 'cyan' : 'pink'}
        />
        <StatCard
          label="进度"
          value={player.progress}
          unit="%"
          color="green"
        />
        <StatCard
          label="用时"
          value={formatTime(displayTime)}
          color="yellow"
        />
      </div>
    </div>
  );
};
