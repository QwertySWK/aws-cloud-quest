import { useCallback, useEffect, useState } from 'react';
import type { BossScoreRecord, UserProgress } from '../types/course';
import { pickBetterBossRecord } from '../utils/scoring';

const PROGRESS_STORAGE_KEY = 'aws-quest-progress-v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedStages: [],
  completedModules: [],
  xp: 0,
  bestBossScores: {},
  savedGlossaryIds: [],
};

function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedStages: Array.isArray(parsed.completedStages) ? parsed.completedStages : [],
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      bestBossScores:
        parsed.bestBossScores && typeof parsed.bestBossScores === 'object'
          ? parsed.bestBossScores
          : {},
      savedGlossaryIds: Array.isArray(parsed.savedGlossaryIds) ? parsed.savedGlossaryIds : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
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

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
  }, []);

  return {
    progress,
    completeStage,
    recordBossResult,
    toggleSavedGlossary,
    resetProgress,
  };
}
