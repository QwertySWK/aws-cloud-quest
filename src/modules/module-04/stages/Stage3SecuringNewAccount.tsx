import { useState } from 'react';
import { CheckCircle2, Lock, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

const HARDENING_STEPS = [
  {
    id: 'mfa',
    title: 'เปิดใช้งาน MFA ให้ Root User ทันที',
    desc: 'บังคับกรอกรหัส OTP 2 ชั้น ป้องกันการแฮกแม้รหัสผ่านรั่วไหล',
  },
  {
    id: 'stop-root',
    title: 'หยุดใช้ Root User ทำงานประจำวัน',
    desc: 'Root User มีสิทธิ์ทำได้ทุกอย่างรวมถึงลบบัญชี เก็บไว้ใช้เฉพาะงานจำเป็นจริงๆ เท่านั้น',
  },
  {
    id: 'iam-admin',
    title: 'สร้าง IAM User + Group สำหรับงาน Admin',
    desc: 'สร้างบัญชี IAM แยกสำหรับใช้งานประจำวันและกำหนดสิทธิ์ตามหลัก Least Privilege',
  },
  {
    id: 'cloudtrail',
    title: 'เปิดบันทึกประวัติด้วย AWS CloudTrail',
    desc: 'บันทึกทุกการเรียก API ในบัญชีเพื่อตรวจสอบย้อนหลังได้ตลอดเวลา',
  },
];

export function Stage3SecuringNewAccount({ onComplete }: StageProps) {
  const [checked, setChecked] = useState<string[]>([]);

  const toggleStep = (id: string) => {
    const next = checked.includes(id)
      ? checked.filter((item) => item !== id)
      : [...checked, id];
    setChecked(next);
    if (next.length === HARDENING_STEPS.length) {
      onComplete();
    }
  };

  const score = 20 + checked.length * 20;
  const isHardened = checked.length === HARDENING_STEPS.length;

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        หลังเปิดบัญชี AWS ใหม่ ควรเปิด <GlossaryTerm id="mfa">MFA</GlossaryTerm>,{' '}
        เลิกใช้ Root User และเปิด <GlossaryTerm id="aws-cloudtrail">AWS CloudTrail</GlossaryTerm>{' '}
        <br className="hidden sm:inline" />
        ลองติ๊กเช็กลิสต์ด้านล่างให้ครบ 100% เพื่อล็อกบัญชีให้ปลอดภัย
      </p>

      {/* Interactive Account Hardening Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {isHardened ? (
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
            ) : (
              <ShieldAlert className="h-5 w-5 text-amber-500" />
            )}
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
              Account Security Score: {score}%
            </span>
          </div>
          <span
            className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
              isHardened
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
            }`}
          >
            {isHardened ? 'ปลอดภัยตามมาตรฐาน AWS' : 'ยังเสี่ยง — กดติ๊กให้ครบ 4 ข้อ'}
          </span>
        </div>

        <div className="mb-5 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isHardened ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
            style={{ width: `${score}%` }}
          />
        </div>

        <div className="space-y-2.5">
          {HARDENING_STEPS.map((step) => {
            const done = checked.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => toggleStep(step.id)}
                className={`flex w-full items-start gap-3 rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                  done
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-500/15'
                    : 'border-slate-200 bg-slate-50/60 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                <div
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                    done
                      ? 'bg-emerald-500 text-white'
                      : 'border-2 border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800'
                  }`}
                >
                  {done ? <CheckCircle2 className="h-4 w-4" /> : <Lock className="h-3 w-3 text-slate-400" />}
                </div>
                <div>
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {step.title}
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {isHardened && (
          <div className="animate-pop-in mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            ยอดเยี่ยม! บัญชี AWS ใหม่ของคุณถูกล็อกความปลอดภัยครบทุกจุดแล้ว
          </div>
        )}
      </div>
    </div>
  );
}
