import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';

export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

interface ThemeToggleProps {
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  onToggle: () => void;
  onSelectTheme?: (mode: ThemeMode) => void;
  className?: string;
  variant?: 'compact' | 'pill' | 'segmented';
}

export default function ThemeToggle({
  theme,
  resolvedTheme,
  onToggle,
  onSelectTheme,
  className = '',
  variant = 'pill',
}: ThemeToggleProps) {
  const isDark = resolvedTheme === 'dark';

  if (variant === 'segmented') {
    const options: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
      { id: 'system', label: 'System', icon: Monitor },
      { id: 'light', label: 'Light', icon: Sun },
      { id: 'dark', label: 'Dark', icon: Moon },
    ];

    return (
      <div
        className={`inline-flex items-center p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-800 text-xs font-mono select-none ${className}`}
        role="group"
        aria-label="Theme mode selector"
      >
        {options.map((opt) => {
          const Icon = opt.icon;
          const isSelected = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                if (onSelectTheme) {
                  onSelectTheme(opt.id);
                } else if (opt.id !== resolvedTheme) {
                  onToggle();
                }
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                isSelected
                  ? opt.id === 'light'
                    ? 'bg-white text-slate-950 font-bold shadow-sm border border-slate-200'
                    : opt.id === 'dark'
                    ? 'bg-slate-950 text-emerald-300 font-bold shadow-sm border border-emerald-500/30'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-500/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
              title={`Use ${opt.label} theme`}
            >
              <Icon
                className={`w-3.5 h-3.5 ${
                  opt.id === 'light'
                    ? 'text-amber-500'
                    : opt.id === 'dark'
                    ? 'text-emerald-400'
                    : 'text-teal-500 dark:text-teal-400'
                }`}
              />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={onToggle}
        className={`min-h-[38px] min-w-[38px] p-2 rounded-xl transition-all cursor-pointer border flex items-center justify-center ${
          isDark
            ? 'bg-slate-900/90 hover:bg-slate-800 text-emerald-400 border-slate-800 hover:border-emerald-500/40 shadow-sm'
            : 'bg-white hover:bg-slate-100 text-amber-600 border-slate-200 hover:border-amber-400 shadow-sm'
        } ${className}`}
        title={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
        aria-label={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
      >
        {isDark ? (
          <Moon className="w-4 h-4 text-emerald-400" />
        ) : (
          <Sun className="w-4 h-4 text-amber-500" />
        )}
      </button>
    );
  }

  // Default 'pill' variant: light/dark toggle button showing current mode & system badge if active
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-mono font-semibold transition-all cursor-pointer select-none ${
        isDark
          ? 'bg-slate-900/85 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-emerald-500/40 shadow-sm shadow-black/20'
          : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300 hover:border-emerald-500/50 shadow-sm shadow-slate-200/50'
      } ${className}`}
      title={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
      aria-label="Toggle between Light and Dark theme"
    >
      <div className="relative flex items-center justify-center">
        {isDark ? (
          <div className="flex items-center justify-center w-5 h-5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Moon className="w-3.5 h-3.5" />
          </div>
        ) : (
          <div className="flex items-center justify-center w-5 h-5 rounded-lg bg-amber-500/10 text-amber-600 border border-amber-500/30">
            <Sun className="w-3.5 h-3.5" />
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 min-w-0">
        <span className="font-bold tracking-tight text-[11px]">
          {isDark ? 'Dark' : 'Light'}
        </span>
        {theme === 'system' && (
          <span
            className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase tracking-wider font-bold ${
              isDark
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-700 border border-amber-500/30'
            }`}
          >
            Auto
          </span>
        )}
      </div>
    </button>
  );
}
