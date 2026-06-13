import React, { useMemo, useRef, useEffect } from 'react';
import { clsx } from 'clsx';

interface ArticleDisplayProps {
  text: string;
  player1Input: string;
  player2Input: string;
  mode: 'solo' | 'dual';
  viewFor?: 'player1' | 'player2';
}

export const ArticleDisplay: React.FC<ArticleDisplayProps> = ({
  text,
  player1Input,
  player2Input,
  mode,
  viewFor = 'player1',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const p1CurrentIdx = Math.max(0, player1Input.length - 1);
  const p2CurrentIdx = Math.max(0, player2Input.length - 1);

  useEffect(() => {
    if (!containerRef.current) return;
    const charElements = containerRef.current.querySelectorAll<HTMLSpanElement>('[data-char-idx]');
    const currentIdx = viewFor === 'player1' ? p1CurrentIdx : p2CurrentIdx;
    const currentChar = charElements[currentIdx];
    if (currentChar) {
      currentChar.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [p1CurrentIdx, p2CurrentIdx, viewFor]);

  const chars = useMemo(() => {
    return text.split('').map((char, idx) => {
      const p1Typed = idx < player1Input.length;
      const p1Correct = p1Typed && player1Input[idx] === char;
      const p1Wrong = p1Typed && player1Input[idx] !== char;

      let p2Typed = false, p2Correct = false, p2Wrong = false;
      if (mode === 'dual') {
        p2Typed = idx < player2Input.length;
        p2Correct = p2Typed && player2Input[idx] === char;
        p2Wrong = p2Typed && player2Input[idx] !== char;
      }

      const isP1Current = idx === player1Input.length;
      const isP2Current = mode === 'dual' && idx === player2Input.length;

      let className = 'char-pending transition-all duration-100';
      let p2Bg = '';

      if (mode === 'dual') {
        if (p2Correct) {
          p2Bg = 'bg-[rgba(255,0,170,0.15)]';
        }
        if (p2Wrong) {
          p2Bg = 'bg-[rgba(255,51,102,0.12)]';
        }
      }

      if (isP1Current) {
        className = 'char-current';
      } else if (isP2Current) {
        className = 'char-current-pink';
      } else if (p1Wrong) {
        className = 'char-incorrect';
      } else if (p1Correct) {
        className = 'char-correct';
      }

      return (
        <span
          key={idx}
          data-char-idx={idx}
          className={clsx(className, p2Bg, 'relative inline-block')}
          style={
            viewFor === 'player2' && p1Typed
              ? { borderBottom: p1Correct ? '2px dashed rgba(0, 240, 255, 0.5)' : '2px dashed rgba(255, 51, 102, 0.5)' }
              : undefined
          }
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      );
    });
  }, [text, player1Input, player2Input, mode, viewFor]);

  return (
    <div
      ref={containerRef}
      className="scrollbar-neon overflow-y-auto max-h-[280px] p-6 rounded-xl glass-card border border-white/10"
    >
      <p className="font-mono text-lg leading-[2.2] tracking-wide break-words whitespace-pre-wrap">
        {chars}
      </p>
    </div>
  );
};
