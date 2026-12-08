/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import { COURSE_ROADMAP } from '../data/roadmap';
import { GLOSSARY_ENTRIES, GLOSSARY_MAP } from '../data/glossary';
import { MODULE_1_BOSS_QUESTIONS } from '../modules/module-01/bossQuestions';
import { MODULE_1_STAGES } from '../modules/module-01';
import { MODULE_2_BOSS_QUESTIONS } from '../modules/module-02/bossQuestions';
import { MODULE_2_STAGES } from '../modules/module-02';
import { MODULE_3_BOSS_QUESTIONS } from '../modules/module-03/bossQuestions';
import { MODULE_3_STAGES } from '../modules/module-03';
import { MODULE_4_BOSS_QUESTIONS } from '../modules/module-04/bossQuestions';
import { MODULE_4_STAGES } from '../modules/module-04';
import { MODULE_5_BOSS_QUESTIONS } from '../modules/module-05/bossQuestions';
import { MODULE_5_STAGES } from '../modules/module-05';
import {
  calculateQuestionXp,
  DIFFICULTY_CONFIG,
  isBossPassed,
  pickBetterBossRecord,
  selectBossQuestions,
  shuffleBossQuestions,
} from '../utils/scoring';
import {
  BOSS_ATTEMPT_COINS,
  BOSS_FIRST_CLEAR_COINS,
  BOSS_REPLAY_PASS_COINS,
  calculateBossCoins,
  calculateBossXpDelta,
  calculateLevelUpRewards,
  CLOUD_RANKS,
  getCloudRank,
  getXpThresholdForLevel,
  LEVEL_UP_COIN_BONUS,
  MAX_LEVEL,
  RANK_UP_COIN_BONUS,
} from '../utils/economy';
import { mergeUserProgress } from '../utils/progressMerge';

