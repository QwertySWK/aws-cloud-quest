import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Cpu,
  Crown,
  Loader2,
  LogIn,
  LogOut,
  Network,
  Rocket,
  Shield,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import type { AuthState, OAuthProviderKey } from '../hooks/useAuth';
import { getCloudRank } from '../utils/economy';

export type AvatarKey = 'cloud' | 'shield' | 'rocket' | 'cpu' | 'network' | 'crown';

export const AVATAR_OPTIONS: {
  key: AvatarKey;
  label: string;
  icon: typeof Cloud;
  tone: string;
}[] = [
  { key: 'cloud', label: 'Cloud', icon: Cloud, tone: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300' },
  { key: 'shield', label: 'Security', icon: Shield, tone: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300' },
  { key: 'rocket', label: 'Builder', icon: Rocket, tone: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300' },
  { key: 'cpu', label: 'Compute', icon: Cpu, tone: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300' },
  { key: 'network', label: 'Network', icon: Network, tone: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300' },
  { key: 'crown', label: 'Hero', icon: Crown, tone: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' },
];

export function renderAvatarBadge(avatarKey: string, sizeClass = 'h-9 w-9') {
  const found = AVATAR_OPTIONS.find((a) => a.key === avatarKey) ?? AVATAR_OPTIONS[0];
  const Icon = found.icon;
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-xl ${found.tone} ${sizeClass}`}>
      <Icon className="h-4 w-4" />
    </div>
  );
}

const PROVIDER_LABELS: Record<OAuthProviderKey, string> = {
  google: 'Google',
  github: 'GitHub',
  gitlab: 'GitLab',
  bitbucket: 'Bitbucket',
};

interface AuthProfileModalProps {
  isOpen: boolean;
  auth: AuthState;
  xp: number;
  coins: number;
  displayName: string;
  avatarKey: AvatarKey;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  onSaveProfile: (displayName: string, avatarKey: AvatarKey) => Promise<void>;
  onClose: () => void;
}

export function AuthProfileModal({
  isOpen,
  auth,
  xp,
  coins,
  displayName,
  avatarKey,
  syncStatus,
  onSaveProfile,
  onClose,
}: AuthProfileModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [editName, setEditName] = useState(displayName);
  const [editAvatar, setEditAvatar] = useState<AvatarKey>(avatarKey);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setEditName(displayName);
      setEditAvatar(avatarKey);
      setMessage(null);
    }
  }, [isOpen, displayName, avatarKey]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const rank = getCloudRank(xp).current;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);
    try {
      if (mode === 'signup') {
        const res = await auth.signup(email.trim(), password, signupName.trim() || email.split('@')[0]);
        if (res.needsConfirmation) {
          setMessage({
            kind: 'success',
            text: 'ส่งลิงก์ยืนยันไปที่อีเมลแล้ว กดยืนยันในอีเมลเพื่อเริ่มซิงก์ข้อมูลครับ',
          });
        } else {
          setMessage({ kind: 'success', text: 'สมัครสมาชิกและเข้าสู่ระบบสำเร็จ!' });
        }
      } else {
        await auth.login(email.trim(), password);
        setMessage({ kind: 'success', text: 'เข้าสู่ระบบสำเร็จ กำลังซิงก์ข้อมูลขึ้นคลาวด์...' });
      }
      setPassword('');
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'ไม่สามารถดำเนินการได้ กรุณาลองใหม่อีกครั้ง';
      setMessage({ kind: 'error', text: errMsg });
    } finally {
      setSubmitting(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editName.trim().length < 2) {
      setMessage({ kind: 'error', text: 'กรุณาตั้งชื่อแสดงผลอย่างน้อย 2 ตัวอักษร' });
      return;
    }
    setMessage(null);
    setSubmitting(true);
    try {
      await onSaveProfile(editName.trim(), editAvatar);
      setMessage({ kind: 'success', text: 'บันทึกโปรไฟล์และอัปเดต Leaderboard แล้ว!' });
    } catch {
      setMessage({ kind: 'error', text: 'บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="บัญชีผู้ใช้และโปรไฟล์"
    >
      <div
        className="animate-pop-in w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            {auth.user ? (
              renderAvatarBadge(editAvatar, 'h-9 w-9')
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                <LogIn className="h-4 w-4" />
              </div>
            )}
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {auth.user ? 'โปรไฟล์ & Cloud Save' : 'เข้าสู่ระบบ / สมัครสมาชิก'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {auth.user
                  ? auth.user.email ?? 'Signed in'
                  : 'บันทึกความคืบหน้าข้ามอุปกรณ์และร่วมจัดอันดับ Leaderboard'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          {!auth.user ? (
            <div className="space-y-4">
              {!auth.isIdentityAvailable ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
                  <div className="flex items-center gap-2 font-extrabold">
                    <CloudOff className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    กำลังใช้งานในโหมด Guest (Local Dev)
                  </div>
                  <p className="mt-1.5 opacity-90">
                    ระบบสมาชิกผ่าน Netlify Identity จะเปิดใช้งานอัตโนมัติบนเว็บจริง (Deploy) ตอนนี้ความคืบหน้าทั้งหมดถูกบันทึกในเครื่องของคุณตามปกติครับ
                  </p>
                </div>
              ) : (
                <>
                  {/* Mode Tabs */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setMessage(null);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                        mode === 'login'
                          ? 'bg-amber-500 text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      เข้าสู่ระบบ
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('signup');
                        setMessage(null);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                        mode === 'signup'
                          ? 'bg-amber-500 text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      สมัครสมาชิก
                    </button>
                  </div>

                  {/* Dynamic OAuth Buttons (from getSettings) */}
                  {auth.oauthProviders.length > 0 && (
                    <div className="space-y-2">
                      <div className="grid gap-2 sm:grid-cols-2">
                        {auth.oauthProviders.map((provider) => (
                          <button
                            key={provider}
                            type="button"
                            onClick={() => auth.oauthLogin(provider)}
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-amber-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                          >
                            เข้าสู่ระบบด้วย {PROVIDER_LABELS[provider]}
                          </button>
                        ))}
                      </div>
                      <div className="relative flex items-center py-1">
                        <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                        <span className="mx-3 text-[11px] font-semibold text-slate-400">
                          หรือใช้อีเมล
                        </span>
                        <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                      </div>
                    </div>
                  )}

                  {/* Email/Password Form */}
                  <form onSubmit={handleAuthSubmit} className="space-y-3">
                    {mode === 'signup' && (
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                          ชื่อแสดงบน Leaderboard
                        </label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          maxLength={24}
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          placeholder="เช่น CloudNinja"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                        />
                      </div>
                    )}

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                        อีเมล
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                        รหัสผ่าน
                      </label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="อย่างน้อย 6 ตัวอักษร"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>

                    {message && (
                      <div
                        className={`rounded-xl px-3 py-2 text-xs font-bold ${
                          message.kind === 'error'
                            ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                            : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                        }`}
                      >
                        {message.text}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition-colors hover:bg-amber-400 disabled:opacity-60 cursor-pointer"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      {mode === 'login' ? 'เข้าสู่ระบบ' : 'สมัครสมาชิกฟรี'}
                    </button>
                  </form>
                </>
              )}
            </div>
          ) : (
            /* Logged-in Profile & Cloud Sync View */
            <form onSubmit={handleProfileSave} className="space-y-4">
              {/* Sync Status & Stats */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span className="text-slate-900 dark:text-white">
                    Lv.{rank.level} {rank.titleEn}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="text-amber-700 dark:text-amber-400">{xp.toLocaleString()} XP</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-yellow-700 dark:text-yellow-400">{coins.toLocaleString()} Coins</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    syncStatus === 'synced'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                      : syncStatus === 'syncing'
                        ? 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {syncStatus === 'syncing' ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3" />
                  )}
                  {syncStatus === 'syncing' ? 'กำลังซิงก์...' : 'Cloud Sync พร้อม'}
                </span>
              </div>

              {/* Editable Display Name */}
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  ชื่อแสดงบน Leaderboard
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={24}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {/* Avatar Emblem Picker */}
              <div>
                <div className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  เลือกไอคอน Avatar
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {AVATAR_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = editAvatar === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setEditAvatar(opt.key)}
                        className={`flex items-center gap-2 rounded-xl border-2 px-2.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? 'border-amber-500 bg-amber-50/70 text-slate-900 dark:bg-amber-500/15 dark:text-amber-100'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                        }`}
                      >
                        <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${opt.tone}`}>
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="whitespace-nowrap">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {message && (
                <div
                  className={`rounded-xl px-3 py-2 text-xs font-bold ${
                    message.kind === 'error'
                      ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                      : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                  }`}
                >
                  {message.text}
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={async () => {
                    await auth.logout();
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  ออกจากระบบ
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 transition-colors hover:bg-amber-400 disabled:opacity-60 cursor-pointer"
                >
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  บันทึกโปรไฟล์
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
