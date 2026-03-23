interface Props {
  chapters: number[];
  tags: string[];
  selectedChapter: number | null;
  selectedTag: string | null;
  onChapterChange: (ch: number | null) => void;
  onTagChange: (tag: string | null) => void;
  totalCards: number;
  dueCards: number;
}

const tagLabels: Record<string, string> = {
  definition: 'Definitions',
  theorem: 'Theorems',
  formula: 'Formulas',
  concept: 'Concepts',
};

export function DeckPicker({
  chapters, tags, selectedChapter, selectedTag,
  onChapterChange, onTagChange, totalCards, dueCards,
}: Props) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Deck Filter</h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {dueCards} due / {totalCards} total
        </span>
      </div>

      <div className="mb-4">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">Chapter</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onChapterChange(null)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              selectedChapter === null
                ? 'bg-blue-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            All
          </button>
          {chapters.map(ch => (
            <button
              key={ch}
              onClick={() => onChapterChange(ch)}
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
      </div>

      <div>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">Type</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onTagChange(null)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              selectedTag === null
                ? 'bg-blue-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            All
          </button>
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => onTagChange(tag)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                selectedTag === tag
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tagLabels[tag] ?? tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
