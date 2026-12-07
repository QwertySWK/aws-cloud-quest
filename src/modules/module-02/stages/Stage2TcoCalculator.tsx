import { useState } from 'react';
import { CheckCircle2, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

interface HiddenCostItem {
  id: string;
  label: string;
  cost3Yr: number;
  color: string;
}

const ONPREM_COSTS: HiddenCostItem[] = [
  { id: 'hardware', label: 'Server & Storage Hardware', cost3Yr: 45, color: '#334155' },
  { id: 'power', label: 'ค่าไฟ & แอร์ 24 ชม.', cost3Yr: 22, color: '#0EA5E9' },
  { id: 'space', label: 'ค่าเช่าพื้นที่ Datacenter', cost3Yr: 18, color: '#6366F1' },
  { id: 'labor', label: 'ค่าจ้างทีมดูแลเครื่อง', cost3Yr: 35, color: '#F43F5E' },
];

export function Stage2TcoCalculator({ onComplete }: StageProps) {
  const [included, setIncluded] = useState<string[]>(['hardware', 'power', 'space', 'labor']);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const toggleCost = (id: string) => {
    if (id === 'hardware') return; // base cost always included
    setIncluded((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const onPremTotal = ONPREM_COSTS.filter((c) => included.includes(c.id)).reduce(
    (sum, c) => sum + c.cost3Yr,
    0
  );
  const awsTotal = 58; // 3-year AWS OpEx estimate (in $k)
  const maxBar = 130;
  const savingsPercent = Math.max(0, Math.round(((onPremTotal - awsTotal) / onPremTotal) * 100));

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 0) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <GlossaryTerm id="tco">Total Cost of Ownership</GlossaryTerm> คือการเทียบต้นทุนจริงตลอดอายุการใช้งาน
        ลองติ๊กเปิด-ปิด <strong>ต้นทุนแฝง</strong> ของการตั้ง Server เองเพื่อดูว่าทำไม On-Premises มักแพงกว่าที่เห็นแค่ราคาเครื่อง
      </p>

      {/* Interactive TCO Stacked Comparison */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            3-Year TCO Simulator
          </span>
          <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
            {onPremTotal > awsTotal
              ? `AWS ประหยัดกว่า ~${savingsPercent}%`
              : 'ลองติ๊กต้นทุนแฝงด้านล่างเพิ่มดูนะ'}
          </span>
        </div>

        {/* Toggle Pills for Hidden Costs */}
        <div className="mb-4 flex flex-wrap gap-2">
          {ONPREM_COSTS.map((item) => {
            const active = included.includes(item.id);
            const isBase = item.id === 'hardware';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCost(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-bold transition-all ${
                  isBase ? 'cursor-default opacity-90' : 'cursor-pointer'
                } ${
                  active
                    ? 'border-slate-800 bg-slate-900 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950'
                    : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label} · ${item.cost3Yr}k
              </button>
            );
          })}
        </div>

        {/* Clean SVG Horizontal Stacked Bar Comparison */}
        <svg viewBox="0 0 600 132" className="h-auto w-full" role="img" aria-label="กราฟแท่งเทียบต้นทุน TCO 3 ปี">
          {/* On-Premises Stacked Bar */}
          <text x="8" y="24" className="fill-slate-800 text-[12px] font-extrabold dark:fill-slate-100">
            On-Premises TCO · ${onPremTotal}k
          </text>
          <rect x="8" y="34" width="580" height="28" rx="8" className="fill-slate-100 dark:fill-slate-800" />
          {(() => {
            let offsetX = 8;
            return ONPREM_COSTS.filter((c) => included.includes(c.id)).map((c) => {
              const w = (c.cost3Yr / maxBar) * 580;
              const x = offsetX;
              offsetX += w;
              return (
                <rect
                  key={c.id}
                  x={x}
                  y="34"
                  width={Math.max(4, w - 2)}
                  height="28"
                  rx="6"
                  fill={c.color}
                  className="transition-all duration-300"
                />
              );
            });
          })()}

          {/* AWS Cloud Bar */}
          <text x="8" y="88" className="fill-emerald-700 text-[12px] font-extrabold dark:fill-emerald-400">
            AWS Cloud · ${awsTotal}k (รวมฮาร์ดแวร์ ไฟ แอร์ และการดูแลแล้ว)
          </text>
          <rect x="8" y="98" width="580" height="28" rx="8" className="fill-slate-100 dark:fill-slate-800" />
          <rect
            x="8"
            y="98"
            width={(awsTotal / maxBar) * 580}
            height="28"
            rx="8"
            fill="#10B981"
          />
        </svg>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          เมื่อคำนวณ TCO ของ On-Premises ต้นทุนใดที่มักถูกมองข้ามแต่ส่งผลต่อค่าใช้จ่ายจริงมาก?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            'ค่าไฟ ค่าแอร์ พื้นที่ห้อง Server และค่าจ้างทีมดูแลระบบ',
            'เฉพาะราคาซื้อเครื่อง Server ครั้งแรกเท่านั้น',
          ].map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleQuiz(idx)}
              className={`rounded-xl border-2 p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                quizChoice === idx
                  ? idx === 0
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
          <div className="mt-3 text-xs font-bold">
            {quizChoice === 0 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                ถูกต้อง! TCO ต้องนับรวมต้นทุนแฝงทั้งหมดตลอดอายุเครื่อง ไม่ใช่แค่ราคาซื้อวันแรก
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                ยังไม่ใช่ครับ ราคาซื้อเครื่องเป็นแค่ส่วนหนึ่งของ TCO เท่านั้น
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
