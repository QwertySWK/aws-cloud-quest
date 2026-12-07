import { useState } from 'react';
import { BarChart3, BellRing, Calculator, CheckCircle2, FileSpreadsheet } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type ToolKey = 'calculator' | 'explorer' | 'budgets' | 'cur';

const TOOLS: { key: ToolKey; name: string; icon: typeof Calculator; whenTh: string; accent: string }[] = [
  {
    key: 'calculator',
    name: 'Pricing Calculator',
    icon: Calculator,
    whenTh: 'ประเมินงบประมาณล่วงหน้า\nก่อนเริ่มสร้างระบบจริงบน AWS',
    accent: 'text-sky-600 bg-sky-100 dark:bg-sky-500/20 dark:text-sky-300',
  },
  {
    key: 'explorer',
    name: 'Cost Explorer',
    icon: BarChart3,
    whenTh: 'ดูกราฟค่าใช้จ่ายย้อนหลัง 12 เดือน\nพร้อมคาดการณ์แนวโน้มในอนาคต',
    accent: 'text-amber-600 bg-amber-100 dark:bg-amber-500/20 dark:text-amber-300',
  },
  {
    key: 'budgets',
    name: 'AWS Budgets',
    icon: BellRing,
    whenTh: 'ตั้งเพดานงบและส่งแจ้งเตือนทันที\nเมื่อยอดใช้จ่ายกำลังจะเกินงบ',
    accent: 'text-rose-600 bg-rose-100 dark:bg-rose-500/20 dark:text-rose-300',
  },
  {
    key: 'cur',
    name: 'Cost & Usage Report',
    icon: FileSpreadsheet,
    whenTh: 'ไฟล์บิลละเอียดสุดระดับรายชั่วโมง\nส่งออกลง S3 เพื่อนำไปทำ BI ต่อ',
    accent: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-500/20 dark:text-emerald-300',
  },
];

const SCENARIOS: { id: string; text: string; answer: ToolKey }[] = [
  {
    id: 't1',
    text: 'อยากให้ส่งอีเมลเตือนทันทีถ้าค่าใช้จ่ายเดือนนี้กำลังจะเกิน $500',
    answer: 'budgets',
  },
  {
    id: 't2',
    text: 'ก่อนเริ่มโปรเจกต์ อยากประเมินว่าเปิด EC2 3 เครื่อง + RDS 1 ตัวจะเสียเดือนละเท่าไร',
    answer: 'calculator',
  },
  {
    id: 't3',
    text: 'อยากเปิดดูกราฟว่า 6 เดือนที่ผ่านมาบริการ AWS ตัวไหนกินงบเยอะสุด',
    answer: 'explorer',
  },
  {
    id: 't4',
    text: 'ทีมบัญชีอยากได้ไฟล์บิลละเอียดระดับรายชั่วโมงไปวิเคราะห์ต่อ',
    answer: 'cur',
  },
];

export function Stage4BillingTools({ onComplete }: StageProps) {
  const [answers, setAnswers] = useState<Record<string, ToolKey>>({});

  const allCorrect = SCENARIOS.every((s) => answers[s.id] === s.answer);

  const handlePick = (scenarioId: string, tool: ToolKey) => {
    const next = { ...answers, [scenarioId]: tool };
    setAnswers(next);
    if (SCENARIOS.every((s) => next[s.id] === s.answer)) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        ข้อสอบชอบถามให้เลือกเครื่องมือคุมงบให้ถูกงาน ระหว่าง 4 ตัวหลักคือ
        <br className="hidden sm:inline" />{' '}
        <GlossaryTerm id="aws-pricing-calculator">Pricing Calculator</GlossaryTerm>,{' '}
        <GlossaryTerm id="aws-cost-explorer">Cost Explorer</GlossaryTerm>,{' '}
        <GlossaryTerm id="aws-budgets">AWS Budgets</GlossaryTerm> และ{' '}
        <GlossaryTerm id="aws-cur">Cost & Usage Report</GlossaryTerm>
      </p>

      {/* 4 Clean Iconic Tool Cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          return (
            <div
              key={tool.key}
              className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/40"
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tool.accent}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">{tool.name}</h3>
                <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {tool.whenTh}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4-Scenario Tool Matcher Micro-Game */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="text-xs font-extrabold text-sky-800 dark:text-sky-300">
          มินิเกมเลือกเครื่องมือให้ถูกงาน · ตอบถูกครบทั้ง 4 ข้อ
        </div>
        <div className="mt-3 space-y-2.5">
          {SCENARIOS.map((sc, idx) => {
            const chosen = answers[sc.id];
            const isRight = chosen === sc.answer;
            return (
              <div
                key={sc.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
              >
                <p className="text-left text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-200">
                  {idx + 1}. {sc.text}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {TOOLS.map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => handlePick(sc.id, t.key)}
                      className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                        chosen === t.key
                          ? isRight
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-amber-100 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                  {chosen && (
                    <span
                      className={`text-xs font-bold ${
                        isRight ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                      }`}
                    >
                      {isRight ? '✓ ถูก' : '✗ ลองใหม่'}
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
            เยี่ยมมาก! คุณแยกเครื่องมือคุมค่าใช้จ่าย AWS ทั้ง 4 ตัวได้แม่นยำแล้ว
          </div>
        )}
      </div>
    </div>
  );
}
