export interface CardState {
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReview: string; // ISO date string
}

export type Rating = 0 | 1 | 2 | 3 | 4 | 5;
// 0 = complete blackout, 1 = wrong but recognized, 2 = wrong but close
// 3 = correct with difficulty, 4 = correct, 5 = perfect / trivial

export function initialCardState(): CardState {
  return {
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReview: new Date().toISOString().slice(0, 10),
  };
}

export function reviewCard(state: CardState, rating: Rating): CardState {
  let { easeFactor, interval, repetitions } = state;

  if (rating < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    repetitions += 1;
    if (repetitions === 1) {
      interval = 1;
    } else if (repetitions === 2) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
  }

  easeFactor = easeFactor + (0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  const next = new Date();
  next.setDate(next.getDate() + interval);

  return {
    easeFactor,
    interval,
    repetitions,
    nextReview: next.toISOString().slice(0, 10),
  };
}

export function isDue(state: CardState): boolean {
  const today = new Date().toISOString().slice(0, 10);
  return state.nextReview <= today;
}
