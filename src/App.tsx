import { useState } from 'react';
import { GlossaryContext } from './context/GlossaryContext';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import { Navbar } from './components/Navbar';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { GlossarySideCard } from './components/GlossarySideCard';
import { RoadmapView } from './components/RoadmapView';
import { LessonRunner, type StageDefinition } from './components/LessonRunner';
import { COURSE_ROADMAP } from './data/roadmap';
import { MODULE_1_STAGES } from './modules/module-01';
import { MODULE_1_BOSS_QUESTIONS } from './modules/module-01/bossQuestions';
import { MODULE_2_STAGES } from './modules/module-02';
import { MODULE_2_BOSS_QUESTIONS } from './modules/module-02/bossQuestions';
import { MODULE_3_STAGES } from './modules/module-03';
import { MODULE_3_BOSS_QUESTIONS } from './modules/module-03/bossQuestions';
import { MODULE_4_STAGES } from './modules/module-04';
import { MODULE_4_BOSS_QUESTIONS } from './modules/module-04/bossQuestions';
import type { BossQuestion } from './types/course';

const MODULE_REGISTRY: Record<
  string,
  { stages: StageDefinition[]; bossQuestions: BossQuestion[] }
> = {
  'module-01': {
    stages: MODULE_1_STAGES,
    bossQuestions: MODULE_1_BOSS_QUESTIONS,
  },
  'module-02': {
    stages: MODULE_2_STAGES,
    bossQuestions: MODULE_2_BOSS_QUESTIONS,
  },
  'module-03': {
    stages: MODULE_3_STAGES,
    bossQuestions: MODULE_3_BOSS_QUESTIONS,
  },
  'module-04': {
    stages: MODULE_4_STAGES,
    bossQuestions: MODULE_4_BOSS_QUESTIONS,
  },
};

type ActiveView =
  | { kind: 'roadmap' }
  | { kind: 'module'; moduleId: string; initialMode: 'lessons' | 'boss' };

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { progress, completeStage, recordBossResult, toggleSavedGlossary, resetProgress } =
    useProgress();

  const [view, setView] = useState<ActiveView>({ kind: 'roadmap' });
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [focusTermId, setFocusTermId] = useState<string | null>(null);
  const [activeTermId, setActiveTermId] = useState<string | null>(null);

  const openDrawerWithTerm = (id?: string) => {
    setActiveTermId(null);
    setFocusTermId(id ?? null);
    setGlossaryOpen(true);
  };

  const activeModuleMeta =
    view.kind === 'module'
      ? COURSE_ROADMAP.find((m) => m.id === view.moduleId)
      : undefined;

  const activeModuleContent =
    view.kind === 'module' ? MODULE_REGISTRY[view.moduleId] : undefined;

  return (
    <GlossaryContext.Provider
      value={{
        savedIds: progress.savedGlossaryIds,
        activeTermId,
        inspectTerm: setActiveTermId,
        toggleSaved: toggleSavedGlossary,
        openDrawerWithTerm,
      }}
    >
      <div className="min-h-screen">
        <Navbar
          xp={progress.xp}
          savedCount={progress.savedGlossaryIds.length}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenGlossary={() => openDrawerWithTerm()}
          onGoRoadmap={() => setView({ kind: 'roadmap' })}
          showBackToRoadmap={view.kind !== 'roadmap'}
        />

        {view.kind === 'roadmap' && (
          <RoadmapView
            progress={progress}
            onSelectModule={(moduleId, startAtBoss) =>
              setView({
                kind: 'module',
                moduleId,
                initialMode: startAtBoss ? 'boss' : 'lessons',
              })
            }
            onResetProgress={resetProgress}
          />
        )}

        {view.kind === 'module' && activeModuleMeta && activeModuleContent && (
          <LessonRunner
            key={`${activeModuleMeta.id}-${view.initialMode}`}
            moduleId={activeModuleMeta.id}
            moduleNumber={activeModuleMeta.number}
            moduleTitleEn={activeModuleMeta.titleEn}
            moduleTitleTh={activeModuleMeta.titleTh}
            stages={activeModuleContent.stages}
            bossQuestions={activeModuleContent.bossQuestions}
            completedStages={progress.completedStages}
            initialMode={view.initialMode}
            onCompleteStage={completeStage}
            onFinishBoss={recordBossResult}
            onBackToRoadmap={() => setView({ kind: 'roadmap' })}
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
        />
      </div>
    </GlossaryContext.Provider>
  );
}

export default App;
