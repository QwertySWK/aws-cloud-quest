import { useMemo, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-110m.json';
import { CheckCircle2, Globe, ShieldCheck, Sparkles } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';

type RegionId = 'th' | 'sg' | 'jp' | 'eu' | 'us';

const REGIONS: Record<
  RegionId,
  {
    code: string;
    name: string;
    coords: [number, number]; // [longitude, latitude]
    latencyMs: number;
    complianceTh: string;
    servicesTh: string;
    priceTh: string;
  }
> = {
  th: {
    code: 'ap-southeast-7',
    name: 'Thailand',
    coords: [100.5018, 13.7563],
    latencyMs: 8,
    complianceTh: 'เก็บข้อมูลในไทยตามกฎหมาย PDPA',
    servicesTh: 'รองรับบริการหลักในไทย',
    priceTh: 'ระดับกลาง',
  },
  sg: {
    code: 'ap-southeast-1',
    name: 'Singapore',
    coords: [103.8198, 1.3521],
    latencyMs: 32,
    complianceTh: 'ศูนย์กลางอาเซียน รองรับบริการครบมาก',
    servicesTh: 'รองรับบริการหลักครบถ้วน',
    priceTh: 'ระดับกลาง',
  },
  jp: {
    code: 'ap-northeast-1',
    name: 'Tokyo',
    coords: [139.6917, 35.6895],
    latencyMs: 85,
    complianceTh: 'เหมาะกับข้อมูลที่ต้องอยู่ในญี่ปุ่น',
    servicesTh: 'รองรับบริการใหม่ๆ รวดเร็ว',
    priceTh: 'ระดับกลาง-สูง',
  },
  eu: {
    code: 'eu-central-1',
    name: 'Frankfurt',
    coords: [8.6821, 50.1109],
    latencyMs: 175,
    complianceTh: 'รองรับกฎหมายข้อมูลยุโรป GDPR เข้มงวด',
    servicesTh: 'รองรับบริการหลักครบถ้วน',
    priceTh: 'ระดับกลาง-สูง',
  },
  us: {
    code: 'us-east-1',
    name: 'N. Virginia',
    coords: [-77.4875, 39.0438],
    latencyMs: 245,
    complianceTh: 'เหมาะกับผู้ใช้ฝั่งอเมริกา',
    servicesTh: 'ได้ลองฟีเจอร์ใหม่ของ AWS ก่อนใคร',
    priceTh: 'ประหยัดที่สุดในกลุ่มหลัก',
  },
};

const BKK_COORDS: [number, number] = [100.5018, 13.7563];
const MAP_WIDTH = 800;
const MAP_HEIGHT = 400;

export function Stage1AwsRegions({ onComplete }: StageProps) {
  const [selected, setSelected] = useState<RegionId>('th');
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const region = REGIONS[selected];

  const { countryPaths, graticulePath, projection, pathGenerator } = useMemo(() => {
    const topology = countriesAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const countriesGeo = feature(topology, topology.objects.countries);
    const proj = geoNaturalEarth1().fitExtent(
      [
        [14, 14],
        [MAP_WIDTH - 14, MAP_HEIGHT - 14],
      ],
      countriesGeo
    );
    const pathGen = geoPath(proj);
    const paths = countriesGeo.features.map((f, idx) => ({
      id: String(f.id ?? idx),
      d: pathGen(f) ?? '',
    }));
    const grat = pathGen(geoGraticule10()) ?? '';

    return {
      countryPaths: paths,
      graticulePath: grat,
      projection: proj,
      pathGenerator: pathGen,
    };
  }, []);

  const bkkPoint = projection(BKK_COORDS) ?? [0, 0];
  const isLocalRegion =
    region.coords[0] === BKK_COORDS[0] && region.coords[1] === BKK_COORDS[1];
  const geodesicLinePath = isLocalRegion
    ? ''
    : (pathGenerator({
        type: 'LineString',
        coordinates: [BKK_COORDS, region.coords],
      }) ?? '');

  const handleQuiz = (idx: number) => {
    setQuizChoice(idx);
    if (idx === 0) {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <GlossaryTerm id="aws-region">AWS Region</GlossaryTerm> คือพื้นที่ทางภูมิศาสตร์ที่ตั้งกลุ่ม Data Center{' '}
        <br className="hidden sm:inline" />
        เลือกจาก 4 ปัจจัยหลักคือ <GlossaryTerm id="data-residency">Compliance</GlossaryTerm>,{' '}
        <GlossaryTerm id="latency">Latency</GlossaryTerm>, บริการที่รองรับ และราคา
      </p>

      {/* Real Natural Earth Vector World Map */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
            <Globe className="h-4 w-4" />
            แผนที่โลกจริง (Natural Earth) · คลิกเลือก Region เพื่อดูระยะทางจากกรุงเทพฯ
          </span>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {region.name} · {region.code}
          </span>
        </div>

        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="h-auto w-full rounded-xl bg-[#0B1324]"
          role="img"
          aria-label="แผนที่โลกจริงแสดงตำแหน่ง AWS Regions"
        >
          {/* Real Geographic Graticule (Latitude / Longitude) */}
          <path d={graticulePath} fill="none" stroke="#1E293B" strokeWidth="0.7" />

          {/* Real Natural Earth Country Polygons */}
          <g>
            {countryPaths.map((c) => (
              <path
                key={c.id}
                d={c.d}
                fill="#1E293B"
                stroke="#334155"
                strokeWidth="0.6"
              />
            ))}
          </g>

          {/* True Geodesic Great-Circle Arc from Bangkok to Selected Region */}
          {geodesicLinePath ? (
            <path
              d={geodesicLinePath}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
          ) : (
            <circle
              cx={bkkPoint[0]}
              cy={bkkPoint[1]}
              r="20"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
          )}

          {/* Bangkok Real Coordinate Pin */}
          <g>
            <circle cx={bkkPoint[0]} cy={bkkPoint[1]} r="10" fill="rgba(16, 185, 129, 0.28)" />
            <circle
              cx={bkkPoint[0]}
              cy={bkkPoint[1]}
              r="4.5"
              fill="#10B981"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            <rect
              x={bkkPoint[0] - 66}
              y={bkkPoint[1] - 22}
              width="58"
              height="17"
              rx="5"
              fill="#064E3B"
            />
            <text
              x={bkkPoint[0] - 37}
              y={bkkPoint[1] - 10}
              textAnchor="middle"
              fill="#6EE7B7"
              fontSize="9"
              fontWeight="700"
            >
              กรุงเทพฯ
            </text>
          </g>

          {/* 5 Real-Coordinate Clickable AWS Region Pins */}
          {(Object.keys(REGIONS) as RegionId[]).map((key) => {
            const r = REGIONS[key];
            const [px, py] = projection(r.coords) ?? [0, 0];
            const isSelected = selected === key;
            const labelXOffset = key === 'th' ? 10 : -38;
            const labelYOffset = key === 'sg' ? 14 : key === 'th' ? -24 : -26;
            const textX = px + labelXOffset + 38;

            return (
              <g
                key={key}
                onClick={() => setSelected(key)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(key);
                  }
                }}
                className="cursor-pointer focus:outline-none"
                role="button"
                tabIndex={0}
                aria-label={`เลือก Region ${r.name} (${r.code})`}
              >
                <circle
                  cx={px}
                  cy={py}
                  r={isSelected ? 15 : 9}
                  fill={isSelected ? 'rgba(245, 158, 11, 0.35)' : 'rgba(56, 189, 248, 0.22)'}
                />
                <circle
                  cx={px}
                  cy={py}
                  r="5.5"
                  fill={isSelected ? '#F59E0B' : '#38BDF8'}
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <rect
                  x={px + labelXOffset}
                  y={py + labelYOffset}
                  width="76"
                  height="18"
                  rx="5"
                  fill={isSelected ? '#F59E0B' : '#0F172A'}
                  stroke={isSelected ? '#FDE68A' : '#475569'}
                  strokeWidth="1"
                />
                <text
                  x={textX}
                  y={py + labelYOffset + 12}
                  textAnchor="middle"
                  fill={isSelected ? '#0F172A' : '#F1F5F9'}
                  fontSize="9.5"
                  fontWeight="800"
                >
                  {r.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Compact 5-Region Pill Selector for Mobile & Keyboard */}
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="เลือก AWS Region">
          {(Object.keys(REGIONS) as RegionId[]).map((key) => {
            const r = REGIONS[key];
            const isSelected = selected === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-amber-500 bg-amber-500 text-slate-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-amber-500/60'
                }`}
              >
                <span>{r.name}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isSelected ? 'text-slate-900/80' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {r.code}
                </span>
              </button>
            );
          })}
        </div>

        {/* 4 Factors Live Readout */}
        <div key={selected} className="animate-pop-in mt-4 grid gap-2.5 text-left sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">1. Latency โดยประมาณจากไทย</div>
            <div className="mt-1 text-base font-extrabold text-amber-600 dark:text-amber-400">
              ~{region.latencyMs} ms
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">2. Compliance</div>
            <div className="mt-1 text-xs font-bold leading-relaxed text-slate-800 dark:text-slate-200">
              {region.complianceTh}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">3. Services</div>
            <div className="mt-1 text-xs font-bold leading-relaxed text-slate-800 dark:text-slate-200">
              {region.servicesTh}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">4. Pricing</div>
            <div className="mt-1 text-xs font-bold leading-relaxed text-slate-800 dark:text-slate-200">
              {region.priceTh}
            </div>
          </div>
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="flex items-center gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
          <ShieldCheck className="h-4 w-4" />
          เช็กความเข้าใจสั้นๆ
        </div>
        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          กฎหมายยุโรปบังคับให้ข้อมูลลูกค้าชาวเยอรมันต้องเก็บไว้ในสหภาพยุโรปเท่านั้น{' '}
          <br className="hidden sm:inline" />
          ปัจจัยหลักที่บังคับการเลือก Region คือข้อใด?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            'Data Governance & Compliance',
            'เลือก Region ที่ราคาถูกที่สุดในโลกเสมอ',
          ].map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleQuiz(idx)}
              className={`rounded-xl border-2 p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                quizChoice === idx
                  ? idx === 0
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-100'
                    : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-500/20 dark:text-rose-100'
                  : 'border-slate-200 bg-white hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {quizChoice !== null && (
          <div className="mt-3 text-xs font-bold leading-relaxed">
            {quizChoice === 0 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                เป๊ะเลย! กฎหมายเก็บข้อมูล Compliance มักเป็นปัจจัยแรกสุดในการเลือก AWS Region
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-300">
                <Sparkles className="h-4 w-4 shrink-0" />
                ระวังนะ! แม้ Region อื่นจะถูกกว่า แต่ถ้ากฎหมายกำหนด ต้องยึด Compliance ก่อนเสมอ
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
