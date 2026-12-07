import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Database,
  Globe,
  Network,
  Play,
  Plus,
  RotateCcw,
  Route,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Swords,
  Trash2,
} from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type NavSection = 'vpcs' | 'igw' | 'routes' | 'sg' | 'test';
type SgRuleId = 'http-80' | 'https-443' | 'ssh-22';

interface SgRuleDef {
  id: SgRuleId;
  protocol: string;
  port: number;
  source: string;
  descTh: string;
  risky?: boolean;
}

const SG_RULES: SgRuleDef[] = [
  {
    id: 'http-80',
    protocol: 'HTTP (TCP)',
    port: 80,
    source: '0.0.0.0/0',
    descTh: 'เปิดให้ผู้ใช้จากอินเทอร์เน็ตเข้าชมหน้าเว็บผ่าน Port 80',
  },
  {
    id: 'https-443',
    protocol: 'HTTPS (TCP)',
    port: 443,
    source: '0.0.0.0/0',
    descTh: 'เปิดรับการเชื่อมต่อหน้าเว็บแบบเข้ารหัส TLS (เสริม)',
  },
  {
    id: 'ssh-22',
    protocol: 'SSH (TCP)',
    port: 22,
    source: '0.0.0.0/0',
    descTh: 'เปิด Port Remote เข้าเครื่องให้ทั้งโลก (เสี่ยงสูง ห้ามเปิด 0.0.0.0/0)',
    risky: true,
  },
];

