import { BookOpen, Cloud, Coins, HelpCircle, Map, Moon, Sparkles, Sun, Trophy, User, Volume2, VolumeX } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import { getCloudRank } from '../utils/economy';
import { renderAvatarBadge, type AvatarKey } from './AuthProfileModal';

interface NavbarProps {
  xp: number;
  coins: number;
  savedCount: number;
  isSignedIn: boolean;
  displayName: string;
  avatarKey: AvatarKey;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenGlossary: () => void;
  onOpenRank: () => void;
  onOpenWallet: () => void;
  onOpenLeaderboard: () => void;
  onOpenAuth: () => void;
  onOpenHelp: () => void;
  onGoRoadmap: () => void;
  showBackToRoadmap: boolean;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
}

export function Navbar({
  xp,
  coins,
  savedCount,
  isSignedIn,
  displayName,
  avatarKey,
  theme,
  onToggleTheme,
  onOpenGlossary,
  onOpenRank,
  onOpenWallet,
  onOpenLeaderboard,
  onOpenAuth,
  onOpenHelp,
  onGoRoadmap,
  showBackToRoadmap,
  soundEnabled = true,
  onToggleSound,
}: NavbarProps) {
  const rankStatus = getCloudRank(xp);
  const rank = rankStatus.current;
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={onGoRoadmap}
          className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-85 cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-xs">
            <Cloud className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              AWS Cloud Quest
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Cloud Foundations
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {showBackToRoadmap && (
            <button
              type="button"
              onClick={onGoRoadmap}
              aria-label="แผนที่บทเรียน"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Map className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">แผนที่บทเรียน</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenGlossary}
            aria-label={
              savedCount > 0 ? `เปิดสมุดคำศัพท์ (บันทึกไว้ ${savedCount} คำ)` : 'เปิดสมุดคำศัพท์'
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-amber-500" />
            <span className="hidden sm:inline">สมุดศัพท์</span>
            {savedCount > 0 && (
              <span className="rounded-full bg-amber-500 px-1.5 text-[10px] font-extrabold text-slate-950">
                {savedCount}
              </span>
            )}
          </button>

          {/* Compact Combined Lv + Coins Pill */}
          <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={onOpenRank}
              aria-label={`Cloud Rank Lv.${rankStatus.level} ${rank.titleEn} (${xp} XP)`}
              title={`Lv.${rankStatus.level} ${rank.titleEn} · คลิกดู XP & Cloud Rank`}
              className={`inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-1.5 text-xs font-extrabold transition-opacity hover:opacity-85 cursor-pointer ${rank.accentBg} ${rank.accentText}`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Lv.{rankStatus.level}</span>
            </button>
            <span className="h-4 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
            <button
              type="button"
              onClick={onOpenWallet}
              aria-label={`Coins Wallet (${coins} Coins)`}
              title="คลิกดู Coins Wallet และ Boss Skills"
              className="inline-flex items-center gap-1 whitespace-nowrap bg-yellow-50/70 px-2.5 py-1.5 text-xs font-extrabold text-yellow-800 transition-colors hover:bg-yellow-100/80 dark:bg-yellow-500/10 dark:text-yellow-300 dark:hover:bg-yellow-500/20 cursor-pointer"
            >
              <Coins className="h-3.5 w-3.5 text-yellow-500" />
              <span>{coins.toLocaleString()}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenLeaderboard}
            aria-label="เปิดตารางอันดับ Leaderboard"
            title="Leaderboard"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-400 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Trophy className="h-4 w-4 text-amber-500" />
          </button>

          <button
            type="button"
            onClick={onOpenAuth}
            aria-label={isSignedIn ? `Profile ${displayName}` : 'เข้าสู่ระบบ / สมัครสมาชิก'}
            title={isSignedIn ? `${displayName} · Cloud Sync` : 'เข้าสู่ระบบ / สมัครสมาชิก'}
            className="relative inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            {isSignedIn ? (
              renderAvatarBadge(avatarKey, 'h-6 w-6 rounded-lg', 'h-3.5 w-3.5')
            ) : (
              <User className="h-4 w-4 text-sky-500" />
            )}
            <span className="hidden max-w-[90px] truncate pr-0.5 md:inline">
              {isSignedIn ? displayName : 'เข้าสู่ระบบ'}
            </span>
            {isSignedIn && (
              <span
                className="h-2 w-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            aria-label="คู่มือการใช้งาน"
            title="คู่มือการใช้งาน"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            <HelpCircle className="h-4 w-4 text-sky-500" />
          </button>

          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              aria-label={soundEnabled ? 'ปิดเสียงเอฟเฟกต์' : 'เปิดเสียงเอฟเฟกต์'}
              title={soundEnabled ? 'ปิดเสียงเอฟเฟกต์' : 'เปิดเสียงเอฟเฟกต์'}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-amber-500" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-400" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800 cursor-pointer"
            aria-label={theme === 'dark' ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด'}
            title={theme === 'dark' ? 'โหมดสว่าง' : 'โหมดมืด'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
