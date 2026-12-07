import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import type { BossQuestion } from '../types/course';
import type { SfxKind } from '../utils/sound';
import { shuffleBossQuestions } from '../utils/scoring';
import { GlossaryTerm } from './GlossaryTerm';

interface MistakeReviewModalProps {
  isOpen: boolean;
  missedQuestionIds: string[];
  onClose: () => void;
  onClearMissed: (questionId: string) => void;
  onSfx?: (kind: SfxKind) => void;
}

type ModalPhase = 'loading' | 'error' | 'review' | 'done';

async function loadAllBossQuestions(): Promise<BossQuestion[]> {
  const [m1, m2, m3, m4] = await Promise.all([
    import('../modules/module-01/bossQuestions'),
    import('../modules/module-02/bossQuestions'),
    import('../modules/module-03/bossQuestions'),
    import('../modules/module-04/bossQuestions'),
  ]);
  return [
    ...m1.MODULE_1_BOSS_QUESTIONS,
    ...m2.MODULE_2_BOSS_QUESTIONS,
    ...m3.MODULE_3_BOSS_QUESTIONS,
    ...m4.MODULE_4_BOSS_QUESTIONS,
  ];
}

export function MistakeReviewModal({
  isOpen,
  missedQuestionIds,
  onClose,
  onClearMissed,
  onSfx,
}: MistakeReviewModalProps) {
  const [phase, setPhase] = useState<ModalPhase>('loading');
  const [deck, setDeck] = useState<BossQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [clearedInRound, setClearedInRound] = useState(0);
  const [loadTrigger, setLoadTrigger] = useState(0);

  const bankRef = useRef<BossQuestion[] | null>(null);
  const missedIdsRef = useRef<string[]>(missedQuestionIds);
  missedIdsRef.current = missedQuestionIds;

  const startRoundFromBank = useCallback((bank: BossQuestion[], ids: string[]) => {
    const idSet = new Set(ids);
    const matching = bank.filter((q) => idSet.has(q.id));
    if (matching.length === 0) {
      setDeck([]);
      setIndex(0);
      setSelectedOption(null);
      setClearedInRound(0);
      setPhase('done');
      return;
    }

    setDeck(shuffleBossQuestions(matching));
    setIndex(0);
    setSelectedOption(null);
    setClearedInRound(0);
    setPhase('review');
  }, []);

  // Escape key dismiss
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lazily load all boss questions only when modal opens
  useEffect(() => {
    if (!isOpen) return;

    if (bankRef.current) {
      startRoundFromBank(bankRef.current, missedIdsRef.current);
      return;
    }

    let cancelled = false;
    setPhase('loading');

    loadAllBossQuestions()
      .then((allQuestions) => {
        if (cancelled) return;
        bankRef.current = allQuestions;
        startRoundFromBank(allQuestions, missedIdsRef.current);
      })
      .catch(() => {
        if (cancelled) return;
        setPhase('error');
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, loadTrigger, startRoundFromBank]);

  if (!isOpen) return null;

  const current = deck[index];
  const isAnswered = selectedOption !== null;
  const isCorrect =
    current !== undefined &&
    selectedOption !== null &&
    selectedOption === current.correctIndex;

  const handleSelectOption = (optionIdx: number) => {
    if (isAnswered || !current) return;
    setSelectedOption(optionIdx);

    const correct = optionIdx === current.correctIndex;
    if (correct) {
      onClearMissed(current.id);
      onSfx?.('correct');
      setClearedInRound((prev) => prev + 1);
    } else {
      onSfx?.('damage');
    }
  };

  const handleNext = () => {
    if (index >= deck.length - 1) {
      setPhase('done');
      return;
    }
    setSelectedOption(null);
    setIndex((prev) => prev + 1);
  };

  const handleRetryRemaining = () => {
    if (!bankRef.current) {
      setLoadTrigger((prev) => prev + 1);
      return;
    }
    startRoundFromBank(bankRef.current, missedQuestionIds);
  };

  const allCleared = missedQuestionIds.length === 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mistake-review-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="animate-pop-in flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400">
              <RotateCcw className="h-4 w-4" />
            </div>
            <div>
              <h2
                id="mistake-review-title"
                className="text-base font-extrabold text-slate-900 dark:text-white"
              >
                แก้มือข้อที่พลาด
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {phase === 'review' && current
                  ? `ข้อ ${index + 1}/${deck.length} · ${current.sectionRef}`
                  : `เหลือข้อที่ต้องทบทวน ${missedQuestionIds.length} ข้อ`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างแก้มือข้อที่พลาด"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {phase === 'loading' && (
            <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
              <Loader2 className="h-7 w-7 animate-spin text-amber-500" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                กำลังเตรียมโจทย์ที่เคยพลาด...
              </p>
            </div>
          )}

          {phase === 'error' && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center dark:border-rose-500/30 dark:bg-rose-500/10">
              <p className="text-sm font-bold text-rose-700 dark:text-rose-300">
                ไม่สามารถโหลดคลังโจทย์ได้ กรุณาลองใหม่อีกครั้ง
              </p>
              <div className="mt-4 flex justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setLoadTrigger((prev) => prev + 1)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
                >
                  ลองใหม่
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          )}

          {phase === 'review' && current && (
            <div key={`${current.id}-${index}`} className="animate-pop-in text-left">
              <div className="rounded-2xl bg-slate-50 px-4 py-3.5 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  สถานการณ์จำลอง
                </span>
                <p className="whitespace-pre-line leading-relaxed">{current.scenarioTh}</p>
              </div>

              <h3 className="mt-4 text-base font-extrabold leading-relaxed text-slate-900 sm:text-[17px] dark:text-white">
                {current.questionTh}
              </h3>

              <div className="mt-4 grid gap-2.5">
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
                      onClick={() => handleSelectOption(idx)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-all ${styleClass} ${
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
                        ? 'ยอดเยี่ยม! ล้างข้อที่พลาดนี้ออกจากคลังแล้ว'
                        : 'ยังไม่ถูกนะ เก็บข้อนี้ไว้ทบทวนอีกรอบได้เลย'}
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

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
                    >
                      {index >= deck.length - 1 ? 'ดูสรุปผล' : 'ข้อถัดไป'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {phase === 'done' && (
            <div className="animate-pop-in py-6 text-center">
              <div
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
                  allCleared
                    ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400'
                    : 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400'
                }`}
              >
                {allCleared ? (
                  <Award className="h-7 w-7" />
                ) : (
                  <Sparkles className="h-7 w-7" />
                )}
              </div>

              <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
                {allCleared ? 'แก้มือครบทุกข้อแล้ว!' : 'ทบทวนจบรอบนี้แล้ว'}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {allCleared
                  ? 'ไม่มีข้อที่ค้างอยู่ในคลังแล้ว พร้อมลุยด่านบอสต่อไปอย่างมั่นใจ'
                  : `รอบนี้ล้างได้ ${clearedInRound} ข้อ ยังเหลืออีก ${missedQuestionIds.length} ข้อให้แก้มือต่อ`}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                {!allCleared && (
                  <button
                    type="button"
                    onClick={handleRetryRemaining}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    ลุยต่อข้อที่เหลือ ({missedQuestionIds.length})
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm cursor-pointer ${
                    allCleared
                      ? 'bg-amber-500 font-extrabold text-slate-950 hover:bg-amber-400'
                      : 'border border-slate-200 bg-white font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  กลับหน้าแผนที่
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
