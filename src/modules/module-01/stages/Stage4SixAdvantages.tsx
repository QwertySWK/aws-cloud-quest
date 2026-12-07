import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Globe,
  PiggyBank,
  Rocket,
  Scale,
  ServerOff,
  Sliders,
} from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

const SIX_ADVANTAGES = [
  {
    num: 1,
    icon: PiggyBank,
    titleEn: 'Trade CapEx for Variable Expense',
    titleTh: 'เปลี่ยนเงินลงทุนก้อนใหญ่เป็นจ่ายตามจริง',
    descTh: 'ไม่ต้องควักเงินล้านซื้อ Server ล่วงหน้า จ่ายเฉพาะทรัพยากรที่ใช้จริงเท่านั้น',
  },
  {
    num: 2,
    icon: Scale,
    titleEn: 'Massive Economies of Scale',
    titleTh: 'ต้นทุนถูกลงจากขนาดระดับโลก',
    descTh: 'AWS ซื้อฮาร์ดแวร์มหาศาลเพื่อลูกค้าหลายแสนราย ต้นทุนต่อหน่วยจึงถูกกว่าซื้อเองมาก',
  },
  {
    num: 3,
    icon: Sliders,
    titleEn: 'Stop Guessing Capacity',
    titleTh: 'เลิกเดาจำนวนเครื่องล่วงหน้า',
    descTh: 'ไม่ต้องกลัวซื้อน้อยเกินจนเว็บล่ม หรือซื้อเยอะเกินจนเครื่องว่าง เพราะระบบขยาย-หดได้ทันที',
  },
  {
    num: 4,
    icon: Rocket,
    titleEn: 'Increase Speed and Agility',
    titleTh: 'เพิ่มความเร็วและความคล่องตัว',
    descTh: 'เปิดเครื่องทดลองไอเดียใหม่ได้ในไม่กี่นาที แทนที่จะรอจัดซื้อฮาร์ดแวร์เป็นสัปดาห์',
  },
  {
    num: 5,
    icon: ServerOff,
    titleEn: 'Stop Running Datacenters',
    titleTh: 'เลิกเสียเวลาดูแลห้องเซิร์ฟเวอร์',
    descTh: 'ให้ทีมโฟกัสที่การพัฒนาแอปและลูกค้า แทนที่จะมานั่งเฝ้าแอร์และเปลี่ยนฮาร์ดดิสก์',
  },
  {
    num: 6,
    icon: Globe,
    titleEn: 'Go Global in Minutes',
    titleTh: 'ขยายบริการไปทั่วโลกในไม่กี่นาที',
    descTh: 'เลือก Region ปลายทางได้ทันที เช่น สิงคโปร์ ญี่ปุ่น ยุโรป หรืออเมริกา เพื่อให้ผู้ใช้เข้าเว็บได้ไว',
  },
];

