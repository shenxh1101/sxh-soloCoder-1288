import React from 'react';
import { Feather, Flame, Sparkles, Zap } from 'lucide-react';
import { NeonCard } from '@/components/ui/NeonCard';
import { getArticlesByDifficulty } from '@/utils/articles';
import type { Difficulty, Article } from '@/types';
import { clsx } from 'clsx';

interface DifficultySelectorProps {
  value: Difficulty;
  onChange: (d: Difficulty) => void;
  onSelectArticle: (article: Article) => void;
  selectedArticleId?: string;
  isCustomActive: boolean;
}

const diffs: { id: Exclude<Difficulty, 'custom'>; label: string; desc: string; icon: React.ReactNode; variant: 'cyan' | 'pink' | 'default'; color: string }[] = [
  {
    id: 'easy',
    label: '简单',
    desc: '短词短句，适合入门',
    icon: <Feather size={24} />,
    variant: 'cyan',
    color: 'text-neon-green',
  },
  {
    id: 'medium',
    label: '中等',
    desc: '中等长度句子，有一定挑战',
    icon: <Flame size={24} />,
    variant: 'default',
    color: 'text-neon-yellow',
  },
  {
    id: 'hard',
    label: '困难',
    desc: '长句复杂词汇，挑战极限',
    icon: <Zap size={24} />,
    variant: 'pink',
    color: 'text-neon-red',
  },
];

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  value,
  onChange,
  onSelectArticle,
  selectedArticleId,
  isCustomActive,
}) => {
  const currentDiff = value !== 'custom' ? value : null;
  const articles = currentDiff ? getArticlesByDifficulty(currentDiff) : [];

  return (
    <div>
      <h3 className="text-lg font-display font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
        <span className="w-1 h-5 bg-gradient-to-b from-neon-cyan to-neon-pink rounded-full"></span>
        难度与文章
      </h3>
      <div className="grid grid-cols-3 gap-4 mb-5">
        {diffs.map((d) => (
          <NeonCard
            key={d.id}
            variant={d.variant}
            selected={value === d.id && !isCustomActive}
            onClick={() => onChange(d.id)}
            className="p-4"
          >
            <div className="flex flex-col items-center gap-2 text-center">
              <div className={d.color}>{d.icon}</div>
              <div className={clsx(
                'font-display font-bold uppercase tracking-wider',
                value === d.id && !isCustomActive
                  ? d.variant === 'cyan' ? 'neon-text-cyan' : d.variant === 'pink' ? 'neon-text-pink' : 'text-white'
                  : 'text-slate-300'
              )}>
                {d.label}
              </div>
              <div className="text-xs text-slate-500">{d.desc}</div>
            </div>
          </NeonCard>
        ))}
      </div>

      {currentDiff && (
        <div className="space-y-3">
          <div className="text-sm text-slate-400 flex items-center gap-2">
            <Sparkles size={14} />
            选择文章 (共 {articles.length} 篇)
          </div>
          <div className="grid grid-cols-3 gap-3">
            {articles.map((article) => (
              <div
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className={clsx(
                  'p-4 rounded-xl cursor-pointer transition-all duration-300',
                  'border',
                  selectedArticleId === article.id
                    ? 'border-neon-cyan bg-neon-cyan/5 shadow-neon-sm-cyan'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]'
                )}
              >
                <div className="font-display font-semibold text-white text-sm mb-2 truncate">
                  {article.title}
                </div>
                <div className="flex gap-3 text-xs text-slate-500">
                  <span>{article.wordCount}词</span>
                  <span>{article.charCount}字</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
