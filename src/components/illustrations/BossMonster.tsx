import type { ReactNode } from 'react';

export type BossMonsterState = 'idle' | 'hit' | 'attack' | 'defeated';

export interface BossMeta {
  nameEn: string;
  titleTh: string;
  accentBg: string;
  accentText: string;
  accentRing: string;
  stageGlowLight: string;
  stageGlowDark: string;
}

export const BOSS_META_BY_MODULE: Record<number, BossMeta> = {
  1: {
    nameEn: 'Cloud Golem',
    titleTh: 'โกเล็มผู้พิทักษ์เมฆ',
    accentBg: 'bg-sky-100 dark:bg-sky-500/20',
    accentText: 'text-sky-700 dark:text-sky-300',
    accentRing: 'ring-sky-400/30',
    stageGlowLight: 'from-sky-100/80 via-slate-50 to-amber-50/70',
    stageGlowDark: 'dark:from-sky-950/60 dark:via-slate-900 dark:to-amber-950/30',
  },
  2: {
    nameEn: 'Billing Dragon',
    titleTh: 'มังกรคุมงบคลาวด์',
    accentBg: 'bg-emerald-100 dark:bg-emerald-500/20',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    accentRing: 'ring-emerald-400/30',
    stageGlowLight: 'from-emerald-100/80 via-slate-50 to-amber-50/70',
    stageGlowDark: 'dark:from-emerald-950/60 dark:via-slate-900 dark:to-amber-950/30',
  },
  3: {
    nameEn: 'Latency Kraken',
    titleTh: 'คราเคนแห่งความหน่วง',
    accentBg: 'bg-violet-100 dark:bg-violet-500/20',
    accentText: 'text-violet-700 dark:text-violet-300',
    accentRing: 'ring-violet-400/30',
    stageGlowLight: 'from-violet-100/80 via-slate-50 to-cyan-50/70',
    stageGlowDark: 'dark:from-violet-950/60 dark:via-slate-900 dark:to-cyan-950/30',
  },
  4: {
    nameEn: 'Cyber Sentinel',
    titleTh: 'ปราการเหล็กไซเบอร์',
    accentBg: 'bg-rose-100 dark:bg-rose-500/20',
    accentText: 'text-rose-700 dark:text-rose-300',
    accentRing: 'ring-rose-400/30',
    stageGlowLight: 'from-rose-100/80 via-slate-50 to-indigo-50/70',
    stageGlowDark: 'dark:from-rose-950/60 dark:via-slate-900 dark:to-indigo-950/30',
  },
  5: {
    nameEn: 'Packet Hydra',
    titleTh: 'ไฮดร้าผู้คุมโครงข่าย',
    accentBg: 'bg-cyan-100 dark:bg-cyan-500/20',
    accentText: 'text-cyan-700 dark:text-cyan-300',
    accentRing: 'ring-cyan-400/30',
    stageGlowLight: 'from-cyan-100/80 via-slate-50 to-indigo-50/70',
    stageGlowDark: 'dark:from-cyan-950/60 dark:via-slate-900 dark:to-indigo-950/30',
  },
};

const DEFAULT_BOSS_META: BossMeta = {
  nameEn: 'Cloud Overlord',
  titleTh: 'จ้าวแห่งสถาปัตยกรรม',
  accentBg: 'bg-amber-100 dark:bg-amber-500/20',
  accentText: 'text-amber-700 dark:text-amber-300',
  accentRing: 'ring-amber-400/30',
  stageGlowLight: 'from-amber-100/70 via-slate-50 to-indigo-50/70',
  stageGlowDark: 'dark:from-amber-950/40 dark:via-slate-900 dark:to-indigo-950/40',
};

export function getBossMeta(moduleNumber?: number): BossMeta {
  if (moduleNumber && BOSS_META_BY_MODULE[moduleNumber]) {
    return BOSS_META_BY_MODULE[moduleNumber];
  }
  return DEFAULT_BOSS_META;
}

export interface BossMonsterProps {
  moduleNumber?: number;
  hp: number;
  maxHp: number;
  state: BossMonsterState;
  lastDamage: number | null;
  isCrit?: boolean;
  effectKey?: number;
  compact?: boolean;
}

