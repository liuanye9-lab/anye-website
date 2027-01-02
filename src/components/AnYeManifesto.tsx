import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../content/siteData';
import { OrblingMini } from './OrblingElements';
import { SegmentedControl } from './SegmentedControl';
import { setWildBalance } from '../utils/prairieBus';

interface Props {
  onNavigate: (page: PageId, detailId?: string) => void;
}

type PhilosophyTab = 'an' | 'ye';

const PHILOSOPHY_COPY: Record<
  PhilosophyTab,
  {
    char: string;
    en: string;
    subtitle: string;
    paragraphs: string[];
    motto: string;
  }
> = {
  an: {
    char: '安',
    en: 'ANCHOR · 心里有定力',
    subtitle: '本名带着「安居乐业」的祝愿，但我留下的是定力与主见',
    paragraphs: [
      '家人起名字时，往往都希望平平安安、安稳本分。但我很早就明白，自己不是安于现状的性格。',
      '我把「安」里最珍贵的部分留了下来：遇事不慌的定力、知道自己想要什么，以及以终为始看待选择的清醒。',
    ],
    motto: '定力不是退守，而是为了走得更远。',
  },
  ye: {
    char: '野',
    en: 'WILDERNESS · 向外去闯',
    subtitle: '一想到「野」，脑海里就是无边无际的草原，风在吹，人在跑',
    paragraphs: [
      '我心里有很多想法和干劲，也有自己的野心——想创业，想做自己真正认准的事，闯出属于自己的一片天地。',
      '不想被专业、标签或既有的观念画地为牢，希望能用更开阔的国际视野看世界，在旷野里自由生长。',
    ],
    motto: '人生不是既定轨道，而是开阔的旷野。',
  },
};

const POSITIONING_AXIS: {
  step: string;
  label: string;
  en: string;
  detail: string;
  target: PageId;
  detailId?: string;
  cta: string;
}[] = [
  {
    step: '01',
    label: '设计',
    en: 'DESIGN',
    detail: '从视觉、结构与体验起步，练出对好东西的直觉和判断。',
    target: 'works',
    detailId: 'form-lay28',
    cta: '看看设计素材库',
  },
  {
    step: '02',
    label: 'AI 与 Agent',
    en: 'LEVERAGE',
    detail: '把 Personal OS、个人 Agent 和 Skills 变成帮自己省下注意力的工具。',
    target: 'works',
    detailId: 'personal-os',
    cta: '看 Personal OS',
  },
  {
    step: '03',
    label: '商业与组织',
    en: 'REALITY',
    detail: '走进真实企业和一线业务，观察 AI 如何落地、生意如何跑通。',
    target: 'works',
    detailId: 'enterprise-ai',
    cta: '看企业 AI 实践',
  },
  {
    step: '04',
    label: '自由与选择',
    en: 'AGENCY',
    detail: '以终为始，持续积累独立判断、创造能力，以及按自己方式生活的底气。',
    target: 'about',
    cta: '读关于我',
  },
];

