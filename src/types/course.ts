import type { ComponentType } from 'react';

export interface ModuleMeta {
  id: string;
  number: number;
  titleEn: string;
  titleTh: string;
  descriptionTh: string;
  sectionTags: string[];
  status: 'available' | 'coming_soon';
  estimatedMinutes: number;
  stageCount: number;
}

export interface GlossaryEntry {
  id: string;
  termEn: string;
  pronunciationTh: string;
  shortTh: string;
  explanationTh: string;
  analogyTh: string;
  moduleId: string;
  sectionRef: string;
}

export interface BossQuestion {
  id: string;
  sectionRef: string;
  scenarioTh: string;
  questionTh: string;
  options: string[];
  correctIndex: number;
  explanationTh: string;
  relatedTermIds: string[];
}

export interface StageProps {
  onComplete: () => void;
  isCompleted: boolean;
}

export interface LessonStageMeta {
  id: string;
  sectionRef: string;
  titleTh: string;
  subtitleTh: string;
  xpReward: number;
  isMiniBoss?: boolean;
}

export interface StageDefinition extends LessonStageMeta {
  Component: ComponentType<StageProps>;
}

export interface BossScoreRecord {
  score: number;
  total: number;
  maxCombo: number;
  heartsLeft: number;
  passed: boolean;
}

export interface UserProgress {
  schemaVersion: number;
  updatedAt: string;
  completedStages: string[];
  completedModules: string[];
  xp: number;
  coins: number;
  bestBossScores: Record<string, BossScoreRecord>;
  bestBossXp: Record<string, number>;
  savedGlossaryIds: string[];
}
