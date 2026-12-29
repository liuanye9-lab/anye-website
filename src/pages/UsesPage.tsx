import React, { useState } from 'react';
import { USES_SECTIONS, WORK_PRINCIPLES } from '../content/siteData';
import { IPHONE_LINEUP, PERSONAL_STICKERS } from '../content/personalItems';
import { WildernessPageHeader } from '../components/WildernessPageHeader';
import { SpotlightCard } from '../components/SpotlightCard';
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

export const UsesPage: React.FC<Props> = ({ theme }) => {
  const [lineupImgFailed, setLineupImgFailed] = useState(false);
  const [selectedObjectId, setSelectedObjectId] = useState<string>(PERSONAL_STICKERS[0].id);
  const [era, setEra] = useState<IphoneEra>('titanium');

  const activeObj = PERSONAL_STICKERS.find((p) => p.id === selectedObjectId) || PERSONAL_STICKERS[0];
  const activePolarity = OBJECT_POLARITY[activeObj.id] || { pole: '安 × 野', dim: '生活切面' };
  const activeEra = IPHONE_ERAS[era];

  return (
    <div className="flex flex-col pb-24">
      <WildernessPageHeader
        theme={theme}
        vantage="uses"
        index="04"
        enLabel="USES · 在用与陪伴物件"
        coordinate="行囊与器物 · FIELD KIT & TOOLS"
        title="工具、物件与工作秩序。"
        subtitle="留下来高频使用的，从来不是参数最花哨的那个，而是能无声融入日常、保护注意力、陪我把想法变成现实的工具与器物。"
      />

      <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 pt-10 sm:pt-12 flex flex-col gap-16">
        {/* 00 Personal Signature Objects & iPhone 6 -> 17 Lineup */}
        <section className="flex flex-col gap-6">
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
            <span style={{ color: 'var(--text-muted)' }}>点击任意物件展开故事</span>
          </div>

          {/* Interactive 6-Object Field Desk */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PERSONAL_STICKERS.map((item, idx) => {
              const active = item.id === activeObj.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedObjectId(item.id)}
                  aria-pressed={active}
                  className="anye-card anye-press anye-stagger group p-4 rounded-[20px] border text-center cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    ['--stagger' as string]: idx,
                  }}
                >
                  <span className="anye-press-inner flex flex-col items-center gap-3">
                    <span className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-1 group-hover:scale-105">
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
                  </span>
                </button>
              );
            })}
          </div>

          {/* Expanded Tactile Story Plate for Selected Object */}
          <SpotlightCard
            key={activeObj.id}
            className="anye-surface-plate animate-settle p-6 sm:p-8 rounded-[24px] border flex flex-col sm:flex-row items-start sm:items-center gap-6"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <img
              src={activeObj.imagePath}
              alt={activeObj.name}
              className="w-20 h-20 sm:w-24 sm:h-24 object-contain shrink-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.3)]"
            />
            <div className="flex flex-col gap-2 flex-1">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono-meta">
                <span
                  className="px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: 'var(--bg-accent-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {activePolarity.pole}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>{activePolarity.dim}</span>
                <span style={{ color: 'var(--text-muted)' }}>· {activeObj.en}</span>
              </div>
              <h3 className="font-display-zh text-2xl font-normal text-[var(--text-primary)]">
                {activeObj.name}
              </h3>
              <p className="text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {activeObj.story}
              </p>
            </div>
          </SpotlightCard>

          {/* iPhone 6 -> iPhone 17 Collectible Evolution Banner + Interactive Era Switcher */}
          <SpotlightCard
            className="anye-surface-plate p-6 sm:p-8 rounded-[24px] border flex flex-col gap-6"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                  {IPHONE_LINEUP.length} GENERATIONS · 2014–2025
                </div>
                <h3 className="font-display-zh text-2xl font-normal text-[var(--text-primary)]">
                  iPhone 6 → iPhone 17 · 历代手机贴纸墙
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  十余年一路亲手用过来的历代机身，完整见证移动工业设计与人机交互的每一次拐点。
                </p>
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
              <div className="rounded-[16px] overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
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
              className="anye-surface-low p-5 rounded-[16px] border flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-settle"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex flex-col gap-1 shrink-0">
                <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                  {activeEra.years}
                </span>
                <span className="text-sm font-medium text-[var(--text-primary)]">{activeEra.models}</span>
              </div>
              <p className="text-sm leading-[1.8] text-pretty-zh sm:max-w-xl" style={{ color: 'var(--text-secondary)' }}>
                {activeEra.note}
              </p>
            </div>
          </SpotlightCard>
        </section>

        {/* 01 AI & Creation, 02 Knowledge Management */}
        {USES_SECTIONS.map((sec) => (
          <section key={sec.index} className="flex flex-col gap-6">
            <div
              className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
              style={{ borderColor: 'var(--border-subtle)' }}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sec.items.map((tool, idx) => (
                <SpotlightCard
                  key={tool.name}
                  className="anye-card anye-stagger group h-full p-6 rounded-[20px] border flex flex-col justify-between gap-5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    ['--stagger' as string]: Math.min(idx, 5),
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-[12px] flex items-center justify-center border p-2 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      <img
                        src={tool.logoSrc}
                        alt={`${tool.name} logo`}
                        className={`w-6 h-6 object-contain ${tool.logoMono ? 'logo-mono' : ''}`}
                        draggable={false}
                      />
                    </div>
                    <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                      {tool.role}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-medium text-[var(--text-primary)]">
                      {tool.name}
                    </h3>
                    <p className="text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                      {tool.usage}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>
        ))}

        {/* 03 Working Principles */}
        <section className="flex flex-col gap-6">
          <div
            className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-3">
              <span style={{ color: 'var(--accent-primary)' }}>03</span>
              <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
                我的工作原则
              </h2>
            </div>
            <span style={{ color: 'var(--text-muted)' }}>0{WORK_PRINCIPLES.length} PRINCIPLES</span>
          </div>

          <div className="divide-y border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            {WORK_PRINCIPLES.map((p, idx) => (
              <div
                key={p.name}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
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
