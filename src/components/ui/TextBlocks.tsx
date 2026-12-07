import type { ReactNode } from 'react';

type LabelTone = 'amber' | 'emerald' | 'sky' | 'rose' | 'slate';

const LABEL_TONE_CLASSES: Record<LabelTone, string> = {
  amber: 'text-amber-700 dark:text-amber-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  sky: 'text-sky-700 dark:text-sky-400',
  rose: 'text-rose-700 dark:text-rose-400',
  slate: 'text-slate-500 dark:text-slate-400',
};

interface LabelBlockProps {
  label: string;
  tone?: LabelTone;
  children: ReactNode;
  className?: string;
}

/**
 * Standardized block with a dedicated top label line and clean left-aligned body copy.
 * Prevents inline labels (e.g. "ตัวอย่าง:", "จุดเด่น:") from squeezing line 1 into awkward wraps.
 */
export function LabelBlock({
  label,
  tone = 'slate',
  children,
  className = '',
}: LabelBlockProps) {
  return (
    <div className={`text-left ${className}`}>
      <div
        className={`mb-1 text-[11px] font-extrabold tracking-wide ${LABEL_TONE_CLASSES[tone]}`}
      >
        {label}
      </div>
      <div className="whitespace-pre-line text-xs leading-relaxed text-slate-700 dark:text-slate-200">
        {children}
      </div>
    </div>
  );
}

type ChipTone = 'slate' | 'amber' | 'sky' | 'emerald';

const CHIP_TONE_CLASSES: Record<ChipTone, string> = {
  slate:
    'border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
  amber:
    'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200',
  sky: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200',
  emerald:
    'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200',
};

interface ServiceChipListProps {
  items: readonly string[];
  tone?: ChipTone;
  className?: string;
}

/**
 * Renders 2+ example services/items as crisp non-wrapping chips in a flex-wrap row.
 * Eliminates dangling middot ("·") separators when cards wrap across lines.
 */
export function ServiceChipList({
  items,
  tone = 'slate',
  className = '',
}: ServiceChipListProps) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => (
        <span
          key={item}
          className={`inline-flex items-center whitespace-nowrap rounded-lg border px-2 py-0.5 text-[11px] font-semibold ${CHIP_TONE_CLASSES[tone]}`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
