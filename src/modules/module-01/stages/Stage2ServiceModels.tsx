import { useState } from 'react';
import { CheckCircle2, Layers, ShieldCheck, User } from 'lucide-react';
import type { StageProps } from '../../../types/course';
import { GlossaryTerm } from '../../../components/GlossaryTerm';
import { ServiceModelIcon } from '../../../components/illustrations/CloudVectors';
import { LabelBlock, ServiceChipList } from '../../../components/ui/TextBlocks';

type ServiceModelKey = 'onprem' | 'iaas' | 'paas' | 'saas';

const STACK_LAYERS = [
  'Applications',
  'Data',
  'Runtime & Middleware',
  'Operating System',
  'Virtualization',
  'Servers',
  'Storage & Networking',
];

const MODEL_CONFIG: Record<
  ServiceModelKey,
  {
    name: string;
    youManageCount: number;
    tagline: string;
    analogy: string;
    examples: readonly string[];
  }
> = {
  onprem: {
    name: 'On-Premises',
    youManageCount: 7,
    tagline: 'ดูแลเอง 100%',
    analogy: 'สร้างบ้านเองตั้งแต่ซื้อที่ดิน\nก่ออิฐ ต่อท่อน้ำ ทำเองหมด',
    examples: ['Datacenter ของบริษัท', 'ห้อง Server มหาวิทยาลัย'],
  },
  iaas: {
    name: 'IaaS',
    youManageCount: 4,
    tagline: 'ยืดหยุ่นสูงสุด AWS ดูแลเครื่องจริงให้\nคุณเลือก OS และลงโปรแกรมเอง',
    analogy: 'เช่าห้องเปล่าพร้อมน้ำไฟ\nจัดเฟอร์นิเจอร์และดูแลภายในเอง',
    examples: ['Amazon EC2', 'Amazon VPC', 'Amazon EBS'],
  },
  paas: {
    name: 'PaaS',
    youManageCount: 2,
    tagline: 'ไม่ต้องยุ่งกับ OS หรือ Hardware\nโฟกัสแค่เขียนโค้ดและ Data ของคุณ',
    analogy: 'เช่าคอนโดพร้อมเฟอร์นิเจอร์\nหิ้วกระเป๋าเข้าอยู่ได้เลย',
    examples: ['AWS Elastic Beanstalk', 'Heroku'],
  },
  saas: {
    name: 'SaaS',
    youManageCount: 0,
    tagline: 'Software สำเร็จรูป ล็อกอินใช้ได้ทันที\nผู้ให้บริการดูแลทุกชั้นให้ครบ',
    analogy: 'ไปกินข้าวที่ร้านอาหาร\nนั่งโต๊ะสั่งทานได้เลยไม่ต้องล้างจาน',
    examples: ['Gmail', 'Google Docs', 'Dropbox', 'Zoom'],
  },
};

