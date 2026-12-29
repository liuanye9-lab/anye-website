import React, { useState } from 'react';
import { USES_SECTIONS, WORK_PRINCIPLES } from '../content/siteData';
import { IPHONE_LINEUP, PERSONAL_STICKERS } from '../content/personalItems';

export const UsesPage: React.FC = () => {
  const [lineupImgFailed, setLineupImgFailed] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-20 flex flex-col gap-16">
      <header className="flex flex-col gap-4 max-w-2xl">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          04 USES · 在用与陪伴物件
        </div>
        <h1 className="font-display-zh text-3xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
          工具、物件与工作秩序。
        </h1>
        <p className="text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          留下来高频使用的，从来不是参数最花哨的那个，而是能无声融入日常、保护注意力、陪我把想法变成现实的工具与器物。
        </p>
      </header>

      {/* 00 Personal Signature Objects & iPhone 6 -> 17 Lineup */}
      <section className="flex flex-col gap-6">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--accent-primary)' }}>00</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              关键物件与数码历程
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>07 ITEMS</span>
        </div>

        {/* 6 Personal Items Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {PERSONAL_STICKERS.map((item) => (
            <div
              key={item.id}
              className="anye-card group h-full p-5 rounded-[20px] border flex flex-col items-center text-center gap-3.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-1 group-hover:scale-105">
                <StickerThumb src={item.imagePath} name={item.name} badge={item.badge} tint={item.accentTint} />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="text-sm font-medium text-[var(--text-primary)]">{item.name}</div>
                <p className="text-xs leading-relaxed text-pretty-zh" style={{ color: 'var(--text-muted)' }}>
                  {item.story}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* iPhone 6 -> iPhone 17 Collectible Evolution Banner */}
        <div
          className="anye-surface-plate p-5 sm:p-6 rounded-[24px] border flex flex-col gap-5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-medium text-[var(--text-primary)]">
                iPhone 6 → iPhone 17 · 历代手机贴纸墙
              </h3>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                从 iPhone 6 一路用到 iPhone 17，完整见证每一代移动工业设计与人机交互演进。
              </p>
            </div>
            <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
              {IPHONE_LINEUP.length} GENERATIONS · 2014–2025
            </span>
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
        </div>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sec.items.map((tool) => (
              <div
                key={tool.name}
                className="anye-card group h-full p-6 rounded-[20px] border flex flex-col justify-between gap-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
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

                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-medium text-[var(--text-primary)]">
                    {tool.name}
                  </h3>
                  <p className="text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                    {tool.usage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* 03 Working Methods */}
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
        className="w-20 h-20 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.3)]"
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
