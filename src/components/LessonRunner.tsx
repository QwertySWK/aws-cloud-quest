import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Coins, PlayCircle, Sparkles, Swords } from 'lucide-react';
import type { BossQuestion, BossScoreRecord, StageDefinition } from '../types/course';
import type { SfxKind } from '../utils/sound';
import { MINIBOSS_COIN_REWARD, STAGE_COIN_REWARD } from '../utils/economy';
import { BossMinigame } from './BossMinigame';
import { LessonAutoPlayer } from './LessonAutoPlayer';

export type { StageDefinition };

interface LessonRunnerProps {
  moduleId: string;
  moduleNumber: number;
  moduleTitleEn: string;
  moduleTitleTh: string;
  stages: StageDefinition[];
  bossQuestions: BossQuestion[];
  completedStages: string[];
  coins: number;
  previousBestBossXp: number;
  alreadyCompletedModule: boolean;
  initialMode?: 'lessons' | 'boss';
  stageIndex?: number;
  onStageChange?: (idx: number) => void;
  onModeChange?: (mode: 'lessons' | 'boss') => void;
  onCompleteStage: (stageId: string, xpReward: number, coinReward: number) => void;
  onSpendCoins: (amount: number) => void;
  onFinishBoss: (moduleId: string, record: BossScoreRecord, earnedXp: number) => void;
  onBackToRoadmap: () => void;
  onSfx?: (kind: SfxKind) => void;
}