describe('Course roadmap & Module 1 data integrity', () => {
  it('defines all 10 AWS Academy Cloud Foundations modules in order', () => {
    expect(COURSE_ROADMAP).toHaveLength(10);
    COURSE_ROADMAP.forEach((mod, idx) => {
      expect(mod.number).toBe(idx + 1);
    });
    expect(COURSE_ROADMAP[0].status).toBe('available');
  });

  it('has unique glossary IDs and non-empty Thai analogies', () => {
    expect(GLOSSARY_ENTRIES.length).toBeGreaterThanOrEqual(15);
    expect(Object.keys(GLOSSARY_MAP)).toHaveLength(GLOSSARY_ENTRIES.length);
    for (const entry of GLOSSARY_ENTRIES) {
      expect(entry.shortTh.trim().length).toBeGreaterThan(0);
      expect(entry.analogyTh.trim().length).toBeGreaterThan(0);
    }
  });

  it('has valid Module 1 boss questions covering Sections 1.1 to 1.4', () => {
    expect(MODULE_1_BOSS_QUESTIONS.length).toBeGreaterThanOrEqual(12);
    const coveredSections = new Set<string>();

    for (const q of MODULE_1_BOSS_QUESTIONS) {
      coveredSections.add(q.sectionRef);
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanationTh.trim().length).toBeGreaterThan(10);

      for (const termId of q.relatedTermIds) {
        expect(GLOSSARY_MAP[termId]).toBeDefined();
      }
    }

    expect(coveredSections.has('Section 1.1')).toBe(true);
    expect(coveredSections.has('Section 1.2')).toBe(true);
    expect(coveredSections.has('Section 1.3')).toBe(true);
    expect(coveredSections.has('Section 1.4')).toBe(true);
  });

  it('matches Module 1 stage count with roadmap metadata', () => {
    expect(MODULE_1_STAGES).toHaveLength(COURSE_ROADMAP[0].stageCount);
  });

  it('has valid Module 2 stages and boss questions covering Sections 2.1 to 2.5', () => {
    expect(COURSE_ROADMAP[1].status).toBe('available');
    expect(MODULE_2_STAGES).toHaveLength(COURSE_ROADMAP[1].stageCount);
    expect(MODULE_2_BOSS_QUESTIONS.length).toBeGreaterThanOrEqual(12);

    const coveredSections = new Set<string>();
    for (const q of MODULE_2_BOSS_QUESTIONS) {
      coveredSections.add(q.sectionRef);
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanationTh.trim().length).toBeGreaterThan(10);
      for (const termId of q.relatedTermIds) {
        expect(GLOSSARY_MAP[termId]).toBeDefined();
      }
    }

    expect(coveredSections.has('Section 2.1')).toBe(true);
    expect(coveredSections.has('Section 2.2')).toBe(true);
    expect(coveredSections.has('Section 2.3')).toBe(true);
    expect(coveredSections.has('Section 2.4')).toBe(true);
    expect(coveredSections.has('Section 2.5')).toBe(true);
  });

  it('has valid Module 3 stages and boss questions covering Sections 3.1 and 3.2', () => {
    expect(COURSE_ROADMAP[2].status).toBe('available');
    expect(MODULE_3_STAGES).toHaveLength(COURSE_ROADMAP[2].stageCount);
    expect(MODULE_3_BOSS_QUESTIONS.length).toBeGreaterThanOrEqual(12);

    const coveredSections = new Set<string>();
    for (const q of MODULE_3_BOSS_QUESTIONS) {
      coveredSections.add(q.sectionRef);
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanationTh.trim().length).toBeGreaterThan(10);
      for (const termId of q.relatedTermIds) {
        expect(GLOSSARY_MAP[termId]).toBeDefined();
      }
    }

    expect(coveredSections.has('Section 3.1')).toBe(true);
    expect(coveredSections.has('Section 3.2')).toBe(true);
  });

  it('has valid Module 4 stages and boss questions covering Sections 4.1 to 4.6', () => {
    expect(COURSE_ROADMAP[3].status).toBe('available');
    expect(MODULE_4_STAGES).toHaveLength(COURSE_ROADMAP[3].stageCount);
    expect(MODULE_4_BOSS_QUESTIONS.length).toBeGreaterThanOrEqual(12);

    const coveredSections = new Set<string>();
    for (const q of MODULE_4_BOSS_QUESTIONS) {
      coveredSections.add(q.sectionRef);
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanationTh.trim().length).toBeGreaterThan(10);
      for (const termId of q.relatedTermIds) {
        expect(GLOSSARY_MAP[termId]).toBeDefined();
      }
    }

    expect(coveredSections.has('Section 4.1')).toBe(true);
    expect(coveredSections.has('Section 4.2')).toBe(true);
    expect(coveredSections.has('Section 4.3')).toBe(true);
    expect(coveredSections.has('Section 4.4')).toBe(true);
    expect(coveredSections.has('Section 4.5')).toBe(true);
    expect(coveredSections.has('Section 4.6')).toBe(true);
  });

  it('has valid Module 5 stages and boss questions covering Sections 5.1 to 5.6', () => {
    expect(COURSE_ROADMAP[4].status).toBe('available');
    expect(MODULE_5_STAGES).toHaveLength(COURSE_ROADMAP[4].stageCount);
    expect(MODULE_5_BOSS_QUESTIONS.length).toBeGreaterThanOrEqual(12);

    const coveredSections = new Set<string>();
    for (const q of MODULE_5_BOSS_QUESTIONS) {
      coveredSections.add(q.sectionRef);
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanationTh.trim().length).toBeGreaterThan(10);
      for (const termId of q.relatedTermIds) {
        expect(GLOSSARY_MAP[termId]).toBeDefined();
      }
    }

    expect(coveredSections.has('Section 5.1')).toBe(true);
    expect(coveredSections.has('Section 5.2')).toBe(true);
    expect(coveredSections.has('Section 5.3')).toBe(true);
    expect(coveredSections.has('Section 5.4')).toBe(true);
    expect(coveredSections.has('Section 5.5')).toBe(true);
    expect(coveredSections.has('Section 5.6')).toBe(true);
  });

  it('has unique stage IDs and boss question IDs across all 5 modules', () => {
    const allStageIds = [
      ...MODULE_1_STAGES,
      ...MODULE_2_STAGES,
      ...MODULE_3_STAGES,
      ...MODULE_4_STAGES,
      ...MODULE_5_STAGES,
    ].map((s) => s.id);

    const allQuestionIds = [
      ...MODULE_1_BOSS_QUESTIONS,
      ...MODULE_2_BOSS_QUESTIONS,
      ...MODULE_3_BOSS_QUESTIONS,
      ...MODULE_4_BOSS_QUESTIONS,
      ...MODULE_5_BOSS_QUESTIONS,
    ].map((q) => q.id);

    expect(new Set(allStageIds).size).toBe(allStageIds.length);
    expect(new Set(allQuestionIds).size).toBe(allQuestionIds.length);
  });

  it('follows the m{N}- stage ID prefix convention for all 5 modules', () => {
    const moduleStagesByNumber = [
      { num: 1, stages: MODULE_1_STAGES },
      { num: 2, stages: MODULE_2_STAGES },
      { num: 3, stages: MODULE_3_STAGES },
      { num: 4, stages: MODULE_4_STAGES },
      { num: 5, stages: MODULE_5_STAGES },
    ];

    for (const { num, stages } of moduleStagesByNumber) {
      for (const stage of stages) {
        expect(stage.id.startsWith(`m${num}-`)).toBe(true);
      }
    }
  });
});

