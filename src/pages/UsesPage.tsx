import React, { useState } from 'react';
import { USES_SECTIONS, WORK_PRINCIPLES } from '../content/siteData';
import { IPHONE_LINEUP, PERSONAL_STICKERS } from '../content/personalItems';
import { ScrollReveal } from '../components/OrblingElements';

export const UsesPage: React.FC = () => {
  const [lineupImgFailed, setLineupImgFailed] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16 animate-settle">
      <header className="space-y-4 max-w-2xl">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          04 USES · 在用与陪伴物件
        </div>
        <h1 className="font-display-zh text-3xl sm:text-4xl font-medium tracking-tight">
          我目前的工具、物件与工作方式。
        </h1>
        <p className="text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
          这是一个会持续更新的清单。真正留下来的工具与物品，不是功能最多的，而是那些能够融入日常、减少重复操作、陪伴我创造与生活的真实物件。
        </p>
      </header>

      {/* 00 Personal Signature Objects & iPhone 6 -> 17 Lineup */}
      <section className="space-y-6">
        <div className="flex items-center justify-between text-xs font-mono-meta">
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--text-muted)' }}>00</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              关键物件与数码历程
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>07</span>
        </div>

        {/* 6 Personal Items Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {PERSONAL_STICKERS.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={(idx % 3) * 60}>
              <div
                className="anye-card group h-full p-5 rounded-2xl border flex flex-col items-center text-center gap-3"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105">
                  <StickerThumb src={item.imagePath} name={item.name} badge={item.badge} tint={item.accentTint} />
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-medium text-[var(--text-primary)]">{item.name}</div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {item.story}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* iPhone 6 -> iPhone 17 Collectible Evolution Banner (Clean photo wall, no redundant CSS strip) */}
        <ScrollReveal delayMs={80}>
          <div
            className="anye-card p-6 rounded-2xl border space-y-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-base font-medium text-[var(--text-primary)]">
                  iPhone 6 → iPhone 17 · 历代手机贴纸墙
                </h3>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  从 iPhone 6 一路用到 iPhone 17，完整见证每一代移动工业设计与交互演进。
                </p>
              </div>
              <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                {IPHONE_LINEUP.length} GENERATIONS · 2014–2025
              </span>
            </div>

            {!lineupImgFailed && (
              <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
                <img
                  src="/images/stickers/iphone-6-to-17-lineup.png"
                  alt="iPhone 6 到 iPhone 17 历代手机贴纸合集"
                  onError={() => setLineupImgFailed(true)}
                  className="w-full h-auto block"
                />
              </div>
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* 01 AI & Creation, 02 Knowledge Management */}
      {USES_SECTIONS.map((sec) => (
        <section key={sec.index} className="space-y-6">
          <div className="flex items-center justify-between text-xs font-mono-meta">
            <div className="flex items-center gap-3">
              <span style={{ color: 'var(--text-muted)' }}>{sec.index}</span>
              <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
                {sec.title}
              </h2>
            </div>
            <span style={{ color: 'var(--text-muted)' }}>
              {String(sec.items.length).padStart(2, '0')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {sec.items.map((tool, idx) => (
              <ScrollReveal key={tool.name} delayMs={(idx % 2) * 70}>
                <div
                  className="anye-card group h-full p-6 rounded-2xl border flex flex-col justify-between gap-5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border p-2 transition-transform duration-300 group-hover:scale-105"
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
                    <span className="font-mono-meta text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {tool.role}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base font-medium text-[var(--text-primary)]">
                      {tool.name}
                    </h3>
                    <p className="text-sm leading-[1.75]" style={{ color: 'var(--text-secondary)' }}>
                      {tool.usage}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      ))}

      {/* 03 Working Methods */}
      <section className="space-y-6">
        <div className="flex items-center justify-between text-xs font-mono-meta">
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--text-muted)' }}>03</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              我的工作方式
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>0{WORK_PRINCIPLES.length}</span>
        </div>

        <div className="divide-y border-t border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          {WORK_PRINCIPLES.map((p, idx) => (
            <div
              key={p.name}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="sm:col-span-4 flex items-baseline gap-3">
                <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                  0{idx + 1}
                </span>
                <span className="text-sm font-medium text-[var(--text-primary)]">{p.name}</span>
              </div>
              <p className="sm:col-span-8 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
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
      className="w-16 h-16 rounded-2xl border flex items-center justify-center font-mono-meta text-[10px]"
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
