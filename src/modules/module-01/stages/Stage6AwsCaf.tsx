import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

interface CafPerspective {
  id: string;
  name: string;
  group: 'business' | 'technical';
  roleTh: string;
  focusTh: string;
  startAngle: number;
  endAngle: number;
}

const CAF_PERSPECTIVES: CafPerspective[] = [
  {
    id: 'business',
    name: 'Business',
    group: 'business',
    roleTh: 'ผู้บริหาร · ฝ่ายการเงิน CFO',
    focusTh: 'วางกลยุทธ์ให้การขึ้น Cloud\nสร้างคุณค่าทางธุรกิจและคุ้มค่าการลงทุน',
    startAngle: -150,
    endAngle: -90,
  },
  {
    id: 'people',
    name: 'People',
    group: 'business',
    roleTh: 'ฝ่ายบุคคล HR · หัวหน้าทีม',
    focusTh: 'พัฒนาทักษะ Cloud ให้พนักงาน\nและปรับวัฒนธรรมการทำงานในองค์กร',
    startAngle: 150,
    endAngle: 210,
  },
  {
    id: 'governance',
    name: 'Governance',
    group: 'business',
    roleTh: 'ทีมคุมงบ · ผู้จัดการโครงการ PMO',
    focusTh: 'กำกับดูแลงบประมาณ บริหารความเสี่ยง\nและจัดลำดับความสำคัญของ Project',
    startAngle: 90,
    endAngle: 150,
  },
  {
    id: 'platform',
    name: 'Platform',
    group: 'technical',
    roleTh: 'CTO · Solutions Architect',
    focusTh: 'ออกแบบสถาปัตยกรรมและโครงสร้างระบบ\nบน Cloud ให้รองรับการใช้งานจริง',
    startAngle: -90,
    endAngle: -30,
  },
  {
    id: 'security',
    name: 'Security',
    group: 'technical',
    roleTh: 'CISO · ทีม Cybersecurity',
    focusTh: 'วางระบบความปลอดภัย ควบคุมสิทธิ์\nและป้องกันข้อมูลรั่วไหลทั่วทั้งระบบ',
    startAngle: -30,
    endAngle: 30,
  },
  {
    id: 'operations',
    name: 'Operations',
    group: 'technical',
    roleTh: 'ทีม IT Ops · SysAdmin',
    focusTh: 'ดูแลระบบที่รันอยู่ทุกวัน คอยเฝ้าระวัง\nแบ็กอัป และกู้คืนเมื่อเกิดเหตุขัดข้อง',
    startAngle: 30,
    endAngle: 90,
  },
];

const SORT_ITEMS: { id: string; label: string; group: 'business' | 'technical' }[] = [
  { id: 'people', label: 'People · พัฒนาทักษะพนักงาน', group: 'business' },
  { id: 'security', label: 'Security · ความปลอดภัยไซเบอร์', group: 'technical' },
  { id: 'governance', label: 'Governance · กำกับดูแลงบและความเสี่ยง', group: 'business' },
  { id: 'operations', label: 'Operations · ดูแลรันระบบประจำวัน', group: 'technical' },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createWedgePath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngle: number,
  endAngle: number
) {
  const gap = 2.2;
  const a1 = startAngle + gap;
  const a2 = endAngle - gap;
  const p1 = polarToCartesian(cx, cy, outerR, a1);
  const p2 = polarToCartesian(cx, cy, outerR, a2);
  const p3 = polarToCartesian(cx, cy, innerR, a2);
  const p4 = polarToCartesian(cx, cy, innerR, a1);
  return `M ${p1.x} ${p1.y} A ${outerR} ${outerR} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${innerR} ${innerR} 0 0 0 ${p4.x} ${p4.y} Z`;
}