describe('Boss scoring & shuffle utilities', () => {
  it('calculates combo bonus XP correctly', () => {
    expect(calculateQuestionXp(false, 0)).toBe(0);
    expect(calculateQuestionXp(true, 1)).toBe(25);
    expect(calculateQuestionXp(true, 3)).toBe(45);
  });

  it('evaluates pass threshold requiring hearts left and >= 60% score', () => {
    expect(isBossPassed(5, 8, 1)).toBe(true);
    expect(isBossPassed(4, 8, 2)).toBe(false);
    expect(isBossPassed(6, 8, 0)).toBe(false);
  });

  it('keeps the better boss score record', () => {
    const prev = { score: 6, total: 8, maxCombo: 3, heartsLeft: 2, passed: true };
    const lower = { score: 5, total: 8, maxCombo: 4, heartsLeft: 1, passed: true };
    const moreHearts = { score: 6, total: 8, maxCombo: 2, heartsLeft: 3, passed: true };
    const higherCombo = { score: 6, total: 8, maxCombo: 5, heartsLeft: 2, passed: true };
    const higherScore = { score: 8, total: 8, maxCombo: 8, heartsLeft: 3, passed: true };

    expect(pickBetterBossRecord(prev, lower)).toEqual(prev);
    expect(pickBetterBossRecord(prev, moreHearts)).toEqual(moreHearts);
    expect(pickBetterBossRecord(prev, higherCombo)).toEqual(higherCombo);
    expect(pickBetterBossRecord(prev, higherScore)).toEqual(higherScore);
  });

  it('always prefers a passed boss record over a failed one even with higher combo or score', () => {
    const passedLow = { score: 5, total: 8, maxCombo: 2, heartsLeft: 1, passed: true };
    const failedHighCombo = { score: 6, total: 8, maxCombo: 6, heartsLeft: 0, passed: false };

    expect(pickBetterBossRecord(passedLow, failedHighCombo)).toEqual(passedLow);
    expect(pickBetterBossRecord(failedHighCombo, passedLow)).toEqual(passedLow);
  });

  it('shuffles boss questions and options while preserving exact correct answers', () => {
    let seed = 42;
    const deterministicRng = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const originalById = Object.fromEntries(
      MODULE_1_BOSS_QUESTIONS.map((q) => [q.id, q.options[q.correctIndex]])
    );

    const shuffled = shuffleBossQuestions(MODULE_1_BOSS_QUESTIONS, deterministicRng);
    expect(shuffled).toHaveLength(MODULE_1_BOSS_QUESTIONS.length);

    for (const q of shuffled) {
      expect(q.options[q.correctIndex]).toBe(originalById[q.id]);
    }

    // Confirm order actually changed
    const originalIds = MODULE_1_BOSS_QUESTIONS.map((q) => q.id).join(',');
    const shuffledIds = shuffled.map((q) => q.id).join(',');
    expect(shuffledIds).not.toBe(originalIds);
  });

  it('defines valid difficulty configs for easy, normal, and hard', () => {
    expect(DIFFICULTY_CONFIG.easy).toMatchObject({
      hearts: 5,
      timeLimitSec: null,
      xpMultiplier: 1,
      labelTh: 'ง่าย',
    });
    expect(DIFFICULTY_CONFIG.normal).toMatchObject({
      hearts: 3,
      timeLimitSec: 30,
      xpMultiplier: 1.25,
      labelTh: 'ปกติ',
    });
    expect(DIFFICULTY_CONFIG.hard).toMatchObject({
      hearts: 2,
      timeLimitSec: 18,
      xpMultiplier: 1.5,
      labelTh: 'โหด',
    });
  });

  it('selects exact requested boss question count with stratified section coverage and intact answers', () => {
    let seed = 1337;
    const deterministicRng = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const originalById = Object.fromEntries(
      MODULE_1_BOSS_QUESTIONS.map((q) => [q.id, q.options[q.correctIndex]])
    );
    const allModule1Sections = new Set(MODULE_1_BOSS_QUESTIONS.map((q) => q.sectionRef));

    const picked5 = selectBossQuestions(MODULE_1_BOSS_QUESTIONS, 5, deterministicRng);
    expect(picked5).toHaveLength(5);
    expect(new Set(picked5.map((q) => q.id)).size).toBe(5);
    expect(new Set(picked5.map((q) => q.sectionRef)).size).toBe(allModule1Sections.size);
    for (const q of picked5) {
      expect(q.options[q.correctIndex]).toBe(originalById[q.id]);
    }

    const picked8 = selectBossQuestions(MODULE_2_BOSS_QUESTIONS, 8, deterministicRng);
    const allModule2Sections = new Set(MODULE_2_BOSS_QUESTIONS.map((q) => q.sectionRef));
    const originalM2ById = Object.fromEntries(
      MODULE_2_BOSS_QUESTIONS.map((q) => [q.id, q.options[q.correctIndex]])
    );
    expect(picked8).toHaveLength(8);
    expect(new Set(picked8.map((q) => q.id)).size).toBe(8);
    expect(new Set(picked8.map((q) => q.sectionRef)).size).toBe(allModule2Sections.size);
    for (const q of picked8) {
      expect(q.options[q.correctIndex]).toBe(originalM2ById[q.id]);
    }

    // Requesting more than pool size clamps cleanly to pool length
    const pickedAll = selectBossQuestions(MODULE_1_BOSS_QUESTIONS, 99, deterministicRng);
    expect(pickedAll).toHaveLength(MODULE_1_BOSS_QUESTIONS.length);
  });

  it('computes RPG Lv.1-30 curve, 6 Rank Tiers, Level/Rank-Up bonuses, and fair XP/Coin rewards accurately', () => {
    expect(CLOUD_RANKS).toHaveLength(6);

    const lv1 = getCloudRank(0);
    expect(lv1.level).toBe(1);
    expect(lv1.current.titleEn).toBe('Cloud Novice');
    expect(lv1.next?.titleEn).toBe('Cloud Explorer');
    expect(lv1.levelsToNextRank).toBe(4);
    expect(lv1.progressPercent).toBe(0);
    expect(lv1.xpToNext).toBe(80);

    const lv2 = getCloudRank(80);
    expect(lv2.level).toBe(2);
    expect(lv2.current.titleEn).toBe('Cloud Novice');

    const lv5 = getCloudRank(getXpThresholdForLevel(5));
    expect(lv5.level).toBe(5);
    expect(lv5.current.titleEn).toBe('Cloud Explorer');
    expect(lv5.current.minLevel).toBe(5);
    expect(lv5.current.maxLevel).toBe(9);

    const lvMax = getCloudRank(getXpThresholdForLevel(MAX_LEVEL) + 500);
    expect(lvMax.level).toBe(MAX_LEVEL);
    expect(lvMax.isMaxLevel).toBe(true);
    expect(lvMax.current.titleEn).toBe('AWS Hero');
    expect(lvMax.next).toBeNull();
    expect(lvMax.progressPercent).toBe(100);
    expect(lvMax.xpToNext).toBe(0);

    // Level-Up & Rank-Up coin bonuses
    const singleLevelUp = calculateLevelUpRewards(40, 100); // Lv.1 -> Lv.2
    expect(singleLevelUp.levelsGained).toBe(1);
    expect(singleLevelUp.ranksGained).toBe(0);
    expect(singleLevelUp.didRankUp).toBe(false);
    expect(singleLevelUp.bonusCoins).toBe(LEVEL_UP_COIN_BONUS);

    const rankUp = calculateLevelUpRewards(300, 400); // Lv.4 -> Lv.5 (Cloud Novice -> Cloud Explorer)
    expect(rankUp.levelsGained).toBe(1);
    expect(rankUp.ranksGained).toBe(1);
    expect(rankUp.didRankUp).toBe(true);
    expect(rankUp.bonusCoins).toBe(LEVEL_UP_COIN_BONUS + RANK_UP_COIN_BONUS);

    // Anti-farming Boss XP delta
    expect(calculateBossXpDelta(undefined, 320)).toBe(320);
    expect(calculateBossXpDelta(320, 280)).toBe(0);
    expect(calculateBossXpDelta(320, 410)).toBe(90);

    // Boss Coin payouts
    expect(calculateBossCoins(true, false)).toBe(BOSS_FIRST_CLEAR_COINS);
    expect(calculateBossCoins(true, true)).toBe(BOSS_REPLAY_PASS_COINS);
    expect(calculateBossCoins(false, false)).toBe(BOSS_ATTEMPT_COINS);
  });

  it('merges Guest and Cloud UserProgress without losing stages, scores, XP, or Coins', () => {
    const local = {
      schemaVersion: 2,
      updatedAt: '2026-12-08T10:00:00.000Z',
      completedStages: ['m1-stage-1', 'm1-stage-2'],
      completedModules: ['module-01'],
      xp: 420,
      coins: 120,
      bestBossScores: {
        'module-01': { score: 7, total: 8, maxCombo: 4, heartsLeft: 2, passed: true },
      },
      bestBossXp: { 'module-01': 320 },
      savedGlossaryIds: ['iaas'],
    };

    const remote = {
      schemaVersion: 2,
      updatedAt: '2026-12-08T09:00:00.000Z',
      completedStages: ['m1-stage-1', 'm2-stage-1'],
      completedModules: ['module-02'],
      xp: 350,
      coins: 150,
      bestBossScores: {
        'module-01': { score: 6, total: 8, maxCombo: 3, heartsLeft: 1, passed: true },
        'module-02': { score: 8, total: 8, maxCombo: 8, heartsLeft: 3, passed: true },
      },
      bestBossXp: { 'module-01': 290, 'module-02': 400 },
      savedGlossaryIds: ['tco'],
    };

    const merged = mergeUserProgress(local, remote);
    expect(merged.completedStages).toEqual(
      expect.arrayContaining(['m1-stage-1', 'm1-stage-2', 'm2-stage-1'])
    );
    expect(merged.completedStages).toHaveLength(3);
    expect(merged.completedModules).toEqual(expect.arrayContaining(['module-01', 'module-02']));
    expect(merged.xp).toBe(420);
    expect(merged.coins).toBe(150);
    expect(merged.bestBossScores['module-01'].score).toBe(7);
    expect(merged.bestBossScores['module-02'].score).toBe(8);
    expect(merged.bestBossXp['module-01']).toBe(320);
    expect(merged.bestBossXp['module-02']).toBe(400);
    expect(merged.savedGlossaryIds).toEqual(expect.arrayContaining(['iaas', 'tco']));
  });
});

