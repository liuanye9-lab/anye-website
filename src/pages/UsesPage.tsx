import React, { useState } from 'react';
import { USES_SECTIONS, WORK_PRINCIPLES } from '../content/siteData';
import { IPHONE_LINEUP, PERSONAL_STICKERS } from '../content/personalItems';
import { SegmentedControl } from '../components/SegmentedControl';

interface Props {
  theme: 'dark' | 'light';
}

type IphoneEra = 'metal' | 'edge' | 'titanium';

const IPHONE_ERAS: Record<
  IphoneEra,
  {
    label: string;
    years: string;
    models: string;
    note: string;
  }
> = {
  metal: {
    label: '金属手感',
    years: '2014 – 2016',
    models: 'iPhone 6 · 6s · 7 · 8',
    note: '圆润铝合金机身与按压式 Home 键的黄金年代——第一次直观感受到「克制的工业设计」如何让冰冷科技变得有温度。',
  },
  edge: {
    label: '全面屏纪元',
    years: '2017 – 2020',
    models: 'iPhone X · 11 · 12 · 13',
    note: '实体键消失、流体手势成为本能——Apple Fluid Interfaces 关于「可打断、物理连续性」的交互直觉，正是从这一代刻进审美里的。',
  },
  titanium: {
    label: '钛金属与 AI',
    years: '2021 – 2025',
    models: 'iPhone 14 · 15 · 16 · 17',
    note: '从灵动岛到原色钛金属与随身影像/AI 入口——十余年一路用下来，见证的不只是参数迭代，而是一套审美标准如何穿越周期。',
  },
};

const OBJECT_POLARITY: Record<string, { pole: string; dim: string }> = {
  piano: { pole: '安 · ANCHOR', dim: '音乐与内在秩序' },
  sketchpad: { pole: '安 · ANCHOR', dim: '结构与审美直觉' },
  macbook: { pole: '安 × 野', dim: '随身创造工作站' },
  sneaker: { pole: '野 · WILD', dim: '脚步与体能边界' },
  roadbike: { pole: '野 · WILD', dim: '迎风驰骋与远方' },
  djimic: { pole: '野 · WILD', dim: '真实表达与记录' },
};

