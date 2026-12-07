import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Swords,
} from 'lucide-react';
import { COURSE_ROADMAP } from '../data/roadmap';
import type { UserProgress } from '../types/course';
import { HeroCloudVector } from './illustrations/CloudVectors';

interface RoadmapViewProps {
  progress: UserProgress;
  onSelectModule: (moduleId: string, startAtBoss?: boolean) => void;
  onResetProgress: () => void;
  onOpenMistakeReview?: () => void;
}

export function RoadmapView({
  progress,
  onSelectModule,
  onResetProgress,
  onOpenMistakeReview,
}: RoadmapViewProps) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const availableModules = COURSE_ROADMAP.filter((m) => m.status === 'available');
  const nextModule =
    availableModules.find((m) => !progress.completedModules.includes(m.id)) ??
    availableModules[availableModules.length - 1] ??
    COURSE_ROADMAP[0];
  const nextModuleCompletedStages = progress.completedStages.filter((id) =>
    id.startsWith(`m${nextModule.number}-`)
  ).length;
  const isNextModuleCompleted = progress.completedModules.includes(nextModule.id);

  useEffect(() => {
    if (!showResetConfirm) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setShowResetConfirm(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showResetConfirm]);

  const handleConfirmReset = () => {
    onResetProgress();
    setShowResetConfirm(false);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Clean Hero Banner with Light & Dark Theme Support */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-sm dark:border-slate-800/80 dark:bg-[#0F172A] dark:text-white dark:shadow-lg">
        <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold whitespace-nowrap text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              AWS Academy Cloud Foundations
            </div>

            <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              เปลี่ยนเรื่อง Cloud
              <br />
              ให้เห็นภาพและสนุกขึ้น
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              เรียนทีละด่านผ่านภาพจำลองและมินิเกม เข้าใจไวโดยไม่ต้องท่องจำ
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectModule(nextModule.id, false)}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 shadow-sm transition-transform hover:scale-[1.02] hover:bg-amber-400 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                {isNextModuleCompleted
                  ? `ทบทวน Module ${nextModule.number}`
                  : nextModuleCompletedStages > 0
                    ? `เรียนต่อ Module ${nextModule.number}`
                    : `เริ่มเรียน Module ${nextModule.number}`}
              </button>

              {progress.missedQuestionIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenMistakeReview?.()}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4 text-rose-500 dark:text-rose-400" />
                  แก้มือข้อที่พลาด ({progress.missedQuestionIds.length})
                </button>
              )}

              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs dark:border-white/10 dark:bg-white/5">
                <span className="font-extrabold text-amber-600 dark:text-amber-400">{progress.xp} XP</span>
                <span className="text-slate-300 dark:text-slate-500">·</span>
                <span className="text-slate-700 dark:text-slate-300">
                  ผ่าน {progress.completedModules.length}/{COURSE_ROADMAP.length} โมดูล
                </span>
                {progress.xp > 0 && (
                  <>
                    <span className="text-slate-300 dark:text-slate-500">·</span>
                    <button
                      type="button"
                      onClick={() => setShowResetConfirm(true)}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                      title="รีเซ็ตความคืบหน้า"
                    >
                      <RotateCcw className="h-3 w-3" />
                      รีเซ็ต
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xs dark:border-slate-700/70 dark:bg-[#131C31] dark:shadow-xl">
              <HeroCloudVector />
            </div>
          </div>
        </div>
      </section>

      {/* Clean 10-Module Roadmap */}
      <section className="mt-10">
        <div className="mb-5">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            แผนที่การเรียน 10 โมดูล
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            เลือกโมดูลที่ต้องการเรียนและทบทวนด้านล่าง
          </p>
        </div>

        <div className="space-y-3.5">
          {COURSE_ROADMAP.map((mod) => {
            const isAvailable = mod.status === 'available';
            const isModuleCompleted = progress.completedModules.includes(mod.id);
            const stagePrefix = `m${mod.number}-`;
            const stageCompletedCount = progress.completedStages.filter((id) =>
              id.startsWith(stagePrefix)
            ).length;
            const stagePercent = Math.round((stageCompletedCount / mod.stageCount) * 100);
            const modBoss = progress.bestBossScores[mod.id];

            if (!isAvailable) {
              return (
                <div
                  key={mod.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/70 bg-white/60 px-5 py-4 opacity-70 dark:border-slate-800/80 dark:bg-slate-900/40"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-extrabold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      {mod.number}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {mod.titleEn}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {mod.titleTh}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-slate-400">
                    <Lock className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">เร็วๆ นี้</span>
                  </span>
                </div>
              );
            }

            return (
              <div
                key={mod.id}
                className="rounded-3xl border border-amber-300/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-amber-500/40 dark:bg-slate-900"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold ${
                        isModuleCompleted
                          ? 'bg-emerald-500 text-white'
                          : 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-xs'
                      }`}
                    >
                      {isModuleCompleted ? <CheckCircle2 className="h-6 w-6" /> : mod.number}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs whitespace-nowrap">
                        <span className="font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                          Module {mod.number}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <Clock className="h-3 w-3" /> {mod.estimatedMinutes} นาที
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          พร้อมเรียน
                        </span>
                      </div>

                      <h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
                        {mod.titleEn}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {mod.descriptionTh}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-row gap-2 sm:flex-col sm:items-end">
                    <button
                      type="button"
                      onClick={() => onSelectModule(mod.id, false)}
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 shadow-xs transition-transform hover:scale-[1.02] hover:bg-amber-400 cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      {stageCompletedCount > 0 ? 'เรียนต่อ' : 'เริ่มเรียน'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectModule(mod.id, true)}
                      className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      <Swords className="h-3.5 w-3.5 text-rose-500" />
                      เล่นด่านบอส
                    </button>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      ผ่านแล้ว {stageCompletedCount}/{mod.stageCount} ด่าน
                    </span>
                    {modBoss ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                        <Award className="h-3.5 w-3.5" />
                        ด่านบอส {modBoss.score}/{modBoss.total} · Combo {modBoss.maxCombo}x
                      </span>
                    ) : (
                      <span className="text-slate-400">ยังไม่เคยเล่นด่านบอส</span>
                    )}
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-500"
                      style={{ width: `${stagePercent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowResetConfirm(false);
          }}
        >
          <div className="animate-pop-in w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h3
              id="reset-dialog-title"
              className="mt-4 text-base font-extrabold text-slate-900 dark:text-white"
            >
              รีเซ็ตความคืบหน้าทั้งหมด?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              คะแนน XP, ด่านที่ผ่าน, สถิติด่านบอส และคำศัพท์ที่บันทึกไว้ทั้งหมดจะถูกล้างและไม่สามารถกู้คืนได้
            </p>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                ยืนยันรีเซ็ต
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
