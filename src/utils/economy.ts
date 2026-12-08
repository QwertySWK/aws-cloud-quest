export interface CloudRankTier {
  level: number;
  titleEn: string;
  titleTh: string;
  minXp: number;
  accentBg: string;
  accentText: string;
}

export const CLOUD_RANKS: CloudRankTier[] = [
  {
    level: 1,
    titleEn: 'Cloud Novice',
    titleTh: 'มือใหม่คลาวด์',
    minXp: 0,
    accentBg: 'bg-slate-100 dark:bg-slate-800',
    accentText: 'text-slate-700 dark:text-slate-300',
  },
  {
    level: 2,
    titleEn: 'Cloud Explorer',
    titleTh: 'นักสำรวจคลาวด์',
    minXp: 300,
    accentBg: 'bg-sky-100 dark:bg-sky-500/20',
    accentText: 'text-sky-700 dark:text-sky-300',
  },
  {
    level: 3,
    titleEn: 'Cloud Practitioner',
    titleTh: 'ผู้เชี่ยวชาญพื้นฐาน',
    minXp: 800,
    accentBg: 'bg-emerald-100 dark:bg-emerald-500/20',
    accentText: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    level: 4,
    titleEn: 'Solutions Builder',
    titleTh: 'นักสร้างระบบคลาวด์',
    minXp: 1600,
    accentBg: 'bg-violet-100 dark:bg-violet-500/20',
    accentText: 'text-violet-700 dark:text-violet-300',
  },
  {
    level: 5,
    titleEn: 'Cloud Architect',
    titleTh: 'สถาปนิกคลาวด์',
    minXp: 2600,
    accentBg: 'bg-amber-100 dark:bg-amber-500/20',
    accentText: 'text-amber-800 dark:text-amber-300',
  },
  {
    level: 6,
    titleEn: 'AWS Hero',
    titleTh: 'ตำนานแห่ง AWS',
    minXp: 4000,
    accentBg: 'bg-rose-100 dark:bg-rose-500/20',
    accentText: 'text-rose-700 dark:text-rose-300',
  },
];

export interface CloudRankStatus {
  current: CloudRankTier;
  next: CloudRankTier | null;
  progressPercent: number;
  xpToNext: number;
}

export function getCloudRank(xp: number): CloudRankStatus {
  const safeXp = Math.max(0, Math.floor(Number.isFinite(xp) ? xp : 0));
  let currentIndex = 0;

  for (let i = CLOUD_RANKS.length - 1; i >= 0; i--) {
    if (safeXp >= CLOUD_RANKS[i].minXp) {
      currentIndex = i;
      break;
    }
  }

  const current = CLOUD_RANKS[currentIndex];
  const next = CLOUD_RANKS[currentIndex + 1] ?? null;

  if (!next) {
    return {
      current,
      next: null,
      progressPercent: 100,
      xpToNext: 0,
    };
  }

  const span = Math.max(1, next.minXp - current.minXp);
  const gainedInTier = safeXp - current.minXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gainedInTier / span) * 100)));

  return {
    current,
    next,
    progressPercent,
    xpToNext: Math.max(0, next.minXp - safeXp),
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
    labelTh: '50/50 ตัดช้อยส์',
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
