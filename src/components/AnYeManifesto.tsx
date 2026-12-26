import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../content/siteData';
import { OrblingMini } from './OrblingElements';

interface Props {
  onNavigate: (page: PageId, detailId?: string) => void;
  onTriggerWind: () => void;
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
    subtitle: '名字最初寄托着「安居乐业」的期许，但我留下的不是保守本分',
    paragraphs: [
      '名字承载着一种温和的祝愿——稳妥、安稳、按部就班。但我很早就明白，自己不是一个只求安稳的人。',
      '我选择保留「安」字里最珍贵的部分：随遇而安的定力、清晰的自我秩序、独立判断的底盘，以及以终为始的内在锚点。',
    ],
    motto: '定力不是退缩，而是为了走得更远。',
  },
  ye: {
    char: '野',
    en: 'WILDERNESS · 向外无界',
    subtitle: '一想到「野」，眼前便是无边无际的旷野草原，风在吹，人在奔跑',
    paragraphs: [
      '我不愿被单一的标签或既有路径框住。我心里始终有股想创业、想闯出自己天地的干劲与野心。',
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
  cta: string;
}[] = [
  {
    step: '01',
    label: '设计起点',
    en: 'DESIGN',
    detail: '从审美、结构与人的体验出发，敏锐感知什么是真正好用的东西。',
    target: 'works',
    cta: '看设计与素材库',
  },
  {
    step: '02',
    label: 'AI × Agent',
    en: 'LEVERAGE',
    detail: '把 Personal OS、小叶 Agent 与 Skills 变成放大个人创造力的杠杆。',
    target: 'works',
    cta: '看 Personal OS 实践',
  },
  {
    step: '03',
    label: '商业与组织',
    en: 'REALITY',
    detail: '走进真实企业与业务规则，研究 AI 时代人与智能体的新型生产关系。',
    target: 'articles',
    cta: '读组织与商业思考',
  },
  {
    step: '04',
    label: '旷野自由',
    en: 'AGENCY',
    detail: '以终为始——拥有独立判断、持续创造价值与自主选择生活的自由。',
    target: 'about',
    cta: '了解更多关于安野',
  },
];

export const AnYeManifesto: React.FC<Props> = ({ onNavigate, onTriggerWind }) => {
  const [tab, setTab] = useState<PhilosophyTab>('ye');
  const [activeAxis, setActiveAxis] = useState(0);
  const current = PHILOSOPHY_COPY[tab];
  const axisItem = POSITIONING_AXIS[activeAxis];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
      {/* Dual-Perspective An / Ye Card (Surfaces over Borders, Base-4 spacing) */}
      <div className="anye-surface-plate rounded-[24px] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Concentric segmented toggle: R_outer = 9999px, p-1 (4px), inner capsule */}
          <div
            className="inline-flex self-start p-1 rounded-full border"
            style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-canvas)' }}
            role="tablist"
            aria-label="安与野视角切换"
          >
            {(['an', 'ye'] as PhilosophyTab[]).map((key) => {
              const isActive = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setTab(key);
                    if (key === 'ye') onTriggerWind();
                  }}
                  className="min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer inline-flex items-center gap-2"
                  style={{
                    backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
                    color: isActive ? 'var(--text-on-accent)' : 'var(--text-muted)',
                  }}
                >
                  <span className="font-display-zh text-sm">{key === 'an' ? '安' : '野'}</span>
                  <span className="font-mono-meta text-xs">
                    {key === 'an' ? 'ANCHOR' : 'WILD'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-baseline gap-4">
            <span
              className="font-display-zh text-6xl sm:text-7xl font-medium leading-none"
              style={{ color: 'var(--accent-primary)' }}
            >
              {current.char}
            </span>
            <div className="flex flex-col gap-1">
              <span className="font-mono-meta text-xs tracking-wider" style={{ color: 'var(--text-muted)' }}>
                {current.en}
              </span>
              <p className="font-display-zh text-lg sm:text-xl text-[var(--text-primary)] leading-snug">
                安是根，野是翼。
              </p>
            </div>
          </div>

          <p className="text-xs font-mono-meta leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            切换「安 / 野」读两种心境；切向「野」时会拂过一阵旷野的风。
          </p>
        </div>

        <div key={tab} className="lg:col-span-7 flex flex-col gap-4 animate-settle">
          <h2 className="font-display-zh text-xl sm:text-2xl font-medium leading-snug text-[var(--text-primary)]">
            {current.subtitle}
          </h2>
          <div className="flex flex-col gap-3 text-sm sm:text-[15px] leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
            {current.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div
            className="pt-4 border-t flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <OrblingMini size={16} />
            <span>{current.motto}</span>
          </div>
        </div>
      </div>

      {/* Begin With The End In Mind — 4-Step Coordinate Path */}
      <div className="anye-surface-plate rounded-[24px] p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
          <span className="text-[var(--text-primary)]">以终为始 · 个人定位坐标</span>
          <span style={{ color: 'var(--text-muted)' }}>DESIGN → AI → BUSINESS → AGENCY</span>
        </div>

        {/* Concentric inner tiles: R_outer=24px, padding=24px -> R_inner=12px clean tile */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {POSITIONING_AXIS.map((node, idx) => {
            const active = activeAxis === idx;
            return (
              <button
                key={node.step}
                type="button"
                onClick={() => setActiveAxis(idx)}
                className="min-h-[64px] text-left p-4 rounded-xl border transition-colors duration-200 cursor-pointer flex flex-col gap-1"
                style={{
                  backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between text-xs font-mono-meta">
                  <span style={{ color: active ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                    {node.step}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>{node.en}</span>
                </div>
                <span
                  className="text-sm font-medium"
                  style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                >
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>

        <div
          key={axisItem.step}
          className="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-settle"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-sm leading-relaxed text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
            <strong className="font-medium text-[var(--text-primary)] mr-2">{axisItem.label}：</strong>
            {axisItem.detail}
          </p>
          <button
            type="button"
            onClick={() => onNavigate(axisItem.target)}
            className="group min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-2 text-xs font-mono-meta shrink-0 cursor-pointer transition-colors hover:opacity-85"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{axisItem.cta}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
