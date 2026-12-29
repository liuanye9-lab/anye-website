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
    en: 'ANCHOR · 心里有数',
    subtitle: '本名里带着「安居乐业」的祝愿，但我留下的是定力和主见',
    paragraphs: [
      '家人起名字时，大概都希望平平安安、安居乐业。但我很早就知道，自己不是那种喜欢安稳本分、按部就班的性格。',
      '我把「安」里最好的那部分留了下来：遇事不慌的定力、清楚自己想要什么，以及以终为始去看选择的清醒。',
    ],
    motto: '定力不是保守，而是为了走得更远。',
  },
  ye: {
    char: '野',
    en: 'WILDERNESS · 出去闯闯',
    subtitle: '一想到「野」，我脑海里就是无边无际的草原，风在吹，人在跑',
    paragraphs: [
      '我有很多想法和干劲，也有自己的野心——想创业，想做自己真正认准的事，靠自己闯出一点天地。',
      '不想被专业、标签或者既有的观念框死。我希望带着更开阔的视野，去更大的世界里自由生长，把想做的事真正做出来。',
    ],
    motto: '人生不是既定轨道，是风吹过草浪的旷野。',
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
    label: '从设计起步',
    en: 'DESIGN',
    detail: '从视觉、结构和体验出发，先弄明白什么东西是好看、顺手、克制的。',
    target: 'works',
    detailId: 'form-lay28',
    cta: '看看设计素材库',
  },
  {
    step: '02',
    label: 'AI × Agent',
    en: 'LEVERAGE',
    detail: '把 Personal OS、个人 Agent 和 Skills 做成顺手工具，放大自己的精力。',
    target: 'works',
    detailId: 'personal-os',
    cta: '看 Personal OS',
  },
  {
    step: '03',
    label: '商业与组织',
    en: 'REALITY',
    detail: '跑进真实企业和业务现场，看清 AI 怎么落地、生意怎么跑通。',
    target: 'works',
    detailId: 'enterprise-ai',
    cta: '看企业 AI 实践',
  },
  {
    step: '04',
    label: '自由创造',
    en: 'AGENCY',
    detail: '以终为始，有独立判断，能持续做东西，也能按自己的方式生活。',
    target: 'about',
    cta: '读关于我',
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
            关于「安野」这两个字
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
            大家总觉得「安」和「野」是矛盾的，但放在更大的视野里，心里有底，反而更敢往外闯。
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
          <span style={{ color: 'var(--text-muted)' }}>一路走来的四件事</span>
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
