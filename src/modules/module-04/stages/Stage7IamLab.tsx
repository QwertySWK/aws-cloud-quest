import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  HardDrive,
  KeyRound,
  LayoutDashboard,
  LogIn,
  Plus,
  RotateCcw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Swords,
  Trash2,
  Users,
  User as UserIcon,
} from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type GroupId = 'S3-Support' | 'EC2-Admin';
type UserId = 'user-1' | 'user-2';
type PolicyId =
  | 'AmazonS3ReadOnlyAccess'
  | 'AmazonS3FullAccess'
  | 'AmazonEC2ReadOnlyAccess'
  | 'AmazonEC2FullAccess';

type NavSection = 'dashboard' | 'groups' | 'users' | 'signin';
type GroupTab = 'users' | 'permissions';
type ActionId = 's3:GetObject' | 's3:DeleteObject' | 'ec2:DescribeInstances' | 'ec2:RunInstances';

interface PolicyDef {
  id: PolicyId;
  shortName: string;
  descTh: string;
  actions: ActionId[];
}

const POLICIES: PolicyDef[] = [
  {
    id: 'AmazonS3ReadOnlyAccess',
    shortName: 'S3ReadOnly',
    descTh: 'อ่านและดูรายการไฟล์ใน S3 ได้อย่างเดียว (ลบไม่ได้)',
    actions: ['s3:GetObject'],
  },
  {
    id: 'AmazonS3FullAccess',
    shortName: 'S3FullAccess',
    descTh: 'สิทธิ์เต็ม S3 ทั้งอ่าน สร้าง และลบไฟล์ได้ทั้งหมด',
    actions: ['s3:GetObject', 's3:DeleteObject'],
  },
  {
    id: 'AmazonEC2ReadOnlyAccess',
    shortName: 'EC2ReadOnly',
    descTh: 'ดูรายการเครื่อง EC2 ได้อย่างเดียว (เปิด/ปิดไม่ได้)',
    actions: ['ec2:DescribeInstances'],
  },
  {
    id: 'AmazonEC2FullAccess',
    shortName: 'EC2FullAccess',
    descTh: 'สิทธิ์เต็ม EC2 ดูรายการและเปิด-ปิดเครื่องได้ทั้งหมด',
    actions: ['ec2:DescribeInstances', 'ec2:RunInstances'],
  },
];

interface GroupState {
  policies: PolicyId[];
  members: UserId[];
}

const INITIAL_GROUPS: Record<GroupId, GroupState> = {
  'S3-Support': { policies: [], members: [] },
  'EC2-Admin': { policies: [], members: [] },
};

function evaluateAction(
  user: UserId,
  action: ActionId,
  groups: Record<GroupId, GroupState>
): { allowed: boolean; sourcePolicy: PolicyId | null; sourceGroup: GroupId | null } {
  for (const groupId of Object.keys(groups) as GroupId[]) {
    const grp = groups[groupId];
    if (!grp.members.includes(user)) continue;
    for (const polId of grp.policies) {
      const def = POLICIES.find((p) => p.id === polId);
      if (def?.actions.includes(action)) {
        return { allowed: true, sourcePolicy: polId, sourceGroup: groupId };
      }
    }
  }
  return { allowed: false, sourcePolicy: null, sourceGroup: null };
}