function renderEyes(
  leftX: number,
  rightX: number,
  y: number,
  state: BossMonsterState,
  glowColor: string
) {
  if (state === 'defeated') {
    return (
      <g stroke="#94A3B8" strokeWidth="3.2" strokeLinecap="round">
        <line x1={leftX - 6} y1={y - 5} x2={leftX + 6} y2={y + 5} />
        <line x1={leftX + 6} y1={y - 5} x2={leftX - 6} y2={y + 5} />
        <line x1={rightX - 6} y1={y - 5} x2={rightX + 6} y2={y + 5} />
        <line x1={rightX + 6} y1={y - 5} x2={rightX - 6} y2={y + 5} />
      </g>
    );
  }

  const eyeFill = state === 'attack' ? '#F43F5E' : state === 'hit' ? '#FEF08A' : glowColor;
  return (
    <g>
      <polygon
        points={`${leftX - 9},${y - 3} ${leftX + 8},${y - 6} ${leftX + 6},${y + 4} ${leftX - 7},${y + 5}`}
        fill={eyeFill}
      />
      <polygon
        points={`${rightX + 9},${y - 3} ${rightX - 8},${y - 6} ${rightX - 6},${y + 4} ${rightX + 7},${y + 5}`}
        fill={eyeFill}
      />
    </g>
  );
}

