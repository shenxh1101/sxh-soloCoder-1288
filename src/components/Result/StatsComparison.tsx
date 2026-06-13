import React from 'react';
import { Zap, Target, Clock, CheckCircle, XCircle, Trophy } from 'lucide-react';
import type { PlayerState, GameMode, Winner } from '@/types';
import { formatTime } from '@/utils/calculate';
import { clsx } from 'clsx';

interface StatsComparisonProps {
  player1: PlayerState;
  player2: PlayerState;
  ghostPlayer: PlayerState;
  mode: GameMode;
  winner: Winner;
  articleText: string;
}

interface StatRow {
  label: string;
  icon: React.ReactNode;
  p1: string | number;
  p2: string | number;
  p1Color?: string;
  p2Color?: string;
  highlight?: 'p1' | 'p2' | 'none';
}

export const StatsComparison: React.FC<StatsComparisonProps> = ({
  player1,
  player2,
  ghostPlayer,
  mode,
  winner,
  articleText,
}) => {
  const totalChars = articleText.length;
  const p1Time = player1.startTime
    ? formatTime(Math.round(((player1.endTime ?? Date.now()) - player1.startTime) / 1000))
    : '--:--';
  const p2Time = player2.startTime
    ? formatTime(Math.round(((player2.endTime ?? Date.now()) - player2.startTime) / 1000))
    : '--:--';

  const isDual = mode === 'dual';

  const rows: StatRow[] = [
    {
      label: '打字速度 (WPM)',
      icon: <Zap size={16} />,
      p1: player1.wpm,
      p2: isDual ? player2.wpm : ghostPlayer.wpm || '--',
      highlight: winner === 'player1' ? 'p1' : (winner === 'player2' || winner === 'ghost') ? 'p2' : 'none',
    },
    {
      label: '准确率',
      icon: <Target size={16} />,
      p1: `${player1.accuracy}%`,
      p2: isDual ? `${player2.accuracy}%` : ghostPlayer.accuracy ? `${ghostPlayer.accuracy}%` : '--',
      highlight: 'none',
    },
    {
      label: '完成用时',
      icon: <Clock size={16} />,
      p1: p1Time,
      p2: isDual ? p2Time : '--',
      highlight: 'none',
    },
    {
      label: '正确字符',
      icon: <CheckCircle size={16} />,
      p1: `${player1.correctChars} / ${totalChars}`,
      p2: isDual ? `${player2.correctChars} / ${totalChars}` : ghostPlayer.correctChars ? `${ghostPlayer.correctChars} / ${totalChars}` : '--',
      highlight: 'none',
    },
    {
      label: '错误字符',
      icon: <XCircle size={16} />,
      p1: player1.incorrectChars,
      p2: isDual ? player2.incorrectChars : '--',
      highlight: 'none',
    },
    {
      label: '总击键数',
      icon: <Trophy size={16} />,
      p1: player1.totalKeystrokes,
      p2: isDual ? player2.totalKeystrokes : '--',
      highlight: 'none',
    },
  ];

  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
      <div className="grid grid-cols-12 border-b border-white/10 bg-white/[0.02]">
        <div className="col-span-4 p-4 text-sm font-display uppercase tracking-wider text-slate-400">
          指标
        </div>
        <div className={clsx(
          'col-span-4 p-4 text-center font-display uppercase tracking-wider font-bold',
          winner === 'player1' ? 'neon-text-cyan bg-neon-cyan/5' : 'text-neon-cyan/80'
        )}>
          <div className="flex items-center justify-center gap-2">
            {winner === 'player1' && <Trophy size={16} />}
            {isDual ? '玩家 1' : '你的成绩'}
          </div>
        </div>
        <div className={clsx(
          'col-span-4 p-4 text-center font-display uppercase tracking-wider font-bold',
          winner === 'player2'
            ? 'neon-text-pink bg-neon-pink/5'
            : winner === 'ghost'
            ? 'text-neon-yellow bg-neon-yellow/5'
            : isDual ? 'text-neon-pink/80' : 'text-neon-yellow/70'
        )}>
          <div className="flex items-center justify-center gap-2">
            {(winner === 'player2' || winner === 'ghost') && <Trophy size={16} />}
            {isDual ? '玩家 2' : '历史最佳 (幽灵)'}
          </div>
        </div>
      </div>

      {rows.map((row, idx) => (
        <div
          key={idx}
          className={clsx(
            'grid grid-cols-12 items-center transition-colors',
            idx !== rows.length - 1 && 'border-b border-white/5',
            row.highlight === 'p1' && 'bg-neon-cyan/[0.03]',
            row.highlight === 'p2' && 'bg-neon-pink/[0.03]'
          )}
        >
          <div className="col-span-4 p-4 flex items-center gap-2 text-slate-300 text-sm">
            <span className={clsx(
              row.highlight === 'p1' ? 'text-neon-cyan' : row.highlight === 'p2' ? (isDual ? 'text-neon-pink' : 'text-neon-yellow') : 'text-slate-500'
            )}>
              {row.icon}
            </span>
            {row.label}
          </div>
          <div className={clsx(
            'col-span-4 p-4 text-center font-display font-bold text-xl',
            row.highlight === 'p1' ? 'neon-text-cyan' : 'text-neon-cyan/90'
          )}>
            {row.p1}
          </div>
          <div className={clsx(
            'col-span-4 p-4 text-center font-display font-bold text-xl',
            row.highlight === 'p2'
              ? isDual ? 'neon-text-pink' : 'text-neon-yellow [text-shadow:0_0_5px_#ffdd00]'
              : isDual ? 'text-neon-pink/90' : 'text-neon-yellow/70'
          )}>
            {row.p2}
          </div>
        </div>
      ))}
    </div>
  );
};
