import { useState } from 'react';
import { CheckCircle2, Clock, Headphones, ShieldCheck, UserCheck, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type PlanKey = 'basic' | 'developer' | 'business' | 'enterprise';

const SUPPORT_PLANS: Record<
  PlanKey,
  {
    name: string;
    forWho: string;
    response: string;
    channel: string;
    trustedAdvisor: string;
    hasTam: boolean;
  }
> = {
  basic: {
    name: 'Basic',
    forWho: 'ฟรีสำหรับทุกบัญชี AWS ใช้เรียนรู้และทดลองทั่วไป',
    response: 'ไม่มี Technical Support',
    channel: 'เอกสารคู่มือ · ฟอรัม · แจ้งปัญหาบิลและบัญชี',
    trustedAdvisor: '7 Core Checks พื้นฐาน',
    hasTam: false,
  },
  developer: {
    name: 'Developer',
    forWho: 'เหมาะกับช่วงพัฒนาและทดลองระบบ Non-Production',
    response: 'ภายใน 12–24 ชม. ในเวลาทำการ',
    channel: 'Email ติดต่อ Cloud Support Associates',
    trustedAdvisor: '7 Core Checks พื้นฐาน',
    hasTam: false,
  },
  business: {
    name: 'Business',
    forWho: 'แพ็กเกจต่ำสุดที่แนะนำสำหรับระบบ Production จริง',
    response: 'เร่งด่วน < 1 ชม. · ตลอด 24/7',
    channel: 'โทรศัพท์ · แชท · อีเมล 24/7',
    trustedAdvisor: 'ครบทุกหัวข้อ Full Checks',
    hasTam: false,
  },
  enterprise: {
    name: 'Enterprise',
    forWho: 'ระบบ Mission-Critical ที่ห้ามล่มและต้องการที่ปรึกษาใกล้ชิด',
    response: 'วิกฤตธุรกิจ < 15 นาที · ตลอด 24/7',
    channel: '24/7 + ทีม Concierge + Dedicated TAM',
    trustedAdvisor: 'ครบทุกหัวข้อ Full Checks',
    hasTam: true,
  },
};

export function Stage5SupportPlans({ onComplete }: StageProps) {
  const [selected, setSelected] = useState<PlanKey>('enterprise');
  const [quizChoice, setQuizChoice] = useState<PlanKey | null>(null);

  const plan = SUPPORT_PLANS[selected];

  const handleQuiz = (choice: PlanKey) => {
    setQuizChoice(choice);
    if (choice === 'enterprise') {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        AWS Support Plans แบ่งเป็น 4 ระดับหลักตามความเร่งด่วนของงาน และมีผู้เชี่ยวชาญส่วนตัว{' '}
        <GlossaryTerm id="tam">TAM</GlossaryTerm> เฉพาะในระดับ Enterprise กดเทียบแต่ละแพ็กเกจด้านล่างได้เลย
      </p>

      {/* Plan Selector */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(Object.keys(SUPPORT_PLANS) as PlanKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelected(key)}
            className={`rounded-2xl border-2 px-3 py-2.5 text-center text-sm font-extrabold transition-all cursor-pointer ${
              selected === key
                ? 'border-amber-500 bg-amber-500 text-white shadow-xs'
                : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {SUPPORT_PLANS[key].name}
          </button>
        ))}
      </div>

      {/* Live Plan Spec Board */}
      <div
        key={selected}
        className="animate-pop-in rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              AWS {plan.name} Support
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{plan.forWho}</p>
          </div>
          {plan.hasTam && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
              <UserCheck className="h-3.5 w-3.5" />
              มี Dedicated TAM
            </span>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              เวลาตอบกลับ
            </div>
            <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
              {plan.response}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
              <Headphones className="h-3.5 w-3.5 text-sky-500" />
              ช่องทางติดต่อ
            </div>
            <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
              {plan.channel}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              Trusted Advisor
            </div>
            <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
              {plan.trustedAdvisor}
            </div>
          </div>
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจก่อนลุยด่านบอส Module 2
        </div>
        <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
          องค์กรรันระบบ Mission-Critical ต้องการเวลาตอบกลับไม่เกิน 15 นาที และต้องการ Technical Account Manager ประจำทีม ต้องเลือกแพ็กเกจใด?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(['basic', 'developer', 'business', 'enterprise'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => handleQuiz(k)}
              className={`rounded-xl border-2 px-4 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                quizChoice === k
                  ? k === 'enterprise'
                    ? 'border-emerald-500 bg-emerald-500 text-white'
                    : 'border-rose-500 bg-rose-500 text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {SUPPORT_PLANS[k].name}
            </button>
          ))}
        </div>
        {quizChoice && (
          <div className="mt-3 text-xs font-bold">
            {quizChoice === 'enterprise' ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                เป๊ะเลย! Enterprise Support เป็นแพ็กเกจเดียวที่ได้ทั้งตอบกลับภายใน 15 นาที และ Dedicated TAM
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                ยังไม่ใช่ครับ ลองกดดูด้านบนว่าแพ็กเกจไหนที่มี Dedicated TAM และตอบกลับใน 15 นาที
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