export function Stage4SixAdvantages({ onComplete }: StageProps) {
  const [traffic, setTraffic] = useState(2500);
  const [flashSale, setFlashSale] = useState(false);
  const [expandedAdv, setExpandedAdv] = useState<number>(1);
  const [interacted, setInteracted] = useState(false);

  const effectiveTraffic = flashSale ? 9500 : traffic;
  const fixedCapacity = 5000;
  const onPremCrashed = effectiveTraffic > fixedCapacity;
  const onPremWastedPercent = onPremCrashed
    ? 0
    : Math.round(((fixedCapacity - effectiveTraffic) / fixedCapacity) * 100);

  const onPremCostPerHour = 500;
  const cloudCostPerHour = Math.round((effectiveTraffic / 1000) * 65);

  const triggerInteraction = () => {
    if (!interacted) {
      setInteracted(true);
      onComplete();
    }
  };

  // Compute dynamic SVG line chart coordinates (viewBox 0 0 600 170)
  // y=145 is 0 users, y=20 is 10,000 users => scale = 125 / 10000
  const toY = (val: number) => 145 - (Math.min(10000, Math.max(0, val)) / 10000) * 125;
  const capExY = toY(fixedCapacity);
  const peakY = toY(effectiveTraffic);
  const baseY = toY(Math.max(600, effectiveTraffic * 0.25));
  const midY = toY(Math.max(900, effectiveTraffic * 0.55));

  const demandPath = `M 40 ${baseY} C 130 ${baseY}, 170 ${midY}, 235 ${midY} C 300 ${midY}, 330 ${peakY}, 390 ${peakY} C 450 ${peakY}, 480 ${midY}, 560 ${baseY}`;
  const demandArea = `${demandPath} L 560 145 L 40 145 Z`;

  return (
    <div className="space-y-6">
      <p className="text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        ลองปรับ Traffic ด้านล่างเพื่อเทียบ <GlossaryTerm id="capex">CapEx</GlossaryTerm>{' '}
        ที่ซื้อเครื่องเผื่อไว้ล่วงหน้า กับ <GlossaryTerm id="opex">OpEx</GlossaryTerm> และ{' '}
        <GlossaryTerm id="elasticity">Elasticity</GlossaryTerm> ที่ขยายตามการใช้งานจริง
      </p>

      {/* Interactive CapEx vs OpEx Live Chart Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Live Traffic Simulator
            </div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Traffic ปัจจุบัน: {effectiveTraffic.toLocaleString()} คน/นาที
            </h3>
          </div>

          <button
            type="button"
            onClick={() => {
              setFlashSale((prev) => !prev);
              triggerInteraction();
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition-all cursor-pointer ${
              flashSale
                ? 'bg-rose-600 text-white shadow-md ring-2 ring-rose-500/40'
                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300'
            }`}
          >
            <Flame className="h-4 w-4" />
            {flashSale ? 'Flash Sale 11.11 กำลังทำงาน' : 'จำลอง Flash Sale 11.11'}
          </button>
        </div>

        {/* Live SVG Curve Chart */}
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/70">
          <svg viewBox="0 0 600 170" className="h-auto w-full" role="img" aria-label="กราฟเทียบ CapEx กับ AWS Elasticity">
            <defs>
              <linearGradient id="cloudDemandFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={onPremCrashed ? '#F43F5E' : '#10B981'} stopOpacity="0.28" />
                <stop offset="100%" stopColor={onPremCrashed ? '#F43F5E' : '#10B981'} stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Gridlines */}
            {[20, 51, 82.5, 114, 145].map((y) => (
              <line
                key={y}
                x1="40"
                y1={y}
                x2="560"
                y2={y}
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth="1"
              />
            ))}

            {/* Y-axis labels */}
            <text x="34" y="24" textAnchor="end" className="fill-slate-400 text-[9px]">10k</text>
            <text x="34" y="86" textAnchor="end" className="fill-slate-400 text-[9px]">5k</text>
            <text x="34" y="148" textAnchor="end" className="fill-slate-400 text-[9px]">0</text>

            {/* Demand Area & Elastic Cloud Line */}
            <path d={demandArea} fill="url(#cloudDemandFill)" className="transition-all duration-300" />
            <path
              d={demandPath}
              fill="none"
              stroke="#10B981"
              strokeWidth="3"
              strokeLinecap="round"
              className="transition-all duration-300"
            />

            {/* Fixed On-Prem CapEx Line */}
            <line
              x1="40"
              y1={capExY}
              x2="560"
              y2={capExY}
              stroke="#64748B"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            <rect x="44" y={capExY - 22} width="152" height="18" rx="6" className="fill-slate-800/90 dark:fill-slate-700" />
            <text x="120" y={capExY - 10} textAnchor="middle" className="fill-white text-[9.5px] font-bold">
              On-Premises Limit · 5,000
            </text>

            {/* Peak Indicator */}
            <circle
              cx="390"
              cy={peakY}
              r="6"
              className={onPremCrashed ? 'fill-rose-500 stroke-white' : 'fill-emerald-500 stroke-white'}
              strokeWidth="2"
            />
            <rect
              x="402"
              y={Math.max(12, peakY - 14)}
              width="148"
              height="22"
              rx="7"
              className={onPremCrashed ? 'fill-rose-600' : 'fill-emerald-600'}
            />
            <text
              x="476"
              y={Math.max(26, peakY)}
              textAnchor="middle"
              className="fill-white text-[9.5px] font-bold"
            >
              {onPremCrashed ? 'On-Prem ล่ม · AWS ยังลื่น!' : 'AWS ปรับขนาดพอดี Traffic'}
            </text>
          </svg>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> เส้นสีเขียว: AWS Cloud ขยาย-หดตามจริง
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 border-t-2 border-dashed border-slate-500" /> เส้นประ: ลิมิต Server ที่ซื้อไว้ตายตัว
            </span>
          </div>
        </div>

        {/* Slider */}
        <div className="mt-4">
          <input
            type="range"
            min={500}
            max={10000}
            step={500}
            value={effectiveTraffic}
            onChange={(e) => {
              setFlashSale(false);
              setTraffic(Number(e.target.value));
              triggerInteraction();
            }}
            className="h-2 w-full cursor-pointer accent-amber-500"
            aria-label="ปรับจำนวนคนเข้าเว็บ"
          />
          <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>500 คน · วันปกติ</span>
            <span>5,000 คน · ลิมิตเครื่อง</span>
            <span>10,000 คน · คนถล่ม</span>
          </div>
        </div>

        {/* Side-by-side Live Cost & Status */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div
            className={`rounded-2xl border p-4 transition-all ${
              onPremCrashed
                ? 'border-rose-400 bg-rose-50/70 dark:border-rose-500/50 dark:bg-rose-500/10'
                : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                On-Premises · CapEx
              </span>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                ฿{onPremCostPerHour}/ชม. คงที่
              </span>
            </div>
            <div className="mt-2 text-xs font-semibold">
              {onPremCrashed ? (
                <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  เว็บล่ม! เกิน 5,000 คน ต้องรอซื้อเครื่องเพิ่มหลายสัปดาห์
                </span>
              ) : (
                <span className="text-slate-600 dark:text-slate-300">
                  กำลังเครื่องว่างทิ้งเปล่า{' '}
                  <strong className="text-amber-600 dark:text-amber-400">
                    {onPremWastedPercent}%
                  </strong>{' '}
                  แต่ยังต้องจ่ายเต็ม
                </span>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-300/80 bg-emerald-50/60 p-4 dark:border-emerald-500/40 dark:bg-emerald-500/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                AWS Cloud · OpEx
              </span>
              <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                ฿{cloudCostPerHour}/ชม. ตามจริง
              </span>
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              ขยายเครื่องอัตโนมัติ ไม่ล่ม และจ่ายถูกลงทันทีเมื่อคนน้อย
            </div>
          </div>
        </div>
      </div>

      {/* 6 Advantages Clean Cards */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            6 Advantages of Cloud Computing
          </h3>
          <div className="flex gap-2 text-xs">
            <GlossaryTerm id="economies-of-scale">Economies of Scale</GlossaryTerm>
            <GlossaryTerm id="agility">Agility</GlossaryTerm>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SIX_ADVANTAGES.map((adv) => {
            const Icon = adv.icon;
            const isOpen = expandedAdv === adv.num;
            return (
              <button
                key={adv.num}
                type="button"
                onClick={() => {
                  setExpandedAdv(adv.num);
                  triggerInteraction();
                }}
                className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  isOpen
                    ? 'border-amber-500 bg-amber-50/70 shadow-xs dark:bg-amber-500/15'
                    : 'border-slate-200 bg-white hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400">
                    0{adv.num}
                  </span>
                </div>
                <div className="mt-2 text-xs font-extrabold text-slate-900 dark:text-white">
                  {adv.titleTh}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {adv.titleEn}
                </div>
                {isOpen && (
                  <p className="animate-pop-in mt-2.5 border-t border-amber-200/70 pt-2 text-xs leading-relaxed text-slate-700 dark:border-amber-500/20 dark:text-slate-200">
                    {adv.descTh}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
