import React, { useState } from 'react';
import { FileEdit, Check, X, Text } from 'lucide-react';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';

interface CustomArticleProps {
  onSubmit: (text: string) => void;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  currentText?: string;
}

export const CustomArticle: React.FC<CustomArticleProps> = ({
  onSubmit,
  isActive,
  onActivate,
  onDeactivate,
  currentText = '',
}) => {
  const [text, setText] = useState(currentText);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const isValid = text.trim().length >= 50;

  const handleConfirm = () => {
    if (!isValid) return;
    onSubmit(text.trim());
    onActivate();
  };

  const handleClear = () => {
    setText('');
    onDeactivate();
  };

  return (
    <div>
      <h3 className="text-lg font-display font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
        <span className="w-1 h-5 bg-gradient-to-b from-neon-cyan to-neon-pink rounded-full"></span>
        自定义文章
        {isActive && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-neon-green/20 text-neon-green border border-neon-green/40 ml-2">
            使用中
          </span>
        )}
      </h3>

      <NeonCard variant="gradient" hover={false} className="!p-0 overflow-hidden">
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-slate-300">
              <FileEdit size={18} className="text-neon-cyan" />
              <span className="font-display text-sm uppercase tracking-wider">粘贴英文文章</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className={charCount >= 50 ? 'text-neon-green' : 'text-slate-500'}>
                {wordCount} 词 / {charCount} 字符
              </span>
              {charCount > 0 && charCount < 50 && (
                <span className="text-neon-red">至少 50 字符</span>
              )}
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="在此粘贴你想挑战的英文文章内容..."
            spellCheck={false}
            className={clsx(
              'w-full h-36 p-4 rounded-xl font-mono text-sm resize-none scrollbar-neon',
              'input-neon transition-all duration-200',
              'placeholder:text-slate-600'
            )}
            style={{ caretColor: '#00f0ff' }}
          />

          <div className="flex justify-end gap-3 mt-4">
            <NeonButton
              variant="ghost"
              size="sm"
              onClick={handleClear}
              disabled={!text && !isActive}
            >
              <X size={16} className="mr-1" />
              清除
            </NeonButton>
            <NeonButton
              variant="green"
              size="sm"
              onClick={handleConfirm}
              disabled={!isValid}
            >
              <Check size={16} className="mr-1" />
              使用此文章
            </NeonButton>
          </div>
        </div>
      </NeonCard>
    </div>
  );
};

import { clsx } from 'clsx';
