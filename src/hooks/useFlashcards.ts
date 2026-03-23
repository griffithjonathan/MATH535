import { useState, useCallback, useMemo } from 'react';
import type { FlashcardData } from '@/content/flashcards';
import { initialCardState, reviewCard, isDue, type CardState, type Rating } from '@/utils/sm2';

const STORAGE_KEY = 'math535-flashcard-state';

type AllCardStates = Record<string, CardState>;

function loadStates(): AllCardStates {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveStates(states: AllCardStates) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(states));
}

function getState(states: AllCardStates, id: string): CardState {
  return states[id] ?? initialCardState();
}

export function useFlashcards(cards: FlashcardData[]) {
  const [states, setStates] = useState<AllCardStates>(loadStates);
  const [sessionIndex, setSessionIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const dueCards = useMemo(
    () => cards.filter(c => isDue(getState(states, c.id))),
    [cards, states],
  );

  const currentCard = dueCards[sessionIndex] ?? null;

  const rate = useCallback((rating: Rating) => {
    if (!currentCard) return;
    setStates(prev => {
      const cardState = getState(prev, currentCard.id);
      const next = { ...prev, [currentCard.id]: reviewCard(cardState, rating) };
      saveStates(next);
      return next;
    });
    setFlipped(false);
    setSessionIndex(prev => prev + 1);
  }, [currentCard]);

  const flip = useCallback(() => setFlipped(prev => !prev), []);

  const resetSession = useCallback(() => {
    setSessionIndex(0);
    setFlipped(false);
  }, []);

  const totalDue = dueCards.length;
  const reviewed = sessionIndex;
  const remaining = Math.max(0, totalDue - sessionIndex);

  return {
    currentCard,
    flipped,
    flip,
    rate,
    resetSession,
    totalDue,
    reviewed,
    remaining,
    allStates: states,
  };
}

export function getDueCount(cards: FlashcardData[]): number {
  const states = loadStates();
  return cards.filter(c => isDue(getState(states, c.id))).length;
}
