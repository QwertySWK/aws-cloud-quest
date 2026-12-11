import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';
import {
  GripHorizontal,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';

type PlaybackSpeed = 0.5 | 1 | 1.5 | 2;
const SPEED_OPTIONS: PlaybackSpeed[] = [0.5, 1, 1.5, 2];
const BASE_STEP_MS = 3400;

interface TourStep {
  kind: 'intro' | 'action' | 'focus' | 'quiz';
  label: string;
  element: HTMLElement;
}

const QUIZ_KEYWORDS = [
  'เช็กความเข้าใจ',
  'มินิเกม',
  'ติ๊กเช็กลิสต์',
  'Account Security Score',
];

function cleanLabel(raw: string | null | undefined, fallback: string): string {
  const cleaned = (raw ?? '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return fallback;
  return cleaned.length > 26 ? `${cleaned.slice(0, 25)}…` : cleaned;
}

function discoverTourSteps(container: HTMLElement): TourStep[] {
  const steps: TourStep[] = [];
  const stageRoot = (container.firstElementChild as HTMLElement | null) ?? container;
  const directBlocks = Array.from(stageRoot.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement
  );

  // 1. Identify intro paragraph
  const introEl =
    directBlocks.find((el) => el.tagName === 'P') ?? container.querySelector('p');
  if (introEl instanceof HTMLElement) {
    steps.push({ kind: 'intro', label: 'ภาพรวมบทเรียน', element: introEl });
  }

  // 2. Identify quiz / micro-game section (NEVER auto-click anything inside!)
  let quizContainer: HTMLElement | null = null;
  for (let i = directBlocks.length - 1; i >= 0; i--) {
    const txt = directBlocks[i].textContent ?? '';
    if (QUIZ_KEYWORDS.some((kw) => txt.includes(kw))) {
      quizContainer = directBlocks[i];
      break;
    }
  }

  // 3. Collect exploration buttons outside the quiz container in natural reading order
  const allButtons = Array.from(
    container.querySelectorAll<HTMLButtonElement>(
      'button:not([disabled]):not([data-glossary-term="true"])'
    )
  ).filter((btn) => {
    if (quizContainer && quizContainer.contains(btn)) return false;
    if (btn.offsetParent === null) return false;
    const text = (btn.textContent ?? '').trim();
    if (!text) return false;
    return true;
  });

  const maxExploreSteps = 8;
  allButtons.slice(0, maxExploreSteps).forEach((btn, idx) => {
    steps.push({
      kind: 'action',
      label: cleanLabel(btn.textContent, `หัวข้อที่ ${idx + 1}`),
      element: btn,
    });
  });

  // If no clickable exploration buttons exist, focus on main middle visual blocks
  if (allButtons.length === 0) {
    directBlocks.forEach((block, idx) => {
      if (block === introEl || block === quizContainer) return;
      steps.push({
        kind: 'focus',
        label: `ส่วนเนื้อหา ${idx}`,
        element: block,
      });
    });
  }

  // 4. Append final auto-pause quiz step so user answers themselves
  if (quizContainer) {
    steps.push({
      kind: 'quiz',
      label: 'ช่วงคำถาม · ตอบด้วยตัวเอง',
      element: quizContainer,
    });
  }

  return steps;
}

const SPOTLIGHT_CLASSES = [
  'ring-2',
  'ring-amber-400',
  'ring-offset-2',
  'dark:ring-offset-slate-900',
];

interface LessonAutoPlayerProps {
  containerRef: RefObject<HTMLDivElement | null>;
  stageId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function LessonAutoPlayer({
  containerRef,
  stageId,
  isOpen,
  onClose,
}: LessonAutoPlayerProps) {
  const [steps, setSteps] = useState<TourStep[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [stepProgress, setStepProgress] = useState(0); // 0..1 within active step
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [pausedAtQuiz, setPausedAtQuiz] = useState(false);

  // Floating position: null = docked cleanly at bottom-left (outside main next button)
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const highlightedElRef = useRef<HTMLElement | null>(null);

  const clearSpotlight = useCallback(() => {
    if (highlightedElRef.current) {
      highlightedElRef.current.classList.remove(...SPOTLIGHT_CLASSES);
      highlightedElRef.current = null;
    }
  }, []);

  const activateStep = useCallback(
    (stepList: TourStep[], idx: number, shouldPauseIfQuiz = true) => {
      const step = stepList[idx];
      if (!step) return;

      clearSpotlight();
      step.element.classList.add(...SPOTLIGHT_CLASSES);
      highlightedElRef.current = step.element;

      step.element.scrollIntoView({ behavior: 'smooth', block: 'center' });

      if (step.kind === 'action') {
        step.element.click();
        setPausedAtQuiz(false);
      } else if (step.kind === 'quiz') {
        setPausedAtQuiz(true);
        if (shouldPauseIfQuiz) {
          setIsPlaying(false);
        }
      } else {
        setPausedAtQuiz(false);
      }
    },
    [clearSpotlight]
  );

  // Discover timeline steps when opened or when stage changes
  useEffect(() => {
    if (!isOpen || !containerRef.current) {
      clearSpotlight();
      return;
    }

    const discovered = discoverTourSteps(containerRef.current);
    setSteps(discovered);
    setCurrentIdx(0);
    setStepProgress(0);
    setPausedAtQuiz(false);
    setIsPlaying(true);

    if (discovered.length > 0) {
      const timer = window.setTimeout(() => {
        activateStep(discovered, 0, true);
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, stageId, containerRef, activateStep, clearSpotlight]);

  // Cleanup spotlight on unmount
  useEffect(() => {
    return () => clearSpotlight();
  }, [clearSpotlight]);

  // Keep dragged panel within viewport on window resize
  useEffect(() => {
    if (!dragPos) return;
    const handleResize = () => {
      const el = panelRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setDragPos((prev) => {
        if (!prev) return null;
        return {
          x: Math.max(8, Math.min(window.innerWidth - rect.width - 8, prev.x)),
          y: Math.max(8, Math.min(window.innerHeight - rect.height - 8, prev.y)),
        };
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [dragPos]);

  // Smooth playback timer
  useEffect(() => {
    if (!isOpen || !isPlaying || steps.length === 0) return;
    const activeStep = steps[currentIdx];
    if (!activeStep || activeStep.kind === 'quiz') {
      setIsPlaying(false);
      return;
    }

    const stepDurationMs = BASE_STEP_MS / speed;
    const tickMs = 60;
    const increment = tickMs / stepDurationMs;

    const intervalId = window.setInterval(() => {
      setStepProgress((prev) => {
        const next = prev + increment;
        if (next >= 1) {
          const nextIdx = currentIdx + 1;
          if (nextIdx < steps.length) {
            setCurrentIdx(nextIdx);
            activateStep(steps, nextIdx, true);
            return 0;
          }
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(intervalId);
  }, [isOpen, isPlaying, steps, currentIdx, speed, activateStep]);

  const handleDragStart = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragOffsetRef.current = {
      dx: e.clientX - rect.left,
      dy: e.clientY - rect.top,
    };
    setDragPos({ x: rect.left, y: rect.top });
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nextX = Math.max(
      8,
      Math.min(window.innerWidth - rect.width - 8, e.clientX - dragOffsetRef.current.dx)
    );
    const nextY = Math.max(
      8,
      Math.min(window.innerHeight - rect.height - 8, e.clientY - dragOffsetRef.current.dy)
    );
    setDragPos({ x: nextX, y: nextY });
  };

  const handleDragEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  if (!isOpen || steps.length === 0) return null;

  const activeStep = steps[currentIdx];
  const totalSegments = Math.max(1, steps.length - 1);
  const overallPercent =
    steps.length === 1
      ? 100
      : Math.min(
          100,
          Math.max(
            0,
            Math.round(
              ((currentIdx + (currentIdx < steps.length - 1 ? stepProgress : 0)) /
                totalSegments) *
                100
            )
          )
        );

  const handleScrub = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, nextIdx));
    setCurrentIdx(clamped);
    setStepProgress(0);
    activateStep(steps, clamped, true);
  };

  const handleTogglePlay = () => {
    if (pausedAtQuiz || currentIdx >= steps.length - 1) {
      setCurrentIdx(0);
      setStepProgress(0);
      setPausedAtQuiz(false);
      setIsPlaying(true);
      activateStep(steps, 0, true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setStepProgress(0);
    setPausedAtQuiz(false);
    setIsPlaying(true);
    activateStep(steps, 0, true);
  };

  const handleClose = () => {
    setIsPlaying(false);
    clearSpotlight();
    onClose();
  };

  return (
    <div
      ref={panelRef}
      style={
        dragPos
          ? { left: `${dragPos.x}px`, top: `${dragPos.y}px` }
          : undefined
      }
      className={`animate-pop-in fixed z-40 w-[320px] max-w-[calc(100vw-1.5rem)] ${
        dragPos ? '' : 'bottom-4 left-4'
      }`}
      role="region"
      aria-label="แถบควบคุม Auto-Play บทเรียน"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-2xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95">
        {/* Draggable Top Bar */}
        <div
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
          onDoubleClick={() => setDragPos(null)}
          title="ลากเพื่อย้ายตำแหน่ง (ดับเบิลคลิกเพื่อกลับมุมล่างซ้าย)"
          className={`flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-3 py-1.5 select-none touch-none dark:border-slate-800 dark:bg-slate-950/70 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-600 dark:text-slate-300">
            <GripHorizontal className="h-3.5 w-3.5 text-slate-400" />
            <span>Auto-Play</span>
            <span className="font-mono font-bold text-slate-400 dark:text-slate-500">
              {currentIdx + 1}/{steps.length}
            </span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="ปิด Auto-Play"
            title="ปิด Auto-Play"
            className="flex h-6 w-6 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="p-3">
          {/* Auto-Pause Notice when reaching Quiz */}
          {pausedAtQuiz && (
            <div className="mb-2 flex items-center gap-1.5 rounded-xl bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">
              <HelpCircle className="h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span>ถึงช่วงคำถามแล้ว — ลองตอบด้วยตัวเองเลย!</span>
            </div>
          )}

          {/* Active Step Label + Scrub Timeline Bar */}
          <div className="mb-2.5">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-800 dark:text-slate-200">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span className="truncate">{activeStep?.label}</span>
            </div>

            <div className="relative flex items-center">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all duration-100"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={Math.max(0, steps.length - 1)}
                step={1}
                value={currentIdx}
                onChange={(e) => handleScrub(Number(e.target.value))}
                aria-label="เลื่อนตำแหน่งจุดนำเสนอบทเรียน"
                className="absolute inset-0 h-5 w-full cursor-pointer opacity-0"
              />
            </div>

            {/* Clickable Chapter Dots */}
            <div className="mt-1.5 flex items-center justify-between gap-1">
              {steps.map((s, idx) => (
                <button
                  key={`${s.label}-${idx}`}
                  type="button"
                  onClick={() => handleScrub(idx)}
                  title={`${idx + 1}. ${s.label}`}
                  aria-label={`ข้ามไปขั้นที่ ${idx + 1}: ${s.label}`}
                  className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                    idx === currentIdx
                      ? 'bg-amber-500'
                      : idx < currentIdx
                        ? 'bg-amber-300 dark:bg-amber-500/50'
                        : 'bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Bottom Controls Row: Play/Pause, Restart, Speed */}
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-xl bg-amber-500 px-3 py-1.5 text-[11px] font-extrabold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current" />
                )}
                {isPlaying ? 'หยุด' : pausedAtQuiz ? 'เล่นใหม่' : 'เล่นต่อ'}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                aria-label="เริ่มเล่นใหม่"
                title="เริ่มเล่นใหม่"
                className="flex h-7 w-7 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              className="flex items-center gap-0.5 rounded-xl bg-slate-100 p-0.5 dark:bg-slate-800"
              role="group"
              aria-label="ความเร็วการเล่น"
            >
              {SPEED_OPTIONS.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpeed(sp)}
                  className={`whitespace-nowrap rounded-lg px-1.5 py-1 font-mono text-[10px] font-extrabold transition-colors cursor-pointer ${
                    speed === sp
                      ? 'bg-amber-500 text-slate-950 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {sp}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
