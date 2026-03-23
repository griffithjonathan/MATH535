import { useMemo } from 'react';
import { quizzes } from '@/content/quizzes';
import { QuestionCard } from './QuestionCard';
import { useQuizState } from '@/hooks/useQuizState';
import { RotateCcw } from 'lucide-react';

interface Props {
  chapterId: string;
  topicId: string;
}

export function QuizTab({ chapterId, topicId }: Props) {
  const questions = useMemo(
    () => quizzes.filter(q => q.chapterId === chapterId && q.topicId === topicId),
    [chapterId, topicId],
  );

  const topicKey = `${chapterId}/${topicId}`;
  const { answers, revealed, submitted, selectAnswer, revealAnswer, submitQuiz, reset } =
    useQuizState(topicKey, questions.length);

  if (questions.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400 dark:text-slate-500">
        <p className="text-sm italic">No quiz questions for this topic yet.</p>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(q => answers[q.id] === q.correctIndex).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Self-Check Quiz</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {questions.length} question{questions.length !== 1 ? 's' : ''} — test your understanding
          </p>
        </div>
        {submitted && (
          <button
            onClick={reset}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retake
          </button>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, i) => (
          <QuestionCard
            key={q.id}
            index={i}
            prompt={q.prompt}
            options={q.options}
            correctIndex={q.correctIndex}
            explanation={q.explanation}
            selectedIndex={answers[q.id]}
            revealed={revealed.has(q.id)}
            submitted={submitted}
            onSelect={(idx) => selectAnswer(q.id, idx)}
            onReveal={() => revealAnswer(q.id)}
          />
        ))}
      </div>

      {!submitted && answeredCount === questions.length && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => submitQuiz(correctCount)}
            className="px-6 py-2.5 text-sm font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Submit All ({answeredCount}/{questions.length})
          </button>
        </div>
      )}

      {submitted && (
        <div className={`mt-6 p-5 rounded-xl text-center ${
          correctCount === questions.length
            ? 'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800'
            : correctCount >= questions.length / 2
              ? 'bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800'
              : 'bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800'
        }`}>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
            {correctCount}/{questions.length}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {correctCount === questions.length
              ? 'Perfect score!'
              : correctCount >= questions.length / 2
                ? 'Good work — review the ones you missed.'
                : 'Keep studying — try again after reviewing the theory.'}
          </p>
        </div>
      )}
    </div>
  );
}
