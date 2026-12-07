import { useState } from 'react';
import { Building2, CheckCircle2, Cloud, GitMerge } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type DeploymentKey = 'cloud' | 'onprem' | 'hybrid';

const DEPLOYMENTS: Record<
  DeploymentKey,
  {
    title: string;
    whenToUse: string;
    pros: string;
  }
> = {
  cloud: {
    title: 'Cloud-based',
    whenToUse: 'Startup สร้างแอปใหม่ตั้งแต่ศูนย์ หรือบริษัทที่ย้ายระบบเดิมทั้งหมดขึ้น Cloud แล้ว',
    pros: 'คล่องตัวสูงสุด ไม่มีภาระดูแลห้องเซิร์ฟเวอร์เลย',
  },
  onprem: {
    title: 'On-Premises',
    whenToUse: 'หน่วยงานที่มีข้อกำหนดกฎหมายห้ามข้อมูลออกนอกอาคาร หรือมีเครื่องเดิมที่ยังต้องใช้งานอยู่',
    pros: 'ควบคุมเครื่องจริงได้เองทั้งหมด แต่ขาดความยืดหยุ่นแบบ Cloud',
  },
  hybrid: {
    title: 'Hybrid',
    whenToUse: 'ธนาคารหรือองค์กรใหญ่ที่ค่อยๆ ย้ายขึ้น Cloud โดยเก็บข้อมูลลับไว้ในตึกและใช้ Cloud ช่วยประมวลผล',
    pros: 'ได้ข้อดีของทั้งสองฝั่ง ย้ายระบบได้ทีละขั้นไม่สะดุด',
  },
};

const SCENARIOS: { id: string; text: string; answer: DeploymentKey }[] = [
  {
    id: 's1',
    text: 'แอปสตาร์ทอัพส่งอาหารเปิดใหม่ ไม่มีห้อง Server เองเลย ต้องการรันเว็บและ Database บน AWS ทั้งหมด',
    answer: 'cloud',
  },
  {
    id: 's2',
    text: 'ธนาคารมี Database ลูกค้าเก่าอยู่ในสำนักงานใหญ่ แต่อยากเชื่อมหน้าเว็บโปรโมชันบน AWS มาใช้งานร่วมกัน',
    answer: 'hybrid',
  },
  {
    id: 's3',
    text: 'หน่วยงานความมั่นคงมีกฎหมายบังคับให้เก็บและประมวลผล Data ทั้งหมดบนเครื่อง Server ภายในอาคารเท่านั้น',
    answer: 'onprem',
  },
];

