import { useState } from 'react';
import { CheckCircle2, Cloud, Info, ShieldCheck, User } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type Owner = 'aws' | 'customer';

const SORT_TASKS: { id: string; text: string; owner: Owner }[] = [
  { id: 'sr1', text: 'ความปลอดภัยทางกายภาพของห้อง Data Center และสายไฟ', owner: 'aws' },
  { id: 'sr2', text: 'การเข้ารหัสข้อมูลลูกค้า และการตั้งค่าสิทธิ์ IAM Users', owner: 'customer' },
  { id: 'sr3', text: 'การอัปเดต Patch ให้ Guest OS บนเครื่อง Amazon EC2', owner: 'customer' },
  { id: 'sr4', text: 'การดูแลเครื่อง Server จริง, Storage Hardware และ Hypervisor', owner: 'aws' },
];

export function Stage1SharedResponsibility({ onComplete }: StageProps) {
  const [answers, setAnswers] = useState<Record<string, Owner>>({});

  const allCorrect = SORT_TASKS.every((t) => answers[t.id] === t.owner);

  const handlePick = (id: string, owner: Owner) => {
    const next = { ...answers, [id]: owner };
    setAnswers(next);
    if (SORT_TASKS.every((t) => next[t.id] === t.owner)) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        หัวใจข้อสอบ Security คือ <GlossaryTerm id="shared-responsibility">Shared Responsibility Model</GlossaryTerm>{' '}
        <br className="hidden sm:inline" />
        <strong>AWS ดูแล Security OF the Cloud</strong> ส่วน{' '}
        <strong>ลูกค้าดูแล Security IN the Cloud</strong>
      </p>

      {/* Clean Visual Split Stack */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border-2 border-sky-400/70 bg-sky-50/60 p-5 dark:border-sky-500/40 dark:bg-sky-500/10">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
            <User className="h-4 w-4" />
            Customer · Security IN the Cloud
          </div>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <li className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900">Customer Data & Encryption</li>
            <li className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900">IAM Users, Roles & Policies</li>
            <li className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900">Guest OS Patching บน EC2 & Firewall</li>
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-amber-400/70 bg-amber-50/60 p-5 dark:border-amber-500/40 dark:bg-amber-500/10">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            <Cloud className="h-4 w-4" />
            AWS · Security OF the Cloud
          </div>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <li className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900">Regions, AZs & Edge Locations</li>
            <li className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900">Physical Security ของ Data Center</li>
            <li className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900">Hardware, Network & Hypervisor</li>
          </ul>
        </div>
      </div>

      {/* Managed / Abstracted Services Callout */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-3.5 text-xs leading-relaxed text-indigo-950 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-100">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-300" />
        <p>
          <strong>Managed / Abstracted Services</strong> (เช่น S3, RDS, DynamoDB):{' '}
          AWS ดูแล Patch OS และโครงสร้างพื้นฐานให้ทั้งหมด{' '}
          <br className="hidden sm:inline" />
          คุณจึงโฟกัสแค่ข้อมูล การเข้ารหัส และสิทธิ์การเข้าถึง (IAM &amp; Bucket Policies)
        </p>
      </div>

      {/* 4-Item Responsibility Sorter */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
          <ShieldCheck className="h-4 w-4" />
          มินิเกมแบ่งหน้าที่ · ใครเป็นคนดูแล? ตอบถูกครบ 4 ข้อ
        </div>
        <div className="mt-3 space-y-2.5">
          {SORT_TASKS.map((task, idx) => {
            const chosen = answers[task.id];
            const isRight = chosen === task.owner;
            return (
              <div
                key={task.id}
                className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-900"
              >
                <span className="text-left text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-200">
                  {idx + 1}. {task.text}
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  {(
                    [
                      { k: 'aws', label: 'AWS' },
                      { k: 'customer', label: 'Customer' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.k}
                      type="button"
                      onClick={() => handlePick(task.id, btn.k)}
                      className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                        chosen === btn.k
                          ? isRight
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-amber-100 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        {allCorrect && (
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            เป๊ะมาก! คุณแยก Security OF the Cloud กับ IN the Cloud ได้แม่นยำแล้ว
          </div>
        )}
      </div>
    </div>
  );
}
