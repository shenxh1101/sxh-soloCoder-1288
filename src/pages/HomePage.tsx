import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Keyboard, Swords, Sparkles } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { ModeSelector } from '@/components/Home/ModeSelector';
import { DifficultySelector } from '@/components/Home/DifficultySelector';
import { CustomArticle } from '@/components/Home/CustomArticle';
import { CountdownSelector } from '@/components/Home/CountdownSelector';
import { RecordPanel } from '@/components/Home/RecordPanel';
import { NeonButton } from '@/components/ui/NeonButton';
import { GlowText } from '@/components/ui/GlowText';
import { articles, getArticlesByDifficulty } from '@/utils/articles';
import type { Article, Difficulty } from '@/types';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    mode,
    difficulty,
    articleText,
    articleTitle,
    countdownDuration,
    records,
    setMode,
    setDifficulty,
    setArticle,
    setCountdownDuration,
    loadRecords,
    startCountdown,
  } = useGameStore();

  const [isCustomActive, setIsCustomActive] = useState(difficulty === 'custom');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(() => {
    const firstMedium = getArticlesByDifficulty('medium')[0];
    return firstMedium?.id || null;
  });

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  useEffect(() => {
    if (difficulty !== 'custom' && !isCustomActive) {
      const list = getArticlesByDifficulty(difficulty);
      const current = list.find(a => a.id === selectedArticleId) || list[0];
      if (current) {
        setArticle(current.text, current.title, difficulty);
        setSelectedArticleId(current.id);
      }
    }
  }, [difficulty, isCustomActive, selectedArticleId, setArticle]);

  const handleModeChange = (m: typeof mode) => {
    setMode(m);
  };

  const handleDiffChange = (d: Difficulty) => {
    setIsCustomActive(false);
    setDifficulty(d);
  };

  const handleSelectArticle = (article: Article) => {
    setSelectedArticleId(article.id);
    setIsCustomActive(false);
    setDifficulty(article.difficulty);
    setArticle(article.text, article.title, article.difficulty);
  };

  const handleCustomSubmit = (text: string) => {
    setArticle(text, '自定义文章', 'custom');
    setDifficulty('custom');
  };

  const handleStart = () => {
    if (!articleText || articleText.length < 10) return;
    startCountdown();
    navigate('/game');
  };

  const canStart = articleText && articleText.length >= 10;

  return (
    <div className="min-h-screen relative z-10 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4 opacity-80">
            <Keyboard size={28} className="text-neon-cyan" />
            <Swords size={28} className="text-neon-pink" />
          </div>
          <h1 className="text-6xl md:text-7xl font-display font-black mb-4 tracking-tight">
            <GlowText color="cyan" as="span">TYPING</GlowText>
            <span className="mx-3 text-white/30">⚡</span>
            <GlowText color="pink" as="span">BATTLE</GlowText>
          </h1>
          <p className="text-slate-400 text-lg font-display tracking-wide uppercase flex items-center justify-center gap-2">
            <Sparkles size={16} className="text-neon-yellow" />
            打字对战 · 速度与激情的较量
            <Sparkles size={16} className="text-neon-yellow" />
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-2 space-y-8">
            <ModeSelector value={mode} onChange={handleModeChange} />
            <DifficultySelector
              value={difficulty}
              onChange={handleDiffChange}
              onSelectArticle={handleSelectArticle}
              selectedArticleId={selectedArticleId}
              isCustomActive={isCustomActive}
            />
            <CustomArticle
              onSubmit={handleCustomSubmit}
              isActive={isCustomActive}
              onActivate={() => {
                setIsCustomActive(true);
                setDifficulty('custom');
              }}
              onDeactivate={() => {
                setIsCustomActive(false);
                setDifficulty('medium');
                const first = getArticlesByDifficulty('medium')[0];
                if (first) {
                  setSelectedArticleId(first.id);
                  setArticle(first.text, first.title, 'medium');
                }
              }}
              currentText={articleText}
            />
            <CountdownSelector value={countdownDuration} onChange={setCountdownDuration} />
          </div>

          <div className="space-y-8">
            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-display font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-neon-cyan to-neon-pink rounded-full"></span>
                当前文章预览
              </h3>
              {articleText ? (
                <div>
                  <div className="text-sm text-slate-300 mb-3 font-display">
                    {articleTitle || '未选择'}
                  </div>
                  <div className="p-4 rounded-xl bg-dark-900/60 border border-white/5 max-h-48 overflow-y-auto scrollbar-neon">
                    <p className="font-mono text-sm text-slate-400 leading-relaxed line-clamp-6">
                      {articleText.length > 400 ? articleText.slice(0, 400) + '...' : articleText}
                    </p>
                  </div>
                  <div className="mt-3 flex gap-4 text-xs text-slate-500">
                    <span>{articleText.trim().split(/\s+/).length} 词</span>
                    <span>{articleText.length} 字符</span>
                    <span>难度：{
                      difficulty === 'easy' ? '简单' :
                      difficulty === 'medium' ? '中等' :
                      difficulty === 'hard' ? '困难' : '自定义'
                    }</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 text-slate-500 text-sm">
                  请选择文章或粘贴自定义内容
                </div>
              )}
            </div>
            <RecordPanel records={records} />
          </div>
        </div>

        <div className="flex justify-center">
          <NeonButton
            variant={mode === 'dual' ? 'cyan' : 'pink'}
            size="xl"
            onClick={handleStart}
            disabled={!canStart}
            glow={canStart}
            className="min-w-[320px] py-5 text-xl"
          >
            <Swords size={24} className="mr-3" />
            {mode === 'dual' ? '开始双人对战' : '挑战历史最佳'}
          </NeonButton>
        </div>

        <footer className="mt-16 text-center text-slate-600 text-xs font-display uppercase tracking-widest">
          <div className="flex items-center justify-center gap-4">
            <span>⌨ 玩家1：左侧输入</span>
            <span className="text-slate-700">|</span>
            <span>⌨ 玩家2：右侧输入（双人模式）</span>
            <span className="text-slate-700">|</span>
            <span>🏆 单人模式自动保存最高记录</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
