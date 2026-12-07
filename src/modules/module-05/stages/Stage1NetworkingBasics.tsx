import { useState } from 'react';
import { CheckCircle2, Info, Network, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';
import { LabelBlock } from '../../../components/ui/TextBlocks';

type CidrKey = '16' | '24' | '28';

const CIDR_PRESETS: Record<
  CidrKey,
  {
    cidr: string;
    totalIps: number;
    usableIps: number;
    roleTh: string;
    usageTh: string;
    rangeText: string;
  }
> = {
  '16': {
    cidr: '10.0.0.0/16',
    totalIps: 65536,
    usableIps: 65531,
    roleTh: 'ขนาดใหญ่สุดที่นิยมตั้งให้ทั้ง VPC',
    usageTh: 'รองรับการแบ่ง Subnets ย่อยได้หลายสิบวงในหลาย AZ',
    rangeText: '10.0.0.0 – 10.0.255.255',
  },
  '24': {
    cidr: '10.0.1.0/24',
    totalIps: 256,
    usableIps: 251,
    roleTh: 'ขนาดมาตรฐานยอดนิยมสำหรับ 1 Subnet',
    usageTh: 'วาง Web Server หรือ App Server ได้กว่าสองร้อยเครื่อง',
    rangeText: '10.0.1.0 – 10.0.1.255',
  },
  '28': {
    cidr: '10.0.1.0/28',
    totalIps: 16,
    usableIps: 11,
    roleTh: 'ขนาดเล็กสุดที่ AWS อนุญาตให้สร้าง Subnet',
    usageTh: 'เหมาะกับ Subnet เฉพาะกิจที่มีเครื่องเพียงไม่กี่ตัว',
    rangeText: '10.0.1.0 – 10.0.1.15',
  },
};

const CIDR_QUIZ_OPTIONS = [
  {
    label: '256 IP เต็มจำนวน',
    feedback: 'เกือบถูกครับ! วง /24 มีทั้งหมด 256 IP จริง แต่ AWS จองไว้ใช้งานระบบ 5 IP เสมอ',
  },
  {
    label: '251 IP (AWS จองไว้ 5 IP)',
    feedback: 'เป๊ะเลย! ทุก Subnet บน AWS จะถูกจองไว้ 5 IP (Network, Router, DNS, Future, Broadcast)',
  },
  {
    label: '254 IP (เหมือนวงแลนทั่วไป)',
    feedback: 'บน Network ทั่วไปหักแค่ 2 IP ครับ แต่บน AWS VPC จะจองไว้ทั้งหมด 5 IP เหลือใช้จริง 251 IP',
  },
  {
    label: '128 IP (แบ่งครึ่งอัตโนมัติ)',
    feedback: 'ไม่ได้แบ่งครึ่งครับ วง /24 มี 256 IP หักที่ AWS จองไว้ 5 IP จึงเหลือใช้จริง 251 IP',
  },
];

export function Stage1NetworkingBasics({ onComplete }: StageProps) {
  const [selected, setSelected] = useState<CidrKey>('24');
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const preset = CIDR_PRESETS[selected];

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 1) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        ก่อนสร้างเครือข่ายบน AWS ต้องเข้าใจเลข IP และ{' '}
        <GlossaryTerm id="cidr-block">CIDR Block</GlossaryTerm> สำหรับจองช่วงที่อยู่ให้ระบบ{' '}
        <br className="hidden sm:inline" />
        ยิ่งตัวเลขหลังเครื่องหมาย <strong>/</strong> น้อย ยิ่งได้จำนวน IP มากขึ้น
      </p>

      {/* Interactive CIDR Block Explorer */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
            <Network className="h-4 w-4 text-amber-500" />
            ลองสลับขนาด CIDR Block เพื่อดูจำนวน IP ที่ใช้งานได้จริงบน AWS
          </div>
          <div className="flex gap-1.5" role="group" aria-label="เลือกขนาด CIDR">
            {(['16', '24', '28'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                aria-pressed={selected === key}
                className={`whitespace-nowrap rounded-xl px-3 py-1.5 font-mono text-xs font-extrabold transition-colors cursor-pointer ${
                  selected === key
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                /{key}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Geometric CIDR Bit Split SVG */}
        <svg
          viewBox="0 0 640 120"
          className="h-auto w-full"
          role="img"
          aria-label={`แผนผังการแบ่งบิตของ ${preset.cidr}`}
        >
          <rect
            x="16"
            y="14"
            width="608"
            height="92"
            rx="16"
            className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800"
            strokeWidth="2"
          />

          {/* Network Prefix Portion */}
          <rect
            x="34"
            y="34"
            width={selected === '16' ? 286 : selected === '24' ? 428 : 500}
            height="42"
            rx="10"
            className="fill-sky-100 stroke-sky-500 dark:fill-sky-500/20"
            strokeWidth="2"
          />
          <text
            x={34 + (selected === '16' ? 143 : selected === '24' ? 214 : 250)}
            y="59"
            textAnchor="middle"
            className="fill-sky-800 font-mono text-[11px] font-extrabold dark:fill-sky-300"
          >
            Network Prefix ({selected} bits คงที่)
          </text>

          {/* Host Portion */}
          <rect
            x={34 + (selected === '16' ? 294 : selected === '24' ? 436 : 508)}
            y="34"
            width={selected === '16' ? 278 : selected === '24' ? 136 : 64}
            height="42"
            rx="10"
            className="fill-amber-100 stroke-amber-500 dark:fill-amber-500/20"
            strokeWidth="2"
          />
          <text
            x={
              34 +
              (selected === '16' ? 294 + 139 : selected === '24' ? 436 + 68 : 508 + 32)
            }
            y="59"
            textAnchor="middle"
            className="fill-amber-900 font-mono text-[10.5px] font-extrabold dark:fill-amber-300"
          >
            {selected === '28' ? '4 bits' : `Host (${32 - Number(selected)} bits)`}
          </text>

          <text
            x="320"
            y="95"
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[10px] font-bold dark:fill-slate-400"
          >
            ช่วง IP ทั้งหมด: {preset.rangeText}
          </text>
        </svg>

        {/* Live Readout Grid */}
        <div key={selected} className="animate-pop-in mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              CIDR Notation
            </div>
            <div className="mt-1 font-mono text-base font-extrabold text-slate-900 dark:text-white">
              {preset.cidr}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              IP ทั้งหมดในวง
            </div>
            <div className="mt-1 font-mono text-base font-extrabold text-sky-600 dark:text-sky-400">
              {preset.totalIps.toLocaleString()} IPs
            </div>
          </div>
          <div className="rounded-xl bg-amber-50/70 p-3.5 dark:bg-amber-500/10">
            <div className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
              ใช้ได้จริงใน AWS Subnet
            </div>
            <div className="mt-1 font-mono text-base font-extrabold text-amber-700 dark:text-amber-300">
              {preset.usableIps.toLocaleString()} IPs
            </div>
          </div>
        </div>

        <LabelBlock
          label="เหมาะกับงานแบบไหน"
          tone="sky"
          className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2.5 dark:bg-slate-900"
        >
          <strong>{preset.roleTh}</strong> — {preset.usageTh}
        </LabelBlock>
      </div>

      {/* AWS 5 Reserved IPs Callout */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-indigo-200 bg-indigo-50/60 px-4 py-3 text-xs leading-relaxed text-indigo-950 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-100">
        <Info className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-300" />
        <p>
          <strong>จุดออกสอบบ่อย:</strong> ทุก AWS Subnet จองไว้ <strong>5 IP เสมอ</strong>{' '}
          (4 ตัวแรกสำหรับระบบ + ตัวสุดท้ายสำหรับ Broadcast)
        </p>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          หากสร้าง AWS Subnet ขนาด /24 (256 IP) จะมี IP ใช้งานได้จริงกี่ตัว?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {CIDR_QUIZ_OPTIONS.map((opt, idx) => (
            <button
              key={opt.label}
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
              {opt.label}
            </button>
          ))}
        </div>
        {quizChoice !== null && (
          <div className="mt-3 text-xs font-bold leading-relaxed">
            {quizChoice === 1 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {CIDR_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                {CIDR_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
