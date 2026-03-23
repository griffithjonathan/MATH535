import { useState, useCallback } from 'react';

interface QuizScores {
  [topicKey: string]: { correct: number; total: number; bestPct: number };
}

const STORAGE_KEY = 'math535-quiz-scores';

function loadScores(): QuizScores {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveScores(scores: QuizScores) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

export function useQuizState(topicKey: string, totalQuestions: number) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);

  const selectAnswer = useCallback((questionId: string, optionIndex: number) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  }, [submitted]);

  const revealAnswer = useCallback((questionId: string) => {
    setRevealed(prev => new Set(prev).add(questionId));
  }, []);

  const submitQuiz = useCallback((correctCount: number) => {
    setSubmitted(true);
    const scores = loadScores();
    const prev = scores[topicKey];
    const pct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    scores[topicKey] = {
      correct: correctCount,
      total: totalQuestions,
      bestPct: Math.max(pct, prev?.bestPct ?? 0),
    };
    saveScores(scores);
  }, [topicKey, totalQuestions]);

  const reset = useCallback(() => {
    setAnswers({});
    setRevealed(new Set());
    setSubmitted(false);
  }, []);

  return { answers, revealed, submitted, selectAnswer, revealAnswer, submitQuiz, reset };
}

export function getQuizScore(topicKey: string): { bestPct: number } | null {
  const scores = loadScores();
  return scores[topicKey] ?? null;
}