function renderMonsterSvg(moduleNumber: number | undefined, state: BossMonsterState): ReactNode {
  switch (moduleNumber) {
    case 1:
      // Cloud Golem — Faceted hexagonal cloud-stone colossus
      return (
        <g>
          {/* Floating geometric aura ring */}
          <polygon
            points="120,24 186,58 186,154 120,188 54,154 54,58"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity="0.45"
          />
          {/* Angular stone-cloud shoulders */}
          <polygon
            points="44,98 78,76 88,136 52,146"
            fill="#334155"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="196,98 162,76 152,136 188,146"
            fill="#334155"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Floating gauntlets */}
          <rect x="30" y="136" width="26" height="30" rx="6" fill="#475569" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="184" y="136" width="26" height="30" rx="6" fill="#475569" stroke="#38BDF8" strokeWidth="2.5" />
          {/* Main hexagonal torso */}
          <polygon
            points="82,76 158,76 172,126 146,174 94,174 68,126"
            fill="#1E293B"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Inner facet shading */}
          <polygon points="82,76 120,96 158,76 146,174 120,156 94,174" fill="#334155" opacity="0.55" />
          {/* Cloud crown head */}
          <path
            d="M 86 78 H 154 A 16 16 0 0 0 156 46 A 24 24 0 0 0 112 36 A 20 20 0 0 0 86 78 Z"
            fill="#0F172A"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Eyes */}
          {renderEyes(104, 136, 62, state, '#38BDF8')}
          {/* Glowing Amber AWS Core */}
          <polygon
            points="120,104 140,124 120,144 100,124"
            fill={state === 'defeated' ? '#475569' : '#F59E0B'}
            stroke="#FEF3C7"
            strokeWidth="2"
          />
          <polygon
            points="120,112 132,124 120,136 108,124"
            fill={state === 'defeated' ? '#64748B' : '#FEF08A'}
          />
        </g>
      );

    case 2:
      // Billing Dragon — Origami geometric dragon with golden coin-prism core
      return (
        <g>
          {/* Geometric angular wings */}
          <polygon
            points="92,102 22,52 36,118 78,136"
            fill="#065F46"
            stroke="#10B981"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="148,102 218,52 204,118 162,136"
            fill="#065F46"
            stroke="#10B981"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Wing highlight facets */}
          <polygon points="92,102 36,68 54,110" fill="#10B981" opacity="0.35" />
          <polygon points="148,102 204,68 186,110" fill="#10B981" opacity="0.35" />
          {/* Dragon torso */}
          <polygon
            points="84,84 156,84 166,144 120,180 74,144"
            fill="#0F172A"
            stroke="#10B981"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Horns */}
          <polygon points="94,54 74,24 108,46" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
          <polygon points="146,54 166,24 132,46" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
          {/* Faceted dragon head */}
          <polygon
            points="90,50 120,38 150,50 144,86 120,96 96,86"
            fill="#064E3B"
            stroke="#34D399"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {renderEyes(106, 134, 67, state, '#FBBF24')}
          {/* Golden Coin-Prism Chest */}
          <circle
            cx="120"
            cy="132"
            r="22"
            fill={state === 'defeated' ? '#475569' : '#F59E0B'}
            stroke="#FEF3C7"
            strokeWidth="2.5"
          />
          <circle
            cx="120"
            cy="132"
            r="14"
            fill="none"
            stroke="#0F172A"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <text
            x="120"
            y="138"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="16"
            fontWeight="900"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            $
          </text>
        </g>
      );

    case 3:
      // Latency Kraken — Geometric violet/cyan cephalopod with network rings
      return (
        <g>
          {/* Pulsing latency orbit rings */}
          <ellipse
            cx="120"
            cy="112"
            rx="84"
            ry="32"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="2"
            strokeDasharray="6 6"
            opacity="0.55"
          />
          {/* Angular geometric tentacles */}
          <polyline
            points="82,126 56,148 38,136 28,162"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="98,138 78,166 60,178"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="158,126 184,148 202,136 212,162"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="142,138 162,166 180,178"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Tentacle node tips */}
          <circle cx="28" cy="162" r="5" fill="#22D3EE" />
          <circle cx="60" cy="178" r="5" fill="#22D3EE" />
          <circle cx="212" cy="162" r="5" fill="#22D3EE" />
          <circle cx="180" cy="178" r="5" fill="#22D3EE" />
          {/* Faceted dome mantle */}
          <polygon
            points="120,26 164,56 172,112 146,144 94,144 68,112 76,56"
            fill="#1E1B4B"
            stroke="#A78BFA"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon points="120,26 146,60 120,84 94,60" fill="#4C1D95" opacity="0.7" />
          {/* Eyes */}
          {renderEyes(100, 140, 96, state, '#22D3EE')}
          {/* Center latency diamond */}
          <polygon
            points="120,112 132,124 120,136 108,124"
            fill={state === 'defeated' ? '#475569' : '#22D3EE'}
          />
        </g>
      );

    case 4:
      // Cyber Sentinel — Armored shield-warden with laser visor & lock core
      return (
        <g>
          {/* Floating side defense shields */}
          <polygon
            points="34,76 58,64 58,144 34,132"
            fill="#312E81"
            stroke="#F43F5E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="206,76 182,64 182,144 206,132"
            fill="#312E81"
            stroke="#F43F5E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Main octagonal shield body */}
          <polygon
            points="78,44 162,44 180,82 168,146 120,182 72,146 60,82"
            fill="#1E1B4B"
            stroke="#F43F5E"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Inner armor plate */}
          <polygon
            points="88,58 152,58 164,86 154,136 120,164 86,136 76,86"
            fill="#0F172A"
            stroke="#6366F1"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Visor band */}
          <rect
            x="84"
            y="76"
            width="72"
            height="20"
            rx="6"
            fill="#1E293B"
            stroke={state === 'defeated' ? '#64748B' : '#F43F5E'}
            strokeWidth="2"
          />
          {state === 'defeated' ? (
            renderEyes(106, 134, 86, state, '#F43F5E')
          ) : (
            <rect
              x="92"
              y="82"
              width="56"
              height="8"
              rx="4"
              fill={state === 'attack' ? '#FB7185' : state === 'hit' ? '#FEF08A' : '#F43F5E'}
            />
          )}
          {/* Geometric Lock Core */}
          <path
            d="M 110 124 V 114 A 10 10 0 0 1 130 114 V 124"
            fill="none"
            stroke={state === 'defeated' ? '#64748B' : '#818CF8'}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect
            x="104"
            y="122"
            width="32"
            height="24"
            rx="5"
            fill={state === 'defeated' ? '#475569' : '#F43F5E'}
            stroke="#FDA4AF"
            strokeWidth="2"
          />
          <circle cx="120" cy="134" r="3.5" fill="#0F172A" />
        </g>
      );

    case 5:
      // Packet Hydra — Geometric cyan/indigo network guardian with 3 node heads & packet core
      return (
        <g>
          {/* Network mesh backdrop links */}
          <line x1="58" y1="68" x2="120" y2="124" stroke="#06B6D4" strokeWidth="2.2" strokeDasharray="5 4" opacity="0.65" />
          <line x1="182" y1="68" x2="120" y2="124" stroke="#06B6D4" strokeWidth="2.2" strokeDasharray="5 4" opacity="0.65" />
          <line x1="58" y1="68" x2="120" y2="48" stroke="#6366F1" strokeWidth="2" opacity="0.55" />
          <line x1="182" y1="68" x2="120" y2="48" stroke="#6366F1" strokeWidth="2" opacity="0.55" />

          {/* Left & Right Hydra Node Heads */}
          <polygon
            points="36,56 58,42 80,56 74,82 42,82"
            fill="#164E63"
            stroke="#22D3EE"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="58" cy="64" r="5" fill={state === 'defeated' ? '#64748B' : '#22D3EE'} />

          <polygon
            points="160,56 182,42 204,56 198,82 166,82"
            fill="#164E63"
            stroke="#22D3EE"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="182" cy="64" r="5" fill={state === 'defeated' ? '#64748B' : '#22D3EE'} />

          {/* Central Armored Router Torso */}
          <polygon
            points="82,92 158,92 174,136 146,180 94,180 66,136"
            fill="#0F172A"
            stroke="#06B6D4"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon points="82,92 120,108 158,92 146,180 120,162 94,180" fill="#1E293B" opacity="0.7" />

          {/* Center Sovereign Head */}
          <polygon
            points="92,42 120,26 148,42 152,82 120,96 88,82"
            fill="#1E1B4B"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {renderEyes(106, 134, 64, state, '#22D3EE')}

          {/* Glowing Packet Routing Core */}
          <polygon
            points="120,114 140,136 120,158 100,136"
            fill={state === 'defeated' ? '#475569' : '#06B6D4'}
            stroke="#CFFAFE"
            strokeWidth="2"
          />
          <circle cx="120" cy="136" r="6" fill={state === 'defeated' ? '#64748B' : '#FEF08A'} />
        </g>
      );

    default:
      // Fallback Cloud Overlord
      return (
        <g>
          <polygon
            points="120,24 142,46 120,58 98,46"
            fill="#F59E0B"
            stroke="#FEF3C7"
            strokeWidth="2"
          />
          <polygon
            points="72,66 168,66 184,122 148,176 92,176 56,122"
            fill="#1E293B"
            stroke="#6366F1"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {renderEyes(100, 140, 102, state, '#F59E0B')}
          <polygon
            points="120,122 140,142 120,162 100,142"
            fill={state === 'defeated' ? '#475569' : '#6366F1'}
            stroke="#C7D2FE"
            strokeWidth="2"
          />
        </g>
      );
  }
}

