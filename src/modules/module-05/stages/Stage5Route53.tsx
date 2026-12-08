import { useState } from 'react';
import { CheckCircle2, Compass, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';
import { LabelBlock } from '../../../components/ui/TextBlocks';

type RoutingPolicyKey = 'simple' | 'latency' | 'failover' | 'weighted';

const ROUTING_POLICIES: Record<
  RoutingPolicyKey,
  {
    name: string;
    badge: string;
    summaryTh: string;
    whenTh: string;
    leftRouteLabel: string;
    rightRouteLabel: string;
    leftActive: boolean;
    rightActive: boolean;
  }
> = {
  simple: {
    name: 'Simple',
    badge: '1 เป้าหมายตรง',
    summaryTh: 'ส่งผู้ใช้ทั้งหมดตรงไปยัง Server เป้าหมายเดียวแบบเรียบง่าย',
    whenTh: 'เว็บทั่วไปที่มีปลายทางเดียวและไม่ต้องการเงื่อนไขซับซ้อน',
    leftRouteLabel: '100% Traffic',
    rightRouteLabel: 'ไม่ได้ใช้งาน',
    leftActive: true,
    rightActive: false,
  },
  latency: {
    name: 'Latency-based',
    badge: 'เร็วที่สุด',
    summaryTh: 'พาผู้ใช้ไปยัง AWS Region ที่ให้ค่า Latency ต่ำและตอบสนองไวที่สุด',
    whenTh: 'แอปที่มีผู้ใช้ทั่วโลกและต้องการให้โหลดไวที่สุดในแต่ละภูมิภาค',
    leftRouteLabel: 'ไทย → 18 ms (เลือก)',
    rightRouteLabel: 'US → 240 ms',
    leftActive: true,
    rightActive: false,
  },
  failover: {
    name: 'Failover',
    badge: 'สลับสำรองอัตโนมัติ',
    summaryTh: 'ใช้ Health Check คอยตรวจ ถ้าเครื่องหลักล่มจะสลับไปเครื่องสำรองทันที',
    whenTh: 'ระบบ Active-Passive ที่ต้องการ Disaster Recovery อัตโนมัติ',
    leftRouteLabel: 'Primary (ล่ม ✗)',
    rightRouteLabel: 'Secondary (รับงานแทน ✓)',
    leftActive: false,
    rightActive: true,
  },
  weighted: {
    name: 'Weighted',
    badge: 'แบ่งสัดส่วน %',
    summaryTh: 'กระจาย Traffic ตามน้ำหนักที่กำหนด เช่น 90% เวอร์ชันเก่า และ 10% เวอร์ชันใหม่',
    whenTh: 'ทำ A/B Testing หรือค่อยๆ ปล่อย Feature ใหม่ให้ผู้ใช้บางส่วนลองก่อน',
    leftRouteLabel: 'v1 เดิม · 90%',
    rightRouteLabel: 'v2 ใหม่ · 10%',
    leftActive: true,
    rightActive: true,
  },
};

const ROUTE53_QUIZ_OPTIONS = [
  {
    label: 'Simple Routing',
    feedback: 'Simple ส่งตรงไปปลายทางเดียวครับ ถ้าต้องการพาผู้ใช้ไป Region ที่ตอบสนองไวสุดต้องใช้ Latency-based',
  },
  {
    label: 'Latency-based Routing',
    feedback: 'เป๊ะเลย! Latency-based Routing จะพาผู้ใช้ไปยัง Region ที่ให้เวลาหน่วงต่ำที่สุดโดยอัตโนมัติ',
  },
  {
    label: 'Failover Routing',
    feedback: 'Failover ใช้สลับไปเครื่องสำรองเมื่อเครื่องหลักล่มครับ ส่วนเลือกเครื่องที่เร็วสุดคือ Latency-based',
  },
  {
    label: 'Weighted Routing',
    feedback: 'Weighted ใช้แบ่งสัดส่วน % เช่น 90/10 สำหรับ A/B Testing ครับ ส่วนเน้นเร็วสุดคือ Latency-based',
  },
];

export function Stage5Route53({ onComplete }: StageProps) {
  const [policy, setPolicy] = useState<RoutingPolicyKey>('latency');
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const current = ROUTING_POLICIES[policy];

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 1) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <GlossaryTerm id="amazon-route53">Amazon Route 53</GlossaryTerm> คือบริการ DNS ที่แปลงชื่อโดเมนเป็น IP{' '}
        <br className="hidden sm:inline" />
        พร้อม <strong>Health Check</strong> และเลือกเส้นทางให้ผู้ใช้ด้วย Routing Policy แบบต่างๆ
      </p>

      {/* Interactive Routing Policy Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
            <Compass className="h-4 w-4 text-amber-500" />
            ลองสลับ Routing Policy ของ Route 53
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(ROUTING_POLICIES) as RoutingPolicyKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setPolicy(key)}
                className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  policy === key
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {ROUTING_POLICIES[key].name}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Geometric DNS Routing SVG */}
        <svg
          viewBox="0 0 640 155"
          className="h-auto w-full"
          role="img"
          aria-label={`แผนผังการทำงานของ Route 53 แบบ ${current.name}`}
        >
          {/* User */}
          <rect x="16" y="48" width="120" height="58" rx="14" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70" strokeWidth="2.2" />
          <text x="76" y="73" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            ผู้ใช้ (Browser)
          </text>
          <text x="76" y="90" textAnchor="middle" className="fill-sky-700 font-mono text-[9.5px] font-bold dark:fill-sky-300">
            app.example.com
          </text>

          <line x1="136" y1="77" x2="220" y2="77" stroke="#0EA5E9" strokeWidth="3" />

          {/* Route 53 Hub */}
          <rect x="220" y="42" width="144" height="70" rx="14" className="fill-amber-100 stroke-amber-500 dark:fill-amber-500/20" strokeWidth="2.4" />
          <text x="292" y="70" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-extrabold dark:fill-white">
            Amazon Route 53
          </text>
          <text x="292" y="88" textAnchor="middle" className="fill-amber-800 text-[9.5px] font-extrabold dark:fill-amber-300">
            {current.name} · {current.badge}
          </text>

          {/* Upper Branch */}
          <path
            d="M 364 66 Q 410 42 456 42"
            fill="none"
            stroke={current.leftActive ? '#10B981' : '#94A3B8'}
            strokeWidth={current.leftActive ? 3.5 : 1.8}
            strokeDasharray={current.leftActive ? undefined : '5 4'}
          />
          <rect
            x="456"
            y="16"
            width="168"
            height="52"
            rx="12"
            className={
              current.leftActive
                ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-500/20'
                : 'fill-slate-100 stroke-slate-300 opacity-60 dark:fill-slate-800 dark:stroke-slate-700'
            }
            strokeWidth="2.2"
          />
          <text x="540" y="38" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-extrabold dark:fill-white">
            Region A (Singapore)
          </text>
          <text x="540" y="54" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-bold dark:fill-emerald-300">
            {current.leftRouteLabel}
          </text>

          {/* Lower Branch */}
          <path
            d="M 364 88 Q 410 112 456 112"
            fill="none"
            stroke={current.rightActive ? '#10B981' : '#94A3B8'}
            strokeWidth={current.rightActive ? 3.5 : 1.8}
            strokeDasharray={current.rightActive ? undefined : '5 4'}
          />
          <rect
            x="456"
            y="86"
            width="168"
            height="52"
            rx="12"
            className={
              current.rightActive
                ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-500/20'
                : 'fill-slate-100 stroke-slate-300 opacity-60 dark:fill-slate-800 dark:stroke-slate-700'
            }
            strokeWidth="2.2"
          />
          <text x="540" y="108" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-extrabold dark:fill-white">
            Region B (US-East)
          </text>
          <text x="540" y="124" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-bold dark:fill-emerald-300">
            {current.rightRouteLabel}
          </text>
        </svg>

        <div key={policy} className="animate-pop-in mt-3 space-y-2">
          <p className="text-xs font-semibold leading-relaxed text-slate-700 dark:text-slate-200">
            {current.summaryTh}
          </p>
          <LabelBlock
            label="เหมาะกับงาน"
            tone="sky"
            className="rounded-xl bg-slate-50 px-3.5 py-2.5 dark:bg-slate-900"
          >
            {current.whenTh}
          </LabelBlock>
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          ต้องการให้ Route 53 พาผู้ใช้ทั่วโลกไปยัง Region ที่ตอบสนองไวสุด ใช้แบบใด?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {ROUTE53_QUIZ_OPTIONS.map((opt, idx) => (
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
                {ROUTE53_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                {ROUTE53_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