export function Stage7IamLab({ onComplete }: StageProps) {
  const [groups, setGroups] = useState<Record<GroupId, GroupState>>(INITIAL_GROUPS);
  const [nav, setNav] = useState<NavSection>('groups');
  const [selectedGroup, setSelectedGroup] = useState<GroupId | null>('S3-Support');
  const [groupTab, setGroupTab] = useState<GroupTab>('permissions');
  const [showAttachPicker, setShowAttachPicker] = useState(false);
  const [showAddUserPicker, setShowAddUserPicker] = useState(false);

  // Sign-in Test state
  const [signedInUser, setSignedInUser] = useState<UserId>('user-1');
  const [lastBanner, setLastBanner] = useState<{
    allowed: boolean;
    action: ActionId;
    messageTh: string;
    detail: string;
  } | null>(null);

  const [testedUser1Read, setTestedUser1Read] = useState(false);
  const [testedUser1DeleteBlocked, setTestedUser1DeleteBlocked] = useState(false);
  const [testedUser2Ec2, setTestedUser2Ec2] = useState(false);

  const completedRef = useRef(false);

  // Granular mission checks matching AWS Academy Lab 1
  const s3Group = groups['S3-Support'];
  const ec2Group = groups['EC2-Admin'];

  const s3HasReadOnly = s3Group.policies.includes('AmazonS3ReadOnlyAccess');
  const s3HasOverPrivilege = s3Group.policies.includes('AmazonS3FullAccess');
  const s3HasUser1 = s3Group.members.includes('user-1');
  const user1CanDelete = evaluateAction('user-1', 's3:DeleteObject', groups).allowed;

  const ec2HasFull = ec2Group.policies.includes('AmazonEC2FullAccess');
  const ec2HasUser2 = ec2Group.members.includes('user-2');

  const task1Done = s3HasReadOnly && !s3HasOverPrivilege && s3HasUser1 && !user1CanDelete;
  const task2Done = ec2HasFull && ec2HasUser2;
  const task3Done = testedUser1Read && testedUser1DeleteBlocked && testedUser2Ec2;

  const completedTasksCount = [task1Done, task2Done, task3Done].filter(Boolean).length;
  const allDone = completedTasksCount === 3;

  useEffect(() => {
    if (allDone && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  }, [allDone, onComplete]);

  const jumpToGroup = (groupId: GroupId, tab: GroupTab = 'permissions') => {
    setNav('groups');
    setSelectedGroup(groupId);
    setGroupTab(tab);
    setShowAttachPicker(false);
    setShowAddUserPicker(false);
  };

  const jumpToSignIn = (userId?: UserId) => {
    setNav('signin');
    if (userId) {
      setSignedInUser(userId);
      setLastBanner(null);
    }
    setShowAttachPicker(false);
    setShowAddUserPicker(false);
  };

  const togglePolicy = (groupId: GroupId, policyId: PolicyId) => {
    setGroups((prev) => {
      const exists = prev[groupId].policies.includes(policyId);
      return {
        ...prev,
        [groupId]: {
          ...prev[groupId],
          policies: exists
            ? prev[groupId].policies.filter((p) => p !== policyId)
            : [...prev[groupId].policies, policyId],
        },
      };
    });
  };

  const toggleMember = (groupId: GroupId, userId: UserId) => {
    setGroups((prev) => {
      const exists = prev[groupId].members.includes(userId);
      return {
        ...prev,
        [groupId]: {
          ...prev[groupId],
          members: exists
            ? prev[groupId].members.filter((u) => u !== userId)
            : [...prev[groupId].members, userId],
        },
      };
    });
  };

  const runConsoleAction = (action: ActionId, labelTh: string) => {
    const res = evaluateAction(signedInUser, action, groups);
    if (res.allowed) {
      setLastBanner({
        allowed: true,
        action,
        messageTh: `อนุญาตสำเร็จ: ${signedInUser} สามารถ "${labelTh}" ได้`,
        detail: `Allowed by ${res.sourcePolicy} (Group: ${res.sourceGroup})`,
      });
    } else {
      setLastBanner({
        allowed: false,
        action,
        messageTh: `AccessDenied: ${signedInUser} ไม่มีสิทธิ์ "${labelTh}"`,
        detail: 'Implicit Deny — ไม่พบ Policy ที่อนุญาต Action นี้ในกลุ่มของ User',
      });
    }

    if (signedInUser === 'user-1' && action === 's3:GetObject' && res.allowed) {
      setTestedUser1Read(true);
    }
    if (signedInUser === 'user-1' && action === 's3:DeleteObject' && !res.allowed) {
      setTestedUser1DeleteBlocked(true);
    }
    if (signedInUser === 'user-2' && action === 'ec2:RunInstances' && res.allowed) {
      setTestedUser2Ec2(true);
    }
  };

  const handleReset = () => {
    setGroups(INITIAL_GROUPS);
    setNav('groups');
    setSelectedGroup('S3-Support');
    setGroupTab('permissions');
    setShowAttachPicker(false);
    setShowAddUserPicker(false);
    setSignedInUser('user-1');
    setLastBanner(null);
    setTestedUser1Read(false);
    setTestedUser1DeleteBlocked(false);
    setTestedUser2Ec2(false);
  };

  const getUserGroups = (userId: UserId): GroupId[] =>
    (Object.keys(groups) as GroupId[]).filter((g) => groups[g].members.includes(userId));

  const getUserPolicies = (userId: UserId): PolicyId[] => {
    const found = new Set<PolicyId>();
    for (const gId of getUserGroups(userId)) {
      for (const pol of groups[gId].policies) {
        found.add(pol);
      }
    }
    return Array.from(found);
  };

  const totalAttachedPolicies =
    groups['S3-Support'].policies.length + groups['EC2-Admin'].policies.length;

  const activeUserGroups = getUserGroups(signedInUser);
  const activeUserPolicies = getUserPolicies(signedInUser);

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        ซ้อมมือก่อนเข้า Lab 1 จริง ด้วยหน้าจำลอง{' '}
        <GlossaryTerm id="aws-iam">AWS IAM Console</GlossaryTerm> ที่มีชื่อเมนูและสิทธิ์ตรงกับของจริง
      </p>

      {/* Mini-Boss Header & 3 Structured Mission Cards */}
      <div className="rounded-2xl border border-violet-200/90 bg-gradient-to-br from-violet-50/70 via-white to-slate-50/70 p-4 shadow-sm dark:border-violet-500/35 dark:from-violet-950/35 dark:via-slate-900 dark:to-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-violet-600 px-2.5 py-1 text-[10px] font-black tracking-wider text-white shadow-sm">
              <Swords className="h-3 w-3" />
              MINI-BOSS
            </span>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              IAM Gatekeeper · Lab 1 Clickthrough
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

        {/* 3 Clean Interactive Quest Cards with Sub-Checklist Pills */}
        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
          {/* Mission 1 */}
          <button
            type="button"
            onClick={() => jumpToGroup('S3-Support', s3HasReadOnly && !s3HasUser1 ? 'users' : 'permissions')}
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
                    เปิดกลุ่ม
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </div>
              <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                ตั้งสิทธิ์กลุ่ม S3-Support
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  s3HasReadOnly && !s3HasOverPrivilege
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : s3HasOverPrivilege
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-500/25 dark:text-rose-200'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {s3HasReadOnly && !s3HasOverPrivilege && <Check className="h-2.5 w-2.5" />}
                S3ReadOnly
              </span>
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  s3HasUser1
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {s3HasUser1 && <Check className="h-2.5 w-2.5" />}
                + user-1
              </span>
            </div>
          </button>

          {/* Mission 2 */}
          <button
            type="button"
            onClick={() => jumpToGroup('EC2-Admin', ec2HasFull && !ec2HasUser2 ? 'users' : 'permissions')}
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
                    เปิดกลุ่ม
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </div>
              <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                ตั้งสิทธิ์กลุ่ม EC2-Admin
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  ec2HasFull
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {ec2HasFull && <Check className="h-2.5 w-2.5" />}
                EC2FullAccess
              </span>
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  ec2HasUser2
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {ec2HasUser2 && <Check className="h-2.5 w-2.5" />}
                + user-2
              </span>
            </div>
          </button>

          {/* Mission 3 */}
          <button
            type="button"
            onClick={() => jumpToSignIn(!testedUser1Read || !testedUser1DeleteBlocked ? 'user-1' : 'user-2')}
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
                ทดสอบสิทธิ์ใน Sign-in Test
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  testedUser1Read
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {testedUser1Read && <Check className="h-2.5 w-2.5" />}
                u1 อ่าน S3
              </span>
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  testedUser1DeleteBlocked
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {testedUser1DeleteBlocked && <Check className="h-2.5 w-2.5" />}
                u1 ลบไม่ได้
              </span>
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  testedUser2Ec2
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {testedUser2Ec2 && <Check className="h-2.5 w-2.5" />}
                u2 เปิด EC2
              </span>
            </div>
          </button>
        </div>

        {/* Least-Privilege Warning if user accidentally attaches S3FullAccess to S3-Support */}
        {s3HasOverPrivilege && (
          <div className="animate-pop-in mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span>
              เกินหลัก Least Privilege: กลุ่ม S3-Support ควรมีแค่ AmazonS3ReadOnlyAccess (ให้เอา AmazonS3FullAccess ออก)
            </span>
          </div>
        )}
      </div>

      {/* Authentic-Style Simulated AWS IAM Console Window */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-950">
        {/* AWS Console Top Nav Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#232F3E] px-4 py-2.5 text-xs text-white">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-extrabold tracking-tight">
              <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                AWS
              </span>
              <span className="whitespace-nowrap">IAM Management Console</span>
            </span>
            <span className="hidden text-slate-500 sm:inline">|</span>
            <span className="hidden font-mono text-[11px] text-slate-300 sm:inline">
              {nav === 'signin' ? `Signed in as: ${signedInUser}` : 'Signed in as: lab-admin'}
            </span>
          </div>

          <span className="whitespace-nowrap rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
            Global
          </span>
        </div>

        {/* Console Body: Left Sidebar + Main Workspace */}
        <div className="grid min-h-[380px] md:grid-cols-12">
          {/* Left IAM Navigation Sidebar */}
          <aside className="border-b border-slate-200 bg-slate-50/90 p-3 md:col-span-3 md:border-r md:border-b-0 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-2 px-2.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Access management
            </div>
            <nav className="flex flex-row gap-1 overflow-x-auto md:flex-col">
              {(
                [
                  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                  { id: 'groups', label: 'User groups', icon: Users },
                  { id: 'users', label: 'Users', icon: UserIcon },
                  { id: 'signin', label: 'Sign-in Test', icon: LogIn },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = nav === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setNav(id);
                      setShowAttachPicker(false);
                      setShowAddUserPicker(false);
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
                    {id === 'signin' && task1Done && task2Done && !task3Done && !active && (
                      <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Console Content Area */}
          <div className="p-4 sm:p-5 md:col-span-9">
            {/* VIEW 1: DASHBOARD */}
            {nav === 'dashboard' && (
              <div className="space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  IAM Dashboard
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setNav('groups')}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition-colors hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900 cursor-pointer"
                  >
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      User groups
                    </div>
                    <div className="mt-1 text-2xl font-extrabold text-sky-600 dark:text-sky-400">
                      2
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNav('users')}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition-colors hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900 cursor-pointer"
                  >
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      Users
                    </div>
                    <div className="mt-1 text-2xl font-extrabold text-sky-600 dark:text-sky-400">
                      2
                    </div>
                  </button>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      Attached policies
                    </div>
                    <div className="mt-1 text-2xl font-extrabold text-slate-800 dark:text-slate-200">
                      {totalAttachedPolicies}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    Sign-in URL for IAM users in this account
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-[11px] text-sky-700 dark:border-slate-700 dark:bg-slate-950 dark:text-sky-300">
                    <span className="truncate">https://123456789012.signin.aws.amazon.com/console</span>
                    <button
                      type="button"
                      onClick={() => jumpToSignIn()}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-amber-500 px-2.5 py-1 font-sans text-[11px] font-extrabold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
                    >
                      <ExternalLink className="h-3 w-3" />
                      เปิดหน้า Sign-in Test
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW 2: USER GROUPS */}
            {nav === 'groups' && (
              <div className="space-y-4">
                {/* Breadcrumb */}
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGroup(null);
                      setShowAttachPicker(false);
                      setShowAddUserPicker(false);
                    }}
                    className="text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
                  >
                    User groups
                  </button>
                  {selectedGroup && (
                    <>
                      <ChevronRight className="h-3.5 w-3.5" />
                      <span className="text-slate-900 dark:text-white">{selectedGroup}</span>
                    </>
                  )}
                </div>

                {/* Group Table List */}
                {!selectedGroup ? (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-[11px] font-bold text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                        <tr>
                          <th className="px-4 py-2.5">Group name</th>
                          <th className="px-4 py-2.5">Users</th>
                          <th className="px-4 py-2.5">Permissions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {(['S3-Support', 'EC2-Admin'] as const).map((gId) => (
                          <tr
                            key={gId}
                            className="hover:bg-slate-50 dark:hover:bg-slate-900/60"
                          >
                            <td className="px-4 py-3">
                              <button
                                type="button"
                                onClick={() => jumpToGroup(gId, 'permissions')}
                                className="font-extrabold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
                              >
                                {gId}
                              </button>
                            </td>
                            <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                              {groups[gId].members.length > 0
                                ? groups[gId].members.join(', ')
                                : '0'}
                            </td>
                            <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                              {groups[gId].policies.length > 0
                                ? `${groups[gId].policies.length} attached`
                                : 'None'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  /* Group Detail View */
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {selectedGroup}
                        </h3>
                        {((selectedGroup === 'S3-Support' && task1Done) ||
                          (selectedGroup === 'EC2-Admin' && task2Done)) && (
                          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                            <Check className="h-3 w-3" />
                            ตั้งค่าครบแล้ว
                          </span>
                        )}
                      </div>

                      <div className="flex gap-1.5">
                        {(['S3-Support', 'EC2-Admin'] as const).map((gId) => (
                          <button
                            key={gId}
                            type="button"
                            onClick={() => jumpToGroup(gId, 'permissions')}
                            className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                              selectedGroup === gId
                                ? 'bg-amber-500 text-slate-950'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {gId}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* AWS Console Inner Tabs: Permissions | Users */}
                    <div className="flex gap-5 border-b border-slate-200 dark:border-slate-800">
                      {(
                        [
                          { id: 'permissions', label: `Permissions (${groups[selectedGroup].policies.length})` },
                          { id: 'users', label: `Users (${groups[selectedGroup].members.length})` },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setGroupTab(tab.id);
                            setShowAttachPicker(false);
                            setShowAddUserPicker(false);
                          }}
                          className={`whitespace-nowrap border-b-2 pb-2 text-xs font-extrabold transition-colors cursor-pointer ${
                            groupTab === tab.id
                              ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                              : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Permissions Tab */}
                    {groupTab === 'permissions' && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Permissions policies
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowAttachPicker((prev) => !prev)}
                            className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Attach policies
                          </button>
                        </div>

                        {showAttachPicker && (
                          <div className="animate-pop-in rounded-xl border border-amber-300 bg-amber-50/50 p-3 dark:border-amber-500/40 dark:bg-amber-500/10">
                            <div className="mb-2 text-[11px] font-extrabold text-amber-900 dark:text-amber-200">
                              เลือก Managed Policy ที่ต้องการแนบให้กลุ่ม {selectedGroup}:
                            </div>
                            <div className="space-y-1.5">
                              {POLICIES.map((pol) => {
                                const attached = groups[selectedGroup].policies.includes(pol.id);
                                return (
                                  <button
                                    key={pol.id}
                                    type="button"
                                    onClick={() => togglePolicy(selectedGroup, pol.id)}
                                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                                      attached
                                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15'
                                        : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900'
                                    }`}
                                  >
                                    <div>
                                      <div className="font-mono text-[11px] font-bold text-slate-900 dark:text-white">
                                        {pol.id}
                                      </div>
                                      <div className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                                        {pol.descTh}
                                      </div>
                                    </div>
                                    <span
                                      className={`whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-extrabold ${
                                        attached
                                          ? 'bg-emerald-500 text-white'
                                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                                      }`}
                                    >
                                      {attached ? 'Attached' : 'Attach'}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {groups[selectedGroup].policies.length === 0 ? (
                          <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                            ยังไม่มี Policy แนบอยู่ — กดปุ่ม <strong>Attach policies</strong> ด้านบนขวา
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {groups[selectedGroup].policies.map((polId) => (
                              <div
                                key={polId}
                                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900"
                              >
                                <div className="flex items-center gap-2">
                                  <KeyRound className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                                    {polId}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => togglePolicy(selectedGroup, polId)}
                                  className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-bold text-rose-600 hover:underline dark:text-rose-400 cursor-pointer"
                                >
                                  <Trash2 className="h-3 w-3" />
                                  Remove
                                </button>
                              </div>
                            ))}

                            {/* Helpful next-step nudge to Users tab */}
                            {groups[selectedGroup].members.length === 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setGroupTab('users');
                                  setShowAttachPicker(false);
                                  setShowAddUserPicker(true);
                                }}
                                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
                              >
                                ต่อไป: เพิ่มสมาชิกในแท็บ Users
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Users Tab */}
                    {groupTab === 'users' && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Users in this group
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowAddUserPicker((prev) => !prev)}
                            className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add users
                          </button>
                        </div>

                        {showAddUserPicker && (
                          <div className="animate-pop-in flex flex-wrap gap-2 rounded-xl border border-amber-300 bg-amber-50/50 p-3 dark:border-amber-500/40 dark:bg-amber-500/10">
                            {(['user-1', 'user-2'] as const).map((uId) => {
                              const inGroup = groups[selectedGroup].members.includes(uId);
                              return (
                                <button
                                  key={uId}
                                  type="button"
                                  onClick={() => toggleMember(selectedGroup, uId)}
                                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                                    inGroup
                                      ? 'border-emerald-500 bg-emerald-500 text-white'
                                      : 'border-slate-200 bg-white text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                                  }`}
                                >
                                  <UserIcon className="h-3.5 w-3.5" />
                                  {uId} {inGroup ? '✓' : '+'}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {groups[selectedGroup].members.length === 0 ? (
                          <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                            ยังไม่มีสมาชิกในกลุ่มนี้ — กดปุ่ม <strong>Add users</strong> ด้านบนขวา
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {groups[selectedGroup].members.map((uId) => (
                              <div
                                key={uId}
                                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900"
                              >
                                <span className="font-mono font-bold text-slate-900 dark:text-white">
                                  {uId}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => toggleMember(selectedGroup, uId)}
                                  className="whitespace-nowrap text-[11px] font-bold text-rose-600 hover:underline dark:text-rose-400 cursor-pointer"
                                >
                                  Remove
                                </button>
                              </div>
                            ))}

                            {/* Helpful next-step nudge */}
                            {selectedGroup === 'S3-Support' && task1Done && !task2Done && (
                              <button
                                type="button"
                                onClick={() => jumpToGroup('EC2-Admin', 'permissions')}
                                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
                              >
                                ต่อไป: ตั้งค่ากลุ่ม EC2-Admin
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                            {task1Done && task2Done && !task3Done && (
                              <button
                                type="button"
                                onClick={() => jumpToSignIn('user-1')}
                                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 hover:underline dark:text-emerald-400 cursor-pointer"
                              >
                                ตั้งค่าครบทั้ง 2 กลุ่มแล้ว! ไปทดสอบใน Sign-in Test
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* VIEW 3: USERS */}
            {nav === 'users' && (
              <div className="space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Users</h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-[11px] font-bold text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5">User name</th>
                        <th className="px-4 py-2.5">Groups</th>
                        <th className="px-4 py-2.5">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {(['user-1', 'user-2'] as const).map((uId) => {
                        const userGroups = getUserGroups(uId);
                        return (
                          <tr key={uId}>
                            <td className="px-4 py-3 font-mono font-bold text-slate-900 dark:text-white">
                              {uId}
                            </td>
                            <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                              {userGroups.length > 0 ? userGroups.join(', ') : 'None'}
                            </td>
                            <td className="px-4 py-3">
                              <button
                                type="button"
                                onClick={() => jumpToSignIn(uId)}
                                className="whitespace-nowrap font-bold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
                              >
                                Test sign-in →
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* VIEW 4: SIGN-IN TEST */}
            {nav === 'signin' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      IAM User Sign-in Simulator
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      สลับบัญชีแล้วลองกดใช้งาน S3 และ EC2 เพื่อเช็กผลลัพธ์ของ Policy ที่ตั้งไว้
                    </p>
                  </div>

                  <div className="flex gap-1.5">
                    {(['user-1', 'user-2'] as const).map((uId) => (
                      <button
                        key={uId}
                        type="button"
                        onClick={() => {
                          setSignedInUser(uId);
                          setLastBanner(null);
                        }}
                        className={`whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-xs font-extrabold transition-colors cursor-pointer ${
                          signedInUser === uId
                            ? 'bg-amber-500 text-slate-950 shadow-xs'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {uId}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Active Identity Summary Bar */}
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-[11px] dark:border-slate-800 dark:bg-slate-900">
                  <span className="font-bold text-slate-500 dark:text-slate-400">
                    สิทธิ์ปัจจุบันของ <strong className="font-mono text-slate-900 dark:text-white">{signedInUser}</strong>:
                  </span>
                  {activeUserGroups.length === 0 ? (
                    <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      ยังไม่อยู่ในกลุ่มใด (Default Implicit Deny)
                    </span>
                  ) : (
                    <>
                      {activeUserGroups.map((g) => (
                        <span
                          key={g}
                          className="whitespace-nowrap rounded-md bg-sky-100 px-2 py-0.5 font-bold text-sky-800 dark:bg-sky-500/20 dark:text-sky-300"
                        >
                          Group: {g}
                        </span>
                      ))}
                      {activeUserPolicies.map((p) => (
                        <span
                          key={p}
                          className="whitespace-nowrap rounded-md bg-amber-100 px-2 py-0.5 font-mono font-bold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300"
                        >
                          {p}
                        </span>
                      ))}
                    </>
                  )}
                </div>

                {/* Live AWS Service Test Cards */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
                      <HardDrive className="h-4 w-4 text-amber-500" />
                      Amazon S3 Console
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => runConsoleAction('s3:GetObject', 'อ่านไฟล์ S3')}
                        className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          signedInUser === 'user-1' && testedUser1Read
                            ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/15'
                            : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800'
                        }`}
                      >
                        <span className="flex w-full items-center justify-between gap-1 text-xs font-bold text-slate-900 dark:text-white">
                          <span className="whitespace-nowrap">View files</span>
                          {signedInUser === 'user-1' && testedUser1Read && (
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </span>
                        <span className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          s3:GetObject
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => runConsoleAction('s3:DeleteObject', 'ลบไฟล์ S3')}
                        className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          signedInUser === 'user-1' && testedUser1DeleteBlocked
                            ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/15'
                            : 'border-slate-200 bg-white hover:border-rose-400 dark:border-slate-700 dark:bg-slate-800'
                        }`}
                      >
                        <span className="flex w-full items-center justify-between gap-1 text-xs font-bold text-slate-900 dark:text-white">
                          <span className="whitespace-nowrap">Delete object</span>
                          {signedInUser === 'user-1' && testedUser1DeleteBlocked && (
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </span>
                        <span className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          s3:DeleteObject
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
                      <Server className="h-4 w-4 text-sky-500" />
                      Amazon EC2 Console
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => runConsoleAction('ec2:DescribeInstances', 'ดูรายการ EC2')}
                        className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-2.5 text-left transition-all hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800 cursor-pointer"
                      >
                        <span className="whitespace-nowrap text-xs font-bold text-slate-900 dark:text-white">
                          View instances
                        </span>
                        <span className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          ec2:Describe
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => runConsoleAction('ec2:RunInstances', 'เปิดเครื่อง EC2')}
                        className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          signedInUser === 'user-2' && testedUser2Ec2
                            ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/15'
                            : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800'
                        }`}
                      >
                        <span className="flex w-full items-center justify-between gap-1 text-xs font-bold text-slate-900 dark:text-white">
                          <span className="whitespace-nowrap">Launch EC2</span>
                          {signedInUser === 'user-2' && testedUser2Ec2 && (
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </span>
                        <span className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          ec2:RunInstances
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* AWS Console Response Banner */}
                {lastBanner && (
                  <div
                    className={`animate-pop-in flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                      lastBanner.allowed
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-100'
                        : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-100'
                    }`}
                  >
                    {lastBanner.allowed ? (
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                    )}
                    <div>
                      <div className="font-extrabold">{lastBanner.messageTh}</div>
                      <div className="mt-0.5 font-mono text-[11px] opacity-85">
                        {lastBanner.detail}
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
