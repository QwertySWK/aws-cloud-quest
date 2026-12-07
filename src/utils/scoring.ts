import type { BossQuestion, BossScoreRecord } from '../types/course';

export const MAX_HEARTS = 3;
export const BASE_QUESTION_XP = 25;
export const COMBO_BONUS_XP = 10;
export const BOSS_CLEAR_BONUS_XP = 100;

export function calculateQuestionXp(isCorrect: boolean, nextCombo: number): number {
  if (!isCorrect) return 0;
  return BASE_QUESTION_XP + Math.max(0, nextCombo - 1) * COMBO_BONUS_XP;
}

export function isBossPassed(score: number, total: number, heartsLeft: number): boolean {
  if (total <= 0) return false;
  return heartsLeft > 0 && score / total >= 0.6;
}

export function pickBetterBossRecord(
  previous: BossScoreRecord | undefined,
  candidate: BossScoreRecord
): BossScoreRecord {
  if (!previous) return candidate;
  if (candidate.score > previous.score) return candidate;
  if (candidate.score === previous.score && candidate.maxCombo > previous.maxCombo) {
    return candidate;
  }
  return previous;
}

function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleBossQuestions(
  questions: BossQuestion[],
  rng: () => number = Math.random
): BossQuestion[] {
  return shuffleArray(questions, rng).map((q) => {
    const indexedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffledOptions = shuffleArray(indexedOptions, rng);
    const newCorrectIndex = shuffledOptions.findIndex((o) => o.isCorrect);

    return {
      ...q,
      options: shuffledOptions.map((o) => o.text),
      correctIndex: newCorrectIndex,
    };
  });
}
