import React, { useRef, useEffect } from 'react';
import { clsx } from 'clsx';

interface TypingInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  color: 'cyan' | 'pink';
  placeholder?: string;
  id?: string;
  errorShake?: boolean;
  autoFocus?: boolean;
}

export const TypingInput: React.FC<TypingInputProps> = ({
  value,
  onChange,
  disabled = false,
  color,
  placeholder,
  id,
  errorShake = false,
  autoFocus = false,
}) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current && !disabled) {
      inputRef.current.focus();
    }
  }, [autoFocus, disabled]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (disabled) return;
    onChange(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
    }
  };

  return (
    <textarea
      id={id}
      ref={inputRef}
      value={value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      spellCheck={false}
      autoCorrect="off"
      autoCapitalize="off"
      placeholder={placeholder}
      className={clsx(
        'w-full h-32 p-4 rounded-xl font-mono text-lg resize-none',
        'input-neon transition-all duration-200',
        color === 'pink' && 'input-neon-pink',
        errorShake && 'animate-shake',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'scrollbar-neon'
      )}
      style={{
        caretColor: color === 'cyan' ? '#00f0ff' : '#ff00aa',
      }}
    />
  );
};
