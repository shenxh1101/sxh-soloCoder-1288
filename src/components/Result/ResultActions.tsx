import React from 'react';
import { RotateCcw, Home, Trophy } from 'lucide-react';
import { NeonButton } from '@/components/ui/NeonButton';

interface ResultActionsProps {
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export const ResultActions: React.FC<ResultActionsProps> = ({ onPlayAgain, onGoHome }) => {
  return (
    <div className="flex items-center justify-center gap-4 pt-6">
      <NeonButton
        variant="ghost"
        size="lg"
        onClick={onGoHome}
        className="min-w-[180px]"
      >
        <Home size={18} className="mr-2" />
        返回首页
      </NeonButton>
      <NeonButton
        variant="green"
        size="xl"
        onClick={onPlayAgain}
        glow
        className="min-w-[200px]"
      >
        <RotateCcw size={20} className="mr-2" />
        再来一局
      </NeonButton>
    </div>
  );
};
