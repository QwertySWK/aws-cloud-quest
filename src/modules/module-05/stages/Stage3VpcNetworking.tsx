import { useState } from 'react';
import { Cable, CheckCircle2, GitBranch, Lock, Network } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';
import { LabelBlock, ServiceChipList } from '../../../components/ui/TextBlocks';

type ConnKey = 'peering' | 'tgw' | 'vpn' | 'dx';

const CONNECTIVITY_OPTIONS: Record<
  ConnKey,
  {
    name: string;
    icon: typeof Network;
    shortTh: string;
    detailTh: string;
    whenTh: string;
    traits: readonly string[];
  }
> = {
  peering: {
    name: 'VPC Peering',
    icon: Network,
    shortTh: 'เชื่อม 2 VPC คุยกันตรงด้วย Private IP',
    detailTh:
      'เชื่อมต่อแบบ 1 ต่อ 1 ผ่านโครงข่ายส่วนตัวของ AWS โดยไม่ออกอินเทอร์เน็ต และช่วง CIDR ต้องไม่ซ้ำกัน',
    whenTh: 'เมื่อมีเพียง 2–3 VPC ที่ต้องแลกเปลี่ยนข้อมูลกันโดยตรง',
    traits: ['1-to-1', 'Private IP', 'No Overlapping CIDR'],
  },
  tgw: {
    name: 'AWS Transit Gateway',
    icon: GitBranch,
    shortTh: 'ศูนย์กลาง (Hub) เชื่อมหลายร้อย VPC เข้าด้วยกัน',
    detailTh:
      'ทำหน้าที่เป็น Cloud Router ตัวกลาง เชื่อมทุก VPC และ On-Premises เข้าจุดเดียว ลดความยุ่งเหยิงแบบใยแมงมุม',
    whenTh: 'องค์กรที่มีหลายสิบหรือหลายร้อย VPC ที่ต้องสื่อสารข้ามกัน',
    traits: ['Hub-and-Spoke', 'Central Router', 'Enterprise Scale'],
  },
  vpn: {
    name: 'Site-to-Site VPN',
    icon: Lock,
    shortTh: 'อุโมงค์เข้ารหัส IPSec เชื่อมเข้า AWS ผ่านเน็ต',
    detailTh:
      'ตั้งค่าได้ไวในไม่กี่นาทีผ่านอินเทอร์เน็ตสาธารณะ โดยเข้ารหัสข้อมูลตลอดเส้นทางด้วย IPSec',
    whenTh: 'ต้องการเชื่อมออฟฟิศเข้า AWS ด่วน งบประหยัด หรือใช้เป็นสายสำรอง',
    traits: ['IPSec Encrypted', 'Fast Setup', 'Over Internet'],
  },
  dx: {
    name: 'AWS Direct Connect',
    icon: Cable,
    shortTh: 'สายเชื่อมต่อส่วนตัวความเร็วสูง ไม่ผ่านเน็ตสาธารณะ',
    detailTh:
      'ลากสาย Fiber ส่วนตัวตรงจาก Data Center เข้า AWS ให้ความเร็วคงที่ Latency ต่ำมาก และปลอดภัยสูง',
    whenTh: 'องค์กรที่ส่งข้อมูลมหาศาลต่อเนื่อง ต้องการความนิ่งและ Latency ต่ำสุด',
    traits: ['Dedicated Fiber', 'Consistent Bandwidth', 'Low Latency'],
  },
};

const MATCH_SCENARIOS: { id: string; text: string; answer: ConnKey }[] = [
  {
    id: 'conn1',
    text: 'ธนาคารต้องการสายส่วนตัวความเร็วคงที่ Latency ต่ำมาก ไม่ผ่านเน็ตสาธารณะ',
    answer: 'dx',
  },
  {
    id: 'conn2',
    text: 'ทีมมีแค่ 2 VPC ที่อยากคุยกันตรงด้วย Private IP โดยไม่ต้องตั้ง Router กลาง',
    answer: 'peering',
  },
  {
    id: 'conn3',
    text: 'บริษัทมี 40 VPC แยกตามแผนก อยากเชื่อมทุกวงผ่านจุดศูนย์กลางเดียว',
    answer: 'tgw',
  },
];

export function Stage3VpcNetworking({ onComplete }: StageProps) {
  const [selected, setSelected] = useState<ConnKey>('dx');
  const [answers, setAnswers] = useState<Record<string, ConnKey>>({});

  const item = CONNECTIVITY_OPTIONS[selected];
  const allCorrect = MATCH_SCENARIOS.every((s) => answers[s.id] === s.answer);

  const handlePick = (id: string, key: ConnKey) => {
    const next = { ...answers, [id]: key };
    setAnswers(next);
    if (MATCH_SCENARIOS.every((s) => next[s.id] === s.answer)) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        เมื่อระบบโตขึ้น คุณสามารถเชื่อมหลาย VPC หรือเชื่อมจากออฟฟิศเข้า AWS ได้ด้วย{' '}
        <GlossaryTerm id="vpc-peering">VPC Peering</GlossaryTerm>, Transit Gateway, VPN และ{' '}
        <GlossaryTerm id="aws-direct-connect">AWS Direct Connect</GlossaryTerm>
      </p>

      {/* 4 Direct-Click Connectivity Cards */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {(Object.keys(CONNECTIVITY_OPTIONS) as ConnKey[]).map((key) => {
          const Icon = CONNECTIVITY_OPTIONS[key].icon;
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
                {CONNECTIVITY_OPTIONS[key].name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Connectivity Detail Panel */}
      <div
        key={selected}
        className="animate-pop-in rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">{item.name}</div>
            <div className="mt-0.5 text-xs font-bold text-amber-600 dark:text-amber-400">
              {item.shortTh}
            </div>
          </div>
          <ServiceChipList items={item.traits} tone="amber" />
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {item.detailTh}
        </p>
        <LabelBlock
          label="ใช้เมื่อ"
          tone="sky"
          className="mt-3 rounded-xl bg-white px-3.5 py-2.5 dark:bg-slate-800"
        >
          {item.whenTh}
        </LabelBlock>
      </div>

      {/* 3-Scenario Matcher */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
          มินิเกมเลือกวิธีเชื่อมต่อ VPC ให้ถูกงาน · ตอบถูกครบ 3 ข้อ
        </div>
        <div className="mt-3 space-y-2.5">
          {MATCH_SCENARIOS.map((sc, idx) => {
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
                  {(Object.keys(CONNECTIVITY_OPTIONS) as ConnKey[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => handlePick(sc.id, k)}
                      className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                        chosen === k
                          ? isRight
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-amber-100 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {CONNECTIVITY_OPTIONS[k].name}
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
            เยี่ยมมาก! คุณแยก VPC Peering, Transit Gateway, VPN และ Direct Connect ได้แม่นแล้ว
          </div>
        )}
      </div>
    </div>
  );
}
