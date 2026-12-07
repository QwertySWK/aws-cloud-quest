import { useState } from 'react';
import { CheckCircle2, Gauge, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';
import { ServiceChipList } from '../../../components/ui/TextBlocks';

type CacheState = 'miss' | 'hit';

const CF_QUIZ_OPTIONS = [
  {
    label: 'Origin Server (S3)',
    feedback: 'ไฟล์ต้นฉบับเก็บที่ Origin ก็จริง แต่เมื่อแคชแล้วผู้ใช้คนถัดไปจะรับไฟล์จาก Edge Location ทันทีครับ',
  },
  {
    label: 'Edge Location ที่ใกล้ผู้ใช้ที่สุด',
    feedback: 'ถูกต้อง! เมื่อเกิด Cache Hit ผู้ใช้จะดึงไฟล์จาก Edge Location ใกล้ตัวทันที พร้อมลุย Lab 2 ด่านถัดไปครับ',
  },
  {
    label: 'NAT Gateway',
    feedback: 'NAT Gateway ใช้พา Private Subnet ออกเน็ตครับ ไม่เกี่ยวข้องกับการแคชไฟล์ของ CloudFront',
  },
  {
    label: 'VPC Route Table',
    feedback: 'Route Table คุมเส้นทางภายใน VPC ครับ ส่วน CloudFront แคชไฟล์ไว้ที่ Edge Locations ทั่วโลก',
  },
];

export function Stage6CloudFront({ onComplete }: StageProps) {
  const [cacheState, setCacheState] = useState<CacheState>('hit');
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
        <GlossaryTerm id="amazon-cloudfront">Amazon CloudFront</GlossaryTerm> คือบริการ CDN ที่แคชไฟล์จาก{' '}
        <strong>Origin</strong> (เช่น S3, ALB) ไว้ตาม{' '}
        <GlossaryTerm id="edge-location">Edge Locations</GlossaryTerm> ทั่วโลกตามอายุ{' '}
        <strong>TTL</strong>
      </p>

      {/* Interactive Cache Miss vs Cache Hit Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setCacheState('miss')}
              className={`whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                cacheState === 'miss'
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              1. Cache Miss (เปิดครั้งแรก)
            </button>
            <button
              type="button"
              onClick={() => setCacheState('hit')}
              className={`whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                cacheState === 'hit'
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              2. Cache Hit (คนถัดไปเปิด)
            </button>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold ${
              cacheState === 'hit'
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
            }`}
          >
            <Gauge className="h-4 w-4" />
            {cacheState === 'hit' ? 'Cache Hit · 15 ms (ไม่ต้องวิ่งถึง Origin)' : 'Cache Miss · 190 ms (ดึงจาก Origin มาเก็บ)'}
          </span>
        </div>

        {/* Clean SVG Cache Lifecycle */}
        <svg
          viewBox="0 0 640 132"
          className="h-auto w-full"
          role="img"
          aria-label="แผนผังการทำงานของ CloudFront Cache Miss และ Cache Hit"
        >
          {/* User */}
          <rect x="18" y="34" width="128" height="64" rx="14" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70" strokeWidth="2.2" />
          <text x="82" y="61" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            ผู้ใช้ในไทย
          </text>
          <text x="82" y="78" textAnchor="middle" className="fill-sky-700 text-[9.5px] font-bold dark:fill-sky-300">
            GET /video.mp4
          </text>

          {/* User <-> Edge */}
          <line x1="146" y1="66" x2="244" y2="66" stroke={cacheState === 'hit' ? '#10B981' : '#F59E0B'} strokeWidth="3.5" />

          {/* Edge Location */}
          <rect
            x="244"
            y="26"
            width="160"
            height="80"
            rx="14"
            className={
              cacheState === 'hit'
                ? 'fill-emerald-100 stroke-emerald-500 dark:fill-emerald-500/20'
                : 'fill-amber-50 stroke-amber-500 dark:fill-amber-500/15'
            }
            strokeWidth="2.4"
          />
          <text x="324" y="54" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Edge Location (BKK)
          </text>
          <text
            x="324"
            y="72"
            textAnchor="middle"
            className={`text-[9.5px] font-extrabold ${
              cacheState === 'hit' ? 'fill-emerald-700 dark:fill-emerald-300' : 'fill-amber-800 dark:fill-amber-300'
            }`}
          >
            {cacheState === 'hit' ? 'มีไฟล์ใน Cache · ส่งกลับทันที!' : 'ยังไม่มีไฟล์ → วิ่งไปดึง Origin'}
          </text>
          <text x="324" y="88" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-bold dark:fill-slate-400">
            TTL: 24 hours
          </text>

          {/* Edge <-> Origin */}
          <line
            x1="404"
            y1="66"
            x2="486"
            y2="66"
            stroke={cacheState === 'miss' ? '#F59E0B' : '#CBD5E1'}
            strokeWidth={cacheState === 'miss' ? 3.5 : 1.8}
            strokeDasharray={cacheState === 'miss' ? '6 3' : '4 4'}
          />

          {/* Origin (S3) */}
          <rect
            x="486"
            y="34"
            width="136"
            height="64"
            rx="14"
            className={
              cacheState === 'miss'
                ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-500/20'
                : 'fill-slate-100 stroke-slate-300 opacity-55 dark:fill-slate-800 dark:stroke-slate-700'
            }
            strokeWidth="2.2"
          />
          <text x="554" y="61" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Origin (Amazon S3)
          </text>
          <text x="554" y="78" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-bold dark:fill-slate-400">
            เก็บไฟล์ต้นฉบับ
          </text>
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs dark:bg-slate-900">
          <span className="font-bold text-slate-700 dark:text-slate-300">
            ทำงานคู่กับเกราะป้องกันและ Origin ยอดนิยม:
          </span>
          <ServiceChipList items={['Amazon S3', 'ALB / EC2', 'AWS Shield', 'AWS WAF']} tone="amber" />
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          เมื่อ CloudFront แคชไฟล์ไว้แล้ว ผู้ใช้คนถัดไปจะรับไฟล์จากที่ใด?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {CF_QUIZ_OPTIONS.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleQuiz(idx)}
              className={`whitespace-nowrap rounded-xl border-2 p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                quizChoice === idx
                  ? idx === 1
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
            {quizChoice === 1 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {CF_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                {CF_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
