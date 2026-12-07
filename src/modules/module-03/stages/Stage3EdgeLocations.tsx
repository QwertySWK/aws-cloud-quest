import { useState } from 'react';
import { CheckCircle2, Gauge, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

const EDGE_QUIZ_OPTIONS = [
  {
    label: 'Amazon Route 53',
    feedback: 'Route 53 คือบริการ DNS สำหรับแปลงชื่อโดเมนครับ ส่วนบริการ CDN ที่แคชวิดีโอและรูปภาพคือ Amazon CloudFront',
  },
  {
    label: 'Amazon CloudFront',
    feedback: 'เป๊ะเลย! Amazon CloudFront คือบริการ CDN ที่กระจายและแคชไฟล์ผ่าน Edge Locations ทั่วโลก',
  },
  {
    label: 'Amazon VPC',
    feedback: 'Amazon VPC ใช้สร้างเครือข่ายส่วนตัวภายใน Region ครับ ส่วนบริการ CDN ที่แคชไฟล์ผ่าน Edge Locations คือ Amazon CloudFront',
  },
  {
    label: 'AWS Direct Connect',
    feedback: 'Direct Connect คือสายเชื่อมต่อส่วนตัวจาก On-Premises เข้า AWS ครับ ส่วนบริการ CDN ที่แคชไฟล์คือ Amazon CloudFront',
  },
];

export function Stage3EdgeLocations({ onComplete }: StageProps) {
  const [useEdge, setUseEdge] = useState(true);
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
        นอกจาก Regions และ AZs แล้ว AWS ยังมี <GlossaryTerm id="edge-location">Edge Locations</GlossaryTerm>{' '}
        กระจายตามเมืองใหญ่ทั่วโลก{' '}
        <br className="hidden sm:inline" />
        สำหรับ <GlossaryTerm id="amazon-cloudfront">Amazon CloudFront</GlossaryTerm>{' '}
        และ <GlossaryTerm id="amazon-route53">Amazon Route 53</GlossaryTerm> เพื่อลด Latency ให้ต่ำที่สุด
      </p>

      {/* Interactive Edge vs Origin Latency Race */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setUseEdge(false)}
              className={`rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                !useEdge
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              วิ่งตรงไป Origin ไกลๆ
            </button>
            <button
              type="button"
              onClick={() => setUseEdge(true)}
              className={`rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                useEdge
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              ดึงผ่าน CloudFront Edge
            </button>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold ${
              useEdge
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
            }`}
          >
            <Gauge className="h-4 w-4" />
            Latency: {useEdge ? '18 ms · ไวมาก!' : '240 ms · ช้ากว่า ~13 เท่า'}
          </span>
        </div>

        {/* Clean SVG Distance Comparison */}
        <svg viewBox="0 0 640 135" className="h-auto w-full" role="img" aria-label="เปรียบเทียบระยะทางดึงไฟล์ผ่าน Edge Location กับวิ่งตรงไป Origin">
          {/* User in Bangkok */}
          <rect x="20" y="38" width="120" height="58" rx="14" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70" strokeWidth="2.2" />
          <text x="80" y="64" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            ผู้ใช้ในกรุงเทพฯ
          </text>
          <text x="80" y="80" textAnchor="middle" className="fill-sky-700 text-[9.5px] font-bold dark:fill-sky-300">
            กดเปิดดูวิดีโอ
          </text>

          {/* Path to Edge */}
          <line
            x1="140"
            y1="67"
            x2="250"
            y2="67"
            strokeWidth={useEdge ? 4 : 1.5}
            strokeDasharray={useEdge ? undefined : '4 4'}
            className={useEdge ? 'stroke-emerald-500' : 'stroke-slate-300 dark:stroke-slate-700'}
          />

          {/* Bangkok Edge Location */}
          <rect
            x="250"
            y="34"
            width="148"
            height="66"
            rx="14"
            className={
              useEdge
                ? 'fill-emerald-100 stroke-emerald-500 dark:fill-emerald-500/20'
                : 'fill-slate-100 stroke-slate-300 opacity-45 dark:fill-slate-800 dark:stroke-slate-700'
            }
            strokeWidth="2.2"
          />
          <text x="324" y="60" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Edge Location
          </text>
          <text x="324" y="76" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-bold dark:fill-emerald-300">
            CloudFront Cache · 18 ms
          </text>

          {/* Direct Long Path to US Origin */}
          {!useEdge && (
            <path
              d="M 140 50 Q 315 -6 490 50"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="3.5"
              strokeDasharray="7 4"
            />
          )}

          {/* Origin Server in US */}
          <rect
            x="490"
            y="38"
            width="130"
            height="58"
            rx="14"
            className={
              !useEdge
                ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-500/20'
                : 'fill-slate-100 stroke-slate-300 opacity-50 dark:fill-slate-800 dark:stroke-slate-700'
            }
            strokeWidth="2.2"
          />
          <text x="555" y="64" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Origin Server
          </text>
          <text x="555" y="80" textAnchor="middle" className="fill-amber-700 text-[9.5px] font-bold dark:fill-amber-300">
            US-East · 240 ms
          </text>
        </svg>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          บริการใดของ AWS ที่ใช้ Edge Locations แคชวิดีโอและรูปภาพให้ผู้ใช้ทั่วโลกโหลดไวขึ้น?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {EDGE_QUIZ_OPTIONS.map((opt, idx) => (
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
          <div className="mt-3 text-xs font-bold">
            {quizChoice === 1 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {EDGE_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                {EDGE_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
