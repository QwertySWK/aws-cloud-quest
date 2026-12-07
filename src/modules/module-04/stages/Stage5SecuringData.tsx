import { useState } from 'react';
import { CheckCircle2, Lock, Unlock, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

const DATA_SECURITY_QUIZ_OPTIONS = [
  {
    label: 'AWS Shield',
    feedback: 'AWS Shield ใช้ป้องกันการโจมตีแบบ DDoS ครับ ส่วนบริการจัดการกุญแจเข้ารหัสคือ AWS KMS',
  },
  {
    label: 'AWS WAF',
    feedback: 'AWS WAF คือ Web Application Firewall สำหรับกรองคำขอเว็บอันตรายครับ ส่วนตัวจัดการกุญแจเข้ารหัสคือ AWS KMS',
  },
  {
    label: 'AWS KMS',
    feedback: 'ถูกต้อง! AWS KMS ใช้สร้างและจัดการกุญแจเข้ารหัสข้อมูล Encryption at Rest ทั่วทั้งบริการ AWS',
  },
  {
    label: 'AWS CloudTrail',
    feedback: 'AWS CloudTrail ใช้บันทึกประวัติการเรียก API (Audit Log) ครับ ส่วนตัวจัดการกุญแจเข้ารหัสคือ AWS KMS',
  },
];

export function Stage5SecuringData({ onComplete }: StageProps) {
  const [inTransit, setInTransit] = useState(false);
  const [atRest, setAtRest] = useState(false);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 2) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        การปกป้องข้อมูลบน AWS ต้องเข้ารหัส 2 จังหวะคือ <strong>Encryption in Transit</strong> ระหว่างส่ง{' '}
        <br className="hidden sm:inline" />
        และ <strong>Encryption at Rest</strong> ตอนเก็บลงดิสก์โดยจัดการกุญแจผ่าน{' '}
        <GlossaryTerm id="aws-kms">AWS KMS</GlossaryTerm>
      </p>

      {/* Interactive Data Encryption Pipeline */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setInTransit((prev) => !prev)}
            className={`inline-flex flex-wrap items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-left text-xs font-extrabold transition-all cursor-pointer ${
              inTransit
                ? 'border-emerald-500 bg-emerald-500 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {inTransit ? <Lock className="h-3.5 w-3.5 shrink-0" /> : <Unlock className="h-3.5 w-3.5 shrink-0" />}
            Encryption in Transit · TLS/HTTPS
          </button>

          <button
            type="button"
            onClick={() => setAtRest((prev) => !prev)}
            className={`inline-flex flex-wrap items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-left text-xs font-extrabold transition-all cursor-pointer ${
              atRest
                ? 'border-amber-500 bg-amber-500 text-slate-950'
                : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {atRest ? <Lock className="h-3.5 w-3.5 shrink-0" /> : <Unlock className="h-3.5 w-3.5 shrink-0" />}
            Encryption at Rest · AWS KMS
          </button>
        </div>

        {/* Clean Geometric Data Flow SVG */}
        <div className="overflow-x-auto">
          <svg viewBox="0 0 640 130" className="h-auto w-full min-w-[520px]" role="img" aria-label="แผนผังการเข้ารหัสข้อมูลระหว่างส่งและตอนจัดเก็บ">
          {/* Client */}
          <rect x="16" y="32" width="128" height="66" rx="14" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70" strokeWidth="2.2" />
          <text x="80" y="60" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Client App
          </text>
          <text x="80" y="78" textAnchor="middle" className="fill-sky-700 font-mono text-[9.5px] font-bold dark:fill-sky-300">
            "secret_data"
          </text>

          {/* Network Pipe */}
          <line
            x1="144"
            y1="65"
            x2="454"
            y2="65"
            strokeWidth="3"
            strokeDasharray={inTransit ? undefined : '6 5'}
            className={inTransit ? 'stroke-emerald-500' : 'stroke-rose-400'}
          />
          <rect
            x="212"
            y="43"
            width="174"
            height="44"
            rx="10"
            className={
              inTransit
                ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/80'
                : 'fill-rose-50 stroke-rose-400 dark:fill-rose-950/70'
            }
            strokeWidth="2"
          />
          <text
            x="299"
            y="62"
            textAnchor="middle"
            className={`font-mono text-[10px] font-extrabold ${
              inTransit ? 'fill-emerald-700 dark:fill-emerald-300' : 'fill-rose-600 dark:fill-rose-300'
            }`}
          >
            {inTransit ? '🔒 9f8a#xQ7k2!' : '⚠️ "secret_data"'}
          </text>
          <text x="299" y="78" textAnchor="middle" className="fill-slate-500 text-[9px] font-bold dark:fill-slate-400">
            {inTransit ? 'TLS/HTTPS เข้ารหัสระหว่างส่ง' : 'ส่งแบบไม่เข้ารหัส เสี่ยงดักฟัง'}
          </text>

          {/* Storage / S3 / RDS */}
          <rect
            x="454"
            y="26"
            width="170"
            height="78"
            rx="14"
            className={
              atRest
                ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-500/20'
                : 'fill-rose-50 stroke-rose-400 dark:fill-rose-950/60'
            }
            strokeWidth="2.2"
          />
          <text x="539" y="52" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Amazon S3 / RDS
          </text>
          <text
            x="539"
            y="71"
            textAnchor="middle"
            className={`font-mono text-[10px] font-extrabold ${
              atRest ? 'fill-amber-800 dark:fill-amber-300' : 'fill-rose-600 dark:fill-rose-300'
            }`}
          >
            {atRest ? '🔑 4c1e@Z9pL0#' : '⚠️ "secret_data"'}
          </text>
          <text x="539" y="88" textAnchor="middle" className="fill-slate-500 text-[9px] font-bold dark:fill-slate-400">
            {atRest ? 'AWS KMS เข้ารหัสตอนเก็บ' : 'เก็บเป็นข้อความธรรมดา'}
          </text>
          </svg>
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          บริการใดของ AWS ที่ใช้สร้างและควบคุมกุญแจเข้ารหัสข้อมูล สำหรับ Encryption at Rest บน S3, EBS และ RDS?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {DATA_SECURITY_QUIZ_OPTIONS.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleQuiz(idx)}
              className={`whitespace-nowrap rounded-xl border-2 p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                quizChoice === idx
                  ? idx === 2
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-100'
                    : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-500/20 dark:text-rose-100'
                  : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {quizChoice !== null && (
          <div className="mt-3 text-xs font-bold leading-relaxed">
            {quizChoice === 2 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {DATA_SECURITY_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                {DATA_SECURITY_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