export function Stage6AwsCaf({ onComplete }: StageProps) {
  const [selectedId, setSelectedId] = useState<string>('business');
  const [sortedAnswers, setSortedAnswers] = useState<Record<string, 'business' | 'technical'>>({});

  const selected = CAF_PERSPECTIVES.find((p) => p.id === selectedId) ?? CAF_PERSPECTIVES[0];
  const allSortedCorrect = SORT_ITEMS.every((item) => sortedAnswers[item.id] === item.group);

  const handleSort = (id: string, group: 'business' | 'technical') => {
    const next = { ...sortedAnswers, [id]: group };
    setSortedAnswers(next);
    if (SORT_ITEMS.every((item) => next[item.id] === item.group)) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        วางแผนย้ายองค์กรขึ้น Cloud ครบ 6 มุมมองด้วย <GlossaryTerm id="aws-caf">AWS CAF</GlossaryTerm>{' '}
        แบ่งเป็นฝั่ง <GlossaryTerm id="caf-business-perspectives">Business</GlossaryTerm> และ{' '}
        <GlossaryTerm id="caf-technical-perspectives">Technical</GlossaryTerm>
        <br className="hidden sm:inline" /> กดคลิกแต่ละส่วนของวงล้อเพื่อดูรายละเอียดได้เลย
      </p>

      {/* Interactive 6-Slice SVG Wheel + Detail Panel */}
      <div className="grid items-center gap-6 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="md:col-span-3">
          <svg viewBox="0 0 360 280" className="mx-auto h-auto w-full max-w-sm" role="img" aria-label="วงล้อ 6 มุมมอง AWS CAF">
            {/* Side headers */}
            <text x="48" y="24" textAnchor="middle" className="fill-amber-600 text-[11px] font-extrabold dark:fill-amber-400">
              BUSINESS
            </text>
            <text x="312" y="24" textAnchor="middle" className="fill-sky-600 text-[11px] font-extrabold dark:fill-sky-400">
              TECHNICAL
            </text>

            {/* Center Divider */}
            <line
              x1="180"
              y1="14"
              x2="180"
              y2="266"
              strokeDasharray="4 4"
              className="stroke-slate-200 dark:stroke-slate-700"
              strokeWidth="1.5"
            />

            {CAF_PERSPECTIVES.map((p) => {
              const isSelected = selectedId === p.id;
              const isBusiness = p.group === 'business';
              const midAngle = (p.startAngle + p.endAngle) / 2;
              const labelPos = polarToCartesian(180, 140, 86, midAngle);
              const path = createWedgePath(180, 140, 48, isSelected ? 124 : 116, p.startAngle, p.endAngle);

              const fillClass = isBusiness
                ? isSelected
                  ? 'fill-amber-500'
                  : 'fill-amber-100 hover:fill-amber-200 dark:fill-amber-500/25 dark:hover:fill-amber-500/40'
                : isSelected
                  ? 'fill-sky-500'
                  : 'fill-sky-100 hover:fill-sky-200 dark:fill-sky-500/25 dark:hover:fill-sky-500/40';

              const textClass = isSelected
                ? 'fill-white'
                : isBusiness
                  ? 'fill-amber-950 dark:fill-amber-100'
                  : 'fill-sky-950 dark:fill-sky-100';

              return (
                <g
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(p.id);
                    }
                  }}
                  className="cursor-pointer transition-all focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`เลือกมุมมอง ${p.name}`}
                >
                  <path d={path} className={`${fillClass} transition-all duration-200`} />
                  <text
                    x={labelPos.x}
                    y={labelPos.y + 4}
                    textAnchor="middle"
                    className={`pointer-events-none text-[11px] font-extrabold ${textClass}`}
                  >
                    {p.name}
                  </text>
                </g>
              );
            })}

            {/* Center Hub */}
            <circle cx="180" cy="140" r="40" className="fill-slate-900 dark:fill-slate-800" />
            <text x="180" y="137" textAnchor="middle" className="fill-white text-[12px] font-extrabold">
              AWS CAF
            </text>
            <text x="180" y="152" textAnchor="middle" className="fill-amber-400 text-[9px] font-bold">
              6 Perspectives
            </text>
          </svg>
        </div>

        {/* Active Perspective Detail Card */}
        <div
          key={selected.id}
          className="animate-pop-in rounded-2xl border border-slate-200 bg-slate-50 p-5 md:col-span-2 dark:border-slate-700 dark:bg-slate-900"
        >
          <span
            className={`inline-block rounded-lg px-2.5 py-0.5 text-[11px] font-extrabold ${
              selected.group === 'business'
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                : 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300'
            }`}
          >
            {selected.group === 'business' ? 'Business Capability' : 'Technical Capability'}
          </span>
          <h3 className="mt-2.5 text-lg font-extrabold text-slate-900 dark:text-white">
            {selected.name}
          </h3>
          <p className="mt-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {selected.roleTh}
          </p>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {selected.focusTh}
          </p>
        </div>
      </div>

      {/* Mini Sorting Game */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
          มินิเกมจัดกลุ่มก่อนลุยด่านบอส · เลือกให้ถูกครบ 4 ข้อ
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {SORT_ITEMS.map((item) => {
            const picked = sortedAnswers[item.id];
            const isRight = picked === item.group;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {item.label}
                </div>
                <div className="mt-2 flex gap-2">
                  {(['business', 'technical'] as const).map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => handleSort(item.id, grp)}
                      className={`flex-1 whitespace-nowrap rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        picked === grp
                          ? isRight
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-amber-100 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {grp === 'business' ? 'Business' : 'Technical'}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        {allSortedCorrect && (
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            ครบทั้ง 6 ด่านแล้ว! คุณพร้อมลุยด่านบอสของ Module 1 แล้วครับ
          </div>
        )}
      </div>
    </div>
  );
}
