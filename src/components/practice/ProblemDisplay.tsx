import { useState } from 'react';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import type { GeneratedProblem } from '@/utils/problemGenerators';
import { Eye } from 'lucide-react';

interface Props {
  problem: GeneratedProblem;
  onNext: () => void;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function ProblemDisplay({ problem, onNext, onCorrect, onIncorrect }: Props) {
  const [userAnswer, setUserAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const handleCheck = () => {
    const val = parseFloat(userAnswer);
    if (isNaN(val)) return;
    const correct = Math.abs(val - problem.answer) <= problem.tolerance + 1e-9;
    setIsCorrect(correct);
    setChecked(true);
    setShowSolution(true);
    if (correct) onCorrect();
    else onIncorrect();
  };

  const handleNext = () => {
    setUserAnswer('');
    setChecked(false);
    setIsCorrect(false);
    setShowSolution(false);
    onNext();
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6">
        <MarkdownRenderer content={problem.prompt} />
      </div>

      <div className="flex items-end gap-3">
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Your answer
          </label>
          <input
            type="text"
            inputMode="decimal"
            value={userAnswer}
            onChange={e => setUserAnswer(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !checked) handleCheck(); }}
            disabled={checked}
            placeholder="Enter a number..."
            className="w-full px-4 py-2.5 text-sm rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
          />
        </div>
        {!checked ? (
          <button
            onClick={handleCheck}
            disabled={!userAnswer.trim()}
            className="px-5 py-2.5 text-sm font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Check
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-5 py-2.5 text-sm font-semibold bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
          >
            Next Problem
          </button>
        )}
      </div>

      {checked && (
        <div className={`rounded-xl p-4 border ${
          isCorrect
            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
            : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800'
        }`}>
          <p className={`font-bold text-sm mb-1 ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            {isCorrect ? '✓ Correct!' : `✗ Incorrect — the answer is ${problem.answer}`}
          </p>
        </div>
      )}

      {!showSolution && !checked && (
        <button
          onClick={() => setShowSolution(true)}
          className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors"
        >
          <Eye className="w-4 h-4" />
          Show solution
        </button>
      )}

      {showSolution && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Solution</h3>
          <MarkdownRenderer content={problem.solution} />
        </div>
      )}
    </div>
  );
}
