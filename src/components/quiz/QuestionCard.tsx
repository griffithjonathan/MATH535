import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';

interface Props {
  index: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  selectedIndex: number | undefined;
  revealed: boolean;
  submitted: boolean;
  onSelect: (index: number) => void;
  onReveal: () => void;
}

export function QuestionCard({
  index, prompt, options, correctIndex, explanation,
  selectedIndex, revealed, submitted, onSelect, onReveal,
}: Props) {
  const answered = selectedIndex !== undefined;
  const isCorrect = selectedIndex === correctIndex;
  const showFeedback = revealed || submitted;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
      <div className="flex items-start gap-3 mb-4">
        <span className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm font-bold">
          {index + 1}
        </span>
        <div className="flex-1 text-sm">
          <MarkdownRenderer content={prompt} className="!my-0 [&_p]:!my-0" />
        </div>
      </div>

      <div className="space-y-2 ml-10">
        {options.map((opt, i) => {
          let style = 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600';
          if (selectedIndex === i && !showFeedback) {
            style = 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 ring-1 ring-blue-500';
          }
          if (showFeedback && i === correctIndex) {
            style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30';
          }
          if (showFeedback && selectedIndex === i && i !== correctIndex) {
            style = 'border-red-500 bg-red-50 dark:bg-red-950/30';
          }

          return (
            <button
              key={i}
              onClick={() => onSelect(i)}
              disabled={submitted}
              className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors ${style} disabled:cursor-default`}
            >
              <div className="flex items-center gap-2">
                <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-600 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">
                  <MarkdownRenderer content={opt} className="!my-0 [&_p]:!my-0 inline-children" />
                </span>
                {showFeedback && i === correctIndex && (
                  <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold">✓</span>
                )}
                {showFeedback && selectedIndex === i && i !== correctIndex && (
                  <span className="text-red-500 text-xs font-bold">✗</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {answered && !showFeedback && (
        <button
          onClick={onReveal}
          className="mt-3 ml-10 text-xs text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 font-medium"
        >
          Check answer
        </button>
      )}

      {showFeedback && (
        <div className={`mt-4 ml-10 p-3 rounded-lg text-sm ${
          isCorrect
            ? 'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800'
            : 'bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800'
        }`}>
          <p className={`text-xs font-bold mb-1 ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            {isCorrect ? 'Correct!' : 'Incorrect'}
          </p>
          <MarkdownRenderer content={explanation} className="!my-0 [&_p]:!my-0 text-slate-700 dark:text-slate-300" />
        </div>
      )}
    </div>
  );
}