export function Stage2ServiceModels({ onComplete }: StageProps) {
  const [selectedModel, setSelectedModel] = useState<ServiceModelKey>('iaas');
  const [matchAnswer, setMatchAnswer] = useState<ServiceModelKey | null>(null);

  const config = MODEL_CONFIG[selectedModel];

  const handleMatch = (ans: ServiceModelKey) => {
    setMatchAnswer(ans);
    if (ans === 'paas') {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        บริการ Cloud แบ่งเป็น 3 ระดับคือ <GlossaryTerm id="iaas">IaaS</GlossaryTerm>,{' '}
        <GlossaryTerm id="paas">PaaS</GlossaryTerm> และ <GlossaryTerm id="saas">SaaS</GlossaryTerm>
        <br className="hidden sm:inline" /> กดที่ภาพด้านล่างเพื่อสลับดูว่าชั้นไหนที่คุณดูแล vs AWS ดูแล
      </p>

      {/* Direct-Click Geometric Vector Metaphor Cards */}
      <div className="grid grid-cols-3 gap-3">
        {(
          [
            { key: 'iaas', title: 'IaaS', sub: 'ห้องเปล่า' },
            { key: 'paas', title: 'PaaS', sub: 'คอนโดพร้อมอยู่' },
            { key: 'saas', title: 'SaaS', sub: 'ร้านอาหาร' },
          ] as const
        ).map((card) => {
          const active = selectedModel === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setSelectedModel(card.key)}
              className={`flex flex-col items-center rounded-2xl border-2 p-3 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${
                active
                  ? 'border-amber-500 bg-amber-50/70 shadow-sm dark:bg-amber-500/15'
                  : 'border-slate-200 bg-white hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <ServiceModelIcon type={card.key} />
              <span className="mt-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
                {card.title}
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {card.sub}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mode Switcher including On-Premises */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(Object.keys(MODEL_CONFIG) as ServiceModelKey[]).map((key) => {
          const active = selectedModel === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedModel(key)}
              className={`whitespace-nowrap rounded-xl border-2 px-3 py-2 text-center text-xs font-extrabold transition-all cursor-pointer ${
                active
                  ? 'border-amber-500 bg-amber-500 text-slate-950 shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {MODEL_CONFIG[key].name}
            </button>
          );
        })}
      </div>

      {/* Visual Stack Builder */}
      <div className="grid gap-5 md:grid-cols-5">
        <div className="space-y-1.5 md:col-span-3">
          <div className="mb-2 flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-300">
              <User className="h-3.5 w-3.5" /> คุณดูแลเอง
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
              <ShieldCheck className="h-3.5 w-3.5" /> AWS ดูแลให้
            </span>
          </div>

          {STACK_LAYERS.map((layer, idx) => {
            const isUserManaged = idx < config.youManageCount;
            return (
              <div
                key={layer}
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-300 ${
                  isUserManaged
                    ? 'bg-sky-500 text-white shadow-2xs'
                    : 'bg-amber-100 text-amber-950 dark:bg-amber-500/20 dark:text-amber-200'
                }`}
              >
                <span>{layer}</span>
                <span className="rounded-md bg-black/10 px-2 py-0.5 text-[10px] font-extrabold dark:bg-white/10">
                  {isUserManaged ? 'คุณดูแล' : 'AWS ดูแล'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Side Info Card */}
        <div
          key={selectedModel}
          className="animate-pop-in flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 md:col-span-2 dark:border-slate-700 dark:bg-slate-800/60"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
              <Layers className="h-3.5 w-3.5" />
              {config.name}
            </div>
            <p className="mt-3 whitespace-pre-line text-left text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
              {config.tagline}
            </p>
            <LabelBlock
              label="เทียบให้เห็นภาพ"
              tone="sky"
              className="mt-3 rounded-xl bg-white p-3 dark:bg-slate-900"
            >
              {config.analogy}
            </LabelBlock>
          </div>

          <LabelBlock
            label="ตัวอย่าง"
            tone="slate"
            className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-700"
          >
            <ServiceChipList items={config.examples} className="mt-0.5" />
          </LabelBlock>
        </div>
      </div>

      {/* Inline Micro-Check */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
        <div className="text-xs font-extrabold text-sky-800 dark:text-sky-300">
          มินิโจทย์ทดสอบความจำ
        </div>
        <p className="mt-1 text-left text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
          อยากโฟกัสแค่โค้ดเว็บ ไม่อยากดูแล OS หรือ Hardware เอง ควรเลือกโมเดลไหน?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(['iaas', 'paas', 'saas'] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleMatch(opt)}
              className={`whitespace-nowrap rounded-xl border-2 px-4 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                matchAnswer === opt
                  ? opt === 'paas'
                    ? 'border-emerald-500 bg-emerald-500 text-white'
                    : 'border-rose-500 bg-rose-500 text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {MODEL_CONFIG[opt].name}
            </button>
          ))}
        </div>
        {matchAnswer && (
          <div className="mt-3 text-xs font-bold">
            {matchAnswer === 'paas' ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                ถูกต้อง! PaaS เช่น AWS Elastic Beanstalk ช่วยตัดภาระเรื่อง OS และ Hardware ออก ให้โฟกัสแค่โค้ดและ Data ได้เลย
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-300">
                ยังไม่ใช่ครับ ลองดูภาพ Stack ด้านบน — โมเดลไหนที่ให้เราดูแลแค่ Applications กับ Data?
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
