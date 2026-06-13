import React from 'react';
import { Trophy, Crown, Handshake, AlertTriangle } from 'lucide-react';
import { GlowText } from '@/components/ui/GlowText';
import type { Winner, GameMode } from '@/types';
import { clsx } from 'clsx';

interface WinnerDisplayProps {
  winner: Winner;
  mode: GameMode;
  isNewRecord: boolean;
}

const getWinnerLabel = (winner: Winner, mode: GameMode): { text: string; subtext: string; color: 'cyan' | 'pink' | 'green' | 'yellow' | 'white' } => {
  if (winner === 'player1') {
    return {
      text: '玩家 1 获胜！',
      subtext: mode === 'solo' ? '战胜了历史最佳！' : '以出色的表现夺得胜利',
      color: 'cyan',
    };
  }
  if (winner === 'player2') {
    return {
      text: '玩家 2 获胜！',
      subtext: '以惊人的速度碾压对手',
      color: 'pink',
    };
  }
  if (winner === 'ghost') {
    return {
      text: '幽灵获胜',
      subtext: '历史最佳依然不可战胜，再接再厉！',
      color: 'yellow',
    };
  }
  if (winner === 'draw') {
    return {
      text: '势均力敌！',
      subtext: '平局，双方旗鼓相当',
      color: 'white',
    };
  }
  return {
    text: '比赛结束',
    subtext: '准备好再来一局了吗？',
    color: 'white',
  };
};

export const WinnerDisplay: React.FC<WinnerDisplayProps> = ({ winner, mode, isNewRecord }) => {
  const info = getWinnerLabel(winner, mode);
  const hasWinner = winner === 'player1' || winner === 'player2';

  return (
    <div className="text-center py-8">
      {isNewRecord && (
        <div className="animate-winner-burst mb-4 inline-block">
          <div className="px-5 py-2 rounded-full bg-gradient-to-r from-neon-yellow/20 to-neon-green/20 border border-neon-yellow/50 inline-flex items-center gap-2">
            <AlertTriangle size={18} className="text-neon-yellow animate-pulse" />
            <span className="font-display font-bold text-neon-yellow uppercase tracking-wider">
              新纪录诞生！
            </span>
            <AlertTriangle size={18} className="text-neon-yellow animate-pulse" />
          </div>
        </div>
      )}

      <div className="mb-6 animate-winner-burst">
        {hasWinner ? (
          <Crown
            size={80}
            className={clsx(
              'mx-auto mb-4 animate-float',
              winner === 'player1' ? 'text-neon-cyan drop-shadow-[0_0_30px_#00f0ff]' : winner === 'player2' ? 'text-neon-pink drop-shadow-[0_0_30px_#ff00aa]' : 'text-neon-yellow drop-shadow-[0_0_30px_#ffdd00]'
            )}
          />
        ) : winner === 'draw' ? (
          <Handshake size={80} className="mx-auto mb-4 text-white/80 animate-float" />
        ) : winner === 'ghost' ? (
          <Trophy size={80} className="mx-auto mb-4 text-neon-yellow animate-float drop-shadow-[0_0_30px_#ffdd00]" />
        ) : (
          <Trophy size={80} className="mx-auto mb-4 text-slate-500" />
        )}
      </div>

      <div className="mb-3">
        <GlowText
          color={info.color}
          as="h1"
          className="text-5xl md:text-6xl font-black uppercase tracking-wider"
        >
          {info.text}
        </GlowText>
      </div>

      <p className="text-slate-400 text-lg font-display tracking-wide">
        {info.subtext}
      </p>
    </div>
  );
};
