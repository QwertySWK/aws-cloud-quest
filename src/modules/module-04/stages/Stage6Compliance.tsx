import { useState } from 'react';
import { Award, CheckCircle2, ClipboardCheck, FileCheck2, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

const STANDARDS = [
  { name: 'ISO 27001', desc: 'มาตรฐานสากลด้านระบบบริหารจัดการความมั่นคงปลอดภัยสารสนเทศ' },
  { name: 'SOC 1 / 2 / 3', desc: 'รายงานตรวจสอบการควบคุมระบบและความปลอดภัยของศูนย์ข้อมูล' },
  { name: 'PCI-DSS', desc: 'มาตรฐานความปลอดภัยสำหรับระบบที่จัดเก็บหรือประมวลผลบัตรเครดิต' },
  { name: 'HIPAA / GDPR', desc: 'ข้อกำหนดคุ้มครองข้อมูลสุขภาพและข้อมูลส่วนบุคคล' },
];

export function Stage6Compliance({ onComplete }: StageProps) {
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 0) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        การผ่านมาตรฐาน Compliance เป็นความรับผิดชอบร่วมกันเช่นกัน โดยคุณสามารถดาวน์โหลดใบรับรองมาตรฐานของ AWS ได้เองทันทีผ่าน{' '}
        <GlossaryTerm id="aws-artifact">AWS Artifact</GlossaryTerm> และติดตามการตั้งค่าทรัพยากรด้วย{' '}
        <strong>AWS Config</strong>
      </p>

      {/* 2 Key Compliance Services */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
            <FileCheck2 className="h-5 w-5 text-amber-500" />
            AWS Artifact
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            พอร์ทัลแบบ Self-service สำหรับดาวน์โหลดเอกสารรายงานการตรวจสอบและใบรับรอง Compliance ของ AWS ไปส่งให้ผู้ตรวจสอบบัญชีหรือหน่วยงานกำกับดูแล
          </p>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
            <ClipboardCheck className="h-5 w-5 text-sky-500" />
            AWS Config
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            คอยตรวจสอบและบันทึกประวัติการเปลี่ยนแปลงการตั้งค่าทรัพยากร AWS ว่ายังเป็นไปตามกฎความปลอดภัยขององค์กรอยู่หรือไม่
          </p>
        </div>
      </div>

      {/* Compliance Badges Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {STANDARDS.map((std) => (
          <div
            key={std.name}
            className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
          >
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <div>
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">{std.name}</div>
              <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">{std.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจก่อนลุยด่านบอส Module 4
        </div>
        <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
          ผู้ตรวจสอบภายนอกขอเอกสารใบรับรอง ISO 27001 และรายงาน SOC ของ AWS คุณควรเข้าไปดาวน์โหลดจากบริการใด?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {['AWS Artifact', 'AWS Shield'].map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleQuiz(idx)}
              className={`rounded-xl border-2 p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                quizChoice === idx
                  ? idx === 0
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
            {quizChoice === 0 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                ครบทั้ง 6 ด่านแล้ว! AWS Artifact คือศูนย์ดาวน์โหลดใบรับรอง Compliance ของ AWS พร้อมลุยด่านบอสเลยครับ
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                AWS Shield ใช้ป้องกัน DDoS ครับ บริการดาวน์โหลดเอกสาร Compliance คือ AWS Artifact
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
