import type { BossScoreRecord, UserProgress } from '../types/course';
import { pickBetterBossRecord } from './scoring';

export function mergeUserProgress(local: UserProgress, remote: UserProgress): UserProgress {
  const completedStages = Array.from(
    new Set([...remote.completedStages, ...local.completedStages])
  );
  const completedModules = Array.from(
    new Set([...remote.completedModules, ...local.completedModules])
  );
  const savedGlossaryIds = Array.from(
    new Set([...remote.savedGlossaryIds, ...local.savedGlossaryIds])
  );

  const allBossScoreKeys = new Set([
    ...Object.keys(remote.bestBossScores),
    ...Object.keys(local.bestBossScores),
  ]);
  const bestBossScores: Record<string, BossScoreRecord> = {};
  for (const key of allBossScoreKeys) {
    const r = remote.bestBossScores[key];
    const l = local.bestBossScores[key];
    if (r && l) {
      bestBossScores[key] = pickBetterBossRecord(r, l);
    } else if (r) {
      bestBossScores[key] = r;
    } else if (l) {
      bestBossScores[key] = l;
    }
  }

  const allBossXpKeys = new Set([
    ...Object.keys(remote.bestBossXp),
    ...Object.keys(local.bestBossXp),
  ]);
  const bestBossXp: Record<string, number> = {};
  for (const key of allBossXpKeys) {
    bestBossXp[key] = Math.max(remote.bestBossXp[key] ?? 0, local.bestBossXp[key] ?? 0);
  }

  return {
    schemaVersion: Math.max(local.schemaVersion, remote.schemaVersion, 2),
    updatedAt: new Date().toISOString(),
    completedStages,
    completedModules,
    xp: Math.max(local.xp, remote.xp),
    coins: Math.max(local.coins, remote.coins),
    bestBossScores,
    bestBossXp,
    savedGlossaryIds,
  };
}
