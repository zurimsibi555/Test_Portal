'use client';

import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

export default function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Theme (Milky White & Red)' : 'Switch to Dark Theme (Black & Yellow)'}
      title={isDark ? 'Light Mode (Milky White + Red)' : 'Dark Mode (Black + Yellow)'}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer bg-[#FAF8F5] hover:bg-stone-100 text-stone-800 border-stone-300 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-yellow-400 dark:border-zinc-700"
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-yellow-400" />
          {!compact && <span>Light</span>}
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-red-600" />
          {!compact && <span>Dark</span>}
        </>
      )}
    </button>
  );
}
