import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Circle,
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
  descTh: string;
  actions: ActionId[];
}

const POLICIES: PolicyDef[] = [
  {
    id: 'AmazonS3ReadOnlyAccess',
    descTh: 'อ่านและดูรายการไฟล์ใน S3 ได้อย่างเดียว (ลบไม่ได้)',
    actions: ['s3:GetObject'],
  },
  {
    id: 'AmazonS3FullAccess',
    descTh: 'สิทธิ์เต็ม S3 ทั้งอ่าน สร้าง และลบไฟล์ได้ทั้งหมด',
    actions: ['s3:GetObject', 's3:DeleteObject'],
  },
  {
    id: 'AmazonEC2ReadOnlyAccess',
    descTh: 'ดูรายการเครื่อง EC2 ได้อย่างเดียว (เปิด/ปิดไม่ได้)',
    actions: ['ec2:DescribeInstances'],
  },
  {
    id: 'AmazonEC2FullAccess',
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

  // Mission checks matching AWS Academy Lab 1
  const s3Group = groups['S3-Support'];
  const ec2Group = groups['EC2-Admin'];

  const task1Done =
    s3Group.policies.includes('AmazonS3ReadOnlyAccess') &&
    !s3Group.policies.includes('AmazonS3FullAccess') &&
    s3Group.members.includes('user-1') &&
    !evaluateAction('user-1', 's3:DeleteObject', groups).allowed;

  const task2Done =
    ec2Group.policies.includes('AmazonEC2FullAccess') && ec2Group.members.includes('user-2');

  const task3Done = testedUser1Read && testedUser1DeleteBlocked && testedUser2Ec2;

  const completedTasksCount = [task1Done, task2Done, task3Done].filter(Boolean).length;
  const allDone = completedTasksCount === 3;

  useEffect(() => {
    if (allDone && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  }, [allDone, onComplete]);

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
        messageTh: `สำเร็จ! ${signedInUser} สามารถ "${labelTh}" ได้`,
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

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        ซ้อมมือก่อนเข้า Lab 1 บน Canvas ด้วยหน้าจำลอง{' '}
        <GlossaryTerm id="aws-iam">AWS IAM Console</GlossaryTerm> ที่มีชื่อเมนูและปุ่มตรงกับของจริง
      </p>

      {/* Mini-Boss Compact HP & 3-Step Mission Bar */}
      <div className="rounded-2xl border-2 border-violet-300/80 bg-violet-50/40 p-4 dark:border-violet-500/40 dark:bg-violet-950/25">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="whitespace-nowrap rounded-md bg-violet-600 px-2 py-0.5 text-[10px] font-black tracking-wider text-white">
              MINI-BOSS
            </span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
              IAM Gatekeeper · Lab 1 Clickthrough
            </span>
            {allDone && (
              <span className="whitespace-nowrap rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                DEFEATED! +60 XP
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-violet-700 dark:text-violet-300">HP</span>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`h-2.5 w-7 rounded-full transition-all ${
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
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              รีเซ็ต
            </button>
          </div>
        </div>

        <ul className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
          {[
            {
              done: task1Done,
              text: '1. เข้า S3-Support → Attach AmazonS3ReadOnlyAccess + Add user-1',
            },
            {
              done: task2Done,
              text: '2. เข้า EC2-Admin → Attach AmazonEC2FullAccess + Add user-2',
            },
            {
              done: task3Done,
              text: '3. ไป Sign-in Test → เทสต์ user-1 (อ่าน/ลบ S3) และ user-2 (เปิด EC2)',
            },
          ].map((m, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-2 rounded-xl border px-3 py-2 ${
                m.done
                  ? 'border-emerald-300 bg-emerald-50/80 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {m.done ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
              )}
              <span className="leading-relaxed">{m.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Authentic-Style Simulated AWS IAM Console Window */}
      <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700 dark:bg-slate-950">
        {/* AWS Console Top Nav Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#232F3E] px-4 py-2.5 text-xs text-white">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-extrabold tracking-tight">
              <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                AWS
              </span>
              <span className="whitespace-nowrap">IAM Management Console</span>
            </span>
            <span className="hidden text-slate-400 sm:inline">|</span>
            <span className="hidden text-[11px] text-slate-300 sm:inline">
              {nav === 'signin' ? `Signed in as: ${signedInUser}` : 'Signed in as: lab-admin'}
            </span>
          </div>

          <span className="whitespace-nowrap rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
            Global
          </span>
        </div>

        {/* Console Body: Left Sidebar + Main Workspace */}
        <div className="grid min-h-[380px] md:grid-cols-12">
          {/* Left IAM Navigation Sidebar */}
          <aside className="border-b border-slate-200 bg-slate-50 p-3 md:col-span-3 md:border-r md:border-b-0 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-2 px-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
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
                    className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{label}</span>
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
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900 cursor-pointer"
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
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900 cursor-pointer"
                  >
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      Users
                    </div>
                    <div className="mt-1 text-2xl font-extrabold text-sky-600 dark:text-sky-400">
                      2
                    </div>
                  </button>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      Policies
                    </div>
                    <div className="mt-1 text-2xl font-extrabold text-slate-800 dark:text-slate-200">
                      {POLICIES.length}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    Sign-in URL for IAM users in this account
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-[11px] text-sky-700 dark:border-slate-700 dark:bg-slate-950 dark:text-sky-300">
                    <span>https://123456789012.signin.aws.amazon.com/console</span>
                    <button
                      type="button"
                      onClick={() => setNav('signin')}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-amber-500 px-2.5 py-1 font-sans text-[11px] font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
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
                                onClick={() => {
                                  setSelectedGroup(gId);
                                  setGroupTab('permissions');
                                }}
                                className="font-extrabold text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
                              >
                                {gId}
                              </button>
                            </td>
                            <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                              {groups[gId].members.length}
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
                  /* Group Detail View (just like real AWS Console!) */
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {selectedGroup}
                      </h3>
                      <div className="flex gap-1.5">
                        {(['S3-Support', 'EC2-Admin'] as const).map((gId) => (
                          <button
                            key={gId}
                            type="button"
                            onClick={() => {
                              setSelectedGroup(gId);
                              setShowAttachPicker(false);
                              setShowAddUserPicker(false);
                            }}
                            className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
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

                    {/* AWS Console Inner Tabs: Users | Permissions */}
                    <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800">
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
                          className={`border-b-2 pb-2 text-xs font-extrabold transition-colors cursor-pointer ${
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
                            className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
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
                                  <KeyRound className="h-3.5 w-3.5 text-amber-500" />
                                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                                    {polId}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => togglePolicy(selectedGroup, polId)}
                                  className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline dark:text-rose-400 cursor-pointer"
                                >
                                  <Trash2 className="h-3 w-3" />
                                  Remove
                                </button>
                              </div>
                            ))}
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
                            className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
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
                                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer ${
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
                                  className="text-[11px] font-bold text-rose-600 hover:underline dark:text-rose-400 cursor-pointer"
                                >
                                  Remove
                                </button>
                              </div>
                            ))}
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
                                onClick={() => {
                                  setSignedInUser(uId);
                                  setLastBanner(null);
                                  setNav('signin');
                                }}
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

            {/* VIEW 4: SIGN-IN TEST (Simulate Incognito AWS Console as user-1 / user-2) */}
            {nav === 'signin' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      IAM User Sign-in Simulator
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      เลือกบัญชีแล้วลองกดใช้งาน Amazon S3 และ Amazon EC2 เหมือนล็อกอินในแท็บใหม่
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
                        className={`whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-xs font-extrabold cursor-pointer ${
                          signedInUser === uId
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {uId}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live AWS Service Test Cards */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
                      <HardDrive className="h-4 w-4 text-amber-500" />
                      Amazon S3 Console
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => runConsoleAction('s3:GetObject', 'อ่านไฟล์ S3')}
                        className="whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
                      >
                        View bucket files
                      </button>
                      <button
                        type="button"
                        onClick={() => runConsoleAction('s3:DeleteObject', 'ลบไฟล์ S3')}
                        className="whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-rose-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
                      >
                        Delete object
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
                      <Server className="h-4 w-4 text-sky-500" />
                      Amazon EC2 Console
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => runConsoleAction('ec2:DescribeInstances', 'ดูรายการ EC2')}
                        className="whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
                      >
                        View instances
                      </button>
                      <button
                        type="button"
                        onClick={() => runConsoleAction('ec2:RunInstances', 'เปิดเครื่อง EC2')}
                        className="whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
                      >
                        Launch instance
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