export function Stage7VpcLab({ onComplete }: StageProps) {
  const [nav, setNav] = useState<NavSection>('igw');
  const [igwAttached, setIgwAttached] = useState(false);
  const [publicRouteAdded, setPublicRouteAdded] = useState(false);
  const [sgRules, setSgRules] = useState<SgRuleId[]>([]);
  const [showRulePicker, setShowRulePicker] = useState(false);

  const [testedPublicWeb, setTestedPublicWeb] = useState(false);
  const [testedPrivateDb, setTestedPrivateDb] = useState(false);
  const [lastTrace, setLastTrace] = useState<{
    ok: boolean;
    titleTh: string;
    detail: string;
  } | null>(null);

  const completedRef = useRef(false);

  const hasHttp80 = sgRules.includes('http-80');
  const hasRiskySsh = sgRules.includes('ssh-22');

  const task1Done = igwAttached && publicRouteAdded;
  const task2Done = hasHttp80 && !hasRiskySsh;
  const task3Done = testedPublicWeb && testedPrivateDb;

  const completedTasksCount = [task1Done, task2Done, task3Done].filter(Boolean).length;
  const allDone = completedTasksCount === 3;

  useEffect(() => {
    if (allDone && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  }, [allDone, onComplete]);

  const toggleRule = (ruleId: SgRuleId) => {
    setSgRules((prev) =>
      prev.includes(ruleId) ? prev.filter((r) => r !== ruleId) : [...prev, ruleId]
    );
  };

  const runPublicWebTest = () => {
    if (!igwAttached) {
      setLastTrace({
        ok: false,
        titleTh: 'Connection Timed Out: Packet เข้า Lab-VPC ไม่ได้',
        detail: 'ยังไม่ได้ Attach Internet Gateway (igw-lab) เข้ากับ Lab-VPC',
      });
      return;
    }
    if (!publicRouteAdded) {
      setLastTrace({
        ok: false,
        titleTh: 'No Route to Host: Public Subnet ยังไม่มีเส้นทางออกอินเทอร์เน็ต',
        detail: 'เพิ่ม Route 0.0.0.0/0 → igw-lab ใน Public-RT ก่อน',
      });
      return;
    }
    if (!hasHttp80) {
      setLastTrace({
        ok: false,
        titleTh: 'Blocked by Web-SG: Firewall บล็อก Port HTTP 80',
        detail: 'เพิ่ม Inbound Rule HTTP (TCP 80) จาก 0.0.0.0/0 ใน Web-SG',
      });
      return;
    }

    setTestedPublicWeb(true);
    setLastTrace({
      ok: true,
      titleTh: '200 OK! ผู้ใช้จากอินเทอร์เน็ตเข้าชม Web Server ได้สำเร็จ',
      detail: 'Internet → igw-lab → Public-RT (0.0.0.0/0) → Web-SG (TCP 80 Allow) → EC2',
    });
  };

  const runPrivateDbTest = () => {
    setTestedPrivateDb(true);
    setLastTrace({
      ok: true,
      titleTh: 'ปลอดภัย! Packet จากอินเทอร์เน็ตถูกบล็อก ไม่สามารถเข้า Private DB ได้',
      detail: 'Private Subnet (10.0.2.0/24) ไม่มี Public IP และ Private-RT ไม่มีเส้นทางตรงไป IGW',
    });
  };

  const handleReset = () => {
    setNav('igw');
    setIgwAttached(false);
    setPublicRouteAdded(false);
    setSgRules([]);
    setShowRulePicker(false);
    setTestedPublicWeb(false);
    setTestedPrivateDb(false);
    setLastTrace(null);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        ซ้อมมือก่อนเข้า Lab 2 จริง ด้วยหน้าจำลอง{' '}
        <GlossaryTerm id="amazon-vpc">AWS VPC Console</GlossaryTerm> เพื่อเชื่อมต่อ IGW, Route Table และ Security Group
      </p>

      {/* Mini-Boss Header & 3 Interactive Quest Cards */}
      <div className="rounded-2xl border border-violet-200/90 bg-gradient-to-br from-violet-50/70 via-white to-slate-50/70 p-4 shadow-sm dark:border-violet-500/35 dark:from-violet-950/35 dark:via-slate-900 dark:to-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-violet-600 px-2.5 py-1 text-[10px] font-black tracking-wider text-white shadow-sm">
              <Swords className="h-3 w-3" />
              MINI-BOSS
            </span>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              VPC Architect · Lab 2 Clickthrough
            </h3>
            {allDone && (
              <span className="animate-pop-in inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                ผ่านภารกิจครบ! +60 XP
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl bg-white/90 px-2.5 py-1.5 ring-1 ring-slate-200/80 dark:bg-slate-950/70 dark:ring-slate-800">
              <span className="text-[11px] font-extrabold text-violet-700 dark:text-violet-300">
                HP {3 - completedTasksCount}/3
              </span>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`h-2 w-6 rounded-full transition-all duration-300 ${
                      i < 3 - completedTasksCount
                        ? 'bg-gradient-to-r from-violet-500 to-rose-500'
                        : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                  />
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              รีเซ็ต
            </button>
          </div>
        </div>

        {/* 3 Clean Interactive Quest Cards */}
        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
          {/* Mission 1 */}
          <button
            type="button"
            onClick={() => setNav(igwAttached && !publicRouteAdded ? 'routes' : 'igw')}
            className={`group flex flex-col justify-between rounded-xl border p-3 text-left transition-all cursor-pointer ${
              task1Done
                ? 'border-emerald-300 bg-emerald-50/75 dark:border-emerald-500/40 dark:bg-emerald-500/15'
                : 'border-slate-200 bg-white hover:border-amber-400 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-500/60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="whitespace-nowrap text-[10px] font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  ภารกิจ 1
                </span>
                {task1Done ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-slate-400 transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                    ตั้งเส้นทาง
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </div>
              <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                เชื่อม IGW และ Public Route
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  igwAttached
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {igwAttached && <Check className="h-2.5 w-2.5" />}
                Attach IGW
              </span>
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  publicRouteAdded
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {publicRouteAdded && <Check className="h-2.5 w-2.5" />}
                0.0.0.0/0 → IGW
              </span>
            </div>
          </button>

          {/* Mission 2 */}
          <button
            type="button"
            onClick={() => setNav('sg')}
            className={`group flex flex-col justify-between rounded-xl border p-3 text-left transition-all cursor-pointer ${
              task2Done
                ? 'border-emerald-300 bg-emerald-50/75 dark:border-emerald-500/40 dark:bg-emerald-500/15'
                : 'border-slate-200 bg-white hover:border-amber-400 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-500/60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="whitespace-nowrap text-[10px] font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  ภารกิจ 2
                </span>
                {task2Done ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-slate-400 transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                    ตั้ง Firewall
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </div>
              <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                เปิด Port เว็บใน Web-SG
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  hasHttp80
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {hasHttp80 && <Check className="h-2.5 w-2.5" />}
                HTTP :80
              </span>
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  hasRiskySsh
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-500/25 dark:text-rose-200'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                }`}
              >
                {!hasRiskySsh && <Check className="h-2.5 w-2.5" />}
                ปิด SSH โลก
              </span>
            </div>
          </button>

          {/* Mission 3 */}
          <button
            type="button"
            onClick={() => setNav('test')}
            className={`group flex flex-col justify-between rounded-xl border p-3 text-left transition-all cursor-pointer ${
              task3Done
                ? 'border-emerald-300 bg-emerald-50/75 dark:border-emerald-500/40 dark:bg-emerald-500/15'
                : 'border-slate-200 bg-white hover:border-amber-400 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-500/60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="whitespace-nowrap text-[10px] font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  ภารกิจ 3
                </span>
                {task3Done ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-slate-400 transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                    ไปทดสอบ
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </div>
              <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                ทดสอบการเชื่อมต่อจริง
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  testedPublicWeb
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {testedPublicWeb && <Check className="h-2.5 w-2.5" />}
                Web :80 ผ่าน
              </span>
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  testedPrivateDb
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {testedPrivateDb && <Check className="h-2.5 w-2.5" />}
                DB ปลอดภัย
              </span>
            </div>
          </button>
        </div>

        {/* Least-Privilege Warning if SSH 22 is opened to 0.0.0.0/0 */}
        {hasRiskySsh && (
          <div className="animate-pop-in mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span>
              เสี่ยงความปลอดภัย: ห้ามเปิด SSH (TCP 22) ให้ 0.0.0.0/0 บน Web-SG (ให้ลบกฎ SSH ออก)
            </span>
          </div>
        )}
      </div>

      {/* Simulated AWS VPC Management Console Window */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-950">
        {/* AWS Console Top Nav Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#232F3E] px-4 py-2.5 text-xs text-white">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-extrabold tracking-tight">
              <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                AWS
              </span>
              <span className="whitespace-nowrap">VPC Management Console</span>
            </span>
            <span className="hidden text-slate-500 sm:inline">|</span>
            <span className="hidden font-mono text-[11px] text-slate-300 sm:inline">
              Lab-VPC (10.0.0.0/16)
            </span>
          </div>

          <span className="whitespace-nowrap rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
            ap-southeast-7
          </span>
        </div>

        {/* Console Body */}
        <div className="grid min-h-[370px] md:grid-cols-12">
          {/* Left VPC Sidebar */}
          <aside className="border-b border-slate-200 bg-slate-50/90 p-3 md:col-span-3 md:border-r md:border-b-0 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-2 px-2.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Virtual Private Cloud
            </div>
            <nav className="flex flex-row gap-1 overflow-x-auto md:flex-col">
              {(
                [
                  { id: 'vpcs', label: 'Your VPCs', icon: Network },
                  { id: 'igw', label: 'Internet Gateways', icon: Globe },
                  { id: 'routes', label: 'Route Tables', icon: Route },
                  { id: 'sg', label: 'Security Groups', icon: Shield },
                  { id: 'test', label: 'Connectivity Test', icon: Play },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = nav === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setNav(id);
                      setShowRulePicker(false);
                    }}
                    className={`flex items-center justify-between gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-amber-500 text-slate-950 shadow-xs'
                        : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{label}</span>
                    </span>
                    {id === 'test' && task1Done && task2Done && !task3Done && !active && (
                      <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Console Workspace */}
          <div className="p-4 sm:p-5 md:col-span-9">
            {/* VIEW 1: YOUR VPCS */}
            {nav === 'vpcs' && (
              <div className="space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Your VPCs &amp; Subnets
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-[11px] font-bold text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5">Name</th>
                        <th className="px-4 py-2.5">CIDR</th>
                        <th className="px-4 py-2.5">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr>
                        <td className="px-4 py-3 font-extrabold text-slate-900 dark:text-white">
                          Lab-VPC
                        </td>
                        <td className="px-4 py-3 font-mono text-sky-600 dark:text-sky-400">
                          10.0.0.0/16
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                          เครือข่ายหลักของ Lab 2
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">
                          Public Subnet 1
                        </td>
                        <td className="px-4 py-3 font-mono text-amber-600 dark:text-amber-400">
                          10.0.1.0/24
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                          วาง Web Server (EC2)
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">
                          Private Subnet 1
                        </td>
                        <td className="px-4 py-3 font-mono text-emerald-600 dark:text-emerald-400">
                          10.0.2.0/24
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                          วาง Database (ซ่อนจากเน็ต)
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* VIEW 2: INTERNET GATEWAYS */}
            {nav === 'igw' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Internet Gateways
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      เชื่อมต่อ igw-lab เข้ากับ Lab-VPC เพื่อให้ Public Subnet ออกอินเทอร์เน็ตได้
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                        igw-lab
                      </span>
                      <span
                        className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          igwAttached
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {igwAttached ? 'Attached · Lab-VPC' : 'Detached'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {igwAttached
                        ? 'เชื่อมต่อกับ Lab-VPC (10.0.0.0/16) เรียบร้อยแล้ว'
                        : 'ยังไม่ได้ผูกกับ VPC ใดๆ'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIgwAttached((prev) => !prev)}
                    className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                      igwAttached
                        ? 'border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300'
                        : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    }`}
                  >
                    {igwAttached ? 'Detach from VPC' : 'Attach to Lab-VPC'}
                  </button>
                </div>

                {igwAttached && !publicRouteAdded && (
                  <button
                    type="button"
                    onClick={() => setNav('routes')}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
                  >
                    ต่อไป: เพิ่มเส้นทาง 0.0.0.0/0 ใน Route Tables
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* VIEW 3: ROUTE TABLES */}
            {nav === 'routes' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Public-RT (Associated: Public Subnet 1)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      กำหนดให้ Traffic ที่จะออกอินเทอร์เน็ต (0.0.0.0/0) วิ่งไปยัง igw-lab
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPublicRouteAdded((prev) => !prev)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      publicRouteAdded
                        ? 'border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300'
                        : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    }`}
                  >
                    {publicRouteAdded ? (
                      <>
                        <Trash2 className="h-3.5 w-3.5" />
                        ลบ Route 0.0.0.0/0
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Add route: 0.0.0.0/0 → igw-lab
                      </>
                    )}
                  </button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-[11px] font-bold text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5">Destination</th>
                        <th className="px-4 py-2.5">Target</th>
                        <th className="px-4 py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr>
                        <td className="px-4 py-3 font-mono font-bold text-slate-900 dark:text-white">
                          10.0.0.0/16
                        </td>
                        <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-300">
                          local
                        </td>
                        <td className="px-4 py-3 font-bold text-emerald-600 dark:text-emerald-400">
                          Active
                        </td>
                      </tr>
                      {publicRouteAdded && (
                        <tr className="bg-emerald-50/40 dark:bg-emerald-500/10">
                          <td className="px-4 py-3 font-mono font-bold text-slate-900 dark:text-white">
                            0.0.0.0/0
                          </td>
                          <td className="px-4 py-3 font-mono font-bold text-amber-700 dark:text-amber-300">
                            igw-lab
                          </td>
                          <td className="px-4 py-3 font-bold text-emerald-600 dark:text-emerald-400">
                            {igwAttached ? 'Active' : 'Blackhole (ยังไม่ Attach IGW)'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {task1Done && !task2Done && (
                  <button
                    type="button"
                    onClick={() => {
                      setNav('sg');
                      setShowRulePicker(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
                  >
                    ต่อไป: ตั้งค่า Inbound Rules ใน Security Groups
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* VIEW 4: SECURITY GROUPS */}
            {nav === 'sg' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Web-SG · Inbound rules
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      เปิดเฉพาะ Port ที่จำเป็นสำหรับ Web Server ตามหลัก Least Privilege
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowRulePicker((prev) => !prev)}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Edit inbound rules
                  </button>
                </div>

                {showRulePicker && (
                  <div className="animate-pop-in space-y-1.5 rounded-xl border border-amber-300 bg-amber-50/50 p-3 dark:border-amber-500/40 dark:bg-amber-500/10">
                    <div className="mb-1 text-[11px] font-extrabold text-amber-900 dark:text-amber-200">
                      เลือก Inbound Rule ที่ต้องการเปิดให้ Web-SG:
                    </div>
                    {SG_RULES.map((rule) => {
                      const active = sgRules.includes(rule.id);
                      return (
                        <button
                          key={rule.id}
                          type="button"
                          onClick={() => toggleRule(rule.id)}
                          className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                            active
                              ? rule.risky
                                ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/15'
                                : 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15'
                              : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900'
                          }`}
                        >
                          <div>
                            <div className="font-mono text-[11px] font-bold text-slate-900 dark:text-white">
                              {rule.protocol} · Port {rule.port} · Source {rule.source}
                            </div>
                            <div className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                              {rule.descTh}
                            </div>
                          </div>
                          <span
                            className={`whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-extrabold ${
                              active
                                ? rule.risky
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-emerald-500 text-white'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {active ? 'Allowed' : 'Add'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {sgRules.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    ยังไม่มี Inbound Rule — กดปุ่ม <strong>Edit inbound rules</strong> ด้านบนขวา
                  </div>
                ) : (
                  <div className="space-y-2">
                    {sgRules.map((id) => {
                      const rule = SG_RULES.find((r) => r.id === id);
                      if (!rule) return null;
                      return (
                        <div
                          key={id}
                          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900"
                        >
                          <span className="font-mono font-bold text-slate-900 dark:text-white">
                            {rule.protocol} · Port {rule.port} ({rule.source})
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleRule(id)}
                            className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-bold text-rose-600 hover:underline dark:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                            Remove
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {task1Done && task2Done && !task3Done && (
                  <button
                    type="button"
                    onClick={() => setNav('test')}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 hover:underline dark:text-emerald-400 cursor-pointer"
                  >
                    ตั้งค่าครบแล้ว! ไปยิงทดสอบใน Connectivity Test
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* VIEW 5: CONNECTIVITY TEST */}
            {nav === 'test' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    VPC Connectivity &amp; Packet Simulator
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    ทดสอบยิง Packet จากอินเทอร์เน็ตเข้า Web Server และเช็กความปลอดภัยของ Private DB
                  </p>
                </div>

                {/* Live VPC State Summary Bar */}
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-[11px] dark:border-slate-800 dark:bg-slate-900">
                  <span className="font-bold text-slate-500 dark:text-slate-400">สถานะ VPC:</span>
                  <span
                    className={`whitespace-nowrap rounded-md px-2 py-0.5 font-bold ${
                      igwAttached
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    IGW: {igwAttached ? 'Attached' : 'Detached'}
                  </span>
                  <span
                    className={`whitespace-nowrap rounded-md px-2 py-0.5 font-bold ${
                      publicRouteAdded
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    Public-RT: {publicRouteAdded ? '0.0.0.0/0 → IGW' : 'Local only'}
                  </span>
                  <span
                    className={`whitespace-nowrap rounded-md px-2 py-0.5 font-bold ${
                      hasHttp80
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    Web-SG: {hasHttp80 ? 'HTTP :80 Allow' : 'No HTTP Rule'}
                  </span>
                </div>

                {/* 2 Symmetric Test Cards */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={runPublicWebTest}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      testedPublicWeb
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/15'
                        : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
                        <Server className="h-4 w-4 text-amber-500" />
                        ทดสอบเข้า Public Web Server
                      </span>
                      {testedPublicWeb && (
                        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      )}
                    </div>
                    <span className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      GET http://10.0.1.10:80 (Public Subnet)
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={runPrivateDbTest}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      testedPrivateDb
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/15'
                        : 'border-slate-200 bg-white hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
                        <Database className="h-4 w-4 text-sky-500" />
                        ทดสอบเจาะ Private Database
                      </span>
                      {testedPrivateDb && (
                        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      )}
                    </div>
                    <span className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      TCP 10.0.2.25:3306 (Private Subnet)
                    </span>
                  </button>
                </div>

                {/* Packet Trace Banner */}
                {lastTrace && (
                  <div
                    className={`animate-pop-in flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                      lastTrace.ok
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-100'
                        : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-100'
                    }`}
                  >
                    {lastTrace.ok ? (
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                    )}
                    <div>
                      <div className="font-extrabold">{lastTrace.titleTh}</div>
                      <div className="mt-0.5 font-mono text-[11px] opacity-85">
                        {lastTrace.detail}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
