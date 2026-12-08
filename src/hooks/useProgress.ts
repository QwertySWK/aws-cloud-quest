import { useCallback, useEffect, useRef, useState } from 'react';
import type { BossScoreRecord, UserProgress } from '../types/course';
import { pickBetterBossRecord } from '../utils/scoring';
import {
  BOSS_FIRST_CLEAR_COINS,
  calculateBossCoins,
  calculateBossXpDelta,
  calculateLevelUpRewards,
  STAGE_COIN_REWARD,
  type CloudRankTier,
} from '../utils/economy';

export interface LevelUpEvent {
  level: number;
  rank: CloudRankTier;
  didRankUp: boolean;
  bonusCoins: number;
  key: number;
}

const PROGRESS_STORAGE_KEY = 'aws-quest-progress-v1';
const CURRENT_SCHEMA_VERSION = 2;

function createDefaultProgress(): UserProgress {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
    completedStages: [],
    completedModules: [],
    xp: 0,
    coins: 0,
    bestBossScores: {},
    bestBossXp: {},
    savedGlossaryIds: [],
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

function sanitizeNumberMap(value: unknown): Record<string, number> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, number> = {};
  for (const [key, num] of Object.entries(value)) {
    if (typeof num === 'number' && Number.isFinite(num) && num >= 0) {
      result[key] = num;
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

    const completedStages = toStringArray(parsed.completedStages);
    const completedModules = toStringArray(parsed.completedModules);
    const xp =
      typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) && parsed.xp >= 0
        ? parsed.xp
        : 0;

    // Seamless v1 -> v2 migration: grant retroactive starter coins for existing players
    const hasExplicitCoins =
      typeof parsed.coins === 'number' && Number.isFinite(parsed.coins) && parsed.coins >= 0;
    const coins = hasExplicitCoins
      ? parsed.coins as number
      : completedStages.length * STAGE_COIN_REWARD +
        completedModules.length * BOSS_FIRST_CLEAR_COINS;

    const updatedAt =
      typeof parsed.updatedAt === 'string' && parsed.updatedAt.length > 0
        ? parsed.updatedAt
        : new Date().toISOString();

    return {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      updatedAt,
      completedStages,
      completedModules,
      xp,
      coins,
      bestBossScores: sanitizeBossScores(parsed.bestBossScores),
      bestBossXp: sanitizeNumberMap(parsed.bestBossXp),
      savedGlossaryIds: toStringArray(parsed.savedGlossaryIds),
    };
  } catch {
    return createDefaultProgress();
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [lastLevelUp, setLastLevelUp] = useState<LevelUpEvent | null>(null);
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

  const completeStage = useCallback(
    (stageId: string, xpReward: number, coinReward: number = STAGE_COIN_REWARD) => {
      setProgress((prev) => {
        if (prev.completedStages.includes(stageId)) return prev;
        const nextXp = prev.xp + xpReward;
        const lvUp = calculateLevelUpRewards(prev.xp, nextXp);
        if (lvUp.levelsGained > 0) {
          setLastLevelUp({
            level: lvUp.newLevel,
            rank: lvUp.newRank,
            didRankUp: lvUp.didRankUp,
            bonusCoins: lvUp.bonusCoins,
            key: Date.now(),
          });
        }
        return {
          ...prev,
          updatedAt: new Date().toISOString(),
          completedStages: [...prev.completedStages, stageId],
          xp: nextXp,
          coins: prev.coins + coinReward + lvUp.bonusCoins,
        };
      });
    },
    []
  );

  const recordBossResult = useCallback(
    (moduleId: string, record: BossScoreRecord, earnedXp: number) => {
      setProgress((prev) => {
        const nextBest = pickBetterBossRecord(prev.bestBossScores[moduleId], record);
        const alreadyCompleted = prev.completedModules.includes(moduleId);
        const completedModules =
          record.passed && !alreadyCompleted
            ? [...prev.completedModules, moduleId]
            : prev.completedModules;

        const previousBestXp = prev.bestBossXp[moduleId] ?? 0;
        const xpDelta = calculateBossXpDelta(previousBestXp, earnedXp);
        const nextXp = prev.xp + xpDelta;
        const lvUp = calculateLevelUpRewards(prev.xp, nextXp);
        if (lvUp.levelsGained > 0) {
          setLastLevelUp({
            level: lvUp.newLevel,
            rank: lvUp.newRank,
            didRankUp: lvUp.didRankUp,
            bonusCoins: lvUp.bonusCoins,
            key: Date.now(),
          });
        }
        const coinsEarned = calculateBossCoins(record.passed, alreadyCompleted);

        return {
          ...prev,
          updatedAt: new Date().toISOString(),
          xp: nextXp,
          coins: prev.coins + coinsEarned + lvUp.bonusCoins,
          completedModules,
          bestBossScores: {
            ...prev.bestBossScores,
            [moduleId]: nextBest,
          },
          bestBossXp: {
            ...prev.bestBossXp,
            [moduleId]: Math.max(previousBestXp, earnedXp),
          },
        };
      });
    },
    []
  );

  const spendCoins = useCallback((amount: number) => {
    if (amount <= 0) return;
    setProgress((prev) => {
      if (prev.coins < amount) return prev;
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        coins: prev.coins - amount,
      };
    });
  }, []);

  const toggleSavedGlossary = useCallback((termId: string) => {
    setProgress((prev) => {
      const exists = prev.savedGlossaryIds.includes(termId);
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        savedGlossaryIds: exists
          ? prev.savedGlossaryIds.filter((id) => id !== termId)
          : [...prev.savedGlossaryIds, termId],
      };
    });
  }, []);

  const replaceProgress = useCallback((next: UserProgress) => {
    setProgress(next);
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

  const dismissLevelUp = useCallback(() => {
    setLastLevelUp(null);
  }, []);

  return {
    progress,
    lastLevelUp,
    dismissLevelUp,
    completeStage,
    recordBossResult,
    spendCoins,
    toggleSavedGlossary,
    replaceProgress,
    resetProgress,
  };
}
