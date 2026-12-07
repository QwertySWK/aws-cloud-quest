import { useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  HardDrive,
  Monitor,
  Network,
  Terminal,
} from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';
import { LabelBlock, ServiceChipList } from '../../../components/ui/TextBlocks';

type InterfaceKey = 'console' | 'cli' | 'sdk';

const CORE_CATEGORIES = [
  {
    icon: Cpu,
    name: 'Compute',
    services: ['Amazon EC2', 'AWS Lambda'],
    desc: 'พลังประมวลผลและเครื่อง Server\nสำหรับรันเว็บและแอปพลิเคชัน',
  },
  {
    icon: HardDrive,
    name: 'Storage',
    services: ['Amazon S3', 'Amazon EBS', 'Amazon EFS'],
    desc: 'พื้นที่เก็บไฟล์ รูปภาพ วิดีโอ\nและฮาร์ดดิสก์เสมือนบน Cloud',
  },
  {
    icon: Database,
    name: 'Database',
    services: ['Amazon RDS', 'Amazon DynamoDB'],
    desc: 'ฐานข้อมูลแบบตาราง SQL\nและฐานข้อมูลความเร็วสูง NoSQL',
  },
  {
    icon: Network,
    name: 'Networking',
    services: ['Amazon VPC', 'Amazon CloudFront'],
    desc: 'วงเครือข่ายส่วนตัวบน Cloud\nและการกระจายเว็บให้โหลดไวทั่วโลก',
  },
];

