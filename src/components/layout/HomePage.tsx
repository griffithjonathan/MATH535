import { Link } from 'react-router-dom';
import { BookOpen, FlaskConical, BarChart3, TestTube, Target, TrendingUp, Brain, Dumbbell, FileText } from 'lucide-react';
import { chapters } from '@/content/chapters';
import { flashcards } from '@/content/flashcards';
import { getDueCount } from '@/hooks/useFlashcards';

const chapterIcons = [BookOpen, FlaskConical, BarChart3, TestTube, Target, TrendingUp];

export function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">MATH 535: Statistical Inference</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Casella & Berger — Chapters 5–10
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {chapters.map((chapter, i) => {
          const Icon = chapterIcons[i];
          return (
            <Link
              key={chapter.id}
              to={`/chapter/${chapter.id}/${chapter.topics[0].id}`}
              className="group block p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-500 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-bold text-blue-500 dark:text-blue-400">
                      Ch {chapter.number}
                    </span>
                  </div>
                  <h2 className="font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {chapter.title}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                    {chapter.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {chapter.topics.slice(0, 3).map(topic => (
                      <span
                        key={topic.id}
                        className="inline-block px-2 py-0.5 text-xs rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                      >
                        {topic.title}
                      </span>
                    ))}
                    {chapter.topics.length > 3 && (
                      <span className="inline-block px-2 py-0.5 text-xs rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                        +{chapter.topics.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Study Tools */}
      <div className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Study Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/flashcards"
            className="group p-5 rounded-xl bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-950/30 dark:to-violet-950/30 border border-purple-200 dark:border-purple-800 hover:shadow-lg transition-all"
          >
            <Brain className="w-7 h-7 text-purple-500 mb-2" />
            <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Flashcards</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Spaced repetition — {getDueCount(flashcards)} cards due today
            </p>
          </Link>
          <Link
            to="/practice"
            className="group p-5 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border border-amber-200 dark:border-amber-800 hover:shadow-lg transition-all"
          >
            <Dumbbell className="w-7 h-7 text-amber-500 mb-2" />
            <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">Practice Problems</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Randomized drills with instant feedback
            </p>
          </Link>
          <Link
            to="/cheatsheet"
            className="group p-5 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 hover:shadow-lg transition-all"
          >
            <FileText className="w-7 h-7 text-emerald-500 mb-2" />
            <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">Cheat Sheet</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              All key formulas in one printable page
            </p>
          </Link>
        </div>
      </div>

      <div className="mt-10 p-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Interactive Demos</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          Explore statistical concepts with adjustable parameters and real-time visualizations.
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Distribution Explorer', path: '/interactive/distribution-explorer' },
            { label: 'CLT Simulator', path: '/interactive/clt-simulator' },
            { label: 'MLE Visualizer', path: '/interactive/mle-visualizer' },
            { label: 'Hypothesis Test Viz', path: '/interactive/hypothesis-test' },
            { label: 'CI Simulator', path: '/interactive/ci-simulator' },
          ].map(demo => (
            <Link
              key={demo.path}
              to={demo.path}
              className="px-3 py-1.5 text-sm font-medium rounded-lg bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
            >
              {demo.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
