import { useState } from 'react';
import { CheckCircle2, Globe, Lock, ShieldCheck, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type FlowMode = 'public' | 'private';

const VPC_QUIZ_OPTIONS = [
  {
    label: 'Internet Gateway (IGW)',
    feedback: 'IGW ให้ Public Subnet รับ-ส่งเน็ตสองทางครับ แต่ถ้าให้ Private Subnet ออกเน็ตขาเดียวต้องใช้ NAT Gateway',
  },
  {
    label: 'NAT Gateway',
    feedback: 'เป๊ะเลย! NAT Gateway ให้เครื่องใน Private Subnet ออกเน็ตไปโหลด Patch ได้ โดยคนนอกเจาะเข้ามาไม่ได้',
  },
  {
    label: 'VPC Peering',
    feedback: 'VPC Peering ใช้เชื่อม 2 VPC คุยกันภายในครับ ไม่ได้ใช้พา Private Subnet ออกอินเทอร์เน็ต',
  },
  {
    label: 'Network ACL',
    feedback: 'Network ACL คือ Firewall ระดับ Subnet ครับ ส่วนตัวพา Private Subnet ออกเน็ตขาเดียวคือ NAT Gateway',
  },
];

export function Stage2AmazonVpc({ onComplete }: StageProps) {
  const [flowMode, setFlowMode] = useState<FlowMode>('public');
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
        <GlossaryTerm id="amazon-vpc">Amazon VPC</GlossaryTerm> แบ่งโซนเป็น{' '}
        <GlossaryTerm id="subnet">Public &amp; Private Subnets</GlossaryTerm> คุมเส้นทางด้วย{' '}
        <GlossaryTerm id="route-table">Route Table</GlossaryTerm>{' '}
        <br className="hidden sm:inline" />
        เชื่อมออกโลกภายนอกผ่าน <GlossaryTerm id="internet-gateway">Internet Gateway</GlossaryTerm> และ{' '}
        <GlossaryTerm id="nat-gateway">NAT Gateway</GlossaryTerm>
      </p>

      {/* Interactive VPC Architecture & Route Table Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFlowMode('public')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                flowMode === 'public'
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              Public Subnet → IGW
            </button>
            <button
              type="button"
              onClick={() => setFlowMode('private')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                flowMode === 'private'
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              Private Subnet → NAT → IGW
            </button>
          </div>

          <span className="whitespace-nowrap rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            VPC: 10.0.0.0/16
          </span>
        </div>

        {/* Clean Geometric VPC Topology SVG */}
        <svg
          viewBox="0 0 640 200"
          className="h-auto w-full"
          role="img"
          aria-label="แผนผัง Amazon VPC แสดงเส้นทาง Public Subnet และ Private Subnet"
        >
          {/* Internet Cloud */}
          <rect
            x="14"
            y="66"
            width="92"
            height="68"
            rx="14"
            className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70"
            strokeWidth="2.2"
          />
          <text x="60" y="96" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Internet
          </text>
          <text x="60" y="114" textAnchor="middle" className="fill-sky-700 font-mono text-[9.5px] font-bold dark:fill-sky-300">
            0.0.0.0/0
          </text>

          {/* VPC Boundary */}
          <rect
            x="154"
            y="14"
            width="472"
            height="172"
            rx="18"
            className="fill-slate-50 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <text x="174" y="36" className="fill-slate-500 font-mono text-[10.5px] font-extrabold dark:fill-slate-400">
            Amazon VPC · 10.0.0.0/16
          </text>

          {/* Internet Gateway on VPC edge */}
          <rect
            x="130"
            y="78"
            width="54"
            height="44"
            rx="10"
            className="fill-amber-500 stroke-amber-700"
            strokeWidth="2"
          />
          <text x="157" y="104" textAnchor="middle" className="fill-slate-950 text-[10.5px] font-black">
            IGW
          </text>

          {/* Link Internet <-> IGW */}
          <line x1="106" y1="100" x2="130" y2="100" stroke="#0EA5E9" strokeWidth="3" />

          {/* Public Subnet Box */}
          <rect
            x="212"
            y="50"
            width="184"
            height="118"
            rx="14"
            className={
              flowMode === 'public'
                ? 'fill-amber-50 stroke-amber-500 dark:fill-amber-500/15'
                : 'fill-white stroke-slate-300 dark:fill-slate-950 dark:stroke-slate-700'
            }
            strokeWidth="2.2"
          />
          <text x="304" y="70" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Public Subnet · 10.0.1.0/24
          </text>

          {/* Web Server inside Public Subnet */}
          <rect x="228" y="82" width="152" height="32" rx="8" className="fill-amber-500" />
          <text x="304" y="102" textAnchor="middle" className="fill-slate-950 text-[10.5px] font-extrabold">
            Web Server (EC2)
          </text>

          {/* NAT Gateway inside Public Subnet */}
          <rect
            x="228"
            y="124"
            width="152"
            height="32"
            rx="8"
            className={
              flowMode === 'private'
                ? 'fill-emerald-500'
                : 'fill-slate-200 dark:fill-slate-800'
            }
          />
          <text
            x="304"
            y="144"
            textAnchor="middle"
            className={`text-[10.5px] font-extrabold ${
              flowMode === 'private' ? 'fill-white' : 'fill-slate-600 dark:fill-slate-400'
            }`}
          >
            NAT Gateway
          </text>

          {/* Private Subnet Box */}
          <rect
            x="426"
            y="50"
            width="182"
            height="118"
            rx="14"
            className={
              flowMode === 'private'
                ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-500/15'
                : 'fill-white stroke-slate-300 dark:fill-slate-950 dark:stroke-slate-700'
            }
            strokeWidth="2.2"
          />
          <text x="517" y="70" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
            Private Subnet · 10.0.2.0/24
          </text>
          <rect x="442" y="96" width="150" height="44" rx="10" className="fill-slate-800 dark:fill-slate-700" />
          <text x="517" y="116" textAnchor="middle" className="fill-white text-[10.5px] font-extrabold">
            Database / App Server
          </text>
          <text x="517" y="131" textAnchor="middle" className="fill-emerald-300 text-[9px] font-bold">
            ไม่มี Public IP · ซ่อนจากเน็ต
          </text>

          {/* Animated Flow Lines */}
          {flowMode === 'public' ? (
            <line
              x1="184"
              y1="98"
              x2="228"
              y2="98"
              stroke="#F59E0B"
              strokeWidth="3.5"
              strokeDasharray="6 3"
            />
          ) : (
            <>
              <line
                x1="442"
                y1="140"
                x2="380"
                y2="140"
                stroke="#10B981"
                strokeWidth="3.5"
                strokeDasharray="6 3"
              />
              <path
                d="M 228 140 H 200 V 104 H 184"
                fill="none"
                stroke="#10B981"
                strokeWidth="3.5"
                strokeDasharray="6 3"
              />
            </>
          )}
        </svg>

        {/* Live Route Table Readout */}
        <div
          key={flowMode}
          className="animate-pop-in mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-4 py-3 text-xs dark:bg-slate-900"
        >
          <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
            <ShieldCheck className="h-4 w-4 shrink-0 text-amber-500" />
            {flowMode === 'public'
              ? 'Public Route Table: ส่ง 0.0.0.0/0 ตรงไปที่ Internet Gateway (รับ-ส่งเน็ตสองทาง)'
              : 'Private Route Table: ส่ง 0.0.0.0/0 ผ่าน NAT Gateway (ออกเน็ตขาเดียว ห้ามคนนอกเข้า)'}
          </div>
          <span className="whitespace-nowrap rounded-lg bg-slate-200/80 px-2.5 py-1 font-mono text-[11px] font-extrabold text-slate-800 dark:bg-slate-800 dark:text-amber-300">
            {flowMode === 'public' ? '0.0.0.0/0 → igw-id' : '0.0.0.0/0 → nat-id'}
          </span>
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          เครื่องใน Private Subnet อยากออกเน็ตโหลด Patch แต่ไม่ให้คนนอกเข้า ใช้ตัวใด?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {VPC_QUIZ_OPTIONS.map((opt, idx) => (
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
                {VPC_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                {VPC_QUIZ_OPTIONS[quizChoice].feedback}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
