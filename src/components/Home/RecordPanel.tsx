import React from 'react';
import { Trophy, Calendar, Target, Feather, Flame, Zap, FileEdit } from 'lucide-react';
import { NeonCard } from '@/components/ui/NeonCard';
import type { Records, Difficulty } from '@/types';

interface RecordPanelProps {
  records: Records;
}

const diffConfig: { id: Difficulty; label: string; icon: React.ReactNode; color: string }[] = [
  { id: 'easy', label: '简单', icon: <Feather size={16} />, color: 'text-neon-green' },
  { id: 'medium', label: '中等', icon: <Flame size={16} />, color: 'text-neon-yellow' },
  { id: 'hard', label: '困难', icon: <Zap size={16} />, color: 'text-neon-red' },
  { id: 'custom', label: '自定义', icon: <FileEdit size={16} />, color: 'text-neon-cyan' },
];

export const RecordPanel: React.FC<RecordPanelProps> = ({ records }) => {
  const allNull = Object.values(records).every((r) => r === null);

  return (
    <div>
      <h3 className="text-lg font-display font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
        <span className="w-1 h-5 bg-gradient-to-b from-neon-cyan to-neon-pink rounded-full"></span>
        <Trophy size={20} className="text-neon-yellow" />
        历史最佳记录
      </h3>

      {allNull ? (
        <NeonCard variant="default" hover={false} className="py-10">
          <div className="text-center">
            <div className="text-5xl mb-3 opacity-30">🏆</div>
            <div className="text-slate-400 font-display uppercase tracking-wider text-sm">
              暂无记录
            </div>
            <div className="text-slate-500 text-xs mt-2">
              在单人练习模式中完成比赛即可创造记录
            </div>
          </div>
        </NeonCard>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {diffConfig.map((d) => {
            const record = records[d.id];
            return (
              <div
                key={d.id}
                className={clsx(
                  'glass-card rounded-xl p-4 border transition-all',
                  record
                    ? 'border-white/10 hover:border-white/20'
                    : 'border-white/5 opacity-50'
                )}
              >
                <div className={clsx('flex items-center gap-2 mb-3', d.color)}>
                  {d.icon}
                  <span className="font-display font-bold uppercase text-sm tracking-wider">
                    {d.label}
                  </span>
                </div>
                {record ? (
                  <div className="space-y-1.5">
                    <div className="flex items-baseline gap-1">
                      <span className={clsx('text-2xl font-display font-black', d.color)}>
                        {record.wpm}
                      </span>
                      <span className="text-xs text-slate-500">WPM</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Target size={12} className="text-neon-green" />
                        {record.accuracy}%
                      </span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Calendar size={12} />
                        {record.date}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-slate-500 italic">未完成</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

import { clsx } from 'clsx';