export function Stage5IntroToAws({ onComplete }: StageProps) {
  const [activeTab, setActiveTab] = useState<InterfaceKey>('console');
  const [quizChoice, setQuizChoice] = useState<InterfaceKey | null>(null);

  const handleQuiz = (choice: InterfaceKey) => {
    setQuizChoice(choice);
    if (choice === 'cli') {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        AWS มีบริการหลัก 4 กลุ่ม และสั่งงานได้ 3 ช่องทางหลักคือ{' '}
        <GlossaryTerm id="aws-console">Management Console</GlossaryTerm>,{' '}
        <GlossaryTerm id="aws-cli">AWS CLI</GlossaryTerm> และ{' '}
        <GlossaryTerm id="aws-sdk">SDK</GlossaryTerm>
      </p>

      {/* Interactive AWS Access Hub SVG Diagram */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Interactive Access Hub · เลือกช่องทางเพื่อดูการทำงานจริง
          </span>
        </div>

        <div className="overflow-x-auto">
          <svg viewBox="0 0 680 185" className="h-auto w-full min-w-[540px]" role="img" aria-label="แผนผัง 3 วิธีเชื่อมต่อกับ AWS">
          {/* Left 3 Interactive Interface Nodes */}
          {(
            [
              { key: 'console', y: 20, label: 'AWS Console', sub: 'Web GUI' },
              { key: 'cli', y: 74, label: 'AWS CLI', sub: 'Terminal' },
              { key: 'sdk', y: 128, label: 'AWS SDK', sub: 'App Code' },
            ] as const
          ).map((node) => {
            const isActive = activeTab === node.key;
            const cy = node.y + 20;
            return (
              <g key={node.key} onClick={() => setActiveTab(node.key)} className="cursor-pointer">
                <path
                  d={`M 162 ${cy} C 215 ${cy}, 215 94, 268 94`}
                  fill="none"
                  strokeWidth={isActive ? 3 : 1.5}
                  strokeDasharray={isActive ? undefined : '4 4'}
                  className={
                    isActive
                      ? 'stroke-amber-500 transition-all'
                      : 'stroke-slate-300 dark:stroke-slate-700'
                  }
                />
                <rect
                  x="16"
                  y={node.y}
                  width="146"
                  height="40"
                  rx="12"
                  className={
                    isActive
                      ? 'fill-amber-500 stroke-amber-600'
                      : 'fill-slate-100 stroke-slate-200 hover:fill-amber-50 dark:fill-slate-800 dark:stroke-slate-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  x="89"
                  y={node.y + 18}
                  textAnchor="middle"
                  className={`text-[11px] font-extrabold ${
                    isActive ? 'fill-white' : 'fill-slate-800 dark:fill-slate-200'
                  }`}
                >
                  {node.label}
                </text>
                <text
                  x="89"
                  y={node.y + 32}
                  textAnchor="middle"
                  className={`text-[9px] font-semibold ${
                    isActive ? 'fill-amber-100' : 'fill-slate-500 dark:fill-slate-400'
                  }`}
                >
                  {node.sub}
                </text>
              </g>
            );
          })}

          {/* Center AWS Cloud API Hub */}
          <rect
            x="268"
            y="54"
            width="144"
            height="80"
            rx="18"
            className="fill-slate-900 stroke-amber-400 dark:fill-slate-800"
            strokeWidth="2"
          />
          <text x="340" y="90" textAnchor="middle" className="fill-white text-[13px] font-extrabold">
            AWS Cloud API
          </text>
          <text x="340" y="108" textAnchor="middle" className="fill-amber-300 text-[10px] font-semibold">
            รับคำสั่งทุกช่องทาง
          </text>

          {/* Right 4 Core Services */}
          {[
            { y: 14, label: 'Compute' },
            { y: 56, label: 'Storage · S3' },
            { y: 98, label: 'Database' },
            { y: 140, label: 'Networking' },
          ].map((svc, idx) => {
            const cy = svc.y + 16;
            const highlightS3 = idx === 1;
            return (
              <g key={svc.label}>
                <path
                  d={`M 412 94 C 460 94, 460 ${cy}, 510 ${cy}`}
                  fill="none"
                  strokeWidth={highlightS3 ? 2.5 : 1.5}
                  className={
                    highlightS3
                      ? 'stroke-emerald-500'
                      : 'stroke-slate-300 dark:stroke-slate-700'
                  }
                />
                <rect
                  x="510"
                  y={svc.y}
                  width="150"
                  height="32"
                  rx="10"
                  className={
                    highlightS3
                      ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-500/15'
                      : 'fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  x="585"
                  y={svc.y + 20}
                  textAnchor="middle"
                  className={`text-[11px] font-bold ${
                    highlightS3
                      ? 'fill-emerald-800 dark:fill-emerald-300'
                      : 'fill-slate-700 dark:fill-slate-300'
                  }`}
                >
                  {svc.label}
                </text>
              </g>
            );
          })}
          </svg>
        </div>

        {/* Interface Tabs */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {(
            [
              { key: 'console', label: 'Console', icon: Monitor },
              { key: 'cli', label: 'AWS CLI', icon: Terminal },
              { key: 'sdk', label: 'AWS SDK', icon: Code2 },
            ] as const
          ).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === key
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Live Example Preview */}
        <div key={activeTab} className="animate-pop-in mt-3">
          {activeTab === 'console' && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 text-xs font-bold text-slate-500 dark:border-slate-700">
                <span>AWS Management Console · Amazon S3</span>
                <span className="whitespace-nowrap rounded-md bg-amber-500 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                  + Create bucket
                </span>
              </div>
              <LabelBlock label="เหมาะกับ" tone="amber" className="mt-3">
                มือใหม่และงานที่ทำไม่บ่อย เปิดหน้าเว็บแล้วกดคลิกสร้างได้เลย มองเห็นภาพง่ายที่สุด
              </LabelBlock>
            </div>
          )}

          {activeTab === 'cli' && (
            <div className="rounded-2xl bg-slate-900 p-4 text-left text-slate-100 dark:border dark:border-slate-700">
              <div className="font-mono text-xs text-emerald-400">
                $ aws s3 mb s3://my-student-project-bucket
              </div>
              <div className="mt-1 font-mono text-xs text-slate-400">
                make_bucket: my-student-project-bucket
              </div>
              <div className="mt-3 border-t border-slate-800 pt-2.5">
                <div className="mb-1 text-[11px] font-extrabold text-amber-400">เหมาะกับ</div>
                <p className="text-xs leading-relaxed text-slate-300">
                  งานที่ทำซ้ำๆ หรือเขียน Script สั่งงานอัตโนมัติ พิมพ์คำสั่งเดียวเสร็จไวมาก
                </p>
              </div>
            </div>
          )}

          {activeTab === 'sdk' && (
            <div className="rounded-2xl bg-slate-900 p-4 text-left text-slate-100 dark:border dark:border-slate-700">
              <pre className="overflow-x-auto font-mono text-xs text-sky-300">
{`import boto3
s3 = boto3.client("s3")
s3.create_bucket(Bucket="my-student-project-bucket")`}
              </pre>
              <div className="mt-3 border-t border-slate-800 pt-2.5">
                <div className="mb-1 text-[11px] font-extrabold text-amber-400">เหมาะกับ</div>
                <p className="text-xs leading-relaxed text-slate-300">
                  โปรแกรมเมอร์ที่อยากให้โค้ดแอป Python, JS หรือ Java เรียกใช้ AWS โดยตรงจากในโปรแกรม
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4 Core Service Categories (Clean, no parentheses) */}
      <div className="grid gap-3 sm:grid-cols-2">
        {CORE_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.name}
              className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1 text-left">
                <h3 className="whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">{cat.name}</h3>
                <ServiceChipList items={cat.services} tone="amber" className="mt-1.5" />
                <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {cat.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="text-xs font-extrabold text-sky-800 dark:text-sky-300">
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
          วิศวกรระบบต้องการเขียน Shell Script เพื่อรันสั่งสำรองข้อมูลทุกคืนอัตโนมัติ ควรใช้วิธีเชื่อมต่อ AWS แบบไหน?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              { k: 'console', label: 'AWS Management Console' },
              { k: 'cli', label: 'AWS CLI' },
              { k: 'sdk', label: 'AWS SDK' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.k}
              type="button"
              onClick={() => handleQuiz(btn.k)}
              className={`whitespace-nowrap rounded-xl border-2 px-4 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                quizChoice === btn.k
                  ? btn.k === 'cli'
                    ? 'border-emerald-500 bg-emerald-500 text-white'
                    : 'border-rose-500 bg-rose-500 text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
        {quizChoice && (
          <div className="mt-3 text-xs font-bold">
            {quizChoice === 'cli' ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                ถูกต้อง! AWS CLI ออกแบบมาเพื่อสั่งงานผ่าน Terminal และเขียน Script ทำงานอัตโนมัติโดยเฉพาะ
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                ลองดูคำใบ้: การรัน Shell Script ใน Terminal คือจุดเด่นของเครื่องมือตัวไหนนะ?
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
