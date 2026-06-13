import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { GameHeader } from '@/components/Game/GameHeader';
import { Countdown321 } from '@/components/Game/Countdown321';
import { ArticleDisplay } from '@/components/Game/ArticleDisplay';
import { TypingInput } from '@/components/Game/TypingInput';
import { PlayerStats } from '@/components/Game/PlayerStats';
import { ProgressBar } from '@/components/Game/ProgressBar';
import { NeonButton } from '@/components/ui/NeonButton';
import { clsx } from 'clsx';

export const GamePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    mode,
    status,
    countdown321,
    articleText,
    articleTitle,
    timeRemaining,
    elapsedTime,
    countdownDuration,
    player1,
    player2,
    ghostPlayer,
    updatePlayerInput,
    tick,
    resetGame,
    fullReset,
  } = useGameStore();

  const intervalRef = useRef<number | null>(null);
  const showCountdown = status === 'countdown';

  useEffect(() => {
    if (!articleText) {
      fullReset();
      navigate('/');
      return;
    }
  }, [articleText, fullReset, navigate]);

  useEffect(() => {
    if (status === 'countdown' || status === 'playing') {
      intervalRef.current = window.setInterval(() => {
        tick();
      }, status === 'countdown' ? 1000 : 100);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [status, tick]);

  useEffect(() => {
    if (status === 'finished') {
      const t = setTimeout(() => navigate('/result'), 800);
      return () => clearTimeout(t);
    }
  }, [status, navigate]);

  const handleQuit = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    resetGame();
    navigate('/');
  };

  const handleP1Change = (v: string) => updatePlayerInput('player1', v);
  const handleP2Change = (v: string) => updatePlayerInput('player2', v);

  if (!articleText) return null;

  return (
    <div className="min-h-screen relative z-10 p-4 md:p-6">
      {showCountdown && <Countdown321 value={countdown321} />}

      {status === 'finished' && (
        <div className="fixed inset-0 z-40 bg-dark-900/70 backdrop-blur-sm flex items-center justify-center">
          <div className="animate-winner-burst">
            <div className="text-6xl md:text-8xl font-display font-black text-neon-yellow animate-pulse">
              🏆
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1800px] mx-auto space-y-4">
        <GameHeader
          timeRemaining={timeRemaining}
          elapsedTime={elapsedTime}
          hasCountdown={countdownDuration > 0}
          articleTitle={articleTitle}
          status={status}
        />

        <div className="mb-2">
          <ProgressBar
            player1Progress={player1.progress}
            player2Progress={player2.progress}
            ghostProgress={ghostPlayer.progress}
            mode={mode}
          />
        </div>

        <div className="mb-2 flex items-center justify-between px-2">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-display uppercase tracking-wider">
            <Info size={14} />
            文章显示区：{mode === 'dual' ? '绿色=玩家1正确，粉红底=玩家2正确' : '绿色=已输入正确'}
          </div>
          <NeonButton variant="ghost" size="sm" onClick={handleQuit}>
            <ArrowLeft size={14} className="mr-1" />
            退出
          </NeonButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className={clsx(
            'glass-card rounded-2xl p-5 border-2 transition-all duration-300',
            status === 'playing' && 'border-neon-cyan/40 shadow-[0_0_30px_rgba(0,240,255,0.15)]',
            status !== 'playing' && 'border-white/10'
          )}>
            <div className="mb-4">
              <PlayerStats
                player={player1}
                color="cyan"
                label={mode === 'solo' ? '你的状态' : '玩家 1'}
                elapsedSeconds={elapsedTime}
              />
            </div>

            <div className="mb-4">
              <div className="text-xs text-slate-500 font-display uppercase tracking-wider mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
                文章内容
              </div>
              <ArticleDisplay
                text={articleText}
                player1Input={player1.input}
                player2Input={player2.input}
                mode={mode}
                viewFor="player1"
              />
            </div>

            <div>
              <div className="text-xs text-slate-500 font-display uppercase tracking-wider mb-2">
                ⌨ 输入区域 {mode === 'dual' && '（玩家 1 专注此处）'}
              </div>
              <TypingInput
                value={player1.input}
                onChange={handleP1Change}
                disabled={status !== 'playing'}
                color="cyan"
                placeholder="在此开始输入..."
                id="player1-input"
                errorShake={player1.errorShake}
                autoFocus
              />
            </div>
          </div>

          <div className={clsx(
            'glass-card rounded-2xl p-5 border-2 transition-all duration-300',
            mode === 'dual' && status === 'playing' && 'border-neon-pink/40 shadow-[0_0_30px_rgba(255,0,170,0.15)]',
            mode === 'solo' && 'border-dashed border-neon-purple/30 bg-neon-purple/[0.02]',
            mode !== 'solo' && status !== 'playing' && 'border-white/10'
          )}>
            <div className="mb-4">
              {mode === 'dual' ? (
                <PlayerStats
                  player={player2}
                  color="pink"
                  label="玩家 2"
                  elapsedSeconds={elapsedTime}
                />
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b-2 border-dashed border-neon-purple/30">
                    <div className="w-3 h-3 rounded-full bg-neon-purple animate-pulse shadow-[0_0_10px_#a855f7]" />
                    <span className="text-neon-purple font-display font-bold text-lg uppercase tracking-wider">
                      👻 历史最佳幽灵
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="glass-card rounded-xl p-4 border border-neon-purple/30">
                      <div className="text-xs uppercase tracking-widest mb-1 font-display text-neon-purple/80">目标速度</div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-display font-bold text-neon-purple [text-shadow:0_0_10px_#a855f7]">
                          {ghostPlayer.wpm || '--'}
                        </span>
                        <span className="text-sm text-neon-purple/60">WPM</span>
                      </div>
                    </div>
                    <div className="glass-card rounded-xl p-4 border border-neon-purple/30">
                      <div className="text-xs uppercase tracking-widest mb-1 font-display text-neon-purple/80">目标准确率</div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-display font-bold text-neon-purple [text-shadow:0_0_10px_#a855f7]">
                          {ghostPlayer.accuracy || '--'}
                        </span>
                        <span className="text-sm text-neon-purple/60">%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {mode === 'dual' && (
              <div className="mb-4">
                <div className="text-xs text-slate-500 font-display uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-neon-pink animate-pulse"></span>
                  文章内容
                </div>
                <ArticleDisplay
                  text={articleText}
                  player1Input={player1.input}
                  player2Input={player2.input}
                  mode={mode}
                  viewFor="player2"
                />
              </div>
            )}

            {mode === 'solo' ? (
              <div className="h-[380px] flex items-center justify-center">
                <div className="text-center opacity-50">
                  <div className="text-6xl mb-4 animate-float">👻</div>
                  <p className="text-neon-purple/60 font-display text-sm uppercase tracking-wider">
                    幽灵存在于时间的彼端...
                  </p>
                  <p className="text-slate-500 text-xs mt-2">
                    进度条上的紫色虚线是它的轨迹
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <div className="text-xs text-slate-500 font-display uppercase tracking-wider mb-2">
                  ⌨ 输入区域（玩家 2 专注此处）
                </div>
                <TypingInput
                  value={player2.input}
                  onChange={handleP2Change}
                  disabled={status !== 'playing'}
                  color="pink"
                  placeholder="在此开始输入..."
                  id="player2-input"
                  errorShake={player2.errorShake}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
