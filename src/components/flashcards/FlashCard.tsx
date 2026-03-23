import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';

interface Props {
  front: string;
  back: string;
  flipped: boolean;
  onFlip: () => void;
}

export function FlashCard({ front, back, flipped, onFlip }: Props) {
  return (
    <div
      className="cursor-pointer perspective-[1200px] w-full"
      onClick={onFlip}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === ' ' || e.key === 'Enter') onFlip(); }}
    >
      <div className={`flip-card-inner relative w-full min-h-[280px] ${flipped ? 'flipped' : ''}`}>
        {/* Front */}
        <div className="flip-card-front absolute inset-0 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 flex flex-col items-center justify-center text-center shadow-lg">
          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 font-semibold">Question</p>
          <div className="text-lg text-slate-900 dark:text-white">
            <MarkdownRenderer content={front} className="[&_p]:!my-1" />
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-6">Click or press Space to reveal</p>
        </div>

        {/* Back */}
        <div className="flip-card-back absolute inset-0 rounded-2xl border-2 border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/30 p-8 flex flex-col justify-center shadow-lg overflow-y-auto">
          <p className="text-xs uppercase tracking-wider text-blue-500 dark:text-blue-400 mb-4 font-semibold text-center">Answer</p>
          <div className="text-sm text-slate-800 dark:text-slate-200">
            <MarkdownRenderer content={back} className="[&_p]:!my-1.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
