import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Shuffle } from 'lucide-react';
import { problemTemplates } from '@/content/problemTemplates';
import type { GeneratedProblem } from '@/utils/problemGenerators';
import { ProblemDisplay } from './ProblemDisplay';

const chapters = [...new Set(problemTemplates.map(t => t.chapter))].sort();

export function PracticePage() {
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [problem, setProblem] = useState<{ template: string; data: GeneratedProblem } | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const templates = useMemo(
    () => selectedChapter === null
      ? problemTemplates
      : problemTemplates.filter(t => t.chapter === selectedChapter),
    [selectedChapter],
  );

  const generateRandom = useCallback(() => {
    const t = templates[Math.floor(Math.random() * templates.length)];
    setProblem({ template: t.id, data: t.generator() });
  }, [templates]);

  const generateFromTemplate = useCallback((id: string) => {
    const t = problemTemplates.find(p => p.id === id);
    if (!t) return;
    setProblem({ template: t.id, data: t.generator() });
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 py-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
        <Link to="/" className="hover:text-blue-500 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 dark:text-slate-200">Practice Problems</span>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Practice Problems</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Randomized drills with instant feedback
          </p>
        </div>
        {score.total > 0 && (
          <div className="text-right">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {score.correct}/{score.total}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">this session</p>
          </div>
        )}
      </div>

      {/* Chapter filter */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        <button
          onClick={() => setSelectedChapter(null)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
            selectedChapter === null
              ? 'bg-blue-500 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          All Chapters
        </button>
        {chapters.map(ch => (
          <button
            key={ch}
            onClick={() => setSelectedChapter(ch)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              selectedChapter === ch
                ? 'bg-blue-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Ch {ch}
          </button>
        ))}
      </div>

      {!problem ? (
        <div>
          <button
            onClick={generateRandom}
            className="mb-6 flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Shuffle className="w-4 h-4" />
            Random Problem
          </button>

          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Or choose a topic:</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {templates.map(t => (
              <button
                key={t.id}
                onClick={() => generateFromTemplate(t.id)}
                className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all"
              >
                <span className="text-xs text-blue-500 dark:text-blue-400 font-mono font-bold">Ch {t.chapter}</span>
                <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5">{t.title}</p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {problemTemplates.find(t => t.id === problem.template)?.title}
            </span>
            <button
              onClick={generateRandom}
              className="flex items-center gap-1.5 text-sm text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 font-medium"
            >
              <Shuffle className="w-3.5 h-3.5" />
              New random problem
            </button>
          </div>
          <ProblemDisplay
            key={`${problem.template}-${problem.data.answer}`}
            problem={problem.data}
            onNext={generateRandom}
            onCorrect={() => setScore(s => ({ correct: s.correct + 1, total: s.total + 1 }))}
            onIncorrect={() => setScore(s => ({ ...s, total: s.total + 1 }))}
          />
        </div>
      )}
    </div>
  );
}
