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
import {
  calculateQuestionXp,
  isBossPassed,
  pickBetterBossRecord,
  shuffleBossQuestions,
} from '../utils/scoring';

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
    expect(MODULE_1_BOSS_QUESTIONS.length).toBe(8);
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
    expect(MODULE_2_BOSS_QUESTIONS.length).toBe(8);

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
    expect(MODULE_3_BOSS_QUESTIONS.length).toBe(8);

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
    expect(MODULE_4_BOSS_QUESTIONS.length).toBe(8);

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
    const higherCombo = { score: 6, total: 8, maxCombo: 5, heartsLeft: 2, passed: true };
    const higherScore = { score: 8, total: 8, maxCombo: 8, heartsLeft: 3, passed: true };

    expect(pickBetterBossRecord(prev, lower)).toEqual(prev);
    expect(pickBetterBossRecord(prev, higherCombo)).toEqual(higherCombo);
    expect(pickBetterBossRecord(prev, higherScore)).toEqual(higherScore);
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
});
