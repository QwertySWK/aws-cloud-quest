import { useEffect } from 'react';
import { Bookmark, BookOpen, Lightbulb, X } from 'lucide-react';
import { GLOSSARY_MAP } from '../data/glossary';

interface GlossarySideCardProps {
  termId: string | null;
  savedIds: string[];
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onOpenDrawer: (id: string) => void;
}

export function GlossarySideCard({
  termId,
  savedIds,
  onClose,
  onToggleSave,
  onOpenDrawer,
}: GlossarySideCardProps) {
  useEffect(() => {
    if (!termId) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [termId, onClose]);

  if (!termId) return null;
  const entry = GLOSSARY_MAP[termId];
  if (!entry) return null;

  const isSaved = savedIds.includes(entry.id);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-[1px] 2xl:hidden"
      />
      <aside
        key={entry.id}
        role="dialog"
        aria-label={entry.termEn}
        className="animate-pop-in fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[82vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-b-0 border-slate-200 bg-white/98 p-5 shadow-2xl backdrop-blur-md 2xl:inset-x-auto 2xl:top-24 2xl:right-5 2xl:bottom-auto 2xl:mx-0 2xl:max-h-[calc(100vh-7rem)] 2xl:w-[360px] 2xl:max-w-none 2xl:rounded-2xl 2xl:border-b 2xl:p-4 dark:border-slate-700 dark:bg-slate-900/98"
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-700 2xl:hidden" />
        <div className="flex items-start justify-between gap-2">
        <div>
          <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
            คำศัพท์ · {entry.sectionRef}
          </span>
          <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            {entry.termEn}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {entry.pronunciationTh}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
          aria-label="ปิดคำอธิบายศัพท์"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 whitespace-pre-line rounded-xl bg-amber-50 px-3 py-2 text-xs font-bold leading-relaxed text-amber-950 dark:bg-amber-500/15 dark:text-amber-200">
        {entry.shortTh}
      </div>

      <p className="mt-2.5 whitespace-pre-line text-xs leading-relaxed text-slate-700 dark:text-slate-300">
        {entry.explanationTh}
      </p>

      <div className="mt-3 flex items-start gap-2 rounded-xl bg-sky-50 p-2.5 text-left text-xs leading-relaxed text-sky-900 dark:bg-sky-500/10 dark:text-sky-200">
        <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
        <div>
          <div className="mb-0.5 text-[11px] font-extrabold text-sky-700 dark:text-sky-300">
            เทียบให้เห็นภาพ
          </div>
          <div className="whitespace-pre-line">{entry.analogyTh}</div>
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onToggleSave(entry.id)}
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
            isSaved
              ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
          {isSaved ? 'บันทึกแล้ว' : 'บันทึกศัพท์'}
        </button>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenDrawer(entry.id);
          }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5" />
          ดูสมุดศัพท์ทั้งหมด
        </button>
      </div>
      </aside>
    </>
  );
}
