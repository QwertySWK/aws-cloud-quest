import { useState } from 'react';
import { CheckCircle2, Cloud, Server, Sparkles, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type HotspotId = 'hardware' | 'cooling' | 'cloud-api' | 'payg';

const HOTSPOTS: Record<
  HotspotId,
  { title: string; tag: string; side: 'traditional' | 'cloud'; desc: string }
> = {
  hardware: {
    title: 'Infrastructure as Hardware',
    tag: 'แบบดั้งเดิม',
    side: 'traditional',
    desc: 'ต้องควักเงินก้อนใหญ่ซื้อเครื่อง ลากสาย LAN ตั้งตู้ Rack และรอสั่งของหลายสัปดาห์ ถ้าเดาจำนวนคนใช้ผิดก็ทั้งเปลืองเงินหรือเครื่องรับไม่ไหว',
  },
  cooling: {
    title: 'ดูแลแอร์ ไฟสำรอง และซ่อมเอง',
    tag: 'แบบดั้งเดิม',
    side: 'traditional',
    desc: 'ต้องเสียค่าไฟห้องแอร์ 24 ชม. จ้างคนเฝ้าห้อง Server และถ้าฮาร์ดดิสก์พังตอนตี 3 ก็ต้องวิ่งไปเปลี่ยนเอง',
  },
  'cloud-api': {
    title: 'Infrastructure as Software',
    tag: 'AWS Cloud',
    side: 'cloud',
    desc: 'เปลี่ยนเครื่องเหล็กให้กลายเป็นซอฟต์แวร์ อยากได้ Server ใหม่ 10 เครื่องก็กดสร้างหรือสั่งผ่านโค้ดได้ในไม่กี่วินาที เลิกใช้ก็ลบทิ้งได้ทันที',
  },
  payg: {
    title: 'Pay-as-you-go จ่ายตามมิเตอร์',
    tag: 'AWS Cloud',
    side: 'cloud',
    desc: 'ใช้ไฟกี่หน่วยก็จ่ายเท่านั้น ไม่ต้องซื้อเครื่องปั่นไฟเอง บน AWS เปิดเครื่อง 2 ชั่วโมงก็จ่ายแค่ 2 ชั่วโมง ปิดเครื่องเมื่อไรหยุดคิดเงินทันที',
  },
};

export function Stage1CloudIntro({ onComplete }: StageProps) {
  const [activeSpot, setActiveSpot] = useState<HotspotId>('cloud-api');
  const [visited, setVisited] = useState<HotspotId[]>(['cloud-api']);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const handleSelectSpot = (id: HotspotId) => {
    setActiveSpot(id);
    if (!visited.includes(id)) {
      setVisited((prev) => [...prev, id]);
    }
  };

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 1) {
      onComplete();
    }
  };

  const spot = HOTSPOTS[activeSpot];

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <GlossaryTerm id="cloud-computing">Cloud Computing</GlossaryTerm> คือการเช่าทรัพยากรไอทีแบบ{' '}
        <GlossaryTerm id="on-demand">On-Demand</GlossaryTerm> ผ่านอินเทอร์เน็ต
        <br className="hidden sm:inline" /> จ่ายตามจริงแบบ{' '}
        <GlossaryTerm id="pay-as-you-go">Pay-as-you-go</GlossaryTerm> และเปลี่ยนเครื่องจริงให้เป็น{' '}
        <GlossaryTerm id="infrastructure-as-software">Infrastructure as Software</GlossaryTerm>
      </p>

      {/* Brilliant-style Direct-Click Geometric Vector Scene */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span>กดคลิกที่วัตถุแต่ละชิ้นเพื่อเปรียบเทียบ · สำรวจแล้ว {visited.length}/4</span>
          <span className="text-amber-600 dark:text-amber-400">Hardware vs Cloud</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Left Panel: Traditional Hardware */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              แบบดั้งเดิม · ซื้อเครื่องปั่นไฟเอง
            </div>
            <div className="grid grid-cols-2 gap-3">
              {/* Clickable Server Rack Vector */}
              <button
                type="button"
                onClick={() => handleSelectSpot('hardware')}
                className={`group flex flex-col items-center rounded-2xl border-2 p-3 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${
                  activeSpot === 'hardware'
                    ? 'border-sky-500 bg-sky-50/70 shadow-sm dark:bg-sky-500/15'
                    : 'border-slate-200 bg-slate-50/60 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-800/50'
                }`}
              >
                <svg viewBox="0 0 90 80" className="h-20 w-24" aria-hidden="true">
                  <rect x="20" y="8" width="50" height="64" rx="8" className="fill-slate-800 dark:fill-slate-950" />
                  <rect x="27" y="17" width="36" height="12" rx="3" className="fill-slate-600" />
                  <circle cx="34" cy="23" r="2.5" className="fill-rose-400" />
                  <rect x="27" y="34" width="36" height="12" rx="3" className="fill-slate-600" />
                  <circle cx="34" cy="40" r="2.5" className="fill-amber-400" />
                  <rect x="27" y="51" width="36" height="12" rx="3" className="fill-slate-600" />
                  <circle cx="34" cy="57" r="2.5" className="fill-rose-400" />
                </svg>
                <span className="mt-1.5 whitespace-nowrap text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  Server Rack
                </span>
                <span className="text-[10px] font-medium text-slate-500">
                  {visited.includes('hardware') ? '✓ สำรวจแล้ว' : 'คลิกดูรายละเอียด'}
                </span>
              </button>

              {/* Clickable Cooling & Power Iconic Lightning Vector */}
              <button
                type="button"
                onClick={() => handleSelectSpot('cooling')}
                className={`group flex flex-col items-center rounded-2xl border-2 p-3 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${
                  activeSpot === 'cooling'
                    ? 'border-sky-500 bg-sky-50/70 shadow-sm dark:bg-sky-500/15'
                    : 'border-slate-200 bg-slate-50/60 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-800/50'
                }`}
              >
                <svg viewBox="0 0 90 80" className="h-20 w-24" aria-hidden="true">
                  <circle
                    cx="45"
                    cy="40"
                    r="27"
                    className="fill-sky-100 stroke-sky-400 dark:fill-sky-950/70 dark:stroke-sky-500"
                    strokeWidth="2.5"
                  />
                  <polygon
                    points="48,18 31,43 44,43 40,62 59,36 46,36"
                    className="fill-amber-400 stroke-slate-900 dark:stroke-slate-950"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="mt-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  ไฟสำรอง & ดูแลระบบ
                </span>
                <span className="text-[10px] font-medium text-slate-500">
                  {visited.includes('cooling') ? '✓ สำรวจแล้ว' : 'คลิกดูรายละเอียด'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Panel: AWS Cloud */}
          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4 dark:border-amber-500/30 dark:bg-amber-500/5">
            <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              AWS Cloud · เสียบปลั๊กจ่ายตามมิเตอร์
            </div>
            <div className="grid grid-cols-2 gap-3">
              {/* Clickable Cloud API Vector */}
              <button
                type="button"
                onClick={() => handleSelectSpot('cloud-api')}
                className={`group flex flex-col items-center rounded-2xl border-2 p-3 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${
                  activeSpot === 'cloud-api'
                    ? 'border-amber-500 bg-white shadow-sm dark:bg-slate-900'
                    : 'border-amber-200/70 bg-white/70 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900/60'
                }`}
              >
                <svg viewBox="0 0 90 80" className="h-20 w-24" aria-hidden="true">
                  <path
                    d="M 22 58 H 68 A 14 14 0 0 0 70 30 A 20 20 0 0 0 32 24 A 15 15 0 0 0 22 58 Z"
                    className="fill-amber-100 stroke-amber-500 dark:fill-amber-500/20"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <rect x="34" y="37" width="22" height="14" rx="4" className="fill-amber-500" />
                  <text x="45" y="47" textAnchor="middle" className="fill-white text-[8px] font-extrabold">
                    API
                  </text>
                </svg>
                <span className="mt-1.5 whitespace-nowrap text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  Cloud API
                </span>
                <span className="text-[10px] font-medium text-amber-600 dark:text-amber-400">
                  {visited.includes('cloud-api') ? '✓ สำรวจแล้ว' : 'คลิกดูรายละเอียด'}
                </span>
              </button>

              {/* Clickable Pay-as-you-go Meter Vector */}
              <button
                type="button"
                onClick={() => handleSelectSpot('payg')}
                className={`group flex flex-col items-center rounded-2xl border-2 p-3 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${
                  activeSpot === 'payg'
                    ? 'border-emerald-500 bg-white shadow-sm dark:bg-slate-900'
                    : 'border-amber-200/70 bg-white/70 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900/60'
                }`}
              >
                <svg viewBox="0 0 90 80" className="h-20 w-24" aria-hidden="true">
                  <rect
                    x="14"
                    y="16"
                    width="62"
                    height="48"
                    rx="10"
                    className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/60"
                    strokeWidth="2.5"
                  />
                  <path d="M 27 48 A 18 18 0 0 1 63 48" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3" strokeLinecap="round" />
                  <line x1="45" y1="48" x2="55" y2="33" className="stroke-amber-500" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="45" cy="48" r="3.5" className="fill-slate-800 dark:fill-white" />
                </svg>
                <span className="mt-1.5 whitespace-nowrap text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  Pay-as-you-go
                </span>
                <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                  {visited.includes('payg') ? '✓ สำรวจแล้ว' : 'คลิกดูรายละเอียด'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Active Hotspot Detail Card */}
        <div
          key={activeSpot}
          className="animate-pop-in mt-4 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
        >
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              spot.side === 'cloud'
                ? 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {spot.side === 'cloud' ? <Cloud className="h-5 w-5" /> : <Server className="h-5 w-5" />}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {spot.tag}
              </span>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{spot.title}</h3>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {spot.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          ข้อใดอธิบายความหมายของ Cloud Computing ได้ตรงที่สุด?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            'การซื้อเครื่อง Server ราคาถูกมาตั้งไว้ในห้องแอร์ของบริษัท',
            'การเช่าใช้ทรัพยากรไอทีแบบ On-Demand ผ่านอินเทอร์เน็ตและจ่ายตามจริง',
          ].map((opt, idx) => {
            const selected = quizChoice === idx;
            const correct = idx === 1;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleQuiz(idx)}
                className={`rounded-xl border-2 p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                  selected
                    ? correct
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-100'
                      : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-500/20 dark:text-rose-100'
                    : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {quizChoice !== null && (
          <div className="mt-3 flex items-center gap-2 text-xs font-bold">
            {quizChoice === 1 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                เป๊ะเลย! On-Demand + ผ่านอินเทอร์เน็ต + Pay-as-you-go คือหัวใจของ Cloud Computing
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-300">
                <Sparkles className="h-4 w-4" />
                ลองอีกทีนะ! การซื้อเครื่องมาตั้งเองคือ On-Premises ไม่ใช่ Cloud
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
