import { useState } from 'react';
import { CheckCircle2, Sparkles, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';
import { LabelBlock } from '../../../components/ui/TextBlocks';

type DriverKey = 'compute' | 'storage' | 'transfer';

const DRIVERS: Record<
  DriverKey,
  {
    title: string;
    subtitle: string;
    detailTh: string;
    tipTh: string;
  }
> = {
  compute: {
    title: 'Compute',
    subtitle: 'คิดตามชั่วโมงหรือวินาทีที่เปิดใช้งาน',
    detailTh: 'ค่าพลังประมวลผล เช่น Amazon EC2 หรือ Lambda ยิ่งสเปกเครื่องสูงหรือเปิดนานยิ่งจ่ายเพิ่ม ปิดเครื่องเมื่อไรก็หยุดคิดค่า Compute ทันที',
    tipTh: 'หากรู้ว่าจะใช้นาน 1–3 ปี จองแบบ Reserved หรือ Savings Plans จะลดราคาได้สูงสุดถึง ~72%',
  },
  storage: {
    title: 'Storage',
    subtitle: 'คิดตามปริมาณ GB ต่อเดือน',
    detailTh: 'ค่าพื้นที่เก็บข้อมูล เช่น Amazon S3 หรือ EBS คิดตามปริมาณจริงที่เก็บ ยิ่งเก็บเยอะยิ่งได้เรทราคาต่อ GB ถูกลงแบบขั้นบันได',
    tipTh: 'Volume Discount: บน S3 ยิ่งเก็บข้อมูลหลาย TB ราคาต่อ GB จะยิ่งถูกลงอัตโนมัติ',
  },
  transfer: {
    title: 'Data Transfer',
    subtitle: 'ขาเข้าฟรี · ขาออกและข้าม AZ คิดเงิน',
    detailTh:
      'กฎเหล็กออกสอบบ่อยมาก: Inbound ขาเข้า AWS มักฟรี แต่ Outbound ออกสู่อินเทอร์เน็ต, Cross-Region และ Cross-AZ ภายใน Region เดียวกันมีค่าบริการ',
    tipTh:
      'จำง่ายๆ: Inbound เข้า AWS ฟรี · Outbound ออกเน็ต, Cross-Region และ Cross-AZ ใน Region เดียวกันคิดค่าบริการ',
  },
};

const COMPUTE_MODELS = [
  {
    name: 'On-Demand',
    badge: 'ยืดหยุ่นสูงสุด',
    desc: 'จ่ายตามจริงรายวินาทีไม่มีสัญญา\nเหมาะกับงานระยะสั้นหรือโหลดไม่คงที่',
    accent: 'border-sky-200 bg-sky-50/60 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200',
  },
  {
    name: 'Savings Plans / Reserved',
    badge: 'ลดสูงสุด ~72%',
    desc: 'ผูกสัญญาใช้งานต่อเนื่อง 1–3 ปี\nเหมาะกับระบบที่คาดการณ์โหลดได้',
    accent: 'border-amber-200 bg-amber-50/60 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200',
  },
  {
    name: 'Spot Instances',
    badge: 'ลดสูงสุด ~90%',
    desc: 'ใช้เครื่องส่วนเกินในราคาถูกสุด\nเหมาะกับงาน Batch ที่หยุดพักได้',
    accent: 'border-emerald-200 bg-emerald-50/60 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200',
  },
] as const;

const QUIZ_OPTIONS = [
  'Outbound ส่งข้อมูลออกสู่อินเทอร์เน็ต',
  'Inbound อัปโหลดข้อมูลเข้า AWS',
  'Cross-AZ โอนข้าม AZ ใน Region เดียวกัน',
  'Cross-Region โอนข้อมูลข้าม AWS Region',
] as const;

export function Stage1PricingFundamentals({ onComplete }: StageProps) {
  const [activeDriver, setActiveDriver] = useState<DriverKey>('transfer');
  const [volumeTb, setVolumeTb] = useState(50);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const unitPrice = volumeTb <= 50 ? 0.023 : volumeTb <= 500 ? 0.022 : 0.021;
  const driver = DRIVERS[activeDriver];

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 1) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        ค่าใช้จ่ายบน AWS ขับเคลื่อนด้วย <GlossaryTerm id="cost-drivers">3 Cost Drivers</GlossaryTerm>{' '}
        หลัก พร้อมสิทธิ์ทดลอง <GlossaryTerm id="aws-free-tier">AWS Free Tier</GlossaryTerm>
        <br className="hidden sm:inline" /> และประเมินงบล่วงหน้าได้ด้วย{' '}
        <GlossaryTerm id="aws-pricing-calculator">AWS Pricing Calculator</GlossaryTerm>
      </p>

      {/* 3 Direct-Click Iconic Geometric Vector Cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        {/* Compute */}
        <button
          type="button"
          onClick={() => setActiveDriver('compute')}
          className={`flex flex-col items-center rounded-2xl border-2 p-4 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${
            activeDriver === 'compute'
              ? 'border-sky-500 bg-sky-50/70 shadow-sm dark:bg-sky-500/15'
              : 'border-slate-200 bg-white hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900'
          }`}
        >
          <svg viewBox="0 0 90 72" className="h-16 w-20" aria-hidden="true">
            <rect x="24" y="15" width="42" height="42" rx="10" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70" strokeWidth="2.5" />
            <rect x="34" y="25" width="22" height="22" rx="5" className="fill-sky-500" />
            <path d="M 35 8 V 15 M 55 8 V 15 M 35 57 V 64 M 55 57 V 64 M 17 26 H 24 M 17 46 H 24 M 66 26 H 73 M 66 46 H 73" className="stroke-sky-500" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="mt-2 whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">Compute</span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">รายชั่วโมง / วินาที</span>
        </button>

        {/* Storage */}
        <button
          type="button"
          onClick={() => setActiveDriver('storage')}
          className={`flex flex-col items-center rounded-2xl border-2 p-4 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${
            activeDriver === 'storage'
              ? 'border-amber-500 bg-amber-50/70 shadow-sm dark:bg-amber-500/15'
              : 'border-slate-200 bg-white hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900'
          }`}
        >
          <svg viewBox="0 0 90 72" className="h-16 w-20" aria-hidden="true">
            <ellipse cx="45" cy="18" rx="24" ry="8" className="fill-amber-400 stroke-amber-600" strokeWidth="2" />
            <path d="M 21 18 V 52 A 24 8 0 0 0 69 52 V 18" className="fill-amber-100 stroke-amber-600 dark:fill-amber-500/20" strokeWidth="2" />
            <path d="M 21 35 A 24 8 0 0 0 69 35" fill="none" className="stroke-amber-500" strokeWidth="2" />
          </svg>
          <span className="mt-2 whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">Storage</span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">ปริมาณ GB ต่อเดือน</span>
        </button>

        {/* Data Transfer */}
        <button
          type="button"
          onClick={() => setActiveDriver('transfer')}
          className={`flex flex-col items-center rounded-2xl border-2 p-4 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${
            activeDriver === 'transfer'
              ? 'border-emerald-500 bg-emerald-50/70 shadow-sm dark:bg-emerald-500/15'
              : 'border-slate-200 bg-white hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900'
          }`}
        >
          <svg viewBox="0 0 90 72" className="h-16 w-20" aria-hidden="true">
            <circle cx="45" cy="36" r="24" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/70" strokeWidth="2.5" />
            <path d="M 33 44 L 54 23 M 41 23 H 54 V 36" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="mt-2 whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">Data Transfer</span>
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">ขาเข้าฟรี · ขาออกคิดเงิน</span>
        </button>
      </div>

      {/* Selected Cost Driver Detail */}
      <div
        key={activeDriver}
        className="animate-pop-in rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">{driver.title}</h3>
          <span className="rounded-lg bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
            {driver.subtitle}
          </span>
        </div>
        <p className="mt-2 text-left text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {driver.detailTh}
        </p>
        <LabelBlock
          label="เคล็ดลับออกสอบ"
          tone="sky"
          className="mt-2.5 rounded-xl bg-white px-3 py-2.5 dark:bg-slate-800"
        >
          {driver.tipTh}
        </LabelBlock>
      </div>

      {/* Compact 3-Item Compute Pricing Models Highlight */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="text-xs font-extrabold text-slate-900 dark:text-white">
          โมเดลคิดราคา Compute หลักบน AWS
        </div>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
          {COMPUTE_MODELS.map((model) => (
            <div key={model.name} className={`rounded-xl border p-3 text-left ${model.accent}`}>
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="whitespace-nowrap text-xs font-extrabold">{model.name}</span>
                <span className="whitespace-nowrap rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-bold dark:bg-slate-900/70">
                  {model.badge}
                </span>
              </div>
              <p className="mt-1.5 whitespace-pre-line text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                {model.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Volume Discount Slider */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-slate-900 dark:text-white">
            S3 Standard Volume Discount (US-East) · ยิ่งใช้เยอะ ราคาต่อ GB ยิ่งถูก
          </span>
          <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
            {volumeTb} TB → ${unitPrice.toFixed(3)} / GB
          </span>
        </div>
        <input
          type="range"
          min={10}
          max={600}
          step={10}
          value={volumeTb}
          onChange={(e) => setVolumeTb(Number(e.target.value))}
          className="mt-3 h-2 w-full cursor-pointer accent-amber-500"
          aria-label="ปรับปริมาณข้อมูล TB"
        />
        <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>0–50 TB · $0.023/GB</span>
          <span>50–500 TB · $0.022/GB</span>
          <span>500+ TB · $0.021/GB</span>
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          โดยทั่วไป การโอนถ่ายข้อมูลแบบใดบน AWS ที่ไม่มีค่าใช้จ่าย?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {QUIZ_OPTIONS.map((opt, idx) => (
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
          <div className="mt-3 text-xs font-bold">
            {quizChoice === 1 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                เป๊ะเลย! Inbound เข้า AWS มักฟรี ส่วน Outbound ออกเน็ต, Cross-AZ และ Cross-Region มีค่าบริการ
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-300">
                <Sparkles className="h-4 w-4 shrink-0" />
                ยังไม่ใช่ครับ ทั้ง Outbound, Cross-AZ และ Cross-Region ล้วนมีค่าบริการ มีเพียง Inbound ขาเข้า AWS ที่มักฟรี
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
