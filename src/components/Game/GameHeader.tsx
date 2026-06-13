import React from 'react';
import { Clock, Pause } from 'lucide-react';
import { formatTime } from '@/utils/calculate';
import { GlowText } from '@/components/ui/GlowText';

interface GameHeaderProps {
  timeRemaining: number;
  elapsedTime: number;
  hasCountdown: boolean;
  articleTitle: string;
  status: string;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  timeRemaining,
  elapsedTime,
  hasCountdown,
  articleTitle,
  status,
}) => {
  const displayTime = hasCountdown ? timeRemaining : elapsedTime;
  const isUrgent = hasCountdown && timeRemaining <= 10 && status === 'playing';

  return (
    <div className="glass-card rounded-2xl p-4 border border-white/10 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="text-sm text-slate-400 font-display uppercase tracking-widest">
          文章
        </div>
        <div className="font-display font-semibold text-white text-lg truncate max-w-[300px]">
          {articleTitle}
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <Clock
            size={20}
            className={isUrgent ? 'text-neon-red animate-pulse' : 'text-neon-cyan'}
          />
          <div>
            <div className="text-xs text-slate-500 uppercase tracking-wider font-display mb-0.5">
              {hasCountdown ? '剩余时间' : '已用时'}
            </div>
            <GlowText
              color={isUrgent ? 'red' : 'cyan'}
              className={isUrgent ? 'animate-pulse text-2xl' : 'text-2xl'}
            >
              {formatTime(displayTime)}
            </GlowText>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Pause size={18} className="text-slate-500" />
          <div className="text-xs text-slate-500 uppercase tracking-wider font-display">
            {status === 'countdown' ? '准备中' : status === 'playing' ? '进行中' : status === 'finished' ? '已结束' : '等待开始'}
          </div>
        </div>
      </div>
    </div>
  );
};