export function LessonRunner({
  moduleId,
  moduleNumber,
  moduleTitleEn,
  stages,
  bossQuestions,
  completedStages,
  coins,
  previousBestBossXp,
  alreadyCompletedModule,
  initialMode = 'lessons',
  stageIndex: stageIndexProp,
  onStageChange,
  onModeChange,
  onCompleteStage,
  onSpendCoins,
  onFinishBoss,
  onBackToRoadmap,
  onSfx,
}: LessonRunnerProps) {
  const [mode, setMode] = useState<'lessons' | 'boss'>(initialMode);
  const [internalStageIndex, setInternalStageIndex] = useState(stageIndexProp ?? 0);
  const [rewardToast, setRewardToast] = useState<{ xp: number; coins: number } | null>(null);
  const [autoPlayOpen, setAutoPlayOpen] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const stageContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (typeof stageIndexProp === 'number') {
      setInternalStageIndex(stageIndexProp);
    }
  }, [stageIndexProp]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const rawStageIndex = typeof stageIndexProp === 'number' ? stageIndexProp : internalStageIndex;
  const maxStageIndex = Math.max(0, stages.length - 1);
  const safeStageIndex = Math.min(Math.max(0, rawStageIndex), maxStageIndex);
  const currentStage = stages[safeStageIndex];

  const handleStageSelect = (nextIdx: number) => {
    const clamped = Math.min(Math.max(0, nextIdx), maxStageIndex);
    setInternalStageIndex(clamped);
    onStageChange?.(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleModeChange = (nextMode: 'lessons' | 'boss') => {
    setMode(nextMode);
    onModeChange?.(nextMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!currentStage) {
    return null;
  }

  const isCurrentCompleted = completedStages.includes(currentStage.id);
  const currentCoinReward = currentStage.isMiniBoss ? MINIBOSS_COIN_REWARD : STAGE_COIN_REWARD;

  const handleStageComplete = () => {
    if (!isCurrentCompleted) {
      onCompleteStage(currentStage.id, currentStage.xpReward, currentCoinReward);
      onSfx?.('correct');
      setRewardToast({ xp: currentStage.xpReward, coins: currentCoinReward });
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setRewardToast(null);
        toastTimerRef.current = null;
      }, 2400);
    }
  };

  if (mode === 'boss') {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleModeChange('lessons')}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            กลับไปบทเรียน Module {moduleNumber}
          </button>
        </div>

        <BossMinigame
          moduleNumber={moduleNumber}
          moduleTitle={`Module ${moduleNumber}: ${moduleTitleEn}`}
          questions={bossQuestions}
          coins={coins}
          previousBestBossXp={previousBestBossXp}
          alreadyCompletedModule={alreadyCompletedModule}
          onSpendCoins={onSpendCoins}
          onFinish={(record, xp) => onFinishBoss(moduleId, record, xp)}
          onBackToRoadmap={onBackToRoadmap}
          onBackToLessons={() => handleModeChange('lessons')}
          onSfx={onSfx}
        />
      </main>
    );
  }

  const StageComponent = currentStage.Component;

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      {/* Top Module Progress Bar */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${
                  currentStage.isMiniBoss
                    ? 'bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                }`}
              >
                Module {moduleNumber} · {currentStage.sectionRef}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                ด่าน {safeStageIndex + 1}/{stages.length}
              </span>
            </div>
            <h1 className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
              {moduleTitleEn}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => handleModeChange('boss')}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25 cursor-pointer"
          >
            <Swords className="h-3.5 w-3.5" />
            ด่านบอส
          </button>
        </div>

        {/* Segmented Step Pills */}
        <div
          className="mt-4 grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}
        >
          {stages.map((st, idx) => {
            const done = completedStages.includes(st.id);
            const active = idx === safeStageIndex;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => handleStageSelect(idx)}
                aria-current={active ? 'step' : undefined}
                aria-label={`ด่าน ${idx + 1}: ${st.titleTh}${done ? ' (ผ่านแล้ว)' : ''}`}
                title={`ด่าน ${idx + 1}: ${st.titleTh}`}
                className="group flex flex-col items-center gap-1 py-1 cursor-pointer"
              >
                <div
                  className={`h-2.5 w-full rounded-full transition-all ${
                    active
                      ? st.isMiniBoss
                        ? 'bg-violet-500 ring-2 ring-violet-500/30'
                        : 'bg-amber-500 ring-2 ring-amber-500/30'
                      : done
                        ? 'bg-emerald-500'
                        : st.isMiniBoss
                          ? 'bg-violet-200 group-hover:bg-violet-300 dark:bg-violet-900/60 dark:group-hover:bg-violet-800'
                          : 'bg-slate-200 group-hover:bg-slate-300 dark:bg-slate-700 dark:group-hover:bg-slate-600'
                  }`}
                />
                <span
                  className={`hidden whitespace-nowrap text-[10px] font-semibold sm:block ${
                    active
                      ? st.isMiniBoss
                        ? 'text-violet-600 dark:text-violet-400'
                        : 'text-amber-600 dark:text-amber-400'
                      : done
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : st.isMiniBoss
                          ? 'text-violet-600 dark:text-violet-400'
                          : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {st.isMiniBoss ? 'Mini-Boss' : `ด่าน ${idx + 1}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Reward Toast */}
      <div aria-live="polite" aria-atomic="true">
        {rewardToast !== null && (
          <div
            role="status"
            className="animate-pop-in fixed right-6 bottom-6 z-50 flex items-center gap-2 whitespace-nowrap rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-extrabold text-white shadow-xl"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>ผ่านด่านแล้ว +{rewardToast.xp} XP</span>
            <span className="opacity-60">·</span>
            <span className="inline-flex items-center gap-1 text-yellow-200">
              <Coins className="h-3.5 w-3.5" />
              +{rewardToast.coins}
            </span>
          </div>
        )}
      </div>

      {/* Stage Card */}
      <article
        key={currentStage.id}
        className="animate-pop-in rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl dark:text-white">
              {currentStage.titleTh}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {currentStage.subtitleTh}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!currentStage.isMiniBoss && (
              <button
                type="button"
                onClick={() => setAutoPlayOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                  autoPlayOpen
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-400 hover:bg-amber-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <PlayCircle className="h-3.5 w-3.5" />
                Auto-Play
              </button>
            )}

            {isCurrentCompleted ? (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                ผ่านด่านนี้แล้ว
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                +{currentStage.xpReward} XP · +{currentCoinReward} Coins
              </span>
            )}
          </div>
        </div>

        <div ref={stageContentRef}>
          <StageComponent onComplete={handleStageComplete} isCompleted={isCurrentCompleted} />
        </div>

        {/* Bottom Navigation — never awards free XP on skip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
          <button
            type="button"
            disabled={safeStageIndex === 0}
            onClick={() => handleStageSelect(safeStageIndex - 1)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            ย้อนกลับ
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {!isCurrentCompleted && (
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                ทำกิจกรรมด้านบนเพื่อรับ +{currentStage.xpReward} XP
              </span>
            )}

            {safeStageIndex < stages.length - 1 ? (
              <button
                type="button"
                onClick={() => handleStageSelect(safeStageIndex + 1)}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-extrabold shadow-sm transition-transform hover:scale-[1.02] cursor-pointer ${
                  isCurrentCompleted
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {isCurrentCompleted ? 'ด่านถัดไป' : 'ข้ามไปก่อน'}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleModeChange('boss')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-rose-500 to-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <Swords className="h-4 w-4" />
                ลุยด่านบอส
              </button>
            )}
          </div>
        </div>
      </article>

      {!currentStage.isMiniBoss && (
        <LessonAutoPlayer
          containerRef={stageContentRef}
          stageId={currentStage.id}
          isOpen={autoPlayOpen}
          onClose={() => setAutoPlayOpen(false)}
        />
      )}
    </main>
  );
}
