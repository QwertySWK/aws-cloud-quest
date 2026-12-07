import { useState } from 'react';
import { CheckCircle2, FileCode2, KeyRound, ShieldAlert, User, Users, Zap } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';
import { LabelBlock } from '../../../components/ui/TextBlocks';

type IamKey = 'user' | 'group' | 'role' | 'policy';

const IAM_ITEMS: Record<
  IamKey,
  {
    name: string;
    icon: typeof User;
    shortTh: string;
    detailTh: string;
    whenTh: string;
  }
> = {
  user: {
    name: 'IAM User',
    icon: User,
    shortTh: 'ตัวตนถาวรสำหรับคนหรือแอป 1 คน',
    detailTh: 'บัญชีผู้ใช้แต่ละคนที่มีชื่อล็อกอิน รหัสผ่าน หรือ Access Key แยกของตัวเอง โดยเริ่มต้น User ใหม่จะไม่มีสิทธิ์ทำอะไรเลยจนกว่าจะแนบ Policy',
    whenTh: 'สร้างแยกให้พนักงานแต่ละคน ห้ามแชร์รหัสผ่านร่วมกัน',
  },
  group: {
    name: 'IAM Group',
    icon: Users,
    shortTh: 'กลุ่มรวม Users เพื่อแจกสิทธิ์ทีเดียว',
    detailTh: 'รวบรวม IAM Users ที่ทำหน้าที่คล้ายกัน เช่น กลุ่ม Developers หรือ Admins แล้วแนบ Policy ให้ทั้งกลุ่มพร้อมกัน จัดการง่ายกว่าแจกทีละคน',
    whenTh: 'เมื่อทีมมีหลายคนและต้องการสิทธิ์ชุดเดียวกัน',
  },
  role: {
    name: 'IAM Role',
    icon: KeyRound,
    shortTh: 'สิทธิ์ชั่วคราว ไม่ต้องฝังรหัสผ่านถาวร',
    detailTh: 'มอบสิทธิ์ชั่วคราวให้บริการ AWS เช่น EC2 หรือ Lambda เข้าไปอ่านไฟล์ใน S3 ได้อย่างปลอดภัยโดยไม่ต้องเก็บ Access Key ไว้ในโค้ด',
    whenTh: 'ให้เครื่อง EC2, Lambda หรือผู้ใช้ข้ามบัญชีสวมสิทธิ์ทำงานชั่วคราว',
  },
  policy: {
    name: 'IAM Policy',
    icon: FileCode2,
    shortTh: 'เอกสาร JSON ระบุว่า Allow หรือ Deny อะไรบ้าง',
    detailTh: 'ไฟล์กำหนดสิทธิ์แบบ JSON ที่ระบุ Effect, Action และ Resource ยึดหลัก Least Privilege',
    whenTh: 'แนบให้กับ User, Group หรือ Role เพื่อกำหนดขอบเขตสิทธิ์',
  },
};

export function Stage2AwsIam({ onComplete }: StageProps) {
  const [selected, setSelected] = useState<IamKey>('role');
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const item = IAM_ITEMS[selected];

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 1) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <GlossaryTerm id="aws-iam">AWS IAM</GlossaryTerm> ควบคุมสิทธิ์ทั้งหมดด้วย 4 องค์ประกอบคือ{' '}
        User, Group, <GlossaryTerm id="iam-role">IAM Role</GlossaryTerm> และ Policy{' '}
        <br className="hidden sm:inline" />
        โดยยึดหลัก <GlossaryTerm id="least-privilege">Least Privilege</GlossaryTerm> ให้สิทธิ์เท่าที่จำเป็นต่อการทำงาน
      </p>

      {/* 4 Direct-Click IAM Building Blocks */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {(Object.keys(IAM_ITEMS) as IamKey[]).map((key) => {
          const Icon = IAM_ITEMS[key].icon;
          const active = selected === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`flex flex-col items-center rounded-2xl border-2 p-3.5 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${
                active
                  ? 'border-amber-500 bg-amber-50/70 shadow-sm dark:bg-amber-500/15'
                  : 'border-slate-200 bg-white hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
                <Icon className="h-5 w-5" />
              </div>
              <span className="mt-2 whitespace-nowrap text-xs font-extrabold text-slate-900 dark:text-white">
                {IAM_ITEMS[key].name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail + Sample IAM JSON Policy */}
      <div className="grid gap-4 md:grid-cols-5">
        <div
          key={selected}
          className="animate-pop-in rounded-2xl border border-slate-200 bg-slate-50 p-4 md:col-span-3 dark:border-slate-700 dark:bg-slate-900"
        >
          <div className="text-sm font-extrabold text-slate-900 dark:text-white">{item.name}</div>
          <div className="mt-1 text-xs font-bold text-amber-600 dark:text-amber-400">
            {item.shortTh}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {item.detailTh}
          </p>
          <LabelBlock
            label="ใช้เมื่อ"
            tone="sky"
            className="mt-3 rounded-xl bg-white px-3 py-2.5 dark:bg-slate-800"
          >
            {item.whenTh}
          </LabelBlock>
        </div>

        <div className="rounded-2xl bg-slate-900 p-4 text-slate-100 md:col-span-2 dark:border dark:border-slate-700">
          <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-amber-400">
            ตัวอย่าง IAM Policy JSON
          </div>
          <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-emerald-300">
{`{
  "Effect": "Allow",
  "Action": "s3:GetObject",
  "Resource": "arn:aws:s3:::docs/*"
}`}
          </pre>
          <p className="mt-2 text-[11px] text-slate-400">
            อนุญาตให้อ่านไฟล์จากถัง docs เท่านั้น ห้ามลบหรือแก้ไข
          </p>
        </div>
      </div>

      {/* 1-Line IAM Evaluation Rule Callout */}
      <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs font-semibold text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
        <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <span>
          กฎการประเมินสิทธิ์ IAM: ค่าเริ่มต้นคือ <strong>Default Implicit Deny</strong> และ <strong>Explicit Deny</strong> ชนะ Allow เสมอ
        </span>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <Zap className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          แอปที่รันบน Amazon EC2 ต้องการดึงไฟล์จาก Amazon S3 อย่างปลอดภัย{' '}
          <br className="hidden sm:inline" />
          โดยไม่ฝัง Access Key ถาวรไว้ในโค้ด ควรใช้อะไร?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            'ฝังรหัสผ่าน Root User ไว้ในโค้ดแอป',
            'สร้าง IAM Role สิทธิ์อ่าน S3 แนบให้ EC2',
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
          <div className="mt-3 text-xs font-bold leading-relaxed">
            {quizChoice === 1 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                ถูกต้อง! IAM Role ให้สิทธิ์ชั่วคราวกับเครื่อง EC2 โดยไม่ต้องฝัง Access Key ในโค้ดเลย
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                อันตรายมาก! ห้ามฝังรหัสผ่านหรือ Access Key ของ Root User ไว้ในโค้ดเด็ดขาดครับ
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
