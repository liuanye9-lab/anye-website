import React, { useState } from 'react';
import { ArrowRight, Wind } from 'lucide-react';
import { PageId } from '../content/siteData';
import { OrblingMini, ScrollReveal } from './OrblingElements';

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
    subtitle: '本名寄托着「安居乐业」的期许，但我留下的不是保守本分',
    paragraphs: [
      '名字最初承载着一种温和的祝愿——稳妥、安稳、按部就班。但我很早就明白，自己不是一个只求安稳的人。',
      '我选择保留「安」字里最珍贵的部分：随遇而安的定力、清晰的自我秩序、独立判断的底盘，以及无论走到哪里都能以终为始的锚点。',
    ],
    motto: '定力不是退缩，而是为了走得更远。',
  },
  ye: {
    char: '野',
    en: 'WILDERNESS · 向外无界',
    subtitle: '一想到「野」，我首先想到无边无际的旷野草原，风在吹，人在奔跑',
    paragraphs: [
      '我不愿被单一的标签、专业或既有路径框住。我心里一直有股想创业、想闯出自己天地的干劲与野心。',
      '「野」不是失序，而是在国际化视野里打破认知边界，去无边无际的旷野迎风奔跑、野蛮生长，把脑海里的判断真正放进现实世界里验证。',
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
    cta: '看我的设计与素材库',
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
    <ScrollReveal className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
      {/* Header Row */}
      <div
        className="pb-4 border-b flex flex-wrap items-center justify-between gap-3 text-xs font-mono-meta"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-3">
          <span style={{ color: 'var(--text-muted)' }}>00</span>
          <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
            何为安野 · 精神内核与世界观
          </h2>
        </div>
        <span style={{ color: 'var(--accent-primary)' }}>ANCHOR × WILDERNESS</span>
      </div>

      {/* Main Editorial Card: Dual-Perspective Switch + Cinema-Wide Prairie Horizon */}
      <div
        className="rounded-3xl border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Top Interactive An / Ye Dialectic Block */}
        <div className="p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Big Char Selector */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex p-1 rounded-full border" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-canvas)' }}>
              {(['an', 'ye'] as PhilosophyTab[]).map((key) => {
                const isActive = tab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setTab(key);
                      if (key === 'ye') onTriggerWind();
                    }}
                    className="px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer inline-flex items-center gap-1.5"
                    style={{
                      backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
                      color: isActive ? 'var(--text-on-accent)' : 'var(--text-muted)',
                    }}
                  >
                    <span className="font-display-zh text-sm">{key === 'an' ? '安' : '野'}</span>
                    <span className="font-mono-meta text-[10px] opacity-85">
                      {key === 'an' ? 'ANCHOR' : 'WILDERNESS'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-baseline gap-4">
              <span
                className="font-display-zh text-6xl sm:text-7xl font-medium leading-none transition-colors"
                style={{ color: 'var(--accent-primary)' }}
              >
                {current.char}
              </span>
              <div className="space-y-1">
                <div className="font-mono-meta text-[11px] tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  {current.en}
                </div>
                <p className="font-display-zh text-lg sm:text-xl text-[var(--text-primary)] leading-snug">
                  安是根，野是翼。
                </p>
              </div>
            </div>

            <p className="text-xs font-mono-meta leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              点击切换「安 / 野」视角；切换到「野」时，会轻轻吹过一阵旷野的风。
            </p>
          </div>

          {/* Right: Authentic Cultural Narrative */}
          <div key={tab} className="lg:col-span-7 space-y-4 animate-settle">
            <h3 className="font-display-zh text-lg sm:text-xl font-medium leading-relaxed text-[var(--text-primary)]">
              {current.subtitle}
            </h3>
            <div className="space-y-3 text-sm sm:text-[15px] leading-[1.88]" style={{ color: 'var(--text-secondary)' }}>
              {current.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div
              className="pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
                <OrblingMini size={15} pulse={false} />
                <span>{current.motto}</span>
              </span>
              <button
                type="button"
                onClick={onTriggerWind}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono-meta text-[11px] cursor-pointer transition-all hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-muted)',
                }}
              >
                <Wind className="w-3 h-3" />
                <span>吹一阵风 · W</span>
              </button>
            </div>
          </div>
        </div>

        {/* Cinema-Wide Windswept Meadow Horizon Plate (from Anye's Brand Visual Board) */}
        <div className="relative group overflow-hidden border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="relative aspect-[21/6] sm:aspect-[24/5] w-full overflow-hidden">
            <img
              src="/images/wilderness-horizon.jpg"
              alt="无边无际的旷野草原与地平线"
              className={`w-full h-full object-cover object-center transition-transform duration-1000 ease-out ${
                tab === 'ye' ? 'scale-[1.06] translate-x-1' : 'scale-100 translate-x-0'
              } group-hover:scale-[1.08]`}
            />
            {/* Soft editorial vignette so caption always stays readable */}
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background:
                  'linear-gradient(90deg, rgba(21,23,21,0.72) 0%, rgba(21,23,21,0.28) 52%, rgba(21,23,21,0.62) 100%)',
              }}
            />
            <div className="absolute inset-0 px-6 sm:px-9 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-[#DCE7D4]/85">
                  OPEN FIELD · 旷野地平线
                </div>
                <p className="font-display-zh text-sm sm:text-lg text-[#F4F3EF] tracking-wide">
                  心有所安，志在旷野。在无边无际的风里自由奔跑。
                </p>
              </div>
              <span className="hidden sm:inline-block font-display-en italic text-sm text-[#DCE7D4]/80 shrink-0">
                Begin with the end in mind.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Begin With The End In Mind — 4-Stage Personal Positioning Coordinate Axis */}
      <div
        className="p-5 sm:p-7 rounded-2xl border space-y-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
          <span style={{ color: 'var(--text-primary)' }}>以终为始 · 我的个人路径坐标</span>
          <span style={{ color: 'var(--text-muted)' }}>DESIGN → AI → BUSINESS → AGENCY</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {POSITIONING_AXIS.map((node, idx) => {
            const active = activeAxis === idx;
            return (
              <button
                key={node.step}
                type="button"
                onClick={() => setActiveAxis(idx)}
                className="text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer space-y-1"
                style={{
                  backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between text-[10px] font-mono-meta">
                  <span style={{ color: active ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                    {node.step}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>{node.en}</span>
                </div>
                <div
                  className="text-sm font-medium"
                  style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                >
                  {node.label}
                </div>
              </button>
            );
          })}
        </div>

        <div
          key={axisItem.step}
          className="pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-settle"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <strong className="font-medium text-[var(--text-primary)] mr-2">{axisItem.label}：</strong>
            {axisItem.detail}
          </p>
          <button
            type="button"
            onClick={() => onNavigate(axisItem.target)}
            className="group inline-flex items-center gap-1.5 text-xs font-mono-meta shrink-0 cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{axisItem.cta}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </ScrollReveal>
  );
};
