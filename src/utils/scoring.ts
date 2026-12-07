import type { BossQuestion, BossScoreRecord } from '../types/course';

export const MAX_HEARTS = 3;
export const BASE_QUESTION_XP = 25;
export const COMBO_BONUS_XP = 10;
export const BOSS_CLEAR_BONUS_XP = 100;

export type BossDifficulty = 'easy' | 'normal' | 'hard';

export interface BossDifficultyConfig {
  hearts: number;
  timeLimitSec: number | null;
  xpMultiplier: number;
  labelTh: string;
}

export const DIFFICULTY_CONFIG: Record<BossDifficulty, BossDifficultyConfig> = {
  easy: {
    hearts: 5,
    timeLimitSec: null,
    xpMultiplier: 1,
    labelTh: 'ง่าย',
  },
  normal: {
    hearts: 3,
    timeLimitSec: 30,
    xpMultiplier: 1.25,
    labelTh: 'ปกติ',
  },
  hard: {
    hearts: 2,
    timeLimitSec: 18,
    xpMultiplier: 1.5,
    labelTh: 'โหด',
  },
};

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
  if (candidate.passed !== previous.passed) {
    return candidate.passed ? candidate : previous;
  }
  if (candidate.score !== previous.score) {
    return candidate.score > previous.score ? candidate : previous;
  }
  if (candidate.heartsLeft !== previous.heartsLeft) {
    return candidate.heartsLeft > previous.heartsLeft ? candidate : previous;
  }
  if (candidate.maxCombo > previous.maxCombo) {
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

export function selectBossQuestions(
  questions: BossQuestion[],
  count: number,
  rng: () => number = Math.random
): BossQuestion[] {
  const targetCount = Math.min(Math.max(0, Math.floor(count)), questions.length);
  if (targetCount === 0) return [];

  const bySection = new Map<string, BossQuestion[]>();
  for (const q of questions) {
    const list = bySection.get(q.sectionRef);
    if (list) {
      list.push(q);
    } else {
      bySection.set(q.sectionRef, [q]);
    }
  }

  const shuffledSectionKeys = shuffleArray(Array.from(bySection.keys()), rng);
  const selected: BossQuestion[] = [];
  const remainingPool: BossQuestion[] = [];

  for (const sectionKey of shuffledSectionKeys) {
    const sectionQuestions = shuffleArray(bySection.get(sectionKey) ?? [], rng);
    if (selected.length < targetCount && sectionQuestions.length > 0) {
      selected.push(sectionQuestions[0]);
      remainingPool.push(...sectionQuestions.slice(1));
    } else {
      remainingPool.push(...sectionQuestions);
    }
  }

  if (selected.length < targetCount) {
    const shuffledRemaining = shuffleArray(remainingPool, rng);
    const needed = targetCount - selected.length;
    selected.push(...shuffledRemaining.slice(0, needed));
  }

  return shuffleBossQuestions(selected, rng);
}
