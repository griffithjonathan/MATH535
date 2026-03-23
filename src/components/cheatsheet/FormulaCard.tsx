import type { FormulaEntry } from '@/content/cheatsheet';
import 'katex/dist/katex.min.css';
import katex from 'katex';

const categoryColors: Record<FormulaEntry['category'], { border: string; badge: string; badgeText: string }> = {
  definition: { border: 'border-blue-400 dark:border-blue-500', badge: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300', badgeText: 'Def' },
  theorem:    { border: 'border-emerald-400 dark:border-emerald-500', badge: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300', badgeText: 'Thm' },
  formula:    { border: 'border-amber-400 dark:border-amber-500', badge: 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300', badgeText: 'Formula' },
  distribution: { border: 'border-purple-400 dark:border-purple-500', badge: 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300', badgeText: 'Dist' },
};

function renderKatex(tex: string): string {
  try {
    return katex.renderToString(tex, { throwOnError: false, displayMode: false });
  } catch {
    return tex;
  }
}

export function FormulaCard({ entry }: { entry: FormulaEntry }) {
  const colors = categoryColors[entry.category];

  return (
    <div className={`border-l-3 ${colors.border} bg-white dark:bg-slate-900 rounded-r-lg px-4 py-3 print:break-inside-avoid print:border-l-2`}>
      <div className="flex items-start justify-between gap-3 mb-1.5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
          {entry.label}
        </h3>
        <span className={`flex-shrink-0 px-1.5 py-0.5 text-[10px] font-bold rounded ${colors.badge} print:text-[8px]`}>
          {colors.badgeText}
        </span>
      </div>
      <div
        className="text-sm overflow-x-auto katex-formula"
        dangerouslySetInnerHTML={{ __html: renderKatex(entry.formula) }}
      />
      {entry.conditions && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 italic">
          {entry.conditions}
        </p>
      )}
    </div>
  );
}
