import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Coins,
  Flame,
  Heart,
  LogOut,
  RotateCcw,
  Scissors,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Swords,
  XCircle,
} from 'lucide-react';
import type { BossQuestion, BossScoreRecord } from '../types/course';
import { GlossaryTerm } from './GlossaryTerm';
import {
  BossMonster,
  getBossMeta,
  type BossMonsterState,
} from './illustrations/BossMonster';
import {
  BOSS_CLEAR_BONUS_XP,
  calculateQuestionXp,
  DIFFICULTY_CONFIG,
  isBossPassed,
  selectBossQuestions,
  type BossDifficulty,
} from '../utils/scoring';
import type { SfxKind } from '../utils/sound';
import {
  BOSS_POWERUPS,
  calculateBossCoins,
  calculateBossXpDelta,
} from '../utils/economy';

interface BossMinigameProps {
  moduleNumber?: number;
  moduleTitle: string;
  questions: BossQuestion[];
  coins?: number;
  previousBestBossXp?: number;
  alreadyCompletedModule?: boolean;
  onSpendCoins?: (amount: number) => void;
  onFinish: (record: BossScoreRecord, earnedXp: number) => void;
  onBackToRoadmap: () => void;
  onBackToLessons: () => void;
  onSfx?: (kind: SfxKind) => void;
}

type BossPhase = 'setup' | 'battle' | 'result';
type QuestionCountChoice = '5' | '8' | 'all';

interface BattleDeckItem {
  question: BossQuestion;
  isRetry: boolean;
}

const DAMAGE_PER_HIT = 100;
const RETRY_STREAK_REQUIRED = 3;
const DIFFICULTY_ORDER: BossDifficulty[] = ['easy', 'normal', 'hard'];

