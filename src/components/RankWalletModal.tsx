import { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Coins,
  Heart,
  Lock,
  Scissors,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BOSS_ATTEMPT_COINS,
  BOSS_FIRST_CLEAR_COINS,
  BOSS_POWERUPS,
  BOSS_REPLAY_PASS_COINS,
  CLOUD_RANKS,
  getCloudRank,
  LEVEL_UP_COIN_BONUS,
  MAX_LEVEL,
  MINIBOSS_COIN_REWARD,
  RANK_UP_COIN_BONUS,
  STAGE_COIN_REWARD,
} from '../utils/economy';

export type RankWalletTab = 'rank' | 'wallet';

interface RankWalletModalProps {
  isOpen: boolean;
  initialTab: RankWalletTab;
  xp: number;
  coins: number;
  onClose: () => void;
}

export function RankWalletModal({
  isOpen,
  initialTab,
  xp,
  coins,
  onClose,
}: RankWalletModalProps) {
  const [tab, setTab] = useState<RankWalletTab>(initialTab);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const rankStatus = getCloudRank(xp);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="ข้อมูล Cloud Rank และ Coins Wallet"
    >
      <div
        className="animate-pop-in w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header + Tab Switcher */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setTab('rank')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                tab === 'rank'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              Cloud Rank
            </button>
            <button
              type="button"
              onClick={() => setTab('wallet')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                tab === 'wallet'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Coins className="h-3.5 w-3.5" />
              Coins Wallet
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] overflow-y-auto p-5">
          {tab === 'rank' ? (
            <div className="space-y-5">
              {/* Current Rank Hero Card */}
              <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/80 via-white to-slate-50 p-4 dark:border-amber-500/30 dark:from-amber-500/10 dark:via-slate-900 dark:to-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black ${rankStatus.current.accentBg} ${rankStatus.current.accentText}`}
                    >
                      Lv.{rankStatus.level}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-extrabold text-slate-900 dark:text-white">
                          {rankStatus.current.titleEn}
                        </span>
                        <span
                          className={`whitespace-nowrap rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${rankStatus.current.accentBg} ${rankStatus.current.accentText}`}
                        >
                          Lv.{rankStatus.current.minLevel}–{rankStatus.current.maxLevel}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {rankStatus.current.titleTh}
                      </div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-100 px-3 py-1.5 text-xs font-extrabold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    {xp.toLocaleString()} XP
                  </div>
                </div>

                {/* Progress Bar to Next Level */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold">
                    <span className="text-slate-600 dark:text-slate-300">
                      {rankStatus.isMaxLevel
                        ? `ถึง Level สูงสุด Lv.${MAX_LEVEL} AWS Hero แล้ว!`
                        : `อีก ${rankStatus.xpToNext.toLocaleString()} XP ขึ้น Lv.${rankStatus.level + 1}`}
                    </span>
                    <span className="font-mono text-amber-700 dark:text-amber-400">
                      {rankStatus.progressPercent}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${rankStatus.current.barColor}`}
                      style={{ width: `${rankStatus.progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  <span>สะสม XP เพื่ออัป Level และจัดอันดับ Leaderboard</span>
                  {rankStatus.next && (
                    <span className="whitespace-nowrap font-bold text-slate-700 dark:text-slate-300">
                      อีก {rankStatus.levelsToNextRank} Level → {rankStatus.next.titleEn}
                    </span>
                  )}
                </div>
              </div>

              {/* 6-Tier Cloud Rank Ladder */}
              <div>
                <div className="mb-2.5 text-xs font-extrabold text-slate-700 dark:text-slate-300">
                  Cloud Rank ทั้ง 6 ระดับ (Lv.1–{MAX_LEVEL})
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {CLOUD_RANKS.map((tier) => {
                    const unlocked = rankStatus.level >= tier.minLevel;
                    const isCurrent = tier.tier === rankStatus.current.tier;
                    return (
                      <div
                        key={tier.tier}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left ${
                          isCurrent
                            ? 'border-amber-400 bg-amber-50/70 dark:border-amber-500/50 dark:bg-amber-500/15'
                            : unlocked
                              ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                              : 'border-slate-200 bg-slate-50/60 opacity-70 dark:border-slate-800 dark:bg-slate-900/70'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`whitespace-nowrap rounded-md px-1.5 py-0.5 text-[10px] font-black ${tier.accentBg} ${tier.accentText}`}
                            >
                              Lv.{tier.minLevel}–{tier.maxLevel}
                            </span>
                            <span className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                              {tier.titleEn}
                            </span>
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
                            เริ่มที่ {tier.minXp.toLocaleString()} XP
                          </div>
                        </div>
                        {unlocked ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                        ) : (
                          <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Coin Balance Hero */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-yellow-200/90 bg-gradient-to-br from-yellow-50/80 via-white to-amber-50/40 p-4 dark:border-yellow-500/30 dark:from-yellow-500/10 dark:via-slate-900 dark:to-slate-900">
                <div>
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Coins คงเหลือสำหรับใช้ในด่านบอส
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-2xl font-black text-slate-900 dark:text-white">
                    <Coins className="h-6 w-6 text-yellow-500" />
                    <span>{coins.toLocaleString()}</span>
                    <span className="text-sm font-bold text-yellow-700 dark:text-yellow-400">
                      Coins
                    </span>
                  </div>
                </div>
              </div>

              {/* 3 In-Battle Boss Skills Guide */}
              <div>
                <div className="mb-2.5 text-xs font-extrabold text-slate-700 dark:text-slate-300">
                  Boss Skills (กดใช้สดในด่านบอส)
                </div>
                <div className="space-y-2">
                  {[
                    { def: BOSS_POWERUPS.fiftyFifty, icon: Scissors, tone: 'text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-500/20' },
                    { def: BOSS_POWERUPS.extraTime, icon: Clock, tone: 'text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-500/20' },
                    { def: BOSS_POWERUPS.extraHeart, icon: Heart, tone: 'text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-500/20' },
                  ].map(({ def, icon: Icon, tone }) => (
                    <div
                      key={def.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                            {def.labelTh}
                          </div>
                          <div className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                            {def.shortTh}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-yellow-100 px-2.5 py-1 text-xs font-extrabold text-yellow-900 dark:bg-yellow-500/20 dark:text-yellow-300">
                        <Coins className="h-3 w-3 text-yellow-600 dark:text-yellow-400" />
                        {def.cost}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* How to Earn Coins */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/50">
                <div className="font-extrabold text-slate-800 dark:text-slate-200">
                  วิธีหา Coins เพิ่ม
                </div>
                <ul className="mt-1.5 space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                  <li>• ผ่านบทเรียนแต่ละด่าน: <strong>+{STAGE_COIN_REWARD} Coins</strong> (Mini-Boss Lab: <strong>+{MINIBOSS_COIN_REWARD} Coins</strong>)</li>
                  <li>• โบนัสอัป Level: <strong>+{LEVEL_UP_COIN_BONUS} Coins</strong> · โบนัสเลื่อน Rank ใหม่: <strong>+{RANK_UP_COIN_BONUS} Coins</strong></li>
                  <li>• ชนะด่านบอสครั้งแรกของโมดูล: <strong>+{BOSS_FIRST_CLEAR_COINS} Coins</strong> (เล่นซ้ำ +{BOSS_REPLAY_PASS_COINS} / ลองสู้ +{BOSS_ATTEMPT_COINS})</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