export function Stage3DeploymentModels({ onComplete }: StageProps) {
  const [selected, setSelected] = useState<DeploymentKey>('hybrid');
  const [answers, setAnswers] = useState<Record<string, DeploymentKey>>({});

  const allCorrect = SCENARIOS.every((s) => answers[s.id] === s.answer);

  const handlePick = (scenarioId: string, choice: DeploymentKey) => {
    const next = { ...answers, [scenarioId]: choice };
    setAnswers(next);
    if (SCENARIOS.every((s) => next[s.id] === s.answer)) {
      onComplete();
    }
  };

  const active = DEPLOYMENTS[selected];

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        รูปแบบการวางระบบมี 3 แบบคือ{' '}
        <GlossaryTerm id="cloud-based-deployment">Cloud-based</GlossaryTerm>,{' '}
        <GlossaryTerm id="on-premises">On-Premises</GlossaryTerm> และ{' '}
        <GlossaryTerm id="hybrid-deployment">Hybrid</GlossaryTerm> กดสลับเพื่อดูแผนผังการทำงานของแต่ละแบบ
      </p>

      {/* Switcher */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {(
          [
            { key: 'cloud', label: 'Cloud-based', icon: Cloud },
            { key: 'onprem', label: 'On-Premises', icon: Building2 },
            { key: 'hybrid', label: 'Hybrid', icon: GitMerge },
          ] as const
        ).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelected(key)}
            className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border-2 p-3 text-sm font-extrabold transition-all cursor-pointer ${
              selected === key
                ? 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Icon className="h-4 w-4 text-amber-500" />
            {label}
          </button>
        ))}
      </div>

      {/* SVG Diagram */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/50">
        <svg viewBox="0 0 640 155" className="h-auto w-full">
          <rect
            x="30"
            y="22"
            width="210"
            height="110"
            rx="16"
            className={`transition-all ${
              selected === 'onprem' || selected === 'hybrid'
                ? 'fill-sky-100 stroke-sky-500 dark:fill-sky-950/70'
                : 'fill-slate-100 stroke-slate-300 opacity-35 dark:fill-slate-800 dark:stroke-slate-700'
            }`}
            strokeWidth="2.5"
          />
          <text x="135" y="70" textAnchor="middle" className="fill-slate-900 text-[13px] font-extrabold dark:fill-white">
            On-Premises
          </text>
          <text x="135" y="92" textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-300">
            Datacenter ภายในองค์กร
          </text>

          <line
            x1="250"
            y1="77"
            x2="390"
            y2="77"
            strokeWidth="3"
            strokeDasharray={selected === 'hybrid' ? '8 4' : '4 8'}
            className={
              selected === 'hybrid'
                ? 'stroke-amber-500'
                : 'stroke-slate-300 opacity-30 dark:stroke-slate-700'
            }
          />
          {selected === 'hybrid' && (
            <>
              <rect x="275" y="61" width="90" height="32" rx="8" className="fill-amber-500" />
              <text x="320" y="81" textAnchor="middle" className="fill-white text-[10px] font-extrabold">
                เชื่อมต่อกัน
              </text>
            </>
          )}

          <rect
            x="400"
            y="22"
            width="210"
            height="110"
            rx="16"
            className={`transition-all ${
              selected === 'cloud' || selected === 'hybrid'
                ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/60'
                : 'fill-slate-100 stroke-slate-300 opacity-35 dark:fill-slate-800 dark:stroke-slate-700'
            }`}
            strokeWidth="2.5"
          />
          <text x="505" y="70" textAnchor="middle" className="fill-slate-900 text-[13px] font-extrabold dark:fill-white">
            AWS Cloud
          </text>
          <text x="505" y="92" textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-300">
            ทรัพยากรบนคลาวด์
          </text>
        </svg>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-900">
            <span className="font-bold text-amber-600 dark:text-amber-400">เหมาะกับใคร: </span>
            <span className="text-slate-700 dark:text-slate-300">{active.whenToUse}</span>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-900">
            <span className="font-bold text-emerald-600 dark:text-emerald-400">จุดเด่น: </span>
            <span className="text-slate-700 dark:text-slate-300">{active.pros}</span>
          </div>
        </div>
      </div>

      {/* 3-Card Scenario Sorting Micro-game */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="text-xs font-extrabold text-sky-800 dark:text-sky-300">
          มินิเกมจับคู่สถานการณ์ · เลือกให้ถูกครบทั้ง 3 ข้อ
        </div>
        <div className="mt-3 space-y-2.5">
          {SCENARIOS.map((sc, i) => {
            const chosen = answers[sc.id];
            const isRight = chosen === sc.answer;
            return (
              <div
                key={sc.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
              >
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {i + 1}. {sc.text}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {(
                    [
                      { k: 'cloud', label: 'Cloud-based' },
                      { k: 'onprem', label: 'On-Premises' },
                      { k: 'hybrid', label: 'Hybrid' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.k}
                      type="button"
                      onClick={() => handlePick(sc.id, btn.k)}
                      className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        chosen === btn.k
                          ? isRight
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-amber-100 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                  {chosen && (
                    <span
                      className={`text-xs font-bold ${
                        isRight ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                      }`}
                    >
                      {isRight ? '✓ ถูกต้อง' : '✗ ลองดูใหม่'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {allCorrect && (
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            ยอดเยี่ยม! คุณแยก Deployment Models ทั้ง 3 แบบได้แม่นยำแล้ว
          </div>
        )}
      </div>
    </div>
  );
}
