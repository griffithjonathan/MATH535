import { NavLink, useParams } from 'react-router-dom';
import { ChevronDown, ChevronRight, BookOpen, Brain, Dumbbell, FileText } from 'lucide-react';
import { useState } from 'react';
import { chapters } from '@/content/chapters';

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

export function Sidebar({ open }: SidebarProps) {
  const { chapterId } = useParams();

  if (!open) return null;

  return (
    <aside className="w-72 h-screen flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 flex flex-col">
      <NavLink to="/" className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
        <BookOpen className="w-6 h-6 text-blue-500" />
        <div>
          <h1 className="font-bold text-base text-slate-900 dark:text-white">MATH 535</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Statistical Inference</p>
        </div>
      </NavLink>
      <nav className="flex-1 overflow-y-auto py-2">
        <div className="px-4 pt-2 pb-1">
          <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 dark:text-slate-500">Study Tools</p>
        </div>
        {[
          { to: '/flashcards', icon: Brain, label: 'Flashcards' },
          { to: '/practice', icon: Dumbbell, label: 'Practice Problems' },
          { to: '/cheatsheet', icon: FileText, label: 'Cheat Sheet' },
        ].map(tool => (
          <NavLink
            key={tool.to}
            to={tool.to}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-4 py-2 text-sm transition-colors ${
                isActive
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`
            }
          >
            <tool.icon className="w-4 h-4" />
            {tool.label}
          </NavLink>
        ))}

        <div className="px-4 pt-4 pb-1">
          <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 dark:text-slate-500">Chapters</p>
        </div>
        {chapters.map(chapter => (
          <ChapterItem
            key={chapter.id}
            chapter={chapter}
            defaultOpen={chapter.id === chapterId}
          />
        ))}
      </nav>
      <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-400 dark:text-slate-500">
        Casella & Berger
      </div>
    </aside>
  );
}

function ChapterItem({ chapter, defaultOpen }: { chapter: typeof chapters[number]; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const { topicId } = useParams();

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 px-4 py-2.5 text-left text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        {open ? (
          <ChevronDown className="w-4 h-4 flex-shrink-0 text-slate-400" />
        ) : (
          <ChevronRight className="w-4 h-4 flex-shrink-0 text-slate-400" />
        )}
        <span className="text-blue-500 dark:text-blue-400 font-mono text-xs mr-1">Ch {chapter.number}</span>
        <span className="truncate">{chapter.title}</span>
      </button>
      {open && (
        <div className="ml-4 border-l border-slate-200 dark:border-slate-700">
          {chapter.topics.map(topic => (
            <NavLink
              key={topic.id}
              to={`/chapter/${chapter.id}/${topic.id}`}
              className={({ isActive }) =>
                `block pl-5 pr-3 py-2 text-sm transition-colors ${
                  isActive || topicId === topic.id
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border-l-2 border-blue-500 -ml-px'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`
              }
            >
              <span className="text-xs text-slate-400 dark:text-slate-500 mr-1.5">§{topic.section}</span>
              {topic.title}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}
