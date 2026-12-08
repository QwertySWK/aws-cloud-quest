import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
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
  RotateCcw,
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

export function renderAvatarBadge(avatarKey: string, sizeClass = 'h-9 w-9', iconClass = 'h-4 w-4') {
  const found = AVATAR_OPTIONS.find((a) => a.key === avatarKey) ?? AVATAR_OPTIONS[0];
  const Icon = found.icon;
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-xl ${found.tone} ${sizeClass}`}>
      <Icon className={iconClass} />
    </div>
  );
}

function renderProviderIcon(provider: OAuthProviderKey) {
  if (provider === 'google') {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3a7.17 7.17 0 0 1-10.67-3.76H1.4v3.09A12 12 0 0 0 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.39 14.33a7.21 7.21 0 0 1 0-4.66V6.58H1.4a12 12 0 0 0 0 10.84l3.99-3.09z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.4 6.58l3.99 3.09A7.15 7.15 0 0 1 12 4.75z"
        />
      </svg>
    );
  }

  if (provider === 'github') {
    return (
      <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.06.79 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    );
  }

  return <LogIn className="h-4 w-4" />;
}

const PROVIDER_LABELS: Record<OAuthProviderKey, string> = {
  google: 'Google',
  github: 'GitHub',
  gitlab: 'GitLab',
  bitbucket: 'Bitbucket',
};

function checkPasswordRules(pw: string) {
  return {
    minLength: pw.length >= 8,
    hasUpper: /[A-Z]/.test(pw),
    hasLower: /[a-z]/.test(pw),
    hasNumber: /[0-9]/.test(pw),
  };
}

interface AuthProfileModalProps {
  isOpen: boolean;
  auth: AuthState;
  xp: number;
  coins: number;
  displayName: string;
  avatarKey: AvatarKey;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  onSaveProfile: (displayName: string, avatarKey: AvatarKey) => Promise<void>;
  onResetProgress: () => void;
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
  onResetProgress,
  onClose,
}: AuthProfileModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [editName, setEditName] = useState(displayName);
  const [editAvatar, setEditAvatar] = useState<AvatarKey>(avatarKey);
  const [submitting, setSubmitting] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setEditName(displayName);
      setEditAvatar(avatarKey);
      setConfirmPassword('');
      setConfirmingReset(false);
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

  const rankStatus = getCloudRank(xp);
  const rank = rankStatus.current;
  const pwRules = checkPasswordRules(password);
  const isStrongPassword =
    pwRules.minLength && pwRules.hasUpper && pwRules.hasLower && pwRules.hasNumber;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (mode === 'signup') {
      if (!isStrongPassword) {
        setMessage({
          kind: 'error',
          text: 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร รวมตัวพิมพ์ใหญ่ ตัวพิมพ์เล็ก และตัวเลข',
        });
        return;
      }
      if (password !== confirmPassword) {
        setMessage({ kind: 'error', text: 'รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน' });
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'signup') {
        const res = await auth.signup(email.trim(), password, signupName.trim() || email.split('@')[0]);
        if (res.needsConfirmation) {
          setMessage({
            kind: 'success',
            text: 'ส่งลิงก์ยืนยันไปที่ Email แล้ว กดยืนยันเพื่อเริ่ม Sync ข้อมูลครับ',
          });
        } else {
          setMessage({ kind: 'success', text: 'สมัครสมาชิกและเข้าสู่ระบบสำเร็จ!' });
        }
      } else {
        await auth.login(email.trim(), password);
        setMessage({ kind: 'success', text: 'เข้าสู่ระบบสำเร็จ กำลัง Sync ข้อมูลขึ้น Cloud...' });
      }
      setPassword('');
      setConfirmPassword('');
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
      setMessage({ kind: 'error', text: 'กรุณาตั้ง Username อย่างน้อย 2 ตัวอักษร' });
      return;
    }
    setMessage(null);
    setSubmitting(true);
    try {
      await onSaveProfile(editName.trim(), editAvatar);
      setMessage({ kind: 'success', text: 'บันทึก Profile และอัปเดต Leaderboard แล้ว!' });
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
      aria-label="บัญชีผู้ใช้และ Profile"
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
                {auth.user ? 'Profile & Cloud Save' : 'เข้าสู่ระบบ / สมัครสมาชิก'}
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
        <div className="max-h-[78vh] overflow-y-auto p-5">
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

                  {/* Brand Icon OAuth Buttons (from getSettings) */}
                  {auth.oauthProviders.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-center gap-3">
                        {auth.oauthProviders.map((provider) => (
                          <button
                            key={provider}
                            type="button"
                            onClick={() => auth.oauthLogin(provider)}
                            aria-label={`ดำเนินการต่อด้วย ${PROVIDER_LABELS[provider]}`}
                            title={PROVIDER_LABELS[provider]}
                            className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-2xs transition-all hover:border-amber-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-amber-500/60 dark:hover:bg-slate-700/80 cursor-pointer"
                          >
                            {renderProviderIcon(provider)}
                          </button>
                        ))}
                      </div>
                      <div className="relative flex items-center py-0.5">
                        <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                        <span className="mx-3 text-[11px] font-semibold text-slate-400">
                          หรือใช้ Email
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
                          Username
                        </label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          maxLength={24}
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          placeholder="cloud_ninja"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                        />
                      </div>
                    )}

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Password
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                      {mode === 'signup' && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {[
                            { ok: pwRules.minLength, text: '8+ ตัวอักษร' },
                            { ok: pwRules.hasUpper, text: 'A-Z' },
                            { ok: pwRules.hasLower, text: 'a-z' },
                            { ok: pwRules.hasNumber, text: '0-9' },
                          ].map((rule) => (
                            <span
                              key={rule.text}
                              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                                rule.ok
                                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                                  : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                              }`}
                            >
                              {rule.ok && <Check className="h-2.5 w-2.5" />}
                              {rule.text}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {mode === 'signup' && (
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          required
                          minLength={8}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                        />
                      </div>
                    )}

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
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${rank.accentBg} ${rank.accentText}`}
                  >
                    <Sparkles className="h-3 w-3" />
                    Lv.{rankStatus.level} {rank.titleEn}
                  </span>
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
                  {syncStatus === 'syncing' ? 'กำลัง Sync...' : 'Cloud Sync พร้อม'}
                </span>
              </div>

              {/* Editable Username */}
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Username
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={24}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="cloud_ninja"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {/* Avatar Emblem Picker */}
              <div>
                <div className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  เลือก Avatar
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
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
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
                  บันทึก Profile
                </button>
              </div>

              {/* Reset Progression Danger Zone (shown in Profile when logged in) */}
              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                {!confirmingReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(true)}
                    className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2 text-xs font-bold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    รีเซ็ตความคืบหน้าทั้งหมด
                  </button>
                ) : (
                  <div className="animate-pop-in rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 dark:border-rose-500/40 dark:bg-rose-500/15">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-rose-800 dark:text-rose-200">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      รีเซ็ตความคืบหน้าทั้งหมด?
                    </div>
                    <p className="mt-1 text-left text-[11px] leading-relaxed text-rose-700 dark:text-rose-200/90">
                      XP, Coins, ด่านที่ผ่าน และคำศัพท์ทั้งหมด
                      <br />
                      จะถูกล้างและไม่สามารถกู้คืนได้
                    </p>
                    <div className="mt-3 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmingReset(false)}
                        className="whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                      >
                        ยกเลิก
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onResetProgress();
                          setConfirmingReset(false);
                          setMessage({ kind: 'success', text: 'รีเซ็ตความคืบหน้าเรียบร้อยแล้ว' });
                        }}
                        className="whitespace-nowrap rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                      >
                        ยืนยันรีเซ็ต
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
