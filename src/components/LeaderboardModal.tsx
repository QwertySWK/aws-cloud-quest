import { useEffect, useState } from 'react';
import { Loader2, LogIn, RefreshCw, Sparkles, Trophy, X } from 'lucide-react';
import { getCloudRank } from '../utils/economy';
import { renderAvatarBadge } from './AuthProfileModal';

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatarKey: string;
  xp: number;
  completedModulesCount: number;
}

interface LeaderboardModalProps {
  isOpen: boolean;
  currentUserId: string | null;
  onOpenAuth: () => void;
  onClose: () => void;
}

export function LeaderboardModal({
  isOpen,
  currentUserId,
  onOpenAuth,
  onClose,
}: LeaderboardModalProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const loadLeaderboard = async () => {
    setLoading(true);
    setErrorText(null);
    try {
      const res = await fetch('/api/leaderboard');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as { entries?: LeaderboardEntry[] };
      setEntries(Array.isArray(data.entries) ? data.entries : []);
    } catch {
      const isLocal =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      setErrorText(
        isLocal
          ? 'ตาราง Leaderboard เชื่อมกับ Netlify Database บนเว็บจริง (Deploy) ครับ'
          : 'โหลดตาราง Leaderboard ไม่สำเร็จ กรุณาลองกด Refresh อีกครั้ง'
      );
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      void loadLeaderboard();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="ตารางอันดับ Leaderboard"
    >
      <div
        className="animate-pop-in w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
              <Trophy className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Cloud Quest Leaderboard
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                จัดอันดับ Top 25 จากแต้ม Fair XP ของผู้เรียนทั้งหมด
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => void loadLeaderboard()}
              aria-label="Refresh อันดับ"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[70vh] overflow-y-auto p-5">
          {!currentUserId && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs dark:border-amber-500/30 dark:bg-amber-500/10">
              <span className="font-semibold text-amber-950 dark:text-amber-100">
                เข้าสู่ระบบเพื่อบันทึกคะแนนขึ้นตาราง Leaderboard
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuth();
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" />
                เข้าสู่ระบบ
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center gap-2 py-12 text-xs font-semibold text-slate-500">
              <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
              กำลังโหลดอันดับผู้เรียน...
            </div>
          ) : errorText ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              {errorText}
            </div>
          ) : entries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
              ยังไม่มีผู้เรียนบนตาราง — เข้าสู่ระบบเพื่อเป็นอันดับ #1 คนแรกเลย!
            </div>
          ) : (
            <div className="space-y-2">
              {entries.map((entry) => {
                const isMe = currentUserId !== null && entry.userId === currentUserId;
                const rankStatus = getCloudRank(entry.xp);
                const rankTier = rankStatus.current;
                const medalBadge =
                  entry.rank === 1
                    ? 'bg-amber-500 text-slate-950'
                    : entry.rank === 2
                      ? 'bg-slate-300 text-slate-900 dark:bg-slate-500 dark:text-white'
                      : entry.rank === 3
                        ? 'bg-orange-400 text-slate-950'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300';

                return (
                  <div
                    key={entry.userId}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 ${
                      isMe
                        ? 'border-amber-400 bg-amber-50/70 dark:border-amber-500/60 dark:bg-amber-500/15'
                        : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/50'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-black ${medalBadge}`}
                      >
                        #{entry.rank}
                      </span>
                      {renderAvatarBadge(entry.avatarKey, 'h-8 w-8')}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                            {entry.displayName}
                          </span>
                          {isMe && (
                            <span className="whitespace-nowrap rounded-md bg-amber-500 px-1.5 py-0.5 text-[9px] font-black text-slate-950">
                              คุณ
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                          <span
                            className={`whitespace-nowrap rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${rankTier.accentBg} ${rankTier.accentText}`}
                          >
                            Lv.{rankStatus.level} {rankTier.titleEn}
                          </span>
                          <span>· ผ่าน {entry.completedModulesCount} โมดูล</span>
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-amber-50 px-2.5 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                      <Sparkles className="h-3 w-3 text-amber-500" />
                      {entry.xp.toLocaleString()} XP
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