export function BossMonster({
  moduleNumber = 1,
  hp,
  maxHp,
  state,
  lastDamage,
  isCrit = false,
  effectKey = 0,
  compact = false,
}: BossMonsterProps) {
  const meta = getBossMeta(moduleNumber);
  const safeMax = Math.max(1, maxHp);
  const clampedHp = Math.min(safeMax, Math.max(0, hp));
  const hpPercent = Math.round((clampedHp / safeMax) * 100);

  const hpBarColor =
    hpPercent > 55
      ? 'bg-emerald-500'
      : hpPercent > 25
        ? 'bg-amber-500'
        : 'bg-rose-500';

  const motionClass =
    state === 'hit'
      ? 'animate-monster-hit'
      : state === 'attack'
        ? 'animate-monster-lunge'
        : state === 'defeated'
          ? 'opacity-60 grayscale-[45%] rotate-3 transition-all duration-500'
          : 'animate-float-slow';

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br ${meta.stageGlowLight} ${meta.stageGlowDark} shadow-sm dark:border-slate-800 ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      {/* Attack crimson ring aura */}
      {state === 'attack' && (
        <div
          key={`attack-aura-${effectKey}`}
          className="pointer-events-none absolute inset-0 rounded-3xl ring-4 ring-inset ring-rose-500/50"
        />
      )}

      {/* Header: Boss Name & Status */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center whitespace-nowrap rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${meta.accentBg} ${meta.accentText}`}
            >
              BOSS
            </span>
            <h3 className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
              {meta.nameEn}
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{meta.titleTh}</p>
        </div>

        {state === 'defeated' && (
          <span className="whitespace-nowrap rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
            DEFEATED
          </span>
        )}
      </div>

      {/* Arena Stage */}
      <div
        className={`relative mx-auto flex items-center justify-center ${
          compact ? 'my-2 h-36 max-w-[180px]' : 'my-3 h-48 max-w-[230px]'
        }`}
      >
        {/* Subtle geometric ground shadow */}
        <div
          className={`pointer-events-none absolute bottom-1 h-4 w-32 rounded-full bg-slate-900/12 blur-xs transition-transform dark:bg-black/40 ${
            state === 'attack' ? 'scale-110 bg-rose-500/25' : ''
          }`}
        />

        {/* Floating Damage / CRIT Badge */}
        {state === 'hit' && lastDamage !== null && (
          <div
            key={`dmg-${effectKey}`}
            className="animate-float-damage pointer-events-none absolute top-2 left-1/2 z-20 flex flex-col items-center whitespace-nowrap"
          >
            {isCrit && (
              <span className="rounded-md bg-amber-400 px-1.5 py-0.5 text-[10px] font-black tracking-wider text-slate-950 shadow-sm">
                CRIT!
              </span>
            )}
            <span className="text-xl font-black tracking-tight text-rose-600 drop-shadow-[0_2px_4px_rgba(255,255,255,0.9)] dark:text-amber-300 dark:drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              -{lastDamage} DMG
            </span>
          </div>
        )}

        {/* Monster SVG */}
        <svg
          key={state === 'hit' || state === 'attack' ? `svg-${state}-${effectKey}` : 'svg-stable'}
          viewBox="0 0 240 205"
          className={`h-full w-full overflow-visible ${motionClass}`}
          role="img"
          aria-label={`${meta.nameEn} (${meta.titleTh}) HP ${clampedHp} จาก ${safeMax}`}
        >
          {renderMonsterSvg(moduleNumber, state)}
        </svg>

        {/* Animated Diagonal Sword-Slash Overlay on Hit */}
        {state === 'hit' && (
          <svg
            key={`slash-${effectKey}`}
            viewBox="0 0 240 205"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`slashGrad-${moduleNumber}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#F43F5E" />
              </linearGradient>
            </defs>
            {/* Outer glow arc */}
            <path
              d="M 42 162 Q 120 96 198 34"
              fill="none"
              stroke={`url(#slashGrad-${moduleNumber})`}
              strokeWidth="16"
              strokeLinecap="round"
              opacity="0.45"
              className="animate-slash-arc"
            />
            {/* Crisp bright core slash */}
            <path
              d="M 42 162 Q 120 96 198 34"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
              className="animate-slash-arc"
            />
            {/* Geometric impact sparks */}
            <polygon points="186,44 196,48 186,52 182,48" fill="#FEF08A" className="animate-pop-in" />
            <polygon points="62,146 70,150 62,154 58,150" fill="#FBBF24" className="animate-pop-in" />
          </svg>
        )}
      </div>

      {/* Boss HP Bar */}
      <div className="mt-1">
        <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
          <span className="whitespace-nowrap text-slate-600 dark:text-slate-300">Boss HP</span>
          <span className="whitespace-nowrap font-mono text-slate-900 dark:text-white">
            {clampedHp} / {safeMax}
          </span>
        </div>
        <div
          className="h-3 w-full overflow-hidden rounded-full bg-slate-200/90 dark:bg-slate-800"
          role="progressbar"
          aria-valuenow={clampedHp}
          aria-valuemin={0}
          aria-valuemax={safeMax}
          aria-label="พลังชีวิตของบอส"
        >
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${hpBarColor}`}
            style={{ width: `${hpPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
