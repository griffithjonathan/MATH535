import { Search, Moon, Sun, PanelLeftClose } from 'lucide-react';
import type { RefObject } from 'react';

interface TopBarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onToggleSidebar: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchRef?: RefObject<HTMLInputElement | null>;
}

export function TopBar({ isDark, onToggleTheme, onToggleSidebar, searchQuery, onSearchChange, searchRef }: TopBarProps) {
  return (
    <header className="h-14 flex-shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex items-center gap-3 px-4">
      <button
        onClick={onToggleSidebar}
        className="p-1.5 rounded-md text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        title="Toggle sidebar (Ctrl+B)"
      >
        <PanelLeftClose className="w-5 h-5" />
      </button>
      <div className="flex-1 relative max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          ref={searchRef}
          type="text"
          placeholder="Search topics, theorems, definitions...  (Ctrl+K)"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm rounded-lg bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-colors"
        />
      </div>
      <button
        onClick={onToggleTheme}
        className="p-2 rounded-lg text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
    </header>
  );
}
