import React from 'react';
import { Timer, Infinity } from 'lucide-react';
import { clsx } from 'clsx';

interface CountdownSelectorProps {
  value: number;
  onChange: (seconds: number) => void;
}

const options = [
  { value: 30, label: '30秒' },
  { value: 60, label: '60秒' },
  { value: 120, label: '2分钟' },
  { value: 0, label: '无限制' },
];

export const CountdownSelector: React.FC<CountdownSelectorProps> = ({ value, onChange }) => {
  return (
    <div>
      <h3 className="text-lg font-display font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
        <span className="w-1 h-5 bg-gradient-to-b from-neon-cyan to-neon-pink rounded-full"></span>
        倒计时
      </h3>

      <div className="grid grid-cols-4 gap-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={clsx(
              'p-4 rounded-xl font-display font-bold uppercase tracking-wider text-center',
              'border transition-all duration-300',
              value === opt.value
                ? 'border-neon-cyan bg-neon-cyan/10 shadow-neon-sm-cyan neon-text-cyan'
                : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/30 hover:text-white hover:bg-white/[0.05]'
            )}
          >
            <div className="flex items-center justify-center gap-1 text-lg">
              {opt.value === 0 ? <Infinity size={20} /> : <Timer size={18} />}
              {opt.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
