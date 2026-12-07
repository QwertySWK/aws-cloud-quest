export function HeroCloudVector() {
  return (
    <svg
      viewBox="0 0 420 250"
      className="h-auto w-full"
      role="img"
      aria-label="ภาพเวกเตอร์สถาปัตยกรรม AWS Cloud"
    >
      {/* Subtle geometric dot grid */}
      <defs>
        <pattern id="heroDots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" className="fill-slate-300 dark:fill-slate-700" />
        </pattern>
      </defs>
      <rect width="420" height="250" rx="16" className="fill-slate-50 dark:fill-[#131C31]" />
      <rect width="420" height="250" rx="16" fill="url(#heroDots)" opacity="0.6" />

      {/* Clean connector lines flush to cloud bottom (y=134) */}
      <path d="M 100 174 L 166 134" stroke="#0EA5E9" strokeWidth="2.5" strokeDasharray="5 5" />
      <path d="M 210 182 L 210 134" stroke="#F59E0B" strokeWidth="2.5" />
      <path d="M 320 174 L 254 134" stroke="#10B981" strokeWidth="2.5" strokeDasharray="5 5" />

      {/* Central Flat Geometric Cloud */}
      <g>
        <path
          d="M 140 134 H 284 A 28 28 0 0 0 288 78 A 42 42 0 0 0 208 62 A 34 34 0 0 0 144 82 A 26 26 0 0 0 140 134 Z"
          className="fill-white dark:fill-[#1E293B]"
          stroke="#F59E0B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Crisp junction dots where wires meet cloud */}
        <circle cx="166" cy="134" r="3.5" fill="#0EA5E9" />
        <circle cx="210" cy="134" r="3.5" fill="#F59E0B" />
        <circle cx="254" cy="134" r="3.5" fill="#10B981" />

        {/* Inner crisp geometric emblem */}
        <rect x="184" y="88" width="52" height="28" rx="8" fill="#F59E0B" />
        <text
          x="210"
          y="106"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="12"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          AWS
        </text>
      </g>

      {/* Bottom 3 Crisp Flat Service Nodes */}
      {/* Compute */}
      <g>
        <rect
          x="52"
          y="174"
          width="96"
          height="46"
          rx="12"
          className="fill-white dark:fill-[#1E293B]"
          stroke="#0EA5E9"
          strokeWidth="2.2"
        />
        <rect x="64" y="188" width="18" height="18" rx="4" fill="#0EA5E9" />
        <text x="90" y="201" className="fill-slate-800 dark:fill-slate-50" fontSize="11" fontWeight="700">
          Compute
        </text>
      </g>

      {/* Storage */}
      <g>
        <rect
          x="162"
          y="182"
          width="96"
          height="46"
          rx="12"
          className="fill-white dark:fill-[#1E293B]"
          stroke="#F59E0B"
          strokeWidth="2.2"
        />
        <circle cx="183" cy="205" r="9" fill="#F59E0B" />
        <text x="199" y="209" className="fill-slate-800 dark:fill-slate-50" fontSize="11" fontWeight="700">
          Storage
        </text>
      </g>

      {/* Network */}
      <g>
        <rect
          x="272"
          y="174"
          width="96"
          height="46"
          rx="12"
          className="fill-white dark:fill-[#1E293B]"
          stroke="#10B981"
          strokeWidth="2.2"
        />
        <polygon points="293,187 302,205 284,205" fill="#10B981" />
        <text x="309" y="201" className="fill-slate-800 dark:fill-slate-50" fontSize="11" fontWeight="700">
          Network
        </text>
      </g>
    </svg>
  );
}

export function ServiceModelIcon({ type }: { type: 'iaas' | 'paas' | 'saas' }) {
  if (type === 'iaas') {
    // Clean geometric empty room blueprint
    return (
      <svg viewBox="0 0 120 80" className="h-20 w-full" aria-hidden="true">
        <rect
          x="18"
          y="14"
          width="84"
          height="52"
          rx="8"
          className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400"
          strokeWidth="2.2"
        />
        <line
          x1="18"
          y1="40"
          x2="102"
          y2="40"
          className="stroke-sky-300 dark:stroke-sky-700"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="60"
          y1="14"
          x2="60"
          y2="66"
          className="stroke-sky-300 dark:stroke-sky-700"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {/* Door gap */}
        <path
          d="M 48 66 A 12 12 0 0 1 60 54"
          fill="none"
          className="stroke-sky-500 dark:stroke-sky-400"
          strokeWidth="2"
        />
        <rect x="26" y="22" width="12" height="10" rx="2" className="fill-sky-400" />
      </svg>
    );
  }

  if (type === 'paas') {
    // Clean geometric furnished modern room
    return (
      <svg viewBox="0 0 120 80" className="h-20 w-full" aria-hidden="true">
        <rect
          x="18"
          y="14"
          width="84"
          height="52"
          rx="8"
          className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400"
          strokeWidth="2.2"
        />
        {/* Sofa */}
        <rect x="28" y="42" width="38" height="16" rx="5" className="fill-amber-500" />
        <rect x="32" y="36" width="30" height="8" rx="3" className="fill-amber-400" />
        {/* Desk + Lamp */}
        <rect x="74" y="40" width="20" height="18" rx="4" className="fill-slate-700 dark:fill-slate-300" />
        <circle cx="84" cy="28" r="6" className="fill-sky-400" />
      </svg>
    );
  }

  // SaaS: Clean geometric cafe table with served plate
  return (
    <svg viewBox="0 0 120 80" className="h-20 w-full" aria-hidden="true">
      <rect
        x="18"
        y="14"
        width="84"
        height="52"
        rx="8"
        className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-400"
        strokeWidth="2.2"
      />
      {/* Table */}
      <rect x="30" y="48" width="60" height="6" rx="3" className="fill-slate-700 dark:fill-slate-300" />
      <rect x="57" y="54" width="6" height="10" rx="2" className="fill-slate-500" />
      {/* Cloche / Ready Meal */}
      <path d="M 42 46 A 18 18 0 0 1 78 46 Z" className="fill-emerald-500" />
      <circle cx="60" cy="26" r="3.5" className="fill-amber-400" />
    </svg>
  );
}
