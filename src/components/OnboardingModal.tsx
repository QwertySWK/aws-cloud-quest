import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cloud,
  Map,
  PlayCircle,
  Trophy,
  X,
} from 'lucide-react';

export const ONBOARDING_STORAGE_KEY = 'aws-quest-onboarded-v1';

interface OnboardingStep {
  badge: string;
  titleTh: string;
  descLines: [string, string];
  bullets: string[];
  icon: typeof Map;
  accentBg: string;
  accentText: string;
  showGlossaryDemo?: boolean;
}

const STEPS: OnboardingStep[] = [
  {
    badge: '1 / 4 · เส้นทางการเรียน',
    titleTh: 'เรียน AWS ผ่าน Roadmap 10 โมดูล',
    descLines: [
      'แบ่งเนื้อหาเป็นด่านสั้นๆ เข้าใจง่าย',
      'พร้อมภาพจำลองและหน้าซ้อม AWS Console จริง',
    ],
    bullets: [
      'เลือกโมดูลที่เปิดแล้วบน Roadmap เพื่อเริ่มเรียน',
      'ตอบคำถามท้ายด่านให้ผ่านเพื่อรับ XP และ Coins',
      'ฝึกทำ Mini-Boss Lab จำลอง AWS Console จริง',
    ],
    icon: Map,
    accentBg: 'bg-amber-100 dark:bg-amber-500/20',
    accentText: 'text-amber-700 dark:text-amber-300',
  },
  {
    badge: '2 / 4 · ตัวช่วยการเรียน',
    titleTh: 'คำศัพท์ Glossary และ Auto-Play',
    descLines: [
      'กดดูคำอธิบายศัพท์เทคนิคได้ทันทีในหน้าเดียว',
      'หรือเปิด Auto-Play ให้เลื่อนเนื้อหาทีละส่วน',
    ],
    bullets: [
      'คลิกคำเส้นประสีส้มเพื่อดูคำอธิบายภาษาไทย',
      'เปิดสมุดศัพท์บน Navbar เพื่อทบทวน Flashcards',
      'กด Auto-Play เพื่อเลื่อนดูเนื้อหาและหยุดที่คำถาม',
    ],
    icon: PlayCircle,
    accentBg: 'bg-sky-100 dark:bg-sky-500/20',
    accentText: 'text-sky-700 dark:text-sky-300',
    showGlossaryDemo: true,
  },
  {
    badge: '3 / 4 · RPG & Boss Battle',
    titleTh: 'ระบบ RPG, Cloud Rank และบอส',
    descLines: [
      'เรียนครบทุกด่านแล้วมาท้าดวลบอสท้ายโมดูล',
      'สะสม XP อัป Rank และใช้ Coins กดสกิลตัวช่วย',
    ],
    bullets: [
      'เก็บ XP เลื่อน Level (Lv.1–30) และไต่ 6 Rank',
      'รับ Coins จากการผ่านด่าน, Level Up และด่านบอส',
      'ใช้ Coins กด Boss Skills: 50/50, ต่อเวลา, หัวใจ',
    ],
    icon: Award,
    accentBg: 'bg-violet-100 dark:bg-violet-500/20',
    accentText: 'text-violet-700 dark:text-violet-300',
  },
  {
    badge: '4 / 4 · Cloud Save & Leaderboard',
    titleTh: 'Cloud Save และ Leaderboard',
    descLines: [
      'เริ่มเรียนฟรีในโหมด Guest ได้ทันที',
      'หรือ Login เพื่อ Sync ข้อมูลข้ามอุปกรณ์',
    ],
    bullets: [
      'Login ด้วย Email, Google หรือ GitHub ใน Profile',
      'ข้อมูลโหมด Guest จะ Merge ขึ้น Cloud อัตโนมัติ',
      'ตั้ง Username, Avatar และเช็กอันดับ Leaderboard',
    ],
    icon: Trophy,
    accentBg: 'bg-emerald-100 dark:bg-emerald-500/20',
    accentText: 'text-emerald-700 dark:text-emerald-300',
  },
];

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OnboardingModal({ isOpen, onClose }: OnboardingModalProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [demoOpen, setDemoOpen] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setStepIdx(0);
      setDemoOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setStepIdx((prev) => Math.min(STEPS.length - 1, prev + 1));
      }
      if (e.key === 'ArrowLeft') {
        setStepIdx((prev) => Math.max(0, prev - 1));
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const current = STEPS[stepIdx];
  const Icon = current.icon;
  const isFirst = stepIdx === 0;
  const isLast = stepIdx === STEPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="คู่มือการใช้งาน AWS Cloud Quest"
    >
      <div
        className="animate-pop-in w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-xs">
              <Cloud className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                คู่มือการใช้งาน AWS Cloud Quest
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                รู้จักความสามารถหลักของเว็บใน 4 ขั้นตอนสั้นๆ
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดคู่มือการใช้งาน"
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Active Step Content */}
        <div key={stepIdx} className="animate-pop-in p-6">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${current.accentBg} ${current.accentText}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span
                className={`inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-extrabold ${current.accentBg} ${current.accentText}`}
              >
                {current.badge}
              </span>
              <h2 className="mt-1 text-base font-extrabold leading-snug text-slate-900 dark:text-white">
                {current.titleTh}
              </h2>
            </div>
          </div>

          <p className="mt-3.5 text-left text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
            {current.descLines[0]}
            <br />
            {current.descLines[1]}
          </p>

          {/* Interactive Glossary Visual Preview on Step 2 */}
          {current.showGlossaryDemo && (
            <div className="mt-3.5 rounded-2xl border border-amber-200/80 bg-amber-50/50 p-3.5 dark:border-amber-500/25 dark:bg-amber-500/10">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-200">
                <span>ตัวอย่างคำศัพท์ในบทเรียน:</span>
                <button
                  type="button"
                  onClick={() => setDemoOpen((prev) => !prev)}
                  className={`inline rounded-md border-b-2 border-dashed px-1.5 py-0.5 font-semibold transition-colors cursor-pointer ${
                    demoOpen
                      ? 'border-amber-600 bg-amber-500 text-slate-950 dark:border-amber-300 dark:bg-amber-500 dark:text-slate-950'
                      : 'border-amber-500/80 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-400/70 dark:bg-amber-500/15 dark:text-amber-200'
                  }`}
                >
                  Cloud Computing
                </button>
              </div>
              {demoOpen && (
                <div className="mt-2.5 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-left text-[11px] leading-relaxed text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  <span className="font-bold text-slate-900 dark:text-white">
                    Cloud Computing
                  </span>{' '}
                  — การเช่าใช้คอมพิวเตอร์และพื้นที่เก็บข้อมูลผ่านอินเทอร์เน็ต
                </div>
              )}
            </div>
          )}

          <ul className="mt-4 space-y-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            {current.bullets.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-left text-xs leading-relaxed text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* Step Dots + Navigation */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="ขั้นตอนคู่มือ">
              {STEPS.map((s, idx) => (
                <button
                  key={s.badge}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  aria-label={`ไปขั้นตอนที่ ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === stepIdx
                      ? 'w-6 bg-amber-500'
                      : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              {isFirst ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
                >
                  ข้าม
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStepIdx((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  ย้อนกลับ
                </button>
              )}

              {isLast ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-xs transition-colors hover:bg-amber-400 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  เริ่มใช้งานเลย
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStepIdx((prev) => Math.min(STEPS.length - 1, prev + 1))}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-xs transition-colors hover:bg-amber-400 cursor-pointer"
                >
                  ถัดไป
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