const ALL_TSX_SOURCES = import.meta.glob<string>('../**/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const ALL_APP_SOURCES = import.meta.glob<string>(
  ['../**/*.ts', '../**/*.tsx', '!../tests/**'],
  {
    query: '?raw',
    import: 'default',
    eager: true,
  }
);

describe('DESIGN_RULES.md automated typography & UI guardrails', () => {
  const tsxEntries = Object.entries(ALL_TSX_SOURCES);

  it('has 0 occurrences of forbidden text-pretty or text-balance utilities across src/**/*.tsx', () => {
    expect(tsxEntries.length).toBeGreaterThan(20);
    const violations: string[] = [];
    for (const [file, content] of tsxEntries) {
      if (/\btext-(pretty|balance)\b/.test(content)) {
        violations.push(file);
      }
    }
    expect(violations).toEqual([]);
  });

  it('uses high-contrast dark text (not text-white) on bg-amber-500 buttons and pills', () => {
    const violations: string[] = [];
    for (const [file, content] of tsxEntries) {
      const lines = content.split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (line.includes('bg-amber-500') && /\btext-white\b/.test(line)) {
          violations.push(`${file}:${idx + 1}`);
        }
        if (
          file.includes('LessonRunner.tsx') &&
          line.includes('from-amber-500') &&
          /\btext-white\b/.test(line)
        ) {
          violations.push(`${file}:${idx + 1}`);
        }
      });
    }
    expect(violations).toEqual([]);
  });

  it('keeps all Boss Questions within Rule 1 single-line copy budgets (scenario <= 85, question <= 55, explanation <= 85)', () => {
    const allBossQuestions = [
      ...MODULE_1_BOSS_QUESTIONS,
      ...MODULE_2_BOSS_QUESTIONS,
      ...MODULE_3_BOSS_QUESTIONS,
      ...MODULE_4_BOSS_QUESTIONS,
      ...MODULE_5_BOSS_QUESTIONS,
    ];

    const violations: string[] = [];
    for (const q of allBossQuestions) {
      if (q.scenarioTh.length > 85) {
        violations.push(`${q.id} scenarioTh too long (${q.scenarioTh.length} > 85)`);
      }
      if (q.questionTh.length > 55) {
        violations.push(`${q.id} questionTh too long (${q.questionTh.length} > 55)`);
      }
      if (q.explanationTh.length > 85) {
        violations.push(`${q.id} explanationTh too long (${q.explanationTh.length} > 85)`);
      }
    }
    expect(violations).toEqual([]);
  });

  it('uses ServiceChipList arrays instead of middot-separated strings for service/example lists in modules', () => {
    const moduleEntries = tsxEntries.filter(([file]) => file.includes('/modules/'));
    expect(moduleEntries.length).toBeGreaterThan(15);
    const violations: string[] = [];
    for (const [file, content] of moduleEntries) {
      if (/\b(examples|services|channel):\s*'[^']*·[^']*'/.test(content)) {
        violations.push(file);
      }
    }
    expect(violations).toEqual([]);
  });

  it('avoids clunky Thai technical & RPG transliterations across src/ (excluding pronunciationTh)', () => {
    const translitPattern =
      /เน็ตเวิร์ก|เซิร์ฟเวอร์|ไฟร์วอลล์|แพตช์|แพ็กเก็ต|พอร์ต|พอร์ทัล|ฮาร์ดแวร์|ซอฟต์แวร์|สคริปต์|แฮกเกอร์|ซัพพอร์ต|เลเวล|โปรไฟล์|ซิงก์|ช้อยส์|ล็อกอิน|ฟีเจอร์|โปรเจกต์|สตาร์ทอัพ|เบราว์เซอร์|รีเฟรช|ดิสก์/;
    const violations: string[] = [];

    for (const [file, content] of Object.entries(ALL_APP_SOURCES)) {
      const lines = content.split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (line.includes('pronunciationTh:')) return;
        if (translitPattern.test(line)) {
          violations.push(`${file}:${idx + 1}: ${line.trim()}`);
        }
      });
    }
    expect(violations).toEqual([]);
  });

  it('keeps all Glossary explanationTh and analogyTh entries to <= 2 lines and <= 55 chars per line', () => {
    const violations: string[] = [];
    for (const entry of GLOSSARY_ENTRIES) {
      for (const field of ['explanationTh', 'analogyTh'] as const) {
        const lines = entry[field].split('\n');
        if (lines.length > 2) {
          violations.push(`${entry.id}.${field} has ${lines.length} lines (> 2)`);
        }
        lines.forEach((line, idx) => {
          if (line.length > 55) {
            violations.push(`${entry.id}.${field}[${idx + 1}] too long (${line.length} > 55)`);
          }
        });
      }
    }
    expect(violations).toEqual([]);
  });
});
