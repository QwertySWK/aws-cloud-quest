export const MAX_LEVEL = 30;
export const LEVEL_UP_COIN_BONUS = 15;
export const RANK_UP_COIN_BONUS = 40;

export function getXpThresholdForLevel(level: number): number {
  const clamped = Math.max(1, Math.min(MAX_LEVEL, Math.floor(level)));
  let total = 0;
  for (let lv = 1; lv < clamped; lv++) {
    total += 70 + lv * 10;
  }
  return total;
}

export interface CloudRankTier {
  tier: number;
  minLevel: number;
  maxLevel: number;
  minXp: number;
  titleEn: string;
  titleTh: string;
  accentBg: string;
  accentText: string;
  barColor: string;
}

export const CLOUD_RANKS: CloudRankTier[] = [
  {
    tier: 1,
    minLevel: 1,
    maxLevel: 4,
    minXp: getXpThresholdForLevel(1),
    titleEn: 'Cloud Novice',
    titleTh: 'มือใหม่คลาวด์',
    accentBg: 'bg-slate-100 dark:bg-slate-800',
    accentText: 'text-slate-700 dark:text-slate-200',
    barColor: 'bg-slate-500',
  },
  {
    tier: 2,
    minLevel: 5,
    maxLevel: 9,
    minXp: getXpThresholdForLevel(5),
    titleEn: 'Cloud Explorer',
    titleTh: 'นักสำรวจคลาวด์',
    accentBg: 'bg-sky-100 dark:bg-sky-500/20',
    accentText: 'text-sky-700 dark:text-sky-300',
    barColor: 'bg-sky-500',
  },
  {
    tier: 3,
    minLevel: 10,
    maxLevel: 14,
    minXp: getXpThresholdForLevel(10),
    titleEn: 'Cloud Practitioner',
    titleTh: 'ผู้เชี่ยวชาญพื้นฐาน',
    accentBg: 'bg-emerald-100 dark:bg-emerald-500/20',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    barColor: 'bg-emerald-500',
  },
  {
    tier: 4,
    minLevel: 15,
    maxLevel: 19,
    minXp: getXpThresholdForLevel(15),
    titleEn: 'Solutions Builder',
    titleTh: 'นักสร้างระบบคลาวด์',
    accentBg: 'bg-violet-100 dark:bg-violet-500/20',
    accentText: 'text-violet-700 dark:text-violet-300',
    barColor: 'bg-violet-500',
  },
  {
    tier: 5,
    minLevel: 20,
    maxLevel: 24,
    minXp: getXpThresholdForLevel(20),
    titleEn: 'Cloud Architect',
    titleTh: 'สถาปนิกคลาวด์',
    accentBg: 'bg-amber-100 dark:bg-amber-500/20',
    accentText: 'text-amber-800 dark:text-amber-300',
    barColor: 'bg-amber-500',
  },
  {
    tier: 6,
    minLevel: 25,
    maxLevel: MAX_LEVEL,
    minXp: getXpThresholdForLevel(25),
    titleEn: 'AWS Hero',
    titleTh: 'ตำนานแห่ง AWS',
    accentBg: 'bg-rose-100 dark:bg-rose-500/20',
    accentText: 'text-rose-700 dark:text-rose-300',
    barColor: 'bg-rose-500',
  },
];

export interface CloudRankStatus {
  level: number;
  isMaxLevel: boolean;
  progressPercent: number;
  xpToNext: number;
  current: CloudRankTier;
  next: CloudRankTier | null;
  levelsToNextRank: number;
}

export function getCloudRank(xp: number): CloudRankStatus {
  const safeXp = Math.max(0, Math.floor(Number.isFinite(xp) ? xp : 0));

  let level = 1;
  for (let lv = MAX_LEVEL; lv >= 1; lv--) {
    if (safeXp >= getXpThresholdForLevel(lv)) {
      level = lv;
      break;
    }
  }

  const tierIdx = CLOUD_RANKS.findIndex(
    (r) => level >= r.minLevel && level <= r.maxLevel
  );
  const resolvedTierIdx = tierIdx >= 0 ? tierIdx : CLOUD_RANKS.length - 1;
  const current = CLOUD_RANKS[resolvedTierIdx];
  const next = CLOUD_RANKS[resolvedTierIdx + 1] ?? null;
  const levelsToNextRank = next ? Math.max(0, next.minLevel - level) : 0;

  if (level >= MAX_LEVEL) {
    return {
      level: MAX_LEVEL,
      isMaxLevel: true,
      progressPercent: 100,
      xpToNext: 0,
      current,
      next: null,
      levelsToNextRank: 0,
    };
  }

  const currentLevelXp = getXpThresholdForLevel(level);
  const nextLevelXp = getXpThresholdForLevel(level + 1);
  const span = Math.max(1, nextLevelXp - currentLevelXp);
  const gained = safeXp - currentLevelXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));

  return {
    level,
    isMaxLevel: false,
    progressPercent,
    xpToNext: Math.max(0, nextLevelXp - safeXp),
    current,
    next,
    levelsToNextRank,
  };
}

export interface LevelUpRewardResult {
  levelsGained: number;
  ranksGained: number;
  bonusCoins: number;
  newLevel: number;
  newRank: CloudRankTier;
  didRankUp: boolean;
}

export function calculateLevelUpRewards(prevXp: number, nextXp: number): LevelUpRewardResult {
  const before = getCloudRank(prevXp);
  const after = getCloudRank(nextXp);
  const levelsGained = Math.max(0, after.level - before.level);
  const ranksGained = Math.max(0, after.current.tier - before.current.tier);
  const bonusCoins = levelsGained * LEVEL_UP_COIN_BONUS + ranksGained * RANK_UP_COIN_BONUS;

  return {
    levelsGained,
    ranksGained,
    bonusCoins,
    newLevel: after.level,
    newRank: after.current,
    didRankUp: ranksGained > 0,
  };
}

export const STAGE_COIN_REWARD = 20;
export const MINIBOSS_COIN_REWARD = 40;
export const BOSS_FIRST_CLEAR_COINS = 80;
export const BOSS_REPLAY_PASS_COINS = 25;
export const BOSS_ATTEMPT_COINS = 10;

export const BOSS_POWERUPS = {
  fiftyFifty: {
    id: 'fiftyFifty',
    labelTh: '50/50 ตัดตัวเลือก',
    shortTh: 'ตัดตัวเลือกผิดออก 2 ข้อ (1 ครั้ง/ข้อ)',
    cost: 30,
  },
  extraTime: {
    id: 'extraTime',
    labelTh: 'ต่อเวลา +15 วิ',
    shortTh: 'เพิ่มเวลาคิด 15 วินาทีในโหมดจับเวลา (1 ครั้ง/ข้อ)',
    cost: 25,
  },
  extraHeart: {
    id: 'extraHeart',
    labelTh: 'เติมหัวใจ +1',
    shortTh: 'ฟื้นหัวใจ 1 ดวงเมื่อพลังลดลง (1 ครั้ง/รอบ)',
    cost: 50,
  },
} as const;

export function calculateBossXpDelta(previousBestXp: number | undefined, earnedXp: number): number {
  const prev = Math.max(0, previousBestXp ?? 0);
  const candidate = Math.max(0, earnedXp);
  return Math.max(0, candidate - prev);
}

export function calculateBossCoins(passed: boolean, alreadyCompletedModule: boolean): number {
  if (!passed) return BOSS_ATTEMPT_COINS;
  return alreadyCompletedModule ? BOSS_REPLAY_PASS_COINS : BOSS_FIRST_CLEAR_COINS;
}
