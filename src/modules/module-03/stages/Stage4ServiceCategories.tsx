import { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Cpu,
  Database,
  HardDrive,
  Lock,
  Network,
} from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { ServiceChipList } from '../../../components/ui/TextBlocks';

type CatKey = 'compute' | 'storage' | 'database' | 'networking' | 'security' | 'management';

const CATEGORIES: {
  key: CatKey;
  name: string;
  examples: readonly string[];
  descTh: string;
  icon: typeof Cpu;
}[] = [
  {
    key: 'compute',
    name: 'Compute',
    examples: ['EC2', 'Lambda', 'ECS'],
    descTh: 'พลังประมวลผลและรันโค้ดแอปพลิเคชัน',
    icon: Cpu,
  },
  {
    key: 'storage',
    name: 'Storage',
    examples: ['S3', 'EBS', 'EFS'],
    descTh: 'เก็บไฟล์ รูปภาพ วิดีโอ และ Disk เสมือน',
    icon: HardDrive,
  },
  {
    key: 'database',
    name: 'Database',
    examples: ['RDS', 'DynamoDB', 'Aurora'],
    descTh: 'ฐานข้อมูลแบบตาราง SQL และ NoSQL',
    icon: Database,
  },
  {
    key: 'networking',
    name: 'Networking',
    examples: ['VPC', 'CloudFront', 'Route 53'],
    descTh: 'เครือข่ายส่วนตัว DNS และกระจายไฟล์',
    icon: Network,
  },
  {
    key: 'security',
    name: 'Security',
    examples: ['IAM', 'KMS', 'Shield'],
    descTh: 'คุมสิทธิ์ เข้ารหัส และป้องกันการโจมตี',
    icon: Lock,
  },
  {
    key: 'management',
    name: 'Management',
    examples: ['CloudWatch', 'CloudTrail'],
    descTh: 'เฝ้าระวัง บันทึกกิจกรรม และคุมงบ',
    icon: Activity,
  },
];

const MATCH_TASKS: { id: string; text: string; answer: CatKey }[] = [
  { id: 'c1', text: 'กำหนดสิทธิ์ว่าพนักงานคนไหนเข้าดูไฟล์ในบริษัทได้บ้าง (IAM)', answer: 'security' },
  { id: 'c2', text: 'สร้างวงแลนส่วนตัวและเชื่อมต่ออินเทอร์เน็ตให้ระบบ (VPC)', answer: 'networking' },
  { id: 'c3', text: 'เก็บไฟล์รูปภาพ Profile ของผู้ใช้หลายล้านไฟล์ (Amazon S3)', answer: 'storage' },
  { id: 'c4', text: 'เฝ้าระวังกราฟ CPU และแจ้งเตือนเมื่อเครื่องทำงานหนัก (CloudWatch)', answer: 'management' },
];

export function Stage4ServiceCategories({ onComplete }: StageProps) {
  const [answers, setAnswers] = useState<Record<string, CatKey>>({});

  const allCorrect = MATCH_TASKS.every((t) => answers[t.id] === t.answer);

  const handlePick = (id: string, cat: CatKey) => {
    const next = { ...answers, [id]: cat };
    setAnswers(next);
    if (MATCH_TASKS.every((t) => next[t.id] === t.answer)) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        ก่อนจะเจาะลึกทีละบริการใน Module 4–10 มาทำความคุ้นเคยกับ <strong>6 กลุ่มบริการหลักของ AWS</strong>{' '}
        <br className="hidden sm:inline" />
        แล้วลองจับคู่โจทย์ด้านล่างให้ครบ 4 ข้อเพื่อปลดล็อกด่านบอสครับ
      </p>

      {/* 6 Clean Category Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.key}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-left dark:border-slate-700 dark:bg-slate-800/40"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">
                  {cat.name}
                </h3>
              </div>
              <ServiceChipList items={cat.examples} tone="amber" className="mt-2.5" />
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {cat.descTh}
              </p>
            </div>
          );
        })}
      </div>

      {/* 4-Scenario Matcher Micro-Game */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
          มินิเกมจัดหมวดหมู่บริการ AWS · ตอบถูกครบ 4 ข้อ
        </div>
        <div className="mt-3 space-y-2.5">
          {MATCH_TASKS.map((task, idx) => {
            const chosen = answers[task.id];
            const isRight = chosen === task.answer;
            return (
              <div
                key={task.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
              >
                <p className="text-left text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-200">
                  {idx + 1}. {task.text}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {(['storage', 'networking', 'security', 'management'] as const).map((k) => {
                    const label = CATEGORIES.find((c) => c.key === k)?.name ?? k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => handlePick(task.id, k)}
                        className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                          chosen === k
                            ? isRight
                              ? 'bg-emerald-500 text-white'
                              : 'bg-rose-500 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-amber-100 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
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
            ครบทั้ง 4 ด่านแล้ว! พร้อมลุยด่านบอสของ Module 3 แล้วครับ
          </div>
        )}
      </div>
    </div>
  );
}
