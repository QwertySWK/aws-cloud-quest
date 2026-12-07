import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

export function Stage2AvailabilityZones({ onComplete }: StageProps) {
  const [multiAz, setMultiAz] = useState(true);
  const [azADown, setAzADown] = useState(false);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const systemCrashed = azADown && !multiAz;

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 1) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        ภายใน 1 Region จะมีหลาย <GlossaryTerm id="availability-zone">Availability Zones</GlossaryTerm>{' '}
        ที่แยกไฟฟ้าและเน็ตเวิร์กอิสระจากกัน{' '}
        <br className="hidden sm:inline" />
        ลองสลับ <strong>Single-AZ / Multi-AZ</strong> แล้วจำลองไฟดับเพื่อดู{' '}
        <GlossaryTerm id="high-availability">High Availability</GlossaryTerm>
      </p>

      {/* Interactive Multi-AZ Disaster Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMultiAz(false)}
              className={`whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                !multiAz
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Single-AZ
            </button>
            <button
              type="button"
              onClick={() => setMultiAz(true)}
              className={`whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                multiAz
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Multi-AZ
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAzADown((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition-all cursor-pointer ${
              azADown
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300'
            }`}
          >
            <Zap className="h-4 w-4" />
            {azADown ? 'กู้คืนไฟ AZ-a กลับมา' : 'จำลองไฟดับที่ AZ-a!'}
          </button>
        </div>

        {/* Geometric Region + 3 AZs Diagram */}
        <svg viewBox="0 0 640 190" className="h-auto w-full" role="img" aria-label="แผนผังจำลองไฟดับใน Availability Zone">
          {/* Outer Region Box */}
          <rect
            x="16"
            y="14"
            width="608"
            height="164"
            rx="18"
            className="fill-slate-50 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <text x="34" y="38" className="fill-slate-500 text-[11px] font-extrabold dark:fill-slate-400">
            AWS Region · ap-southeast-1 (Singapore)
          </text>

          {/* AZ-a */}
          <g>
            <rect
              x="40"
              y="56"
              width="165"
              height="102"
              rx="14"
              className={
                azADown
                  ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-500/20'
                  : 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-500/15'
              }
              strokeWidth="2.2"
            />
            <text x="122" y="82" textAnchor="middle" className="fill-slate-900 text-[12px] font-extrabold dark:fill-white">
              AZ-a
            </text>
            <rect x="82" y="94" width="80" height="30" rx="8" className={azADown ? 'fill-rose-500' : 'fill-emerald-500'} />
            <text x="122" y="113" textAnchor="middle" className="fill-white text-[10px] font-extrabold">
              {azADown ? 'OFFLINE' : 'App Server'}
            </text>
            <text x="122" y="144" textAnchor="middle" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
              {azADown ? 'ไฟดับ / ขัดข้อง' : 'ทำงานปกติ'}
            </text>
          </g>

          {/* Fiber Link */}
          <line x1="205" y1="107" x2="238" y2="107" className="stroke-amber-400" strokeWidth="2.5" strokeDasharray="4 3" />
          <line x1="403" y1="107" x2="436" y2="107" className="stroke-amber-400" strokeWidth="2.5" strokeDasharray="4 3" />

          {/* AZ-b */}
          <g>
            <rect
              x="238"
              y="56"
              width="165"
              height="102"
              rx="14"
              className={
                multiAz
                  ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-500/15'
                  : 'fill-slate-100 stroke-slate-300 opacity-50 dark:fill-slate-800 dark:stroke-slate-700'
              }
              strokeWidth="2.2"
            />
            <text x="320" y="82" textAnchor="middle" className="fill-slate-900 text-[12px] font-extrabold dark:fill-white">
              AZ-b
            </text>
            {multiAz ? (
              <>
                <rect x="280" y="94" width="80" height="30" rx="8" className="fill-emerald-500" />
                <text x="320" y="113" textAnchor="middle" className="fill-white text-[10px] font-extrabold">
                  App Server
                </text>
                <text x="320" y="144" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-bold dark:fill-emerald-300">
                  {azADown ? 'รับ Traffic แทนทันที!' : 'ทำงานปกติ'}
                </text>
              </>
            ) : (
              <text x="320" y="114" textAnchor="middle" className="fill-slate-400 text-[10px] font-bold">
                ไม่ได้วางเครื่องไว้
              </text>
            )}
          </g>

          {/* AZ-c */}
          <g>
            <rect
              x="436"
              y="56"
              width="165"
              height="102"
              rx="14"
              className={
                multiAz
                  ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-500/15'
                  : 'fill-slate-100 stroke-slate-300 opacity-50 dark:fill-slate-800 dark:stroke-slate-700'
              }
              strokeWidth="2.2"
            />
            <text x="518" y="82" textAnchor="middle" className="fill-slate-900 text-[12px] font-extrabold dark:fill-white">
              AZ-c
            </text>
            {multiAz ? (
              <>
                <rect x="478" y="94" width="80" height="30" rx="8" className="fill-emerald-500" />
                <text x="518" y="113" textAnchor="middle" className="fill-white text-[10px] font-extrabold">
                  App Server
                </text>
                <text x="518" y="144" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-bold dark:fill-emerald-300">
                  {azADown ? 'รับ Traffic แทนทันที!' : 'ทำงานปกติ'}
                </text>
              </>
            ) : (
              <text x="518" y="114" textAnchor="middle" className="fill-slate-400 text-[10px] font-bold">
                ไม่ได้วางเครื่องไว้
              </text>
            )}
          </g>
        </svg>

        {/* Live Status Banner */}
        <div
          className={`mt-3 flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold ${
            systemCrashed
              ? 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
          }`}
        >
          {systemCrashed ? (
            <>
              <AlertTriangle className="h-4 w-4 shrink-0" />
              เว็บล่มทั้งหมด! เพราะวางแอปไว้แค่ AZ เดียว พอ AZ-a ไฟดับเลยไม่มีเครื่องสำรองรับงาน
            </>
          ) : azADown ? (
            <>
              <ShieldCheck className="h-4 w-4 shrink-0" />
              เว็บยังเข้าใช้งานได้ปกติ 100%! Multi-AZ ช่วยสลับ Traffic ไปยัง AZ-b และ AZ-c อัตโนมัติ
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              ระบบทำงานปกติ ลองกดปุ่ม "จำลองไฟดับที่ AZ-a!" เพื่อทดสอบความต่างของ Single-AZ กับ Multi-AZ
            </>
          )}
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="text-xs font-extrabold text-sky-800 dark:text-sky-300">
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
          คำแนะนำมาตรฐานของ AWS เพื่อให้แอปมี High Availability ภายใน 1 Region คืออะไร?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            'วาง Server ทั้งหมดรวมกันไว้ใน Availability Zone เดียวเพื่อประหยัด',
            'กระจายแอปพลิเคชันไว้อย่างน้อย 2 Availability Zones ภายใน Region เดียวกัน',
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
          <div className="mt-3 text-xs font-bold">
            {quizChoice === 1 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                ถูกต้อง! การกระจายแบบ Multi-AZ ป้องกันความเสียหายหาก Data Center ใดไฟดับหรือล่ม
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                ถ้าวางไว้ AZ เดียว พอ AZ นั้นไฟดับระบบจะล่มทันทีครับ
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