export const AnYeManifesto: React.FC<Props> = ({ onNavigate }) => {
  // 0 = pure 安 (Anchor), 100 = pure 野 (Wilderness) — directly couples to the live WebGL2 prairie wind!
  const [tension, setTension] = useState<number>(78);
  const tab: PhilosophyTab = tension < 50 ? 'an' : 'ye';
  const active = PHILOSOPHY_COPY[tab];

  const handleSelectTab = (next: PhilosophyTab) => {
    const targetVal = next === 'an' ? 18 : 84;
    setTension(targetVal);
    setWildBalance(targetVal / 100);
  };

  const handleSliderChange = (val: number) => {
    setTension(val);
    setWildBalance(val / 100);
  };

  const wild = tension / 100;
  // Geometric Brand-Board Morph: tight concentric anchor rings -> sweeping organic prairie wind wave
  const anchorX = 96 - wild * 36;
  const ringR1 = 28 - wild * 6;
  const ringR2 = 54 - wild * 12;
  const waveLift = 12 + wild * 54;
  const waveSpread = 8 + wild * 42;
  const waveOpacity = 0.16 + wild * 0.42;

  return (
    <section
      id="anye-manifesto"
      className="scroll-mt-24 max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-10"
    >
      {/* Section Header */}
      <div
        className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-3">
          <span style={{ color: 'var(--accent-primary)' }}>00</span>
          <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
            关于「安野」
          </h2>
        </div>
        <span style={{ color: 'var(--text-muted)' }}>ANCHOR × WILDERNESS</span>
      </div>

      {/* Main Split Interactive Card */}
      <div
        className="anye-surface-plate rounded-[24px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        {/* Left: Interactive Anchor <-> Wilderness Field + Tension Dial */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <SegmentedControl<PhilosophyTab>
            ariaLabel="切换安与野的精神内核"
            variant="accent"
            value={tab}
            onChange={handleSelectTab}
            options={[
              { id: 'an', label: '安 · ANCHOR' },
              { id: 'ye', label: '野 · WILD' },
            ]}
          />

          {/* Interactive Brand-Board Geometric Wave (Anchor dot -> Concentric Rings -> Prairie Wind Field) */}
          <div
            className="anye-surface-low relative rounded-[20px] border p-4 overflow-hidden flex flex-col gap-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <svg
              viewBox="0 0 320 132"
              className="w-full h-[112px] select-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="anyeWaveFill" x1="0%" y1="50%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity={waveOpacity} />
                </linearGradient>
              </defs>

              {/* Horizon reference axis */}
              <line
                x1="12"
                y1="66"
                x2="308"
                y2="66"
                stroke="var(--border-strong)"
                strokeWidth="0.75"
                strokeDasharray="3 4"
              />

              {/* Concentric Anchor Rings (stronger toward 安) */}
              <circle
                cx={anchorX}
                cy="66"
                r={ringR2}
                fill="none"
                stroke="var(--accent-primary)"
                strokeOpacity={0.48 - wild * 0.24}
                strokeWidth="1"
              />
              <circle
                cx={anchorX}
                cy="66"
                r={ringR1}
                fill="none"
                stroke="var(--accent-primary)"
                strokeOpacity={0.68 - wild * 0.22}
                strokeWidth="1.2"
              />

              {/* Sweeping Organic Wilderness Wave (unfolds smoothly toward 野) */}
              <path
                d={`M ${anchorX} 66 C ${anchorX + 74} 66, ${anchorX + 130} ${66 - waveLift * 0.65}, 312 ${66 - waveLift} L 312 ${66 + waveSpread * 0.55} C ${anchorX + 136} ${66 + waveSpread * 0.25}, ${anchorX + 76} 66, ${anchorX} 66 Z`}
                fill="url(#anyeWaveFill)"
              />
              <path
                d={`M ${anchorX} 66 C ${anchorX + 68} 66, ${anchorX + 128} ${66 - waveLift * 0.72}, 312 ${66 - waveLift}`}
                fill="none"
                stroke="var(--accent-primary)"
                strokeOpacity={0.35 + wild * 0.55}
                strokeWidth="1.4"
              />
              <path
                d={`M ${anchorX} 66 C ${anchorX + 82} 66, ${anchorX + 148} ${66 + waveSpread * 0.45}, 312 ${66 + waveSpread * 0.85}`}
                fill="none"
                stroke="var(--accent-primary)"
                strokeOpacity={0.22 + wild * 0.36}
                strokeWidth="1"
              />

              {/* Inner Anchor Core */}
              <circle
                cx={anchorX}
                cy="66"
                r="5"
                fill="var(--accent-primary)"
              />
            </svg>

            {/* Tactile Range Slider coupling directly to live prairie wind */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs font-mono-meta">
                <span style={{ color: tab === 'an' ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                  安 · 定力
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  拖动感受风场 · {tension}%
                </span>
                <span style={{ color: tab === 'ye' ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                  野 · 奔赴
                </span>
              </div>
              <div className="min-h-[44px] sm:min-h-[32px] flex items-center">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={tension}
                  onChange={(e) => handleSliderChange(Number(e.target.value))}
                  aria-label="调节安与野的平衡张力并联动草原风场"
                  className="w-full h-11 sm:h-8 cursor-pointer accent-[var(--accent-primary)]"
                />
              </div>
            </div>
          </div>

          <div className="flex items-end gap-5">
            <span
              key={active.char}
              className="font-display-zh text-6xl sm:text-7xl leading-none animate-settle"
              style={{ color: 'var(--accent-primary)' }}
            >
              {active.char}
            </span>
            <div className="flex flex-col gap-1 pb-1">
              <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                {active.en}
              </span>
              <span className="font-display-zh text-lg text-[var(--text-primary)]">
                随遇而安，野蛮生长。
              </span>
            </div>
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div key={tab} className="lg:col-span-7 flex flex-col gap-5 animate-settle">
          <h3 className="font-display-zh text-2xl sm:text-3xl leading-snug text-[var(--text-primary)]">
            {active.subtitle}
          </h3>
          <div
            className="flex flex-col gap-4 text-sm sm:text-[15px] leading-[1.9] text-pretty-zh"
            style={{ color: 'var(--text-secondary)' }}
          >
            {active.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            很多人觉得「安」和「野」是矛盾的，但在我眼里，心里定得住，反而更敢往外闯。拖动左侧滑杆或切换标签，背景旷野的风速也会随你的心境变化。
          </p>

          <div
            className="pt-4 border-t flex items-center gap-3 text-sm font-display-zh text-[var(--text-primary)]"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <OrblingMini size={18} />
            <span>{active.motto}</span>
          </div>
        </div>
      </div>

      {/* 4-Step Positioning Axis */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs font-mono-meta">
          <span style={{ color: 'var(--text-muted)' }}>一路走来的四个关键词</span>
          <span style={{ color: 'var(--accent-primary)' }}>DESIGN → AI → BUSINESS → AGENCY</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POSITIONING_AXIS.map((node) => (
            <button
              key={node.step}
              type="button"
              onClick={() => onNavigate(node.target, node.detailId)}
              className="anye-card anye-press group p-5 rounded-[20px] border text-left cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span className="anye-press-inner flex flex-col justify-between gap-4 h-full">
                <span className="flex flex-col gap-3">
                  <span className="flex items-center justify-between text-xs font-mono-meta">
                    <span style={{ color: 'var(--accent-primary)' }}>{node.step}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{node.en}</span>
                  </span>
                  <span className="font-display-zh text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {node.label}
                  </span>
                  <span className="text-xs leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                    {node.detail}
                  </span>
                </span>

                <span
                  className="inline-flex items-center gap-2 text-xs font-mono-meta pt-2 border-t"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  <span className="group-hover:text-[var(--accent-primary)] transition-colors">{node.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
