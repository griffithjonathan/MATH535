import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { TopicPage } from '@/components/layout/TopicPage';
import { HomePage } from '@/components/layout/HomePage';
import { InteractivePage } from '@/components/layout/InteractivePage';
import { SearchResults } from '@/components/layout/SearchResults';
import { CheatSheetPage } from '@/components/cheatsheet/CheatSheetPage';
import { FlashcardPage } from '@/components/flashcards/FlashcardPage';
import { PracticePage } from '@/components/practice/PracticePage';
import { useTheme } from '@/hooks/useTheme';

export default function App() {
  const { isDark, toggle } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  const focusSearch = useCallback(() => {
    searchRef.current?.focus();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        focusSearch();
      }
      if (e.key === 'Escape' && searchQuery) {
        setSearchQuery('');
        searchRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [searchQuery, focusSearch]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 768) setSidebarOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className={`${sidebarOpen ? 'fixed md:relative z-30' : 'hidden'}`}>
        <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          isDark={isDark}
          onToggleTheme={toggle}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchRef={searchRef}
        />
        <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-850">
          {searchQuery.trim() ? (
            <SearchResults query={searchQuery} />
          ) : (
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/chapter/:chapterId/:topicId" element={<TopicPage />} />
              <Route path="/interactive/:demoId" element={<InteractivePage />} />
              <Route path="/cheatsheet" element={<CheatSheetPage />} />
              <Route path="/flashcards" element={<FlashcardPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </main>
      </div>
    </div>
  );
}
