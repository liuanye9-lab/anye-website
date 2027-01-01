import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../content/siteData';
import { OrblingMini } from './OrblingElements';
import { SegmentedControl } from './SegmentedControl';

interface Props {
  theme: 'dark' | 'light';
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

export const AnYeManifesto: React.FC<Props> = ({ theme, onNavigate }) => {
  const [tab, setTab] = useState<PhilosophyTab>('ye');
  const active = PHILOSOPHY_COPY[tab];
  const isDark = theme === 'dark';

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

      {/* Main Split Card: M3 Tonal Surface Container */}
      <div
        className="anye-surface-plate rounded-[24px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        {/* Left: Apple HIG × M3 Expressive Sliding Segmented Control */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <SegmentedControl<PhilosophyTab>
            ariaLabel="切换安与野的精神内核"
            variant="accent"
            value={tab}
            onChange={setTab}
            options={[
              { id: 'an', label: '安 · ANCHOR' },
              { id: 'ye', label: '野 · WILD' },
            ]}
          />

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

          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            很多人觉得「安」和「野」是矛盾的，但在我眼里，心里定得住，反而更敢往外闯。
          </p>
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

          <div
            className="pt-4 border-t flex items-center gap-3 text-sm font-display-zh text-[var(--text-primary)]"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <OrblingMini size={16} />
            <span>{active.motto}</span>
          </div>
        </div>
      </div>

      {/* Framed Panoramic Horizon Strip (Directly from Anye's Brand Visual Board — quiet, zero clash!) */}
      <figure
        className="relative overflow-hidden rounded-[20px] border h-36 sm:h-48"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <img
          src="/images/wilderness-twilight.jpg"
          alt="暮色旷野地平线"
          draggable={false}
          className={`absolute inset-0 w-full h-full object-cover object-[56%_58%] transition-opacity duration-500 ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <img
          src="/images/wilderness-morning.jpg"
          alt="晨光旷野地平线"
          draggable={false}
          className={`absolute inset-0 w-full h-full object-cover object-[56%_58%] transition-opacity duration-500 ${
            isDark ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(16,18,16,0.08) 0%, rgba(16,18,16,0.52) 100%)'
              : 'linear-gradient(180deg, rgba(246,244,239,0.06) 0%, rgba(22,24,22,0.42) 100%)',
          }}
        />
        <figcaption className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono-meta text-[#F4F3EE]">
          <span>心有所安，志在旷野</span>
          <span>{isDark ? 'TWILIGHT · 暮夜' : 'MORNING · 晨光'}</span>
        </figcaption>
      </figure>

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
