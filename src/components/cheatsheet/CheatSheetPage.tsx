import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Printer, Search } from 'lucide-react';
import { cheatsheet } from '@/content/cheatsheet';
import type { FormulaEntry } from '@/content/cheatsheet';
import { FormulaCard } from './FormulaCard';

const chapterTitles: Record<number, string> = {
  5: 'Properties of a Random Sample',
  6: 'Sufficient Statistics',
  7: 'Point Estimation',
  8: 'Hypothesis Testing',
  9: 'Interval Estimation',
  10: 'Asymptotic Evaluations',
};

const categories = ['all', 'definition', 'theorem', 'formula', 'distribution'] as const;
const categoryLabels: Record<string, string> = {
  all: 'All', definition: 'Definitions', theorem: 'Theorems', formula: 'Formulas', distribution: 'Distributions',
};

export function CheatSheetPage() {
  const [filter, setFilter] = useState('');
  const [category, setCategory] = useState<string>('all');

  const filtered = useMemo(() => {
    let items = cheatsheet;
    if (category !== 'all') {
      items = items.filter(e => e.category === category);
    }
    if (filter.trim()) {
      const q = filter.toLowerCase();
      items = items.filter(e =>
        e.label.toLowerCase().includes(q) ||
        e.formula.toLowerCase().includes(q) ||
        (e.conditions?.toLowerCase().includes(q) ?? false)
      );
    }
    return items;
  }, [filter, category]);

  const grouped = useMemo(() => {
    const map = new Map<number, FormulaEntry[]>();
    for (const entry of filtered) {
      const list = map.get(entry.chapter) ?? [];
      list.push(entry);
      map.set(entry.chapter, list);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a - b);
  }, [filtered]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4 print:hidden">
        <Link to="/" className="hover:text-blue-500 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 dark:text-slate-200">Cheat Sheet</span>
      </div>

      <div className="flex items-center justify-between mb-6 print:mb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Formula Quick Reference</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {filtered.length} formulas — Chapters 5–10
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="print:hidden flex items-center gap-2 px-4 py-2 text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <Printer className="w-4 h-4" />
          Print
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6 print:hidden">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Filter formulas..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                cat === category
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>
      </div>

      {grouped.length === 0 ? (
        <div className="text-center py-12 text-slate-400">No formulas match your filter.</div>
      ) : (
        <div className="space-y-8">
          {grouped.map(([chapter, entries]) => (
            <section key={chapter}>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3 print:text-base print:mb-2">
                <span className="text-blue-500 dark:text-blue-400 font-mono text-sm mr-2">Ch {chapter}</span>
                {chapterTitles[chapter]}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 print:grid-cols-2 print:gap-2">
                {entries.map((entry, i) => (
                  <FormulaCard key={`${entry.chapter}-${entry.section}-${i}`} entry={entry} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
