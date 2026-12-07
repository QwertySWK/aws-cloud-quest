import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Heart,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Swords,
  XCircle,
} from 'lucide-react';
import type { BossQuestion, BossScoreRecord } from '../types/course';
import { GlossaryTerm } from './GlossaryTerm';
import {
  BOSS_CLEAR_BONUS_XP,
  calculateQuestionXp,
  isBossPassed,
  MAX_HEARTS,
  shuffleBossQuestions,
} from '../utils/scoring';

interface BossMinigameProps {
  moduleTitle: string;
  questions: BossQuestion[];
  onFinish: (record: BossScoreRecord, earnedXp: number) => void;
  onBackToRoadmap: () => void;
  onBackToLessons: () => void;
}

export function BossMinigame({
  moduleTitle,
  questions,
  onFinish,
  onBackToRoadmap,
  onBackToLessons,
}: BossMinigameProps) {
  const [deck, setDeck] = useState<BossQuestion[]>(() => shuffleBossQuestions(questions));
  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [wrongSections, setWrongSections] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const current = deck[index];

  const handleSelect = (optionIdx: number) => {
    if (selectedOption !== null || finished) return;
    setSelectedOption(optionIdx);

    const isCorrect = optionIdx === current.correctIndex;
    if (isCorrect) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setMaxCombo((prev) => Math.max(prev, nextCombo));
      setScore((prev) => prev + 1);
      setEarnedXp((prev) => prev + calculateQuestionXp(true, nextCombo));
    } else {
      setCombo(0);
      setHearts((prev) => Math.max(0, prev - 1));
      setWrongSections((prev) =>
        prev.includes(current.sectionRef) ? prev : [...prev, current.sectionRef]
      );
    }
  };

  const handleNext = () => {
    const outOfHearts = hearts <= 0;
    const isLast = index >= deck.length - 1;

    if (outOfHearts || isLast) {
      const passed = isBossPassed(score, deck.length, hearts);
      const totalXp = earnedXp + (passed ? BOSS_CLEAR_BONUS_XP : 0);
      setEarnedXp(totalXp);
      setFinished(true);
      onFinish(
        {
          score,
          total: deck.length,
          maxCombo,
          heartsLeft: hearts,
          passed,
        },
        totalXp
      );
      return;
    }

    setSelectedOption(null);
    setIndex((prev) => prev + 1);
  };

  const handleReplay = () => {
    setDeck(shuffleBossQuestions(questions));
    setIndex(0);
    setHearts(MAX_HEARTS);
    setCombo(0);
    setMaxCombo(0);
    setScore(0);
    setEarnedXp(0);
    setSelectedOption(null);
    setWrongSections([]);
    setFinished(false);
  };

  if (finished) {
    const passed = isBossPassed(score, deck.length, hearts);
    const accuracy = Math.round((score / deck.length) * 100);

    return (
      <div className="animate-pop-in mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-lg sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
            passed
              ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400'
              : 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400'
          }`}
        >
          {passed ? <Award className="h-9 w-9" /> : <ShieldAlert className="h-9 w-9" />}
        </div>

        <h2 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
          {passed ? 'ปราบบอสสำเร็จ!' : 'หัวใจหมดก่อน ลองแก้มืออีกรอบนะ'}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          {passed
            ? `คุณเข้าใจคอนเซปต์หลักของ ${moduleTitle} พร้อมลุยข้อสอบแล้ว`
            : 'การตอบผิดแล้วอ่านเฉลยจะช่วยให้จำแม่นขึ้นมาก ลองสุ่มโจทย์เล่นใหม่ได้เลย'}
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">
            <div className="text-xs text-slate-500 dark:text-slate-400">คะแนน</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {score}/{deck.length}
            </div>
            <div className="text-[11px] font-semibold text-slate-500">{accuracy}%</div>
          </div>
          <div className="rounded-2xl bg-amber-50 p-3 dark:bg-amber-500/10">
            <div className="text-xs text-amber-700 dark:text-amber-300">XP ที่ได้รับ</div>
            <div className="mt-1 text-xl font-extrabold text-amber-600 dark:text-amber-400">
              +{earnedXp}
            </div>
            <div className="text-[11px] font-semibold text-amber-700/80 dark:text-amber-300/80">
              Combo {maxCombo}x
            </div>
          </div>
          <div className="rounded-2xl bg-rose-50 p-3 dark:bg-rose-500/10">
            <div className="text-xs text-rose-700 dark:text-rose-300">หัวใจคงเหลือ</div>
            <div className="mt-1 flex justify-center gap-1 pt-1">
              {Array.from({ length: MAX_HEARTS }).map((_, i) => (
                <Heart
                  key={i}
                  className={`h-5 w-5 ${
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
                  className="rounded-lg bg-white px-2.5 py-1 font-semibold text-amber-800 shadow-2xs dark:bg-slate-900 dark:text-amber-300"
                >
                  {sec}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            สุ่มโจทย์เล่นใหม่
          </button>
          <button
            type="button"
            onClick={onBackToLessons}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            ทบทวนบทเรียน
          </button>
          <button
            type="button"
            onClick={onBackToRoadmap}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 cursor-pointer"
          >
            กลับแผนที่ 10 โมดูล
          </button>
        </div>
      </div>
    );
  }

  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === current.correctIndex;

  return (
    <div className="mx-auto max-w-4xl">
      {/* HUD Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
            <Swords className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
              Boss Challenge · Cloud Architect Rescue
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              ข้อ {index + 1}/{deck.length} · {current.sectionRef}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1" aria-label={`หัวใจเหลือ ${hearts} ดวง`}>
            {Array.from({ length: MAX_HEARTS }).map((_, i) => (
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

          <div className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-bold text-amber-600 dark:text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />+{earnedXp} XP
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div
        key={`${current.id}-${index}`}
        className={`animate-pop-in rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900 ${
          isAnswered && !isCorrect ? 'animate-shake' : ''
        }`}
      >
        <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            สถานการณ์จำลอง
          </span>
          {current.scenarioTh}
        </div>

        <h3 className="mt-4 text-base font-extrabold leading-snug text-slate-900 sm:text-lg dark:text-white">
          {current.questionTh}
        </h3>

        <div className="mt-5 grid gap-3">
          {current.options.map((opt, idx) => {
            const isThisSelected = selectedOption === idx;
            const isThisCorrect = idx === current.correctIndex;

            let styleClass =
              'border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-amber-500/60';

            if (isAnswered) {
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
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-all ${styleClass} ${
                  !isAnswered ? 'cursor-pointer' : 'cursor-default'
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
            className={`animate-pop-in mt-5 rounded-2xl border p-4 text-sm ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100'
                : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100'
            }`}
          >
            <div className="font-extrabold">
              {isCorrect ? 'ถูกต้อง! เยี่ยมมาก' : 'ยังไม่ถูก เสียหัวใจ 1 ดวง'}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed sm:text-sm">{current.explanationTh}</p>

            {current.relatedTermIds.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold opacity-80">คำศัพท์ที่เกี่ยวข้อง:</span>
                {current.relatedTermIds.map((termId) => (
                  <GlossaryTerm key={termId} id={termId} />
                ))}
              </div>
            )}

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 cursor-pointer"
              >
                {hearts <= 0 || index >= deck.length - 1 ? 'ดูสรุปคะแนน' : 'ข้อถัดไป'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
