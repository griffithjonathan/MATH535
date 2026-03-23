import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { flashcards } from '@/content/flashcards';
import { useFlashcards } from '@/hooks/useFlashcards';
import { FlashCard } from './FlashCard';
import { DeckPicker } from './DeckPicker';
import type { Rating } from '@/utils/sm2';

const ratingButtons: { rating: Rating; label: string; color: string; key: string }[] = [
  { rating: 0, label: 'Again', color: 'bg-red-500 hover:bg-red-600', key: '1' },
  { rating: 2, label: 'Hard', color: 'bg-amber-500 hover:bg-amber-600', key: '2' },
  { rating: 4, label: 'Good', color: 'bg-blue-500 hover:bg-blue-600', key: '3' },
  { rating: 5, label: 'Easy', color: 'bg-emerald-500 hover:bg-emerald-600', key: '4' },
];

const allChapters = [...new Set(flashcards.map(c => c.chapter))].sort();
const allTags = [...new Set(flashcards.flatMap(c => c.tags))];

export function FlashcardPage() {
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredCards = useMemo(() => {
    let cards = flashcards;
    if (selectedChapter !== null) cards = cards.filter(c => c.chapter === selectedChapter);
    if (selectedTag !== null) cards = cards.filter(c => c.tags.includes(selectedTag as never));
    return cards;
  }, [selectedChapter, selectedTag]);

  const { currentCard, flipped, flip, rate, resetSession, totalDue, reviewed, remaining } =
    useFlashcards(filteredCards);

  const progressPct = totalDue > 0 ? Math.round((reviewed / totalDue) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-6 py-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
        <Link to="/" className="hover:text-blue-500 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 dark:text-slate-200">Flashcards</span>
      </div>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Flashcard Review</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {currentCard ? (
            <div>
              {/* Progress bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>{reviewed} reviewed</span>
                  <span>{remaining} remaining</span>
                </div>
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Card */}
              <div className="mb-4">
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  Ch {currentCard.chapter} — {currentCard.topic}
                </span>
              </div>
              <FlashCard
                front={currentCard.front}
                back={currentCard.back}
                flipped={flipped}
                onFlip={flip}
              />

              {/* Rating buttons */}
              {flipped && (
                <div className="mt-6">
                  <p className="text-xs text-center text-slate-500 dark:text-slate-400 mb-3">
                    How well did you know this? (keys 1–4)
                  </p>
                  <div className="flex gap-2 justify-center">
                    {ratingButtons.map(btn => (
                      <button
                        key={btn.rating}
                        onClick={() => rate(btn.rating)}
                        className={`px-5 py-2.5 text-sm font-semibold text-white rounded-lg transition-colors ${btn.color}`}
                      >
                        {btn.label}
                        <span className="ml-1.5 text-white/60 text-xs">{btn.key}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : totalDue === 0 ? (
            <div className="text-center py-16 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
              <p className="text-5xl mb-4">🎉</p>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">All caught up!</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                No cards are due for review right now. Come back tomorrow!
              </p>
              <button
                onClick={resetSession}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Review again
              </button>
            </div>
          ) : (
            <div className="text-center py-16 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Session Complete!</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                You reviewed {reviewed} card{reviewed !== 1 ? 's' : ''} this session.
              </p>
              <button
                onClick={resetSession}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Start another session
              </button>
            </div>
          )}
        </div>

        <div>
          <DeckPicker
            chapters={allChapters}
            tags={allTags}
            selectedChapter={selectedChapter}
            selectedTag={selectedTag}
            onChapterChange={ch => { setSelectedChapter(ch); resetSession(); }}
            onTagChange={tag => { setSelectedTag(tag); resetSession(); }}
            totalCards={filteredCards.length}
            dueCards={totalDue}
          />
          <div className="mt-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Keyboard Shortcuts</h3>
            <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
              <p><kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs font-mono">Space</kbd> Flip card</p>
              <p><kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs font-mono">1</kbd> Again</p>
              <p><kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs font-mono">2</kbd> Hard</p>
              <p><kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs font-mono">3</kbd> Good</p>
              <p><kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs font-mono">4</kbd> Easy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
