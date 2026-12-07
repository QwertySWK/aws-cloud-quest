import { useState } from 'react';
import { CheckCircle2, Layers, Shield, ShieldCheck } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type FirewallChoice = 'sg' | 'nacl';

const SORT_TASKS: { id: string; text: string; answer: FirewallChoice }[] = [
  { id: 'fw1', text: 'ทำงานแบบ Stateful ถ้าอนุญาตขาเข้าแล้ว ขากลับผ่านให้อัตโนมัติ', answer: 'sg' },
  { id: 'fw2', text: 'รองรับกฎ Explicit Deny สำหรับบล็อก IP Hacker รายตัวทั้ง Subnet', answer: 'nacl' },
  { id: 'fw3', text: 'ผูกติดระดับ EC2 Instance และประเมินกฎทั้งหมดรวมกัน (Allow เท่านั้น)', answer: 'sg' },
  { id: 'fw4', text: 'ทำงานแบบ Stateless และตรวจกฎเรียงตามเลขลำดับจากน้อยไปมาก', answer: 'nacl' },
];

export function Stage4VpcSecurity({ onComplete }: StageProps) {
  const [inspectMode, setInspectMode] = useState<FirewallChoice>('sg');
  const [answers, setAnswers] = useState<Record<string, FirewallChoice>>({});

  const allCorrect = SORT_TASKS.every((t) => answers[t.id] === t.answer);

  const handlePick = (id: string, choice: FirewallChoice) => {
    const next = { ...answers, [id]: choice };
    setAnswers(next);
    if (SORT_TASKS.every((t) => next[t.id] === t.answer)) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        การป้องกันเครือข่ายใน VPC มี 2 ชั้นคือ{' '}
        <GlossaryTerm id="security-group">Security Group</GlossaryTerm> ระดับเครื่อง (Stateful){' '}
        <br className="hidden sm:inline" />
        และ <GlossaryTerm id="network-acl">Network ACL (NACL)</GlossaryTerm> ระดับ Subnet (Stateless)
      </p>

      {/* Interactive Stateful vs Stateless Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setInspectMode('sg')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                inspectMode === 'sg'
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              Security Group (Stateful)
            </button>
            <button
              type="button"
              onClick={() => setInspectMode('nacl')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                inspectMode === 'nacl'
                  ? 'border-sky-500 bg-sky-500 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Network ACL (Stateless)
            </button>
          </div>
          <span className="whitespace-nowrap rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {inspectMode === 'sg' ? 'ระดับ Instance · Allow เท่านั้น' : 'ระดับ Subnet · Allow & Deny'}
          </span>
        </div>

        {/* Clean 2-Card Comparison Highlight */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div
            className={`rounded-2xl border-2 p-4 transition-all ${
              inspectMode === 'sg'
                ? 'border-amber-400 bg-amber-50/60 dark:border-amber-500/60 dark:bg-amber-500/10'
                : 'border-slate-200 bg-slate-50/50 opacity-75 dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">
                Security Group
              </h3>
              <span className="whitespace-nowrap rounded-md bg-amber-500 px-2 py-0.5 text-[10px] font-black text-slate-950">
                STATEFUL
              </span>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <li>• คุมระดับ <strong>EC2 Instance</strong> (ENIs)</li>
              <li>• ตั้งได้เฉพาะกฎ <strong>Allow</strong> (ห้ามตั้ง Deny)</li>
              <li>• ขาเข้าผ่าน → <strong>ขากลับผ่านให้อัตโนมัติ</strong></li>
              <li>• ประเมินกฎทั้งหมดรวมกันก่อนตัดสินใจ</li>
            </ul>
          </div>

          <div
            className={`rounded-2xl border-2 p-4 transition-all ${
              inspectMode === 'nacl'
                ? 'border-sky-400 bg-sky-50/60 dark:border-sky-500/60 dark:bg-sky-500/10'
                : 'border-slate-200 bg-slate-50/50 opacity-75 dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">
                Network ACL (NACL)
              </h3>
              <span className="whitespace-nowrap rounded-md bg-sky-500 px-2 py-0.5 text-[10px] font-black text-white">
                STATELESS
              </span>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <li>• คุมระดับ <strong>Subnet</strong> ทั้งวง</li>
              <li>• ตั้งได้ทั้ง <strong>Allow และ Deny</strong> (บล็อก IP ได้)</li>
              <li>• ต้องเปิดกฎ <strong>ทั้งขาเข้าและขาออก</strong> แยกกัน</li>
              <li>• ตรวจเรียงตามหมายเลขกฎจากน้อยไปมาก</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 4-Item Sorter Micro-Game */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
          <ShieldCheck className="h-4 w-4" />
          มินิเกมแยก Firewall VPC · คุณสมบัตินี้เป็นของใคร? ตอบถูกครบ 4 ข้อ
        </div>
        <div className="mt-3 space-y-2.5">
          {SORT_TASKS.map((task, idx) => {
            const chosen = answers[task.id];
            const isRight = chosen === task.answer;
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
                      { k: 'sg', label: 'Security Group' },
                      { k: 'nacl', label: 'Network ACL' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.k}
                      type="button"
                      onClick={() => handlePick(task.id, btn.k)}
                      className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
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
            เป๊ะมาก! คุณแยก Security Group (Stateful) กับ Network ACL (Stateless) ได้แม่นแล้ว
          </div>
        )}
      </div>
    </div>
  );
}
