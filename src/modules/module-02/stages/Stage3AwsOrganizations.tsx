import { useState } from 'react';
import { CheckCircle2, Receipt, Shield, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

export function Stage3AwsOrganizations({ onComplete }: StageProps) {
  const [scpEnabled, setScpEnabled] = useState(true);
  const [consolidated, setConsolidated] = useState(true);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 1) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        เมื่อองค์กรมีหลายบัญชี AWS เราใช้ <GlossaryTerm id="aws-organizations">AWS Organizations</GlossaryTerm>{' '}
        จัดกลุ่มบัญชีเป็น OUs
        <br className="hidden sm:inline" /> เพื่อรวมบิลด้วย{' '}
        <GlossaryTerm id="consolidated-billing">Consolidated Billing</GlossaryTerm> และตั้งกฎคุมสิทธิ์ด้วย{' '}
        <GlossaryTerm id="scp">SCP</GlossaryTerm>
      </p>

      {/* Interactive Org Tree Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setScpEnabled((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
              scpEnabled
                ? 'border-amber-500 bg-amber-500 text-slate-950'
                : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Shield className="h-4 w-4" />
            {scpEnabled ? 'เปิด SCP: บล็อกเครื่องราคาแพงใน Dev OU' : 'ปิด SCP ใน Dev OU'}
          </button>

          <button
            type="button"
            onClick={() => setConsolidated((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
              consolidated
                ? 'border-emerald-500 bg-emerald-500 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Receipt className="h-4 w-4" />
            {consolidated ? 'Consolidated Billing: บิลเดียว + ส่วนลดรวม' : 'แยกจ่ายทีละบัญชี'}
          </button>
        </div>

        {/* Clean Geometric Org Tree SVG */}
        <svg viewBox="0 0 640 215" className="h-auto w-full" role="img" aria-label="แผนผังโครงสร้าง AWS Organizations">
          {/* Connectors */}
          <path d="M 320 52 V 78 H 170 V 96 M 320 78 H 470 V 96" fill="none" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2.5" />
          <path d="M 170 136 V 154 H 95 V 168 M 170 154 H 245 V 168" fill="none" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
          <path d="M 470 136 V 154 H 395 V 168 M 470 154 H 545 V 168" fill="none" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />

          {/* Root / Management Account */}
          <rect x="210" y="10" width="220" height="42" rx="12" className="fill-slate-900 stroke-amber-400 dark:fill-slate-800" strokeWidth="2" />
          <text x="320" y="29" textAnchor="middle" className="fill-white text-[11px] font-extrabold">
            Management Account
          </text>
          <text x="320" y="43" textAnchor="middle" className="fill-amber-300 text-[9.5px] font-bold">
            {consolidated ? 'รวม 1 บิลเดียว · ได้ Volume Discount' : 'แยกออก 4 บิล · ไม่ได้ส่วนลดรวม'}
          </text>

          {/* Dev OU */}
          <rect
            x="92"
            y="96"
            width="156"
            height="40"
            rx="12"
            className={
              scpEnabled
                ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-500/20'
                : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'
            }
            strokeWidth="2"
          />
          <text x="170" y="114" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Dev OU
          </text>
          <text x="170" y="128" textAnchor="middle" className="fill-amber-700 text-[9px] font-bold dark:fill-amber-300">
            {scpEnabled ? '🛡️ SCP: ห้ามเปิด GPU แพง' : 'ไม่มี SCP ควบคุม'}
          </text>

          {/* Prod OU */}
          <rect x="392" y="96" width="156" height="40" rx="12" className="fill-sky-100 stroke-sky-500 dark:fill-sky-500/20" strokeWidth="2" />
          <text x="470" y="114" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Production OU
          </text>
          <text x="470" y="128" textAnchor="middle" className="fill-sky-700 text-[9px] font-bold dark:fill-sky-300">
            สิทธิ์เต็มสำหรับระบบจริง
          </text>

          {/* Member Accounts */}
          {[
            { x: 35, label: 'Dev Web', restricted: scpEnabled },
            { x: 185, label: 'Dev Mobile', restricted: scpEnabled },
            { x: 335, label: 'Prod App', restricted: false },
            { x: 485, label: 'Prod Data', restricted: false },
          ].map((acc) => (
            <g key={acc.label}>
              <rect
                x={acc.x}
                y="168"
                width="120"
                height="38"
                rx="10"
                className={
                  acc.restricted
                    ? 'fill-amber-50 stroke-amber-400 dark:fill-amber-500/10'
                    : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'
                }
                strokeWidth="1.8"
              />
              <text x={acc.x + 60} y="185" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold dark:fill-slate-100">
                {acc.label}
              </text>
              <text x={acc.x + 60} y="198" textAnchor="middle" className="fill-slate-500 text-[8.5px] dark:fill-slate-400">
                {acc.restricted ? 'ถูกคุมด้วย SCP' : 'ใช้งานปกติ'}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-left text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
          นอกจากรวมบิลเป็นใบเดียว Consolidated Billing มีข้อดีสำคัญอะไรอีก?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            'ยกเว้นค่า Data Transfer ขาออกให้ทุกบัญชี',
            'รวมยอดใช้ทุกบัญชีเพื่อรับ Volume Discount',
          ].map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleQuiz(idx)}
              className={`rounded-xl border-2 p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                quizChoice === idx
                  ? idx === 1
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-100'
                    : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-500/20 dark:text-rose-100'
                  : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {quizChoice !== null && (
          <div className="mt-3 text-xs font-bold leading-relaxed">
            {quizChoice === 1 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                แม่นมาก! รวมยอดใช้งานหลายบัญชีเข้าด้วยกัน ช่วยให้แตะขั้นบันไดส่วนลด Volume Discount ได้เร็วขึ้น
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                ยังไม่ใช่ครับ Consolidated Billing ไม่ได้ยกเว้นค่า Data Transfer แต่ช่วยรวมยอดเพื่อรับส่วนลดปริมาณ
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