export const UsesPage: React.FC<Props> = () => {
  const [lineupImgFailed, setLineupImgFailed] = useState(false);
  const [selectedObjectId, setSelectedObjectId] = useState<string>(PERSONAL_STICKERS[0].id);
  const [era, setEra] = useState<IphoneEra>('titanium');

  const activeObj = PERSONAL_STICKERS.find((p) => p.id === selectedObjectId) || PERSONAL_STICKERS[0];
  const activePolarity = OBJECT_POLARITY[activeObj.id] || { pole: '安 × 野', dim: '生活切面' };
  const activeEra = IPHONE_ERAS[era];

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-28 flex flex-col gap-16">
      {/* Architectural Header */}
      <header className="pb-10 border-b flex flex-col gap-5" style={{ borderColor: 'var(--border-strong)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
          <span style={{ color: 'var(--accent-primary)' }}>04 · USES · 在用与陪伴物件</span>
          <span style={{ color: 'var(--text-muted)' }}>FIELD KIT &amp; TOOLS</span>
        </div>
        <h1 className="font-display-zh text-4xl sm:text-6xl font-normal tracking-tight text-[var(--text-primary)]">
          工具、物件与工作秩序。
        </h1>
        <p className="max-w-2xl text-sm sm:text-base leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          留下来高频使用的，从来不是参数最花哨的那个，而是能无声融入日常、保护注意力、陪我把想法变成现实的工具与器物。
        </p>
      </header>

      {/* 00 Unboxed Floating Personal Objects Shelf */}
      <section className="flex flex-col gap-8">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--accent-primary)' }}>00</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              随身器物与数码历程
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>轻点任意物件查看背后故事</span>
        </div>

        {/* 6 Real Objects Floating Openly on Canvas */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {PERSONAL_STICKERS.map((item) => {
            const active = item.id === activeObj.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedObjectId(item.id)}
                aria-pressed={active}
                className="anye-state-layer group py-4 px-2 rounded-[16px] text-center cursor-pointer flex flex-col items-center gap-3 border-b-2 transition-colors"
                style={{
                  borderColor: active ? 'var(--accent-primary)' : 'transparent',
                }}
              >
                <span className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-1.5 group-hover:scale-105">
                  <StickerThumb src={item.imagePath} name={item.name} badge={item.badge} tint={item.accentTint} />
                </span>
                <span className="flex flex-col gap-1">
                  <span
                    className="text-sm font-medium"
                    style={{ color: active ? 'var(--accent-primary)' : 'var(--text-primary)' }}
                  >
                    {item.name}
                  </span>
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                    {item.badge}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Unboxed Story Detail Strip */}
        <div
          key={activeObj.id}
          className="py-6 border-y flex flex-col sm:flex-row items-start sm:items-center gap-6 animate-settle"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <img
            src={activeObj.imagePath}
            alt={activeObj.name}
            className="w-20 h-20 object-contain shrink-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.3)]"
          />
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono-meta">
              <span style={{ color: 'var(--accent-primary)' }}>{activePolarity.pole}</span>
              <span style={{ color: 'var(--text-muted)' }}>· {activePolarity.dim}</span>
              <span style={{ color: 'var(--text-muted)' }}>· {activeObj.en}</span>
            </div>
            <h3 className="font-display-zh text-2xl font-normal text-[var(--text-primary)]">
              {activeObj.name}
            </h3>
            <p className="text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
              {activeObj.story}
            </p>
          </div>
        </div>

        {/* Borderless iPhone 6 -> 17 Photo Wall + Era Switcher */}
        <div className="flex flex-col gap-6 pt-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                {IPHONE_LINEUP.length} GENERATIONS · 2014–2025
              </span>
              <h3 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
                iPhone 6 → iPhone 17 · 历代手机贴纸墙
              </h3>
            </div>

            <SegmentedControl<IphoneEra>
              ariaLabel="按时代切换 iPhone 回顾"
              size="sm"
              value={era}
              onChange={setEra}
              options={[
                { id: 'metal', label: IPHONE_ERAS.metal.label },
                { id: 'edge', label: IPHONE_ERAS.edge.label },
                { id: 'titanium', label: IPHONE_ERAS.titanium.label },
              ]}
            />
          </div>

          {!lineupImgFailed && (
            <div className="rounded-[16px] overflow-hidden">
              <img
                src="/images/stickers/iphone-6-to-17-lineup.png"
                alt="iPhone 6 到 iPhone 17 历代手机贴纸合集"
                onError={() => setLineupImgFailed(true)}
                className="w-full h-auto block"
              />
            </div>
          )}

          <div
            key={era}
            className="pt-4 border-t flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 animate-settle"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex flex-col gap-1 shrink-0">
              <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                {activeEra.years}
              </span>
              <span className="text-sm font-medium text-[var(--text-primary)]">{activeEra.models}</span>
            </div>
            <p className="text-sm leading-[1.85] text-pretty-zh sm:max-w-xl" style={{ color: 'var(--text-secondary)' }}>
              {activeEra.note}
            </p>
          </div>
        </div>
      </section>

      {/* 01 & 02 Unboxed Dieter Rams Spec Ledger for Tools */}
      {USES_SECTIONS.map((sec) => (
        <section key={sec.index} className="flex flex-col gap-2">
          <div
            className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <div className="flex items-center gap-3">
              <span style={{ color: 'var(--accent-primary)' }}>{sec.index}</span>
              <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
                {sec.title}
              </h2>
            </div>
            <span style={{ color: 'var(--text-muted)' }}>
              {String(sec.items.length).padStart(2, '0')} TOOLS
            </span>
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {sec.items.map((tool) => (
              <div
                key={tool.name}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="sm:col-span-4 flex items-center gap-4">
                  <img
                    src={tool.logoSrc}
                    alt={`${tool.name} logo`}
                    className={`w-6 h-6 object-contain shrink-0 ${tool.logoMono ? 'logo-mono' : ''}`}
                    draggable={false}
                  />
                  <div className="flex flex-col">
                    <h3 className="text-base font-medium text-[var(--text-primary)]">
                      {tool.name}
                    </h3>
                    <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                      {tool.role}
                    </span>
                  </div>
                </div>
                <p className="sm:col-span-8 text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                  {tool.usage}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* 03 Working Principles */}
      <section className="flex flex-col gap-2">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--accent-primary)' }}>03</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              我的工作原则
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>0{WORK_PRINCIPLES.length} PRINCIPLES</span>
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {WORK_PRINCIPLES.map((p, idx) => (
            <div
              key={p.name}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="sm:col-span-4 flex items-baseline gap-3">
                <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                  0{idx + 1}
                </span>
                <span className="text-sm font-medium text-[var(--text-primary)]">{p.name}</span>
              </div>
              <p className="sm:col-span-8 text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const StickerThumb: React.FC<{ src: string; name: string; badge: string; tint: string }> = ({
  src,
  name,
  badge,
  tint,
}) => {
  const [failed, setFailed] = useState(false);
  if (!failed) {
    return (
      <img
        src={src}
        alt={name}
        onError={() => setFailed(true)}
        className="w-16 h-16 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.3)]"
      />
    );
  }
  return (
    <div
      className="w-16 h-16 rounded-[16px] border flex items-center justify-center font-mono-meta text-xs"
      style={{
        background: `linear-gradient(145deg, ${tint}, var(--bg-elevated))`,
        borderColor: 'var(--border-strong)',
        color: 'var(--accent-primary)',
      }}
    >
      {badge}
    </div>
  );
};
