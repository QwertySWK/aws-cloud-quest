import { useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, Lightbulb, Search, X } from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossary';

interface GlossaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  focusTermId?: string | null;
}

export function GlossaryDrawer({
  isOpen,
  onClose,
  savedIds,
  onToggleSave,
  focusTermId,
}: GlossaryDrawerProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'saved'>('all');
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
    setQuery('');
    setFilter('all');
  }, [focusTermId]);

  useEffect(() => {
    if (!isOpen || !focusTermId) return;
    const el = itemRefs.current[focusTermId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [isOpen, focusTermId, query, filter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (filter === 'saved' && !savedIds.includes(entry.id)) return false;
      if (!q) return true;
      return (
        entry.termEn.toLowerCase().includes(q) ||
        entry.shortTh.toLowerCase().includes(q) ||
        entry.explanationTh.toLowerCase().includes(q)
      );
    });
  }, [query, filter, savedIds]);

  if (!isOpen) return null;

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

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`flex-1 rounded-xl py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              ทั้งหมด · {GLOSSARY_ENTRIES.length}
            </button>
            <button
              type="button"
              onClick={() => setFilter('saved')}
              className={`flex-1 rounded-xl py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                filter === 'saved'
                  ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              ที่บันทึกไว้ · {savedIds.length}
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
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
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                      aria-label={isSaved ? 'ยกเลิกการบันทึก' : 'บันทึกคำศัพท์'}
                    >
                      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <p className="mt-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                    {entry.shortTh}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {entry.explanationTh}
                  </p>
                  <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-sky-50 p-2.5 text-xs text-sky-900 dark:bg-sky-500/10 dark:text-sky-200">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                    <span>{entry.analogyTh}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