export function BossMinigame({
  moduleNumber = 1,
  moduleTitle,
  questions,
  coins = 0,
  previousBestBossXp = 0,
  alreadyCompletedModule = false,
  onSpendCoins,
  onFinish,
  onBackToRoadmap,
  onBackToLessons,
  onSfx,
}: BossMinigameProps) {
  const [phase, setPhase] = useState<BossPhase>('setup');
  const [difficulty, setDifficulty] = useState<BossDifficulty>('normal');
  const [countChoice, setCountChoice] = useState<QuestionCountChoice>('8');

  const [deck, setDeck] = useState<BattleDeckItem[]>([]);
  const [initialTotal, setInitialTotal] = useState(0);
  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState(DIFFICULTY_CONFIG.normal.hearts);
  const [combo, setCombo] = useState(0);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [extraTimeUsed, setExtraTimeUsed] = useState(false);
  const [extraHeartUsed, setExtraHeartUsed] = useState(false);
  const [resultXpDelta, setResultXpDelta] = useState(0);
  const [resultCoinsEarned, setResultCoinsEarned] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [wrongSections, setWrongSections] = useState<string[]>([]);

  // 3-streak retry mechanic for missed questions while player still has hearts
  const [missedQueue, setMissedQueue] = useState<BossQuestion[]>([]);
  const [retryStreak, setRetryStreak] = useState(0);
  const [retryTriggeredForNext, setRetryTriggeredForNext] = useState(false);

  // RPG combat visual states
  const [bossHp, setBossHp] = useState(0);
  const [bossMaxHp, setBossMaxHp] = useState(100);
  const [monsterState, setMonsterState] = useState<BossMonsterState>('idle');
  const [lastDamage, setLastDamage] = useState<number | null>(null);
  const [isLastCrit, setIsLastCrit] = useState(false);
  const [effectKey, setEffectKey] = useState(0);
  const [showDamageTint, setShowDamageTint] = useState(false);
  const [damageTintKey, setDamageTintKey] = useState(0);

  // Per-question countdown timer
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  const monsterTimerRef = useRef<number | null>(null);
  const tintTimerRef = useRef<number | null>(null);

  const config = DIFFICULTY_CONFIG[difficulty];
  const bossMeta = getBossMeta(moduleNumber);

  const clearEffectTimers = useCallback(() => {
    if (monsterTimerRef.current !== null) {
      window.clearTimeout(monsterTimerRef.current);
      monsterTimerRef.current = null;
    }
    if (tintTimerRef.current !== null) {
      window.clearTimeout(tintTimerRef.current);
      tintTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearEffectTimers();
  }, [clearEffectTimers]);

  const resolveQuestionCount = (choice: QuestionCountChoice): number => {
    if (choice === 'all') return questions.length;
    return Math.min(Number(choice), questions.length);
  };

  const triggerPlayerDamageFx = useCallback(() => {
    clearEffectTimers();
    setMonsterState('attack');
    setEffectKey((prev) => prev + 1);
    setShowDamageTint(true);
    setDamageTintKey((prev) => prev + 1);

    tintTimerRef.current = window.setTimeout(() => {
      setShowDamageTint(false);
      tintTimerRef.current = null;
    }, 460);

    monsterTimerRef.current = window.setTimeout(() => {
      setMonsterState('idle');
      monsterTimerRef.current = null;
    }, 520);
  }, [clearEffectTimers]);

  const triggerMonsterHitFx = useCallback(
    (damage: number, crit: boolean, nextHp: number) => {
      clearEffectTimers();
      setLastDamage(damage);
      setIsLastCrit(crit);
      setMonsterState('hit');
      setEffectKey((prev) => prev + 1);

      monsterTimerRef.current = window.setTimeout(() => {
        setMonsterState(nextHp <= 0 ? 'defeated' : 'idle');
        monsterTimerRef.current = null;
      }, 650);
    },
    [clearEffectTimers]
  );

  const startBattle = (
    targetDifficulty: BossDifficulty = difficulty,
    targetCountChoice: QuestionCountChoice = countChoice
  ) => {
    clearEffectTimers();
    const diffCfg = DIFFICULTY_CONFIG[targetDifficulty];
    const requestedCount = resolveQuestionCount(targetCountChoice);
    const sampled = selectBossQuestions(questions, requestedCount);
    const totalHp = Math.max(1, sampled.length) * DAMAGE_PER_HIT;

    setDeck(sampled.map((q) => ({ question: q, isRetry: false })));
    setInitialTotal(sampled.length);
    setIndex(0);
    setHearts(diffCfg.hearts);
    setCombo(0);
    setMaxCombo(0);
    setScore(0);
    setEarnedXp(0);
    setSelectedOption(null);
    setTimedOut(false);
    setWrongSections([]);
    setMissedQueue([]);
    setRetryStreak(0);
    setRetryTriggeredForNext(false);
    setBossMaxHp(totalHp);
    setBossHp(totalHp);
    setMonsterState('idle');
    setLastDamage(null);
    setIsLastCrit(false);
    setShowDamageTint(false);
    setEliminatedOptions([]);
    setExtraTimeUsed(false);
    setExtraHeartUsed(false);
    setResultXpDelta(0);
    setResultCoinsEarned(0);
    setTimeLeft(diffCfg.timeLimitSec);
    setPhase('battle');
  };

  const currentItem = deck[index];
  const current = currentItem?.question;
  const isCurrentRetry = currentItem?.isRetry ?? false;
  const isAnswered = selectedOption !== null || timedOut;

  // Countdown timer effect for Normal / Hard difficulties
  useEffect(() => {
    if (phase !== 'battle' || isAnswered || config.timeLimitSec === null) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [phase, isAnswered, config.timeLimitSec, index]);

  // Handle timer reaching 0
  useEffect(() => {
    if (
      phase !== 'battle' ||
      isAnswered ||
      config.timeLimitSec === null ||
      timeLeft !== 0 ||
      !current
    ) {
      return;
    }

    const nextHearts = Math.max(0, hearts - 1);
    setTimedOut(true);
    setCombo(0);
    setRetryStreak(0);
    setRetryTriggeredForNext(false);
    setHearts(nextHearts);
    if (nextHearts > 0) {
      setMissedQueue((prev) =>
        prev.some((q) => q.id === current.id) ? prev : [...prev, current]
      );
    }
    setWrongSections((prev) =>
      prev.includes(current.sectionRef) ? prev : [...prev, current.sectionRef]
    );
    triggerPlayerDamageFx();
    onSfx?.('damage');
  }, [
    phase,
    isAnswered,
    config.timeLimitSec,
    timeLeft,
    current,
    hearts,
    triggerPlayerDamageFx,
    onSfx,
  ]);

  // Tense heartbeat countdown pulse on the final 5 seconds
  useEffect(() => {
    if (
      phase !== 'battle' ||
      isAnswered ||
      config.timeLimitSec === null ||
      timeLeft === null ||
      timeLeft <= 0 ||
      timeLeft > 5
    ) {
      return;
    }
    onSfx?.('tick');
  }, [phase, isAnswered, config.timeLimitSec, timeLeft, onSfx]);

  const handleSelect = (optionIdx: number) => {
    if (isAnswered || phase !== 'battle' || !current) return;
    if (eliminatedOptions.includes(optionIdx)) return;
    setSelectedOption(optionIdx);

    const isCorrect = optionIdx === current.correctIndex;
    onSfx?.(isCorrect ? 'slash' : 'damage');

    if (isCorrect) {
      const nextCombo = combo + 1;
      const isCrit = nextCombo >= 2;
      const nextHp = Math.max(0, bossHp - DAMAGE_PER_HIT);
      const questionXp = Math.round(
        calculateQuestionXp(true, nextCombo) * config.xpMultiplier
      );

      setCombo(nextCombo);
      setMaxCombo((prev) => Math.max(prev, nextCombo));
      setScore((prev) => Math.min(initialTotal, prev + 1));
      setEarnedXp((prev) => prev + questionXp);
      setBossHp(nextHp);
      triggerMonsterHitFx(DAMAGE_PER_HIT, isCrit, nextHp);

      if (isCurrentRetry) {
        setWrongSections((prev) => {
          const stillMissedSameSection = missedQueue.some(
            (q) => q.sectionRef === current.sectionRef
          );
          return stillMissedSameSection
            ? prev
            : prev.filter((sec) => sec !== current.sectionRef);
        });
      }

      // 3-streak retry unlock: if player still has hearts and missed questions queued
      if (hearts > 0 && missedQueue.length > 0) {
        const nextRetryStreak = retryStreak + 1;
        if (nextRetryStreak >= RETRY_STREAK_REQUIRED) {
          const [retryQuestion, ...restMissed] = missedQueue;
          setMissedQueue(restMissed);
          setRetryStreak(0);
          setRetryTriggeredForNext(true);
          setDeck((prev) => [
            ...prev.slice(0, index + 1),
            { question: retryQuestion, isRetry: true },
            ...prev.slice(index + 1),
          ]);
        } else {
          setRetryStreak(nextRetryStreak);
          setRetryTriggeredForNext(false);
        }
      } else {
        setRetryStreak(0);
        setRetryTriggeredForNext(false);
      }
    } else {
      const nextHearts = Math.max(0, hearts - 1);
      setCombo(0);
      setRetryStreak(0);
      setRetryTriggeredForNext(false);
      setHearts(nextHearts);
      if (nextHearts > 0) {
        setMissedQueue((prev) =>
          prev.some((q) => q.id === current.id) ? prev : [...prev, current]
        );
      }
      setWrongSections((prev) =>
        prev.includes(current.sectionRef) ? prev : [...prev, current.sectionRef]
      );
      triggerPlayerDamageFx();
    }
  };

  const handleNext = () => {
    const outOfHearts = hearts <= 0;
    const isLast = index >= deck.length - 1;

    if (outOfHearts || isLast) {
      clearEffectTimers();
      setShowDamageTint(false);
      const totalForScore = Math.max(1, initialTotal);
      const passed = isBossPassed(score, totalForScore, hearts);
      const clearBonus = passed
        ? Math.round(BOSS_CLEAR_BONUS_XP * config.xpMultiplier)
        : 0;
      const totalXp = earnedXp + clearBonus;
      const xpDelta = calculateBossXpDelta(previousBestBossXp, totalXp);
      const coinsEarned = calculateBossCoins(passed, alreadyCompletedModule);
      setEarnedXp(totalXp);
      setResultXpDelta(xpDelta);
      setResultCoinsEarned(coinsEarned);
      setMonsterState(passed ? 'defeated' : 'idle');
      setPhase('result');
      if (passed) {
        onSfx?.('victory');
      }
      onFinish(
        {
          score,
          total: totalForScore,
          maxCombo,
          heartsLeft: hearts,
          passed,
        },
        totalXp
      );
      return;
    }

    setSelectedOption(null);
    setTimedOut(false);
    setRetryTriggeredForNext(false);
    setEliminatedOptions([]);
    setExtraTimeUsed(false);
    setTimeLeft(config.timeLimitSec);
    setIndex((prev) => prev + 1);
  };

  const handleUseFiftyFifty = () => {
    if (isAnswered || !current || eliminatedOptions.length > 0) return;
    if (coins < BOSS_POWERUPS.fiftyFifty.cost) return;

    const wrongIndices = current.options
      .map((_, idx) => idx)
      .filter((idx) => idx !== current.correctIndex);
    // Shuffle wrong indices and pick 2 to eliminate
    for (let i = wrongIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
    }
    setEliminatedOptions(wrongIndices.slice(0, 2));
    onSpendCoins?.(BOSS_POWERUPS.fiftyFifty.cost);
    onSfx?.('flip');
  };

  const handleUseExtraTime = () => {
    if (isAnswered || timeLeft === null || extraTimeUsed) return;
    if (coins < BOSS_POWERUPS.extraTime.cost) return;

    setTimeLeft((prev) => (prev === null ? null : prev + 15));
    setExtraTimeUsed(true);
    onSpendCoins?.(BOSS_POWERUPS.extraTime.cost);
    onSfx?.('correct');
  };

  const handleUseExtraHeart = () => {
    if (extraHeartUsed || hearts >= config.hearts || hearts <= 0) return;
    if (coins < BOSS_POWERUPS.extraHeart.cost) return;

    setHearts((prev) => Math.min(config.hearts, prev + 1));
    setExtraHeartUsed(true);
    onSpendCoins?.(BOSS_POWERUPS.extraHeart.cost);
    onSfx?.('correct');
  };

  const handleExitToSetup = () => {
    clearEffectTimers();
    setShowDamageTint(false);
    setPhase('setup');
  };

  // Keyboard shortcuts during Boss Battle: 1-4 / A-D to pick option, Enter / Space to advance
  const handleSelectRef = useRef(handleSelect);
  handleSelectRef.current = handleSelect;
  const handleNextRef = useRef(handleNext);
  handleNextRef.current = handleNext;

  useEffect(() => {
    if (phase !== 'battle') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (!isAnswered && current) {
        const keyMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined && idx < current.options.length) {
          e.preventDefault();
          handleSelectRef.current(idx);
        }
      } else if (isAnswered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleNextRef.current();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, isAnswered, current]);

  // =========================================================================
  // PHASE 1: PRE-BATTLE SETUP SCREEN
  // =========================================================================
  if (phase === 'setup') {
    const previewCount = resolveQuestionCount(countChoice);
    const previewMaxHp = Math.max(1, previewCount) * DAMAGE_PER_HIT;
    const countOptions: { id: QuestionCountChoice; label: string; sub: string }[] = [
      { id: '5', label: '5 ข้อ', sub: 'รอบเร็ว กระชับ' },
      { id: '8', label: '8 ข้อ', sub: 'สมดุลครบทุกหัวข้อ' },
      { id: 'all', label: `ทั้งหมด (${questions.length} ข้อ)`, sub: 'ลุยเต็มคลังโจทย์' },
    ];

    return (
      <div className="animate-pop-in mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Boss Preview Arena */}
          <div className="flex lg:col-span-4">
            <BossMonster
              moduleNumber={moduleNumber}
              hp={previewMaxHp}
              maxHp={previewMaxHp}
              state="idle"
              lastDamage={null}
            />
          </div>

          {/* Right: Setup Configuration Card */}
          <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
                <Swords className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  Boss Challenge
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
                  เตรียมพร้อมก่อนปะทะ {bossMeta.nameEn}
                </h2>
              </div>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              เลือกระดับความยากและจำนวนข้อสอบของ {moduleTitle}
              <br className="hidden sm:inline" /> ระบบจะสุ่มโจทย์ให้ครอบคลุมทุก Section โดยอัตโนมัติ
            </p>

            {/* Difficulty Selector */}
            <div className="mt-5">
              <div className="mb-2 text-xs font-extrabold text-slate-700 dark:text-slate-300">
                ระดับความยาก
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {DIFFICULTY_ORDER.map((diffKey) => {
                  const cfg = DIFFICULTY_CONFIG[diffKey];
                  const active = difficulty === diffKey;
                  return (
                    <button
                      key={diffKey}
                      type="button"
                      onClick={() => setDifficulty(diffKey)}
                      className={`rounded-2xl border-2 p-3 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-amber-500 bg-amber-50/70 shadow-xs dark:border-amber-400 dark:bg-amber-500/15'
                          : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">
                          {cfg.labelTh}
                        </span>
                        <span className="whitespace-nowrap rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                          XP ×{cfg.xpMultiplier}
                        </span>
                      </div>
                      <div className="mt-2 space-y-1 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-1 whitespace-nowrap">
                          <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                          {cfg.hearts} หัวใจ
                        </div>
                        <div className="flex items-center gap-1 whitespace-nowrap">
                          <Clock className="h-3.5 w-3.5 text-sky-500" />
                          {cfg.timeLimitSec ? `${cfg.timeLimitSec} วิ/ข้อ` : 'ไม่จำกัดเวลา'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Question Count Selector */}
            <div className="mt-5">
              <div className="mb-2 text-xs font-extrabold text-slate-700 dark:text-slate-300">
                จำนวนข้อสอบ
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {countOptions.map((opt) => {
                  const active = countChoice === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCountChoice(opt.id)}
                      className={`rounded-2xl border-2 px-3 py-2.5 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-sky-500 bg-sky-50/70 shadow-xs dark:border-sky-400 dark:bg-sky-500/15'
                          : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">
                        {opt.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {opt.sub}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Combo 3x Retry Mechanic Hint */}
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-violet-200/80 bg-violet-50/70 px-3 py-2 text-left text-xs font-semibold text-violet-900 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-200">
              <RotateCcw className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
              <span>กติกาแก้มือ: หากพลาดและยังมีหัวใจ ตอบถูกติดกัน 3 ข้อจะวนกลับมาแก้มือได้</span>
            </div>

            {/* Start CTA */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={onBackToLessons}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                ทบทวนบทเรียนก่อน
              </button>

              <button
                type="button"
                onClick={() => startBattle(difficulty, countChoice)}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-rose-500 to-orange-600 px-6 py-3 text-sm font-extrabold text-white shadow-md transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <Swords className="h-4 w-4" />
                เริ่มสู้บอส!
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PHASE 3: RESULT SCREEN
  // =========================================================================
  if (phase === 'result') {
    const totalForScore = Math.max(1, initialTotal);
    const passed = isBossPassed(score, totalForScore, hearts);
    const accuracy = Math.round((score / totalForScore) * 100);

    return (
      <div className="animate-pop-in mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-lg sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-xs">
          <BossMonster
            moduleNumber={moduleNumber}
            hp={bossHp}
            maxHp={bossMaxHp}
            state={passed ? 'defeated' : 'idle'}
            lastDamage={null}
            compact
          />
        </div>

        <div className="mt-5 flex items-center justify-center gap-2">
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${
              passed
                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400'
                : 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400'
            }`}
          >
            {passed ? <Award className="h-6 w-6" /> : <ShieldAlert className="h-6 w-6" />}
          </span>
          <span className="whitespace-nowrap rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            ระดับ{config.labelTh} · {totalForScore} ข้อ
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
          {passed ? `ปราบ ${bossMeta.nameEn} สำเร็จ!` : 'หัวใจหมดก่อน ลองแก้มืออีกรอบนะ'}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          {passed
            ? `คุณเข้าใจคอนเซปต์หลักของ ${moduleTitle} พร้อมลุยข้อสอบแล้ว`
            : 'การตอบผิดแล้วอ่านเฉลยจะช่วยให้จำแม่นขึ้นมาก ลองสุ่มโจทย์ชุดใหม่ได้เลย'}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">
            <div className="text-xs text-slate-500 dark:text-slate-400">คะแนน</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {score}/{totalForScore}
            </div>
            <div className="text-[11px] font-semibold text-slate-500">{accuracy}%</div>
          </div>
          <div className="rounded-2xl bg-amber-50 p-3 dark:bg-amber-500/10">
            <div className="text-xs text-amber-700 dark:text-amber-300">XP ที่ได้รับ</div>
            <div className="mt-1 text-xl font-extrabold text-amber-600 dark:text-amber-400">
              +{resultXpDelta}
            </div>
            <div className="text-[11px] font-semibold text-amber-700/80 dark:text-amber-300/80">
              {resultXpDelta > 0 ? `Combo ${maxCombo}x` : 'สถิติเดิมสูงสุดแล้ว'}
            </div>
          </div>
          <div className="rounded-2xl bg-yellow-50 p-3 dark:bg-yellow-500/10">
            <div className="text-xs text-yellow-800 dark:text-yellow-300">Coins ที่ได้รับ</div>
            <div className="mt-1 flex items-center justify-center gap-1 text-xl font-extrabold text-yellow-700 dark:text-yellow-300">
              <Coins className="h-4 w-4 text-yellow-500" />
              +{resultCoinsEarned}
            </div>
            <div className="text-[11px] font-semibold text-yellow-700/80 dark:text-yellow-300/80">
              ใช้ซื้อตัวช่วยบอส
            </div>
          </div>
          <div className="rounded-2xl bg-rose-50 p-3 dark:bg-rose-500/10">
            <div className="text-xs text-rose-700 dark:text-rose-300">หัวใจคงเหลือ</div>
            <div className="mt-1 flex flex-wrap justify-center gap-1 pt-1">
              {Array.from({ length: config.hearts }).map((_, i) => (
                <Heart
                  key={i}
                  className={`h-4 w-4 ${
                    i < hearts
                      ? 'fill-rose-500 text-rose-500'
                      : 'text-slate-300 dark:text-slate-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {wrongSections.length > 0 && (
          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-left text-xs text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            <div className="font-bold">หัวข้อที่ควรทบทวนเพิ่ม:</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {wrongSections.map((sec) => (
                <span
                  key={sec}
                  className="whitespace-nowrap rounded-lg bg-white px-2.5 py-1 font-semibold text-amber-800 shadow-2xs dark:bg-slate-900 dark:text-amber-300"
                >
                  {sec}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => startBattle(difficulty, countChoice)}
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm transition-colors cursor-pointer ${
              !passed
                ? 'bg-amber-500 font-extrabold text-slate-950 hover:bg-amber-400 shadow-xs'
                : 'border border-slate-200 bg-white font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <RotateCcw className="h-4 w-4" />
            สุ่มโจทย์เล่นใหม่
          </button>

          <button
            type="button"
            onClick={onBackToRoadmap}
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm transition-colors cursor-pointer ${
              passed
                ? 'bg-amber-500 font-extrabold text-slate-950 hover:bg-amber-400 shadow-xs'
                : 'border border-slate-200 bg-white font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            กลับแผนที่ 10 โมดูล
          </button>

          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
            เปลี่ยนความยาก
          </button>

          <button
            type="button"
            onClick={onBackToLessons}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            ทบทวนบทเรียน
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PHASE 2: BATTLE SCREEN
  // =========================================================================
  if (!current) {
    return null;
  }

  const isCorrect = selectedOption !== null && selectedOption === current.correctIndex;
  const isWrongOrTimeout = isAnswered && !isCorrect;
  const timerPercent =
    timeLeft !== null && config.timeLimitSec
      ? Math.max(0, Math.min(100, (timeLeft / config.timeLimitSec) * 100))
      : null;
  const lowTimeUrgency =
    timeLeft !== null && !isAnswered && timeLeft <= 10 && timeLeft > 0
      ? Math.min(1, (11 - timeLeft) / 10)
      : 0;

  return (
    <div className="mx-auto max-w-6xl">
      {/* Progressive Red Urgency Screen Vignette when timer <= 10s */}
      {lowTimeUrgency > 0 && (
        <div
          aria-hidden="true"
          style={{ opacity: 0.15 + lowTimeUrgency * 0.7 }}
          className={`pointer-events-none fixed inset-0 z-40 transition-opacity duration-700 bg-[radial-gradient(circle_at_center,rgba(225,29,72,0.03)_30%,rgba(225,29,72,0.52)_100%)] shadow-[inset_0_0_120px_rgba(225,29,72,0.8)] ${
            timeLeft !== null && timeLeft <= 5 ? 'animate-pulse' : ''
          }`}
        />
      )}

      {/* Full-viewport Red Damage Tint Vignette Flash */}
      {showDamageTint && (
        <div
          key={`tint-${damageTintKey}`}
          aria-hidden="true"
          className="animate-damage-tint pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.06)_35%,rgba(225,29,72,0.42)_100%)] shadow-[inset_0_0_90px_rgba(225,29,72,0.65)]"
        />
      )}

      {/* HUD Header */}
      <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
            <Swords className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                Boss Challenge · {bossMeta.nameEn}
              </span>
              <span className="whitespace-nowrap rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {config.labelTh}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {isCurrentRetry
                ? `รอบแก้มือ · ${current.sectionRef}`
                : `ข้อ ${deck.slice(0, index + 1).filter((item) => !item.isRetry).length}/${initialTotal} · ${current.sectionRef}`}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Prominent Timer Pill (Normal & Hard) */}
          {timeLeft !== null && (
            <div
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-sm font-black tracking-tight transition-all ${
                timeLeft <= 5
                  ? 'scale-105 bg-rose-600 text-white shadow-md ring-2 ring-rose-500/50 animate-pulse'
                  : timeLeft <= 10
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-200'
              }`}
              aria-label={`เวลาที่เหลือ ${timeLeft} วินาที`}
            >
              <Clock className="h-4 w-4" />
              <span>{timeLeft}s</span>
            </div>
          )}

          {/* Hearts */}
          <div className="flex items-center gap-1" aria-label={`หัวใจเหลือ ${hearts} ดวง`}>
            {Array.from({ length: config.hearts }).map((_, i) => (
              <Heart
                key={i}
                className={`h-5 w-5 transition-transform ${
                  i < hearts
                    ? 'scale-100 fill-rose-500 text-rose-500'
                    : 'scale-90 text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Combo */}
          <div
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-2.5 py-1 text-xs font-extrabold ${
              combo >= 2
                ? 'bg-orange-500 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            {combo}x
          </div>

          {/* 3-Streak Missed Question Retry Gauge */}
          {hearts > 0 && (missedQueue.length > 0 || retryTriggeredForNext) && (
            <div
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-1 text-xs font-extrabold transition-all ${
                retryTriggeredForNext
                  ? 'bg-violet-600 text-white shadow-xs'
                  : 'border border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300'
              }`}
              title="ตอบถูกติดกัน 3 ข้อเพื่อวนกลับมาแก้มือข้อที่พลาด"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {retryTriggeredForNext
                ? 'พร้อมแก้มือ!'
                : `แก้มือ ${retryStreak}/${RETRY_STREAK_REQUIRED}`}
            </div>
          )}

          {/* XP */}
          <div className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-bold text-amber-600 dark:text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />+{earnedXp} XP
          </div>

          {/* Exit to Setup */}
          <button
            type="button"
            onClick={handleExitToSetup}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
            title="กลับไปหน้าเลือกระดับบอส"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>ออก</span>
          </button>
        </div>
        </div>

        {/* Full-Width Live Countdown Bar */}
        {timerPercent !== null && (
          <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800">
            <div
              className={`h-full transition-all duration-1000 ease-linear ${
                timeLeft !== null && timeLeft <= 5
                  ? 'bg-rose-600'
                  : timeLeft !== null && timeLeft <= 10
                    ? 'bg-amber-500'
                    : 'bg-sky-500'
              }`}
              style={{ width: `${timerPercent}%` }}
            />
          </div>
        )}
      </div>

      {/* Responsive 2-column Battle Grid: equal baseline height before answering, Boss stays steady once Explanation expands */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Boss Monster Arena (4 cols on lg:, stays steady height & sticky when explanation opens) */}
        <div className="flex lg:sticky lg:top-24 lg:col-span-4 lg:h-[468px]">
          <BossMonster
            moduleNumber={moduleNumber}
            hp={bossHp}
            maxHp={bossMaxHp}
            state={monsterState}
            lastDamage={lastDamage}
            isCrit={isLastCrit}
            effectKey={effectKey}
          />
        </div>

        {/* Right: Question Card (8 cols on lg:, matches Boss height initially then expands cleanly for explanation) */}
        <div
          key={`${current.id}-${index}`}
          className={`animate-pop-in flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 lg:col-span-8 lg:min-h-[468px] dark:border-slate-800 dark:bg-slate-900 ${
            isWrongOrTimeout ? 'animate-shake' : ''
          }`}
        >
          <div className="rounded-2xl bg-slate-50 px-4 py-3.5 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                สถานการณ์จำลอง
              </span>
              {isCurrentRetry && (
                <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-violet-600 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                  <RotateCcw className="h-3 w-3" />
                  รอบแก้มือ (Combo 3x)
                </span>
              )}
            </div>
            <p className="whitespace-pre-line leading-relaxed">{current.scenarioTh}</p>
          </div>

          <h3 className="mt-4 text-base font-extrabold leading-relaxed text-slate-900 sm:text-[17px] dark:text-white">
            {current.questionTh}
          </h3>

          <div className="mt-5 grid gap-3">
            {current.options.map((opt, idx) => {
              const isThisSelected = selectedOption === idx;
              const isThisCorrect = idx === current.correctIndex;
              const isEliminated = !isAnswered && eliminatedOptions.includes(idx);

              let styleClass =
                'border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-amber-500/60';

              if (isEliminated) {
                styleClass =
                  'border-slate-200 bg-slate-50/60 text-slate-400 line-through opacity-40 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-600';
              } else if (isAnswered) {
                if (isThisCorrect) {
                  styleClass =
                    'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-100';
                } else if (isThisSelected && !isThisCorrect) {
                  styleClass =
                    'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-500/15 dark:text-rose-100';
                } else {
                  styleClass =
                    'border-slate-200 bg-slate-50 opacity-55 dark:border-slate-800 dark:bg-slate-900';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered || isEliminated}
                  onClick={() => handleSelect(idx)}
                  className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-all ${styleClass} ${
                    !isAnswered && !isEliminated ? 'cursor-pointer' : 'cursor-default'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-extrabold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </span>
                  {isAnswered && isThisCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                  )}
                  {isAnswered && isThisSelected && !isThisCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {isAnswered && (
            <div
              className={`animate-pop-in mt-5 rounded-2xl border p-4 text-left text-sm ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100'
                  : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100'
              }`}
            >
              <div className="flex items-center gap-2 border-b border-current/10 pb-2.5 font-extrabold">
                {isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
                <span>
                  {isCorrect
                    ? isCurrentRetry
                      ? `แก้มือสำเร็จ! ฟันบอสคืน -${DAMAGE_PER_HIT} HP`
                      : `โจมตีสำเร็จ! สร้างความเสียหาย -${DAMAGE_PER_HIT} HP`
                    : timedOut
                      ? `หมดเวลา! ${bossMeta.nameEn} โจมตีสวนกลับ เสียหัวใจ 1 ดวง`
                      : `ยังไม่ถูก! ${bossMeta.nameEn} โจมตีสวนกลับ เสียหัวใจ 1 ดวง`}
                </span>
              </div>

              <div className="mt-3">
                <div className="mb-1 text-[11px] font-extrabold tracking-wide opacity-75">
                  เฉลยสั้นๆ
                </div>
                <p className="whitespace-pre-line text-xs leading-relaxed sm:text-sm">
                  {current.explanationTh}
                </p>
              </div>

              {retryTriggeredForNext && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-extrabold text-white">
                  <RotateCcw className="h-3.5 w-3.5" />
                  ตอบถูกติดกัน 3 ข้อ! ปลดล็อกรอบแก้มือข้อที่เคยพลาด
                </div>
              )}

              {current.relatedTermIds.length > 0 && (
                <div className="mt-3.5 border-t border-current/10 pt-3 text-xs">
                  <div className="mb-1.5 text-[11px] font-extrabold opacity-75">
                    คำศัพท์ที่เกี่ยวข้อง
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {current.relatedTermIds.map((termId) => (
                      <GlossaryTerm key={termId} id={termId} />
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="hidden text-[11px] font-medium opacity-70 sm:inline">
                  คีย์ลัด: กด 1–4 เลือกคำตอบ · กด Enter ไปต่อ
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="ml-auto inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
                >
                  {hearts <= 0 || index >= deck.length - 1
                    ? 'ดูสรุปคะแนน'
                    : retryTriggeredForNext
                      ? 'แก้มือข้อที่พลาด!'
                      : 'ข้อถัดไป'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dedicated Bottom Skill / Power-ups Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-extrabold text-slate-700 dark:text-slate-300">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            ตัวช่วยด่านบอส
          </span>

          <button
            type="button"
            onClick={handleUseFiftyFifty}
            disabled={isAnswered || eliminatedOptions.length > 0 || coins < BOSS_POWERUPS.fiftyFifty.cost}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-sky-200 bg-sky-50/70 px-3 py-1.5 text-xs font-bold text-sky-800 transition-colors hover:border-sky-400 hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-sky-500/20 cursor-pointer"
          >
            <Scissors className="h-3.5 w-3.5" />
            <span>50/50 ตัดช้อยส์</span>
            <span className="rounded-md bg-white/80 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-sky-900 dark:bg-slate-900/80 dark:text-sky-200">
              -{BOSS_POWERUPS.fiftyFifty.cost}
            </span>
          </button>

          {config.timeLimitSec !== null && (
            <button
              type="button"
              onClick={handleUseExtraTime}
              disabled={isAnswered || extraTimeUsed || coins < BOSS_POWERUPS.extraTime.cost}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-1.5 text-xs font-bold text-amber-900 transition-colors hover:border-amber-400 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20 cursor-pointer"
            >
              <Clock className="h-3.5 w-3.5" />
              <span>ต่อเวลา +15 วิ</span>
              <span className="rounded-md bg-white/80 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-amber-900 dark:bg-slate-900/80 dark:text-amber-200">
                -{BOSS_POWERUPS.extraTime.cost}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleUseExtraHeart}
            disabled={
              extraHeartUsed ||
              hearts >= config.hearts ||
              hearts <= 0 ||
              coins < BOSS_POWERUPS.extraHeart.cost
            }
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-rose-200 bg-rose-50/70 px-3 py-1.5 text-xs font-bold text-rose-800 transition-colors hover:border-rose-400 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20 cursor-pointer"
          >
            <Heart className="h-3.5 w-3.5" />
            <span>เติมหัวใจ +1</span>
            <span className="rounded-md bg-white/80 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-rose-900 dark:bg-slate-900/80 dark:text-rose-200">
              -{BOSS_POWERUPS.extraHeart.cost}
            </span>
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-yellow-50 px-3 py-1.5 text-xs font-extrabold text-yellow-800 dark:bg-yellow-500/15 dark:text-yellow-300">
          <Coins className="h-3.5 w-3.5 text-yellow-500" />
          <span>{coins.toLocaleString()} Coins</span>
        </span>
      </div>
    </div>
  );
}
