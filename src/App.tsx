import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Award, Coins, Loader2, Sparkles } from 'lucide-react';
import { GlossaryContext } from './context/GlossaryContext';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import { useHashRoute } from './hooks/useHashRoute';
import { useSound } from './hooks/useSound';
import { useAuth } from './hooks/useAuth';
import { Navbar } from './components/Navbar';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { GlossarySideCard } from './components/GlossarySideCard';
import { RankWalletModal, type RankWalletTab } from './components/RankWalletModal';
import { AuthProfileModal, type AvatarKey } from './components/AuthProfileModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { OnboardingModal, ONBOARDING_STORAGE_KEY } from './components/OnboardingModal';
import { RoadmapView } from './components/RoadmapView';
import { LessonRunner } from './components/LessonRunner';
import { COURSE_ROADMAP } from './data/roadmap';
import { mergeUserProgress } from './utils/progressMerge';
import type { BossQuestion, StageDefinition, UserProgress } from './types/course';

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
  'module-05': async () => {
    const [{ MODULE_5_STAGES }, { MODULE_5_BOSS_QUESTIONS }] = await Promise.all([
      import('./modules/module-05'),
      import('./modules/module-05/bossQuestions'),
    ]);
    return {
      stages: MODULE_5_STAGES,
      bossQuestions: MODULE_5_BOSS_QUESTIONS,
    };
  },
};

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound, playSfx } = useSound();
  const auth = useAuth();
  const {
    progress,
    lastLevelUp,
    dismissLevelUp,
    completeStage,
    recordBossResult,
    spendCoins,
    toggleSavedGlossary,
    replaceProgress,
    resetProgress,
  } = useProgress();
  const { route, navigate } = useHashRoute();

  const [loadedModules, setLoadedModules] = useState<Record<string, ModuleContent>>({});
  const [loadError, setLoadError] = useState<string | null>(null);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [focusTermId, setFocusTermId] = useState<string | null>(null);
  const [activeTermId, setActiveTermId] = useState<string | null>(null);
  const [rankWalletTab, setRankWalletTab] = useState<RankWalletTab | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(ONBOARDING_STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const closeOnboarding = useCallback(() => {
    setOnboardingOpen(false);
    try {
      window.localStorage.setItem(ONBOARDING_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Cloud profile metadata & sync status
  const [displayName, setDisplayName] = useState('Cloud Learner');
  const [avatarKey, setAvatarKey] = useState<AvatarKey>('cloud');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const cloudHydratedForUserRef = useRef<string | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  const pushCloudProgress = useCallback(
    async (nextProgress: UserProgress, nextName: string, nextAvatar: AvatarKey) => {
      setSyncStatus('syncing');
      try {
        const res = await fetch('/api/progress', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            displayName: nextName,
            avatarKey: nextAvatar,
            progress: nextProgress,
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setSyncStatus('synced');
      } catch {
        setSyncStatus('error');
      }
    },
    []
  );

  // Initial Cloud Fetch & Conflict-Free Guest->Cloud Merge when user logs in
  useEffect(() => {
    const userId = auth.user?.id ?? null;
    if (!userId) {
      cloudHydratedForUserRef.current = null;
      setSyncStatus('idle');
      return;
    }
    if (cloudHydratedForUserRef.current === userId) return;

    let cancelled = false;
    const defaultName =
      auth.user?.name?.trim() || auth.user?.email?.split('@')[0] || 'Cloud Learner';
    setDisplayName(defaultName);

    async function hydrateFromCloud() {
      setSyncStatus('syncing');
      try {
        const res = await fetch('/api/progress');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as {
          profile?: {
            displayName?: string;
            avatarKey?: AvatarKey;
            progress?: UserProgress;
          } | null;
        };
        if (cancelled) return;

        const remoteProfile = data.profile;
        const resolvedName = remoteProfile?.displayName || defaultName;
        const resolvedAvatar: AvatarKey = remoteProfile?.avatarKey || 'cloud';
        setDisplayName(resolvedName);
        setAvatarKey(resolvedAvatar);

        const merged = remoteProfile?.progress
          ? mergeUserProgress(progressRef.current, remoteProfile.progress)
          : progressRef.current;

        cloudHydratedForUserRef.current = userId;
        replaceProgress(merged);
        await pushCloudProgress(merged, resolvedName, resolvedAvatar);
      } catch {
        if (!cancelled) {
          cloudHydratedForUserRef.current = userId;
          setSyncStatus('error');
        }
      }
    }

    void hydrateFromCloud();
    return () => {
      cancelled = true;
    };
  }, [auth.user?.id, auth.user?.name, auth.user?.email, replaceProgress, pushCloudProgress]);

  // Debounced auto-sync to Netlify Database whenever progress updates while logged in
  useEffect(() => {
    if (!auth.user?.id || cloudHydratedForUserRef.current !== auth.user.id) return;
    const timer = window.setTimeout(() => {
      void pushCloudProgress(progress, displayName, avatarKey);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [auth.user?.id, progress, displayName, avatarKey, pushCloudProgress]);

  // Play celebration fanfare and auto-dismiss Level Up / Rank Up toast
  useEffect(() => {
    if (!lastLevelUp) return;
    playSfx('victory');
    const timer = window.setTimeout(() => {
      dismissLevelUp();
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [lastLevelUp, playSfx, dismissLevelUp]);

  const handleSaveProfile = useCallback(
    async (nextName: string, nextAvatar: AvatarKey) => {
      setDisplayName(nextName);
      setAvatarKey(nextAvatar);
      await pushCloudProgress(progressRef.current, nextName, nextAvatar);
    },
    [pushCloudProgress]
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
          coins={progress.coins}
          savedCount={progress.savedGlossaryIds.length}
          isSignedIn={Boolean(auth.user)}
          displayName={displayName}
          avatarKey={avatarKey}
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onOpenGlossary={() => openDrawerWithTerm()}
          onOpenRank={() => setRankWalletTab('rank')}
          onOpenWallet={() => setRankWalletTab('wallet')}
          onOpenLeaderboard={() => setLeaderboardOpen(true)}
          onOpenAuth={() => setAuthModalOpen(true)}
          onOpenHelp={() => setOnboardingOpen(true)}
          onGoRoadmap={() => navigate({ kind: 'roadmap' })}
          showBackToRoadmap={route.kind !== 'roadmap'}
        />

        {route.kind === 'roadmap' && (
          <RoadmapView
            progress={progress}
            isSignedIn={Boolean(auth.user)}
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
            coins={progress.coins}
            previousBestBossXp={progress.bestBossXp[activeModuleMeta.id] ?? 0}
            alreadyCompletedModule={progress.completedModules.includes(activeModuleMeta.id)}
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
            onSpendCoins={spendCoins}
            onFinishBoss={recordBossResult}
            onBackToRoadmap={() => navigate({ kind: 'roadmap' })}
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

        <RankWalletModal
          isOpen={rankWalletTab !== null}
          initialTab={rankWalletTab ?? 'rank'}
          xp={progress.xp}
          coins={progress.coins}
          onClose={() => setRankWalletTab(null)}
        />

        <AuthProfileModal
          isOpen={authModalOpen}
          auth={auth}
          xp={progress.xp}
          coins={progress.coins}
          displayName={displayName}
          avatarKey={avatarKey}
          syncStatus={syncStatus}
          onSaveProfile={handleSaveProfile}
          onResetProgress={resetProgress}
          onClose={() => setAuthModalOpen(false)}
        />

        <LeaderboardModal
          isOpen={leaderboardOpen}
          currentUserId={auth.user?.id ?? null}
          onOpenAuth={() => setAuthModalOpen(true)}
          onClose={() => setLeaderboardOpen(false)}
        />

        <OnboardingModal isOpen={onboardingOpen} onClose={closeOnboarding} />

        {/* Celebratory Level-Up / Rank-Up Toast */}
        <div aria-live="polite" aria-atomic="true">
          {lastLevelUp && (
            <button
              key={lastLevelUp.key}
              type="button"
              onClick={dismissLevelUp}
              className="animate-pop-in fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl border border-amber-300 bg-slate-900 px-4 py-3 text-left text-white shadow-2xl dark:border-amber-500/50 cursor-pointer"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${lastLevelUp.rank.accentBg} ${lastLevelUp.rank.accentText}`}
              >
                {lastLevelUp.didRankUp ? (
                  <Award className="h-5 w-5" />
                ) : (
                  <Sparkles className="h-5 w-5" />
                )}
              </div>
              <div>
                <div className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                  {lastLevelUp.didRankUp ? 'RANK UP!' : 'LEVEL UP!'}
                </div>
                <div className="text-sm font-extrabold">
                  Lv.{lastLevelUp.level} · {lastLevelUp.rank.titleEn}
                </div>
              </div>
              {lastLevelUp.bonusCoins > 0 && (
                <span className="inline-flex items-center gap-1 rounded-xl bg-amber-500 px-2.5 py-1 text-xs font-black text-slate-950">
                  <Coins className="h-3.5 w-3.5" />+{lastLevelUp.bonusCoins}
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </GlossaryContext.Provider>
  );
}

export default App;
