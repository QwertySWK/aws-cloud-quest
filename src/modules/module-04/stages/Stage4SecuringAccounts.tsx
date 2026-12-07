import { useState } from 'react';
import { CheckCircle2, FileSearch, Flame, Shield } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type DefenseKey = 'cloudtrail' | 'shield' | 'waf';

const DEFENSES: { key: DefenseKey; name: string; icon: typeof Shield; descTh: string }[] = [
  {
    key: 'cloudtrail',
    name: 'AWS CloudTrail',
    icon: FileSearch,
    descTh: 'บันทึกประวัติการเรียก API ทั้งหมด\nเช็กได้ทันทีว่าใครทำอะไรเมื่อไร',
  },
  {
    key: 'shield',
    name: 'AWS Shield',
    icon: Shield,
    descTh: 'ป้องกันการโจมตีแบบ DDoS\nเปิดฟรีอัตโนมัติให้ทุกบัญชี AWS',
  },
  {
    key: 'waf',
    name: 'AWS WAF',
    icon: Flame,
    descTh: 'ไฟร์วอลล์สำหรับเว็บแอปพลิเคชัน\nบล็อก SQL Injection และ XSS',
  },
];

const SCENARIOS: { id: string; text: string; answer: DefenseKey }[] = [
  { id: 'd1', text: 'มีคนแอบลบถัง S3 เมื่อคืน อยากเปิดเช็กประวัติว่า IAM User คนไหนเป็นคนสั่งลบ', answer: 'cloudtrail' },
  { id: 'd2', text: 'เว็บโดนยิง Traffic ปลอมจำนวนมหาศาลแบบ DDoS พยายามทำให้ระบบล่ม', answer: 'shield' },
  { id: 'd3', text: 'มีแฮกเกอร์พยายามส่งโค้ด SQL Injection เข้ามาผ่านช่องค้นหาหน้าเว็บ', answer: 'waf' },
];

export function Stage4SecuringAccounts({ onComplete }: StageProps) {
  const [answers, setAnswers] = useState<Record<string, DefenseKey>>({});

  const allCorrect = SCENARIOS.every((s) => answers[s.id] === s.answer);

  const handlePick = (id: string, key: DefenseKey) => {
    const next = { ...answers, [id]: key };
    setAnswers(next);
    if (SCENARIOS.every((s) => next[s.id] === s.answer)) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        นอกจากคุมสิทธิ์ด้วย IAM และ Organizations แล้ว AWS ยังมีเกราะป้องกันและตรวจสอบบัญชี{' '}
        <br className="hidden sm:inline" />
        ได้แก่ <GlossaryTerm id="aws-cloudtrail">CloudTrail</GlossaryTerm>,{' '}
        <GlossaryTerm id="aws-shield">AWS Shield</GlossaryTerm> และ{' '}
        <GlossaryTerm id="aws-waf">AWS WAF</GlossaryTerm>
      </p>

      {/* 3 Defense Tool Cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        {DEFENSES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.key}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/40"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="mt-2.5 whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">
                {item.name}
              </h3>
              <p className="mt-1 whitespace-pre-line text-left text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.descTh}
              </p>
            </div>
          );
        })}
      </div>

      {/* 3-Scenario Matcher */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="text-xs font-extrabold text-sky-800 dark:text-sky-300">
          มินิเกมเลือกเกราะป้องกันให้ถูกสถานการณ์ · ตอบถูกครบ 3 ข้อ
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
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {DEFENSES.map((d) => (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => handlePick(sc.id, d.key)}
                      className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                        chosen === d.key
                          ? isRight
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-amber-100 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {d.name}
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
            เยี่ยมมาก! คุณแยก CloudTrail, Shield และ WAF ได้แม่นยำแล้ว
          </div>
        )}
      </div>
    </div>
  );
}
