import { useCallback, useEffect, useMemo, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { GlossaryContext } from './context/GlossaryContext';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import { useHashRoute } from './hooks/useHashRoute';
import { useSound } from './hooks/useSound';
import { Navbar } from './components/Navbar';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { GlossarySideCard } from './components/GlossarySideCard';
import { RoadmapView } from './components/RoadmapView';
import { LessonRunner } from './components/LessonRunner';
import { COURSE_ROADMAP } from './data/roadmap';
import type { BossQuestion, StageDefinition } from './types/course';

interface ModuleContent {
  stages: StageDefinition[];
  bossQuestions: BossQuestion[];
}

const MODULE_REGISTRY: Record<string, () => Promise<ModuleContent>> = {
  'module-01': async () => {
    const [{ MODULE_1_STAGES }, { MODULE_1_BOSS_QUESTIONS }] = await Promise.all([
      import('./modules/module-01'),
      import('./modules/module-01/bossQuestions'),
    ]);
    return {
      stages: MODULE_1_STAGES,
      bossQuestions: MODULE_1_BOSS_QUESTIONS,
    };
  },
  'module-02': async () => {
    const [{ MODULE_2_STAGES }, { MODULE_2_BOSS_QUESTIONS }] = await Promise.all([
      import('./modules/module-02'),
      import('./modules/module-02/bossQuestions'),
    ]);
    return {
      stages: MODULE_2_STAGES,
      bossQuestions: MODULE_2_BOSS_QUESTIONS,
    };
  },
  'module-03': async () => {
    const [{ MODULE_3_STAGES }, { MODULE_3_BOSS_QUESTIONS }] = await Promise.all([
      import('./modules/module-03'),
      import('./modules/module-03/bossQuestions'),
    ]);
    return {
      stages: MODULE_3_STAGES,
      bossQuestions: MODULE_3_BOSS_QUESTIONS,
    };
  },
  'module-04': async () => {
    const [{ MODULE_4_STAGES }, { MODULE_4_BOSS_QUESTIONS }] = await Promise.all([
      import('./modules/module-04'),
      import('./modules/module-04/bossQuestions'),
    ]);
    return {
      stages: MODULE_4_STAGES,
      bossQuestions: MODULE_4_BOSS_QUESTIONS,
    };
  },
};

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound, playSfx } = useSound();
  const {
    progress,
    completeStage,
    recordBossResult,
    toggleSavedGlossary,
    recordMissedQuestion,
    clearMissedQuestion,
    resetProgress,
  } = useProgress();
  const { route, navigate } = useHashRoute();

  const [loadedModules, setLoadedModules] = useState<Record<string, ModuleContent>>({});
  const [loadError, setLoadError] = useState<string | null>(null);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [focusTermId, setFocusTermId] = useState<string | null>(null);
  const [activeTermId, setActiveTermId] = useState<string | null>(null);

  const handleQuestionAnswered = useCallback(
    (questionId: string, isCorrect: boolean) => {
      if (isCorrect) {
        clearMissedQuestion(questionId);
      } else {
        recordMissedQuestion(questionId);
      }
    },
    [clearMissedQuestion, recordMissedQuestion]
  );

  const openDrawerWithTerm = useCallback((id?: string) => {
    setActiveTermId(null);
    setFocusTermId(id ?? null);
    setGlossaryOpen(true);
  }, []);

  // Close floating glossary card whenever the route changes
  useEffect(() => {
    setActiveTermId(null);
  }, [route]);

  const activeModuleMeta =
    route.kind === 'module'
      ? COURSE_ROADMAP.find((m) => m.id === route.moduleId && m.status === 'available')
      : undefined;

  const activeModuleLoader =
    route.kind === 'module' ? MODULE_REGISTRY[route.moduleId] : undefined;

  const activeModuleContent =
    route.kind === 'module' ? loadedModules[route.moduleId] : undefined;

  // Redirect unknown or unavailable module routes back to roadmap
  useEffect(() => {
    if (route.kind === 'module' && (!activeModuleMeta || !activeModuleLoader)) {
      navigate({ kind: 'roadmap' }, { replace: true });
    }
  }, [route, activeModuleMeta, activeModuleLoader, navigate]);

  // Lazily load module bundle when entering a module route
  useEffect(() => {
    if (route.kind !== 'module' || !activeModuleLoader || activeModuleContent) {
      setLoadError(null);
      return;
    }

    let cancelled = false;
    setLoadError(null);

    activeModuleLoader()
      .then((content) => {
        if (cancelled) return;
        setLoadedModules((prev) => ({
          ...prev,
          [route.moduleId]: content,
        }));
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError('ไม่สามารถโหลดบทเรียนได้ กรุณาลองใหม่อีกครั้ง');
      });

    return () => {
      cancelled = true;
    };
  }, [route, activeModuleLoader, activeModuleContent]);

  const glossaryContextValue = useMemo(
    () => ({
      savedIds: progress.savedGlossaryIds,
      activeTermId,
      inspectTerm: setActiveTermId,
      toggleSaved: toggleSavedGlossary,
      openDrawerWithTerm,
    }),
    [progress.savedGlossaryIds, activeTermId, toggleSavedGlossary, openDrawerWithTerm]
  );

  const clampedStageIndex =
    route.kind === 'module' && activeModuleContent
      ? Math.max(0, Math.min(route.stageIndex, activeModuleContent.stages.length - 1))
      : 0;

  return (
    <GlossaryContext.Provider value={glossaryContextValue}>
      <div className="min-h-screen">
        <Navbar
          xp={progress.xp}
          savedCount={progress.savedGlossaryIds.length}
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onOpenGlossary={() => openDrawerWithTerm()}
          onGoRoadmap={() => navigate({ kind: 'roadmap' })}
          showBackToRoadmap={route.kind !== 'roadmap'}
        />

        {route.kind === 'roadmap' && (
          <RoadmapView
            progress={progress}
            onSelectModule={(moduleId, startAtBoss) => {
              let targetStageIndex = 0;
              if (!startAtBoss) {
                const modMeta = COURSE_ROADMAP.find((m) => m.id === moduleId);
                if (modMeta) {
                  for (let i = 0; i < modMeta.stageCount; i += 1) {
                    const stageId = `m${modMeta.number}-stage-${i + 1}`;
                    if (!progress.completedStages.includes(stageId)) {
                      targetStageIndex = i;
                      break;
                    }
                  }
                }
              }
              navigate({
                kind: 'module',
                moduleId,
                mode: startAtBoss ? 'boss' : 'lessons',
                stageIndex: targetStageIndex,
              });
            }}
            onResetProgress={resetProgress}
          />
        )}

        {route.kind === 'module' && activeModuleMeta && !activeModuleContent && (
          <main className="mx-auto flex max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
            {loadError ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-5 dark:border-rose-900/60 dark:bg-rose-950/30">
                <p className="text-sm font-semibold text-rose-700 dark:text-rose-300">
                  {loadError}
                </p>
                <button
                  type="button"
                  onClick={() => navigate({ kind: 'roadmap' })}
                  className="mt-4 inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
                >
                  กลับหน้า Roadmap
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  กำลังโหลด Module {activeModuleMeta.number}: {activeModuleMeta.titleEn}...
                </p>
              </div>
            )}
          </main>
        )}

        {route.kind === 'module' && activeModuleMeta && activeModuleContent && (
          <LessonRunner
            key={`${activeModuleMeta.id}-${route.mode}`}
            moduleId={activeModuleMeta.id}
            moduleNumber={activeModuleMeta.number}
            moduleTitleEn={activeModuleMeta.titleEn}
            moduleTitleTh={activeModuleMeta.titleTh}
            stages={activeModuleContent.stages}
            bossQuestions={activeModuleContent.bossQuestions}
            completedStages={progress.completedStages}
            initialMode={route.mode}
            stageIndex={clampedStageIndex}
            onStageChange={(idx) =>
              navigate({
                kind: 'module',
                moduleId: activeModuleMeta.id,
                mode: 'lessons',
                stageIndex: idx,
              })
            }
            onModeChange={(mode) =>
              navigate({
                kind: 'module',
                moduleId: activeModuleMeta.id,
                mode,
                stageIndex: mode === 'lessons' ? clampedStageIndex : 0,
              })
            }
            onCompleteStage={completeStage}
            onFinishBoss={recordBossResult}
            onBackToRoadmap={() => navigate({ kind: 'roadmap' })}
            onQuestionAnswered={handleQuestionAnswered}
            onSfx={playSfx}
          />
        )}

        <GlossarySideCard
          termId={activeTermId}
          savedIds={progress.savedGlossaryIds}
          onClose={() => setActiveTermId(null)}
          onToggleSave={toggleSavedGlossary}
          onOpenDrawer={(id) => openDrawerWithTerm(id)}
        />

        <GlossaryDrawer
          isOpen={glossaryOpen}
          onClose={() => setGlossaryOpen(false)}
          savedIds={progress.savedGlossaryIds}
          onToggleSave={toggleSavedGlossary}
          focusTermId={focusTermId}
          onFlipSfx={() => playSfx('flip')}
        />
      </div>
    </GlossaryContext.Provider>
  );
}

export default App;
