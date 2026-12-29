import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../content/siteData';
import { OrblingMini } from './OrblingElements';
import { SegmentedControl } from './SegmentedControl';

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
    en: 'ANCHOR · 内在有根',
    subtitle: '名字里寄托着「安居乐业」的期许，但我留下的是定力与秩序',
    paragraphs: [
      '名字原本承载着一种温和的祝愿——稳妥、安稳、按部就班。但我很早就清楚，自己不是一个只求保守本分的人。',
      '我把「安」字里最珍贵的部分留作底盘：随遇而安的定力、清晰的自我秩序、独立判断的锚点，以及以终为始看待选择的清醒。',
    ],
    motto: '定力不是退缩，而是为了走得更远。',
  },
  ye: {
    char: '野',
    en: 'WILDERNESS · 向外无界',
    subtitle: '一想到「野」，眼前便是无边无际的旷野草原，风在吹，人在奔跑',
    paragraphs: [
      '我不愿被单一的标签或既有轨道框住。心里始终有股想创业、想做成自己所信之事、闯出一片天地的干劲与野心。',
      '「野」不是失序，而是在国际化视野里打破认知边界，去无边旷野里迎风奔跑、野蛮生长，把判断放进真实世界验证。',
    ],
    motto: '人生不是轨道，是风吹过草浪的旷野。',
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
    label: '设计起点',
    en: 'DESIGN',
    detail: '从审美、结构与人的体验出发，敏锐感知什么是真正克制而好用的东西。',
    target: 'works',
    detailId: 'form-lay28',
    cta: '看设计素材库',
  },
  {
    step: '02',
    label: 'AI × Agent',
    en: 'LEVERAGE',
    detail: '把 Personal OS、小叶 Agent 与 Skills 变成放大个体创造力的工程杠杆。',
    target: 'works',
    detailId: 'personal-os',
    cta: '看 Personal OS',
  },
  {
    step: '03',
    label: '商业与组织',
    en: 'REALITY',
    detail: '走进真实企业与业务规则，研究 AI 时代人与智能体的新型生产关系。',
    target: 'works',
    detailId: 'enterprise-ai',
    cta: '看企业 AI 实战',
  },
  {
    step: '04',
    label: '旷野自由',
    en: 'AGENCY',
    detail: '以终为始——拥有独立判断、持续创造价值与自主选择生活的自由。',
    target: 'about',
    cta: '读关于安野',
  },
];

export const AnYeManifesto: React.FC<Props> = ({ onNavigate }) => {
  const [tab, setTab] = useState<PhilosophyTab>('ye');
  const active = PHILOSOPHY_COPY[tab];

  return (
    <section className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-10">
      {/* Section Header */}
      <div
        className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-3">
          <span style={{ color: 'var(--accent-primary)' }}>00</span>
          <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
            何为安野 · 内核与坐标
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
                安是根，野是翼。
              </span>
            </div>
          </div>

          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            在中国语境里「安」与「野」看似矛盾；换到更开阔的世界坐标系里，它们是一枚硬币的两面。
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

      {/* 4-Step Positioning Axis */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs font-mono-meta">
          <span style={{ color: 'var(--text-muted)' }}>以终为始 · 个人定位坐标</span>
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
