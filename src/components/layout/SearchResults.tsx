import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { chapters } from '@/content/chapters';

interface Props {
  query: string;
}

interface SearchHit {
  chapterId: string;
  chapterNum: number;
  chapterTitle: string;
  topicId: string;
  topicTitle: string;
  section: string;
  snippet: string;
  tab: string;
}

export function SearchResults({ query }: Props) {
  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    const hits: SearchHit[] = [];

    for (const chapter of chapters) {
      for (const topic of chapter.topics) {
        const fields = [
          { text: topic.content, tab: 'Theory' },
          { text: topic.examples, tab: 'Examples' },
          { text: topic.notes, tab: 'Notes' },
          { text: topic.homework, tab: 'Homework' },
        ];

        for (const { text, tab } of fields) {
          if (!text) continue;
          const lower = text.toLowerCase();
          const idx = lower.indexOf(q);
          if (idx === -1) continue;

          const start = Math.max(0, idx - 60);
          const end = Math.min(text.length, idx + q.length + 60);
          let snippet = text.slice(start, end).replace(/\n/g, ' ').replace(/#+\s*/g, '').trim();
          if (start > 0) snippet = '...' + snippet;
          if (end < text.length) snippet = snippet + '...';

          hits.push({
            chapterId: chapter.id,
            chapterNum: chapter.number,
            chapterTitle: chapter.title,
            topicId: topic.id,
            topicTitle: topic.title,
            section: topic.section,
            snippet,
            tab,
          });
          break;
        }
      }
    }

    return hits;
  }, [query]);

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">
        {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
      </h2>
      {results.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          No matches found. Try different keywords or check your spelling.
        </p>
      ) : (
        <div className="space-y-3">
          {results.map((hit, i) => (
            <Link
              key={i}
              to={`/chapter/${hit.chapterId}/${hit.topicId}`}
              className="block p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-blue-500">Ch {hit.chapterNum}</span>
                <span className="text-xs text-slate-400">§{hit.section}</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">{hit.tab}</span>
              </div>
              <h3 className="font-medium text-slate-900 dark:text-white text-sm">{hit.topicTitle}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{hit.snippet}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
