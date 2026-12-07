import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Layers,
  Lightbulb,
  List,
  RotateCcw,
  RotateCw,
  Search,
  Shuffle,
  Trophy,
  X,
} from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossary';

type DrawerMode = 'list' | 'flashcards';

const MODULE_FILTER_OPTIONS = Array.from(
  new Set(GLOSSARY_ENTRIES.map((e) => e.moduleId))
)
  .sort()
  .map((id) => ({
    id,
    label: `M${Number(id.replace('module-', ''))}`,
  }));

function shuffleIds(ids: string[]): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface GlossaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  focusTermId?: string | null;
  onFlipSfx?: () => void;
}

const ENTRY_BY_ID = new Map(GLOSSARY_ENTRIES.map((entry) => [entry.id, entry]));

export function GlossaryDrawer({
  isOpen,
  onClose,
  savedIds,
  onToggleSave,
  focusTermId,
  onFlipSfx,
}: GlossaryDrawerProps) {
  const [mode, setMode] = useState<DrawerMode>('list');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'saved'>('all');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [queueIds, setQueueIds] = useState<string[]>([]);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [sessionTotal, setSessionTotal] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!focusTermId) return;
    setMode('list');
    setQuery('');
    setFilter('all');
    setModuleFilter('all');
  }, [focusTermId]);

  useEffect(() => {
    if (!isOpen || !focusTermId || mode !== 'list') return;
    const el = itemRefs.current[focusTermId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [isOpen, focusTermId, query, filter, mode]);

  const deckIds = useMemo(() => {
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (filter === 'saved' && !savedIds.includes(entry.id)) return false;
      if (moduleFilter !== 'all' && entry.moduleId !== moduleFilter) return false;
      return true;
    }).map((entry) => entry.id);
  }, [filter, moduleFilter, savedIds]);

  const startFlashcardSession = useCallback((ids: string[]) => {
    setQueueIds(ids);
    setMasteredIds([]);
    setSessionTotal(ids.length);
    setIsFlipped(false);
  }, []);

  // Reset session when entering flashcards mode or switching filters
  useEffect(() => {
    if (mode !== 'flashcards') return;
    startFlashcardSession(deckIds);
    // Intentionally depend on mode and filter controls
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, filter, moduleFilter]);

  // If user had 0 saved cards and bookmarks new ones while in saved flashcards mode
  useEffect(() => {
    if (mode === 'flashcards' && filter === 'saved' && sessionTotal === 0 && deckIds.length > 0) {
      startFlashcardSession(deckIds);
    }
  }, [mode, filter, sessionTotal, deckIds, startFlashcardSession]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (filter === 'saved' && !savedIds.includes(entry.id)) return false;
      if (moduleFilter !== 'all' && entry.moduleId !== moduleFilter) return false;
      if (!q) return true;
      return (
        entry.termEn.toLowerCase().includes(q) ||
        entry.shortTh.toLowerCase().includes(q) ||
        entry.explanationTh.toLowerCase().includes(q)
      );
    });
  }, [query, filter, moduleFilter, savedIds]);

  const currentCardId = queueIds[0];
  const currentEntry = currentCardId ? ENTRY_BY_ID.get(currentCardId) : undefined;

  const handleFlipCard = useCallback(() => {
    setIsFlipped((prev) => !prev);
    onFlipSfx?.();
  }, [onFlipSfx]);

  const handleReviewAgain = useCallback(() => {
    if (!currentCardId) return;
    setQueueIds((prev) => {
      if (prev.length <= 1) return prev;
      return [...prev.slice(1), prev[0]];
    });
    setIsFlipped(false);
    onFlipSfx?.();
  }, [currentCardId, onFlipSfx]);

  const handleMarkMastered = useCallback(() => {
    if (!currentCardId) return;
    setMasteredIds((prev) => (prev.includes(currentCardId) ? prev : [...prev, currentCardId]));
    setQueueIds((prev) => prev.slice(1));
    setIsFlipped(false);
    onFlipSfx?.();
  }, [currentCardId, onFlipSfx]);

  const handleShuffleDeck = useCallback(() => {
    startFlashcardSession(shuffleIds(deckIds));
    onFlipSfx?.();
  }, [deckIds, startFlashcardSession, onFlipSfx]);

  // Flashcards keyboard shortcuts: Space to flip, ArrowLeft review again, ArrowRight mastered
  useEffect(() => {
    if (!isOpen || mode !== 'flashcards' || !currentEntry) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === ' ') {
        e.preventDefault();
        handleFlipCard();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleReviewAgain();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleMarkMastered();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, mode, currentEntry, handleFlipCard, handleReviewAgain, handleMarkMastered]);

  if (!isOpen) return null;

  const masteredCount = masteredIds.length;
  const progressPercent =
    sessionTotal > 0 ? Math.min(100, Math.round((masteredCount / sessionTotal) * 100)) : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div>
            <h2
              id="glossary-drawer-title"
              className="text-base font-extrabold text-slate-900 dark:text-white"
            >
              สมุดคำศัพท์ AWS
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              บันทึกคำสำคัญไว้ทบทวนก่อนสอบได้ทุกเมื่อ
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="ปิดสมุดคำศัพท์"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
          {/* 2-mode switcher: รายการศัพท์ vs ฝึก Flashcards */}
          <div
            role="tablist"
            aria-label="โหมดสมุดคำศัพท์"
            className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'list'}
              onClick={() => setMode('list')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                mode === 'list'
                  ? 'bg-amber-500 font-bold text-slate-950 shadow-xs'
                  : 'font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>รายการศัพท์</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'flashcards'}
              onClick={() => setMode('flashcards')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                mode === 'flashcards'
                  ? 'bg-amber-500 font-bold text-slate-950 shadow-xs'
                  : 'font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>ฝึก Flashcards</span>
            </button>
          </div>

          {mode === 'list' && (
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาคำศัพท์ เช่น CapEx, IaaS, Elasticity..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`flex-1 rounded-xl py-1.5 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-amber-500 font-bold text-slate-950'
                  : 'bg-slate-100 font-semibold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              ทั้งหมด · {GLOSSARY_ENTRIES.length}
            </button>
            <button
              type="button"
              onClick={() => setFilter('saved')}
              className={`flex-1 rounded-xl py-1.5 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                filter === 'saved'
                  ? 'bg-amber-500 font-bold text-slate-950'
                  : 'bg-slate-100 font-semibold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              ที่บันทึกไว้ · {savedIds.length}
            </button>
          </div>

          {/* Module filter pills */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="กรองตามโมดูล">
            <button
              type="button"
              onClick={() => setModuleFilter('all')}
              className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                moduleFilter === 'all'
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              ทุกโมดูล
            </button>
            {MODULE_FILTER_OPTIONS.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => setModuleFilter(mod.id)}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                  moduleFilter === mod.id
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {mod.label}
              </button>
            ))}
          </div>
        </div>

        {mode === 'list' ? (
          <div className="flex-1 space-y-3 overflow-y-auto p-5">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm leading-relaxed text-slate-500 dark:border-slate-700 dark:text-slate-400">
                {filter === 'saved'
                  ? 'ยังไม่มีคำศัพท์ที่บันทึกไว้ ลองคลิกคำศัพท์สีส้มในบทเรียนแล้วกดบันทึกดูนะ'
                  : 'ไม่พบคำศัพท์ที่ค้นหา'}
              </div>
            ) : (
              filtered.map((entry) => {
                const isSaved = savedIds.includes(entry.id);
                const isFocused = focusTermId === entry.id;
                return (
                  <div
                    key={entry.id}
                    ref={(node) => {
                      itemRefs.current[entry.id] = node;
                    }}
                    className={`rounded-2xl border p-4 transition-all ${
                      isFocused
                        ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20 dark:bg-amber-500/10'
                        : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {entry.termEn}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {entry.pronunciationTh} · {entry.sectionRef}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSave(entry.id)}
                        className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300'
                        }`}
                        aria-label={isSaved ? 'ยกเลิกการบันทึก' : 'บันทึกคำศัพท์'}
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <p className="mt-2 whitespace-pre-line text-xs font-semibold leading-relaxed text-amber-800 dark:text-amber-300">
                      {entry.shortTh}
                    </p>
                    <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {entry.explanationTh}
                    </p>
                    <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-sky-50 p-2.5 text-left text-xs leading-relaxed text-sky-900 dark:bg-sky-500/10 dark:text-sky-200">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                      <div>
                        <div className="mb-0.5 text-[11px] font-extrabold text-sky-700 dark:text-sky-300">
                          เทียบให้เห็นภาพ
                        </div>
                        <div className="whitespace-pre-line">{entry.analogyTh}</div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto p-5">
            {sessionTotal === 0 ? (
              <div className="my-auto rounded-2xl border border-dashed border-slate-200 p-8 text-center dark:border-slate-700">
                <p className="text-sm font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
                  ยังไม่มีคำศัพท์ที่บันทึกไว้สำหรับฝึก Flashcards
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  ลองกดบันทึกคำศัพท์ที่อยากทบทวน หรือเปลี่ยนไปฝึกจากรายการทั้งหมด
                </p>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="mt-4 inline-flex items-center justify-center rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap cursor-pointer"
                >
                  ฝึกจากศัพท์ทั้งหมด
                </button>
              </div>
            ) : (
              <div className="flex flex-1 flex-col gap-4">
                {/* Session progress */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      จำได้แล้ว {masteredCount} / {sessionTotal} คำ
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 dark:text-slate-400">
                        {queueIds.length > 0 ? `เหลือ ${queueIds.length} คำ` : 'ครบทุกคำแล้ว'}
                      </span>
                      {deckIds.length > 1 && (
                        <button
                          type="button"
                          onClick={handleShuffleDeck}
                          className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
                          title="สุ่มลำดับการ์ดใหม่"
                        >
                          <Shuffle className="h-3 w-3" />
                          <span>สุ่ม</span>
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-amber-500 transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {!currentEntry ? (
                  /* Completion state */
                  <div className="my-auto flex flex-col items-center rounded-2xl border border-amber-200 bg-amber-50/70 p-7 text-center dark:border-amber-500/30 dark:bg-amber-500/10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-slate-950 shadow-xs">
                      <Trophy className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">
                      เยี่ยมมาก! ฝึกครบทุกคำแล้ว
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                      จำได้แล้ว {masteredCount} / {sessionTotal} คำ ในชุดนี้
                    </p>
                    <button
                      type="button"
                      onClick={() => startFlashcardSession(deckIds)}
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>ฝึกอีกรอบ</span>
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Interactive flip card */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={handleFlipCard}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleFlipCard();
                        }
                      }}
                      aria-label={
                        isFlipped
                          ? `ด้านหลังของคำว่า ${currentEntry.termEn} คลิกเพื่อพลิกกลับด้านหน้า`
                          : `ด้านหน้าของคำว่า ${currentEntry.termEn} คลิกเพื่อดูคำแปล`
                      }
                      className={`flex min-h-[290px] flex-1 flex-col justify-between rounded-2xl border p-5 transition-all select-none cursor-pointer ${
                        isFlipped
                          ? 'border-amber-400 bg-amber-50/40 dark:border-amber-500/50 dark:bg-slate-800/80'
                          : 'border-slate-200 bg-white shadow-xs hover:border-amber-400/80 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-amber-500/60'
                      }`}
                    >
                      {!isFlipped ? (
                        <>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 whitespace-nowrap dark:bg-slate-700 dark:text-slate-300">
                              {currentEntry.sectionRef}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap">
                              คำศัพท์
                            </span>
                          </div>

                          <div className="my-auto py-6 text-center">
                            <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                              {currentEntry.termEn}
                            </h3>
                            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                              {currentEntry.pronunciationTh}
                            </p>
                          </div>

                          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                            <RotateCw className="h-3.5 w-3.5" />
                            <span>คลิกเพื่อดูคำแปล</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                                {currentEntry.termEn}
                              </p>
                              <span className="text-[11px] text-slate-400 whitespace-nowrap">
                                {currentEntry.sectionRef}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleSave(currentEntry.id);
                              }}
                              className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                                savedIds.includes(currentEntry.id)
                                  ? 'bg-amber-500 text-slate-950'
                                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300'
                              }`}
                              aria-label={
                                savedIds.includes(currentEntry.id)
                                  ? 'ยกเลิกการบันทึก'
                                  : 'บันทึกคำศัพท์'
                              }
                            >
                              <Bookmark
                                className={`h-4 w-4 ${
                                  savedIds.includes(currentEntry.id) ? 'fill-current' : ''
                                }`}
                              />
                            </button>
                          </div>

                          <div className="my-3 space-y-2.5 text-left">
                            <p className="whitespace-pre-line text-sm font-bold leading-relaxed text-amber-800 dark:text-amber-300">
                              {currentEntry.shortTh}
                            </p>
                            <p className="whitespace-pre-line text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                              {currentEntry.explanationTh}
                            </p>
                            <div className="flex items-start gap-2 rounded-xl bg-sky-50 p-2.5 text-xs leading-relaxed text-sky-900 dark:bg-sky-500/10 dark:text-sky-200">
                              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                              <div>
                                <div className="mb-0.5 text-[11px] font-extrabold text-sky-700 dark:text-sky-300">
                                  เทียบให้เห็นภาพ
                                </div>
                                <div className="whitespace-pre-line">{currentEntry.analogyTh}</div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400">
                            <RotateCw className="h-3 w-3" />
                            <span>คลิกเพื่อพลิกกลับด้านหน้า</span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={handleReviewAgain}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>ทบทวนอีกที</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleMarkMastered}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>จำได้แล้ว</span>
                      </button>
                    </div>
                    <p className="hidden text-center text-[11px] text-slate-400 sm:block">
                      คีย์ลัด: Space พลิกการ์ด · ← ทบทวนอีกที · → จำได้แล้ว
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
