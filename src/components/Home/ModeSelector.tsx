import React from 'react';
import { Users, User, Ghost } from 'lucide-react';
import { NeonCard } from '@/components/ui/NeonCard';
import type { GameMode } from '@/types';

interface ModeSelectorProps {
  value: GameMode;
  onChange: (mode: GameMode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ value, onChange }) => {
  const modes: { id: GameMode; title: string; desc: string; icon: React.ReactNode; variant: 'cyan' | 'pink' }[] = [
    {
      id: 'dual',
      title: '双人对战',
      desc: '两名玩家在同一台电脑上同时竞技，速度与准确率的终极较量！',
      icon: <Users size={36} />,
      variant: 'cyan',
    },
    {
      id: 'solo',
      title: '单人练习',
      desc: '挑战自我，与历史最佳记录的"幽灵"进行跨时空对战！',
      icon: <Ghost size={36} />,
      variant: 'pink',
    },
  ];

  return (
    <div>
      <h3 className="text-lg font-display font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
        <span className="w-1 h-5 bg-gradient-to-b from-neon-cyan to-neon-pink rounded-full"></span>
        选择模式
      </h3>
      <div className="grid grid-cols-2 gap-5">
        {modes.map((mode) => (
          <NeonCard
            key={mode.id}
            variant={mode.variant}
            selected={value === mode.id}
            onClick={() => onChange(mode.id)}
          >
            <div className="flex flex-col items-center text-center gap-4">
              <div className={mode.variant === 'cyan' ? 'neon-text-cyan' : 'neon-text-pink'}>
                {mode.icon}
              </div>
              <div>
                <div className={clsx(
                  'text-xl font-display font-bold mb-2 uppercase tracking-wider',
                  value === mode.id
                    ? mode.variant === 'cyan' ? 'neon-text-cyan' : 'neon-text-pink'
                    : 'text-white'
                )}>
                  {mode.title}
                </div>
                <div className="text-sm text-slate-400 leading-relaxed">
                  {mode.desc}
                </div>
              </div>
            </div>
          </NeonCard>
        ))}
      </div>
    </div>
  );
};

import { clsx } from 'clsx';
