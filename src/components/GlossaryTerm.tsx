import { GLOSSARY_MAP } from '../data/glossary';
import { useGlossary } from '../context/GlossaryContext';

interface GlossaryTermProps {
  id: string;
  children?: React.ReactNode;
}

export function GlossaryTerm({ id, children }: GlossaryTermProps) {
  const entry = GLOSSARY_MAP[id];
  const { activeTermId, inspectTerm } = useGlossary();

  if (!entry) {
    return <span className="font-semibold">{children ?? id}</span>;
  }

  const isActive = activeTermId === entry.id;

  return (
    <button
      type="button"
      data-glossary-term="true"
      onClick={() => inspectTerm(isActive ? null : entry.id)}
      className={`inline whitespace-normal sm:whitespace-nowrap rounded-md border-b-2 border-dashed px-1.5 py-0.5 font-semibold transition-colors cursor-pointer ${
        isActive
          ? 'border-amber-600 bg-amber-500 text-slate-950 dark:border-amber-300 dark:bg-amber-500 dark:text-slate-950'
          : 'border-amber-500/80 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-400/70 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25'
      }`}
      title="คลิกดูคำแปลด้านขวา"
    >
      {children ?? entry.termEn}
    </button>
  );
}
