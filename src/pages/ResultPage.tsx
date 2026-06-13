import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { WinnerDisplay } from '@/components/Result/WinnerDisplay';
import { StatsComparison } from '@/components/Result/StatsComparison';
import { ResultActions } from '@/components/Result/ResultActions';

export const ResultPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    status,
    mode,
    winner,
    isNewRecord,
    player1,
    player2,
    ghostPlayer,
    articleText,
    startCountdown,
    resetGame,
    fullReset,
  } = useGameStore();

  useEffect(() => {
    if (status !== 'finished') {
      navigate('/');
    }
  }, [status, navigate]);

  const handlePlayAgain = () => {
    startCountdown();
    navigate('/game');
  };

  const handleGoHome = () => {
    resetGame();
    navigate('/');
  };

  if (status !== 'finished') return null;

  return (
    <div className="min-h-screen relative z-10 py-10 px-6 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <WinnerDisplay winner={winner} mode={mode} isNewRecord={isNewRecord} />

        <div className="my-8">
          <StatsComparison
            player1={player1}
            player2={player2}
            ghostPlayer={ghostPlayer}
            mode={mode}
            winner={winner}
            articleText={articleText}
          />
        </div>

        <ResultActions onPlayAgain={handlePlayAgain} onGoHome={handleGoHome} />

        <div className="mt-10 text-center">
          {mode === 'solo' && (
            <p className="text-sm text-slate-500 font-display uppercase tracking-wider">
              💡 提示：继续挑战，你一定可以打破自己的极限！
            </p>
          )}
          {mode === 'dual' && (
            <p className="text-sm text-slate-500 font-display uppercase tracking-wider">
              💡 提示：再来一局决出真正的王者！
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
