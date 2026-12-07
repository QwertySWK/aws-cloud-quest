import { useCallback, useEffect, useRef, useState } from 'react';
import type { BossScoreRecord, UserProgress } from '../types/course';
import { pickBetterBossRecord } from '../utils/scoring';

const PROGRESS_STORAGE_KEY = 'aws-quest-progress-v1';

function createDefaultProgress(): UserProgress {
  return {
    completedStages: [],
    completedModules: [],
    xp: 0,
    bestBossScores: {},
    savedGlossaryIds: [],
    missedQuestionIds: [],
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    Object.prototype.toString.call(value) === '[object Object]'
  );
}

function isValidBossRecord(value: unknown): value is BossScoreRecord {
  if (!isPlainObject(value)) return false;
  return (
    typeof value.score === 'number' &&
    Number.isFinite(value.score) &&
    value.score >= 0 &&
    typeof value.total === 'number' &&
    Number.isFinite(value.total) &&
    value.total >= 0 &&
    typeof value.maxCombo === 'number' &&
    Number.isFinite(value.maxCombo) &&
    value.maxCombo >= 0 &&
    typeof value.heartsLeft === 'number' &&
    Number.isFinite(value.heartsLeft) &&
    value.heartsLeft >= 0 &&
    typeof value.passed === 'boolean'
  );
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function sanitizeBossScores(value: unknown): Record<string, BossScoreRecord> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, BossScoreRecord> = {};
  for (const [moduleId, record] of Object.entries(value)) {
    if (isValidBossRecord(record)) {
      result[moduleId] = record;
    }
  }
  return result;
}

function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainObject(parsed)) return createDefaultProgress();

    const xp =
      typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) && parsed.xp >= 0
        ? parsed.xp
        : 0;

    return {
      completedStages: toStringArray(parsed.completedStages),
      completedModules: toStringArray(parsed.completedModules),
      xp,
      bestBossScores: sanitizeBossScores(parsed.bestBossScores),
      savedGlossaryIds: toStringArray(parsed.savedGlossaryIds),
      missedQuestionIds: toStringArray(parsed.missedQuestionIds),
    };
  } catch {
    return createDefaultProgress();
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const skipNextPersistRef = useRef(false);

  useEffect(() => {
    if (skipNextPersistRef.current) {
      skipNextPersistRef.current = false;
      return;
    }
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [progress]);

  const completeStage = useCallback((stageId: string, xpReward: number) => {
    setProgress((prev) => {
      if (prev.completedStages.includes(stageId)) return prev;
      return {
        ...prev,
        completedStages: [...prev.completedStages, stageId],
        xp: prev.xp + xpReward,
      };
    });
  }, []);

  const recordBossResult = useCallback(
    (moduleId: string, record: BossScoreRecord, earnedXp: number) => {
      setProgress((prev) => {
        const nextBest = pickBetterBossRecord(prev.bestBossScores[moduleId], record);
        const alreadyCompleted = prev.completedModules.includes(moduleId);
        const completedModules =
          record.passed && !alreadyCompleted
            ? [...prev.completedModules, moduleId]
            : prev.completedModules;

        return {
          ...prev,
          xp: prev.xp + earnedXp,
          completedModules,
          bestBossScores: {
            ...prev.bestBossScores,
            [moduleId]: nextBest,
          },
        };
      });
    },
    []
  );

  const toggleSavedGlossary = useCallback((termId: string) => {
    setProgress((prev) => {
      const exists = prev.savedGlossaryIds.includes(termId);
      return {
        ...prev,
        savedGlossaryIds: exists
          ? prev.savedGlossaryIds.filter((id) => id !== termId)
          : [...prev.savedGlossaryIds, termId],
      };
    });
  }, []);

  const recordMissedQuestion = useCallback((questionId: string) => {
    setProgress((prev) => {
      if (prev.missedQuestionIds.includes(questionId)) return prev;
      return {
        ...prev,
        missedQuestionIds: [...prev.missedQuestionIds, questionId],
      };
    });
  }, []);

  const clearMissedQuestion = useCallback((questionId: string) => {
    setProgress((prev) => {
      if (!prev.missedQuestionIds.includes(questionId)) return prev;
      return {
        ...prev,
        missedQuestionIds: prev.missedQuestionIds.filter((id) => id !== questionId),
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    skipNextPersistRef.current = true;
    setProgress(createDefaultProgress());
    try {
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    progress,
    completeStage,
    recordBossResult,
    toggleSavedGlossary,
    recordMissedQuestion,
    clearMissedQuestion,
    resetProgress,
  };
}
