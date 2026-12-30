import React, { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Cpu, Layers, Smartphone, X } from 'lucide-react';
import {
  ARTICLES,
  DOING_NOW,
  NOTES,
  PageId,
  VALUE_EXCHANGE,
  WORKS,
} from '../content/siteData';
import { PERSONAL_STICKERS, PersonalStickerItem } from '../content/personalItems';
import { AnyeSignature } from '../components/BrandMarks';
import { WorkMotif } from '../components/WorkMotif';
import { PersonalSticker } from '../components/PersonalSticker';
import { OrblingDivider, OrblingMini } from '../components/OrblingElements';
import { AnYeManifesto } from '../components/AnYeManifesto';
import { WildernessLivingCanvas } from '../components/WildernessLivingCanvas';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  theme: 'dark' | 'light';
  onNavigate: (page: PageId, detailId?: string) => void;
  onOpenCase: (workId: string) => void;
}

export const HomePage: React.FC<Props> = ({ theme, onNavigate, onOpenCase }) => {
  const [selectedSticker, setSelectedSticker] = useState<PersonalStickerItem | null>(null);

  const flagshipWork = WORKS[0]; // Personal OS
  const secondaryWorks = WORKS.slice(1, 4); // Xiao Ye, form.LAY28.top, Enterprise AI
  const featuredArticles = ARTICLES.slice(0, 3);
  const recentNotes = NOTES.slice(0, 4);

  const isDark = theme === 'dark';

  const leftStickers = PERSONAL_STICKERS.filter((s) => s.side === 'left');
  const rightStickers = PERSONAL_STICKERS.filter((s) => s.side === 'right');

  const scrollToStudio = () => {
    const el = document.getElementById('anye-manifesto');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const summonPet = () => {
    window.dispatchEvent(new CustomEvent('orbling:summon'));
  };

  return (
    <div className="flex flex-col gap-20 sm:gap-28 pb-24 sm:pb-16">
      {/* ========================================================================
          00 IMMERSIVE FULL-VIEWPORT LIVING HERO —「心有所安，志在旷野」
          Real-time WebGL2 living prairie: 2,200 instanced windblown grass blades,
          2.5D depth parallax, drifting highland mist, cursor grass wake &
          chromatic dusk (安) <-> dawn (野) light sweep.
          ======================================================================== */}
      <section className="relative w-full min-h-[calc(100vh-3.5rem)] flex flex-col justify-between overflow-hidden">
        {/* Real-time WebGL2 Living Prairie World Layer */}
        <WildernessLivingCanvas theme={theme} />

        {/* Subtle Bottom Edge Seam Dissolve (keeps foreground grass vibrant while ensuring bottom UI APCA >= 75) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(16,18,16,0) 0%, rgba(16,18,16,0.72) 64%, var(--bg-canvas) 100%)'
              : 'linear-gradient(180deg, rgba(246,244,239,0) 0%, rgba(246,244,239,0.74) 64%, var(--bg-canvas) 100%)',
          }}
        />

        {/* Integrated Hero Stage: Flanking 3+3 Floating Personal Objects + Center Editorial & Inline Project Pills */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-6 flex-1 flex flex-col justify-between gap-6">
          <div className="w-full flex items-start justify-between gap-4 lg:gap-8">
            {/* Left Floating 3D Personal Stickers (Piano, Sketchboard, Sneaker) */}
            <div
              className="hidden lg:flex flex-col justify-center gap-8 w-36 xl:w-44 shrink-0 pt-6"
              aria-label="左侧随身物件"
            >
              {leftStickers.map((item, idx) => (
                <div
                  key={item.id}
                  className={idx === 1 ? 'self-start' : 'self-end'}
                >
                  <PersonalSticker
                    item={item}
                    active={selectedSticker?.id === item.id}
                    onSelect={() =>
                      setSelectedSticker((prev) => (prev?.id === item.id ? null : item))
                    }
                  />
                </div>
              ))}
            </div>

            {/* Center Editorial Core (Signature + Motto + Bio with Inline Project Pills + Quick Index) */}
            <div className="flex-1 max-w-3xl flex flex-col items-center text-center gap-5 animate-settle pt-2 sm:pt-4">
              <AnyeSignature
                height={62}
                className={isDark ? 'text-[#F6F5F0]' : 'text-[#161816]'}
              />

              <div className="flex flex-col items-center gap-2">
                <h1
                  className="font-display-zh text-3xl sm:text-5xl font-normal tracking-wide leading-tight"
                  style={{ color: isDark ? '#F6F5F0' : '#161816' }}
                >
                  心有所安，志在旷野。
                </h1>
                <p
                  className="font-display-en italic text-lg sm:text-xl tracking-wide"
                  style={{ color: isDark ? '#DCE5D7' : '#354032' }}
                >
                  Live with agency. Create with freedom.
                </p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <p
                  className="max-w-3xl text-base sm:text-lg leading-[1.8]"
                  style={{ color: isDark ? '#E2E6DF' : '#262C25' }}
                >
                  你好，我是
                  <span
                    className="font-display-zh text-[1.12em] inline-block mx-1"
                    style={{ color: isDark ? '#CBE4BC' : '#2D4127' }}
                  >
                    安野 Anye
                  </span>
                  （Lay），也是
                  <span
                    className="font-display-zh text-[1.12em] inline-block ml-1"
                    style={{ color: isDark ? '#CBE4BC' : '#2D4127' }}
                  >
                    社区 Builder
                  </span>
                  。
                  <br className="hidden sm:inline" />
                  从
                  <span
                    className="font-display-zh text-[1.12em] inline-block mx-1"
                    style={{ color: isDark ? '#CBE4BC' : '#2D4127' }}
                  >
                    设计
                  </span>
                  出发，关注
                  <span
                    className="font-display-zh text-[1.12em] inline-block mx-1"
                    style={{ color: isDark ? '#CBE4BC' : '#2D4127' }}
                  >
                    AI、商业与组织
                  </span>
                  ，记录我做过的事、写下的思考与正在探索的方向：
                </p>

                {/* Inline Tactile Project Pills Woven Directly into the Hero */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm">
                  <button
                    type="button"
                    onClick={() => onOpenCase('personal-os')}
                    className="anye-card anye-press min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border backdrop-blur-md cursor-pointer"
                    style={{
                      backgroundColor: isDark ? 'rgba(24, 28, 24, 0.86)' : 'rgba(255, 255, 252, 0.88)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span className="anye-press-inner inline-flex items-center gap-2 whitespace-nowrap">
                      <Compass className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                      <span className="font-medium">Personal OS</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenCase('xiao-ye')}
                    className="anye-card anye-press min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border backdrop-blur-md cursor-pointer"
                    style={{
                      backgroundColor: isDark ? 'rgba(24, 28, 24, 0.86)' : 'rgba(255, 255, 252, 0.88)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span className="anye-press-inner inline-flex items-center gap-2 whitespace-nowrap">
                      <OrblingMini size={16} />
                      <span className="font-medium">小叶 · Xiao Ye</span>
                    </span>
                  </button>

                  <a
                    href="https://form.lay28.top"
                    target="_blank"
                    rel="noreferrer"
                    className="anye-card anye-press min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border backdrop-blur-md cursor-pointer inline-flex items-center"
                    style={{
                      backgroundColor: isDark ? 'rgba(24, 28, 24, 0.86)' : 'rgba(255, 255, 252, 0.88)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span className="anye-press-inner inline-flex items-center gap-2 whitespace-nowrap">
                      <Layers className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                      <span className="font-medium">form.LAY28.top</span>
                      <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenCase('ai-coding-skills')}
                    className="anye-card anye-press min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border backdrop-blur-md cursor-pointer"
                    style={{
                      backgroundColor: isDark ? 'rgba(24, 28, 24, 0.86)' : 'rgba(255, 255, 252, 0.88)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span className="anye-press-inner inline-flex items-center gap-2 whitespace-nowrap">
                      <Cpu className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                      <span className="font-medium">AI Coding × Skills</span>
                    </span>
                  </button>
                </div>

                {/* Compact Quick-Jump Stats Bar */}
                <div
                  className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-mono-meta"
                  style={{ color: isDark ? '#CBD3C8' : '#2C332B' }}
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('works')}
                    className="min-h-[44px] sm:min-h-[32px] px-3 py-1 rounded-full hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                  >
                    {WORKS.length} 项真实实践
                  </button>
                  <span className="hidden sm:inline" aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('articles')}
                    className="min-h-[44px] sm:min-h-[32px] px-3 py-1 rounded-full hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                  >
                    {ARTICLES.length} 篇原创思考
                  </button>
                  <span className="hidden sm:inline" aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('uses')}
                    className="min-h-[44px] sm:min-h-[32px] px-3 py-1 rounded-full inline-flex items-center gap-2 hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    <span>iPhone 6 → 17</span>
                  </button>
                  <span className="hidden sm:inline" aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={summonPet}
                    className="min-h-[44px] sm:min-h-[32px] px-3 py-1 rounded-full inline-flex items-center gap-2 hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                  >
                    <OrblingMini size={16} />
                    <span>光核小灵</span>
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet Inline 6-Object Floating Strip (shown below < lg) */}
              <div
                className="lg:hidden w-full max-w-md pt-2 pb-8 grid grid-cols-3 sm:grid-cols-6 gap-2 items-center justify-items-center"
                aria-label="日常陪伴物件"
              >
                {PERSONAL_STICKERS.map((item) => (
                  <PersonalSticker
                    key={item.id}
                    item={item}
                    compact
                    active={selectedSticker?.id === item.id}
                    onSelect={() =>
                      setSelectedSticker((prev) => (prev?.id === item.id ? null : item))
                    }
                  />
                ))}
              </div>

              {/* Floating Story Card when any Sticker is Clicked */}
              {selectedSticker && (
                <div
                  className="w-full max-w-lg p-4 rounded-2xl border backdrop-blur-md text-left flex items-center justify-between gap-4 animate-settle shadow-lg"
                  style={{
                    backgroundColor: isDark ? 'rgba(24, 28, 24, 0.92)' : 'rgba(255, 255, 252, 0.94)',
                    borderColor: 'var(--accent-primary)',
                  }}
                >
                  <img
                    src={selectedSticker.imagePath}
                    alt={selectedSticker.name}
                    className="w-12 h-12 object-contain shrink-0"
                  />
                  <div className="flex flex-col gap-1 flex-1">
                    <div className="flex items-center gap-2 text-xs font-mono-meta">
                      <span style={{ color: 'var(--accent-primary)' }}>{selectedSticker.badge}</span>
                      <span className="text-[var(--text-primary)] font-sans font-medium">
                        {selectedSticker.name} · {selectedSticker.en}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {selectedSticker.story}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSticker(null)}
                    className="min-w-[44px] min-h-[44px] sm:min-w-[32px] sm:min-h-[32px] rounded-lg inline-flex items-center justify-center cursor-pointer self-start"
                    style={{ color: 'var(--text-muted)' }}
                    aria-label="关闭物品说明"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Floating 3D Personal Stickers (Road Bike, DJI Mic, MacBook — clear of top-right pull-cord lamp) */}
            <div
              className="hidden lg:flex flex-col justify-center gap-8 w-36 xl:w-44 shrink-0 pt-10"
              aria-label="右侧随身物件"
            >
              {rightStickers.map((item, idx) => (
                <div
                  key={item.id}
                  className={idx === 1 ? 'self-end' : 'self-start'}
                >
                  <PersonalSticker
                    item={item}
                    active={selectedSticker?.id === item.id}
                    onSelect={() =>
                      setSelectedSticker((prev) => (prev?.id === item.id ? null : item))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Open Horizon Breathing Space (leaves the ridge, grassland & tiny running silhouettes unobstructed!) */}
          <div className="flex-1 min-h-[80px] sm:min-h-[120px]" aria-hidden="true" />
        </div>

        {/* Quiet Bottom Horizon Anchor Cue */}
        <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-8 pb-20 sm:pb-6 grid grid-cols-1 sm:grid-cols-3 items-center gap-2 text-xs font-mono-meta">
          <span
            className="hidden sm:inline justify-self-start"
            style={{ color: 'var(--text-muted)' }}
          >
            {isDark ? '暮夜 · 安' : '晨光 · 野'}
          </span>

          <button
            type="button"
            onClick={scrollToStudio}
            className="group justify-self-center min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full inline-flex items-center gap-2 cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
            style={{ color: 'var(--text-primary)' }}
          >
            <span>向下浏览</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>

          <span
            className="hidden sm:inline justify-self-end"
            style={{ color: 'var(--text-muted)' }}
          >
            划过草地 · 拉灯绳切换深浅
          </span>
        </div>
      </section>

      {/* 00 何为安野 · 双态世界观与以终为始路径 */}
      <AnYeManifesto onNavigate={onNavigate} />

      {/* 01 我正在做什么 — Asymmetric 7:5 Magazine Bento */}
      <section className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--text-muted)' }}>01</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              我正在做什么
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>NOW · BENTO</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <button
            type="button"
            onClick={() => onOpenCase('personal-os')}
            className="anye-card anye-press group md:col-span-7 p-6 sm:p-8 rounded-[24px] border text-left cursor-pointer flex flex-col justify-between gap-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <span className="anye-press-inner flex flex-col gap-4">
              <span className="flex items-center justify-between text-xs font-mono-meta">
                <span style={{ color: 'var(--text-muted)' }}>{DOING_NOW[0].index} · 核心主线</span>
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: 'var(--bg-accent-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                  {DOING_NOW[0].status}
                </span>
              </span>
              <span className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2">
                <span>{DOING_NOW[0].title}</span>
                <ArrowUpRight className="w-5 h-5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="text-sm sm:text-[15px] leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {DOING_NOW[0].summary}
              </span>
            </span>

            <span
              className="pt-4 border-t flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              <span>Human OS · Agent OS · Harness</span>
              <span style={{ color: 'var(--accent-primary)' }}>查看详情 →</span>
            </span>
          </button>

          <div className="md:col-span-5 flex flex-col gap-6">
            {DOING_NOW.slice(1).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.targetPage, item.detailId)}
                className="anye-card anye-press group flex-1 p-6 rounded-[24px] border text-left cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <span className="anye-press-inner flex flex-col gap-3">
                  <span className="flex items-center justify-between text-xs font-mono-meta">
                    <span style={{ color: 'var(--text-muted)' }}>{item.index}</span>
                    <span
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: 'var(--bg-accent-subtle)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {item.status}
                    </span>
                  </span>
                  <span className="font-display-zh text-xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2">
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 transition-opacity group-hover:opacity-100" />
                  </span>
                  <span className="text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                    {item.summary}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 02 精选作品 — Flagship Editorial Split + 3-Item Curated Gallery */}
      <section className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--text-muted)' }}>02</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              精选作品与实践
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>4 / {WORKS.length}</span>
        </div>

        <SpotlightCard
          className="anye-surface-plate rounded-[24px] p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={() => onOpenCase(flagshipWork.id)}
            className="lg:col-span-7 w-full text-left overflow-hidden rounded-[16px] cursor-pointer group"
            aria-label={`打开深度案例：${flagshipWork.title}`}
          >
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.02]">
              <WorkMotif motif={flagshipWork.visualMotif} title={flagshipWork.title} />
            </div>
          </button>

          <div className="lg:col-span-5 flex flex-col gap-4 px-2">
            <div className="flex items-center justify-between gap-2 text-xs font-mono-meta">
              <span style={{ color: 'var(--text-muted)' }}>{flagshipWork.index} · {flagshipWork.role}</span>
              <span
                className="px-3 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--bg-accent-subtle)',
                  color: 'var(--accent-primary)',
                }}
              >
                {flagshipWork.status}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenCase(flagshipWork.id)}
              className="min-h-[44px] sm:min-h-[36px] text-left cursor-pointer group inline-flex items-center"
            >
              <h3 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                {flagshipWork.title}
              </h3>
            </button>
            <p className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
              {flagshipWork.oneLiner}
            </p>
            {flagshipWork.highlight && (
              <p className="text-xs font-display-zh" style={{ color: 'var(--accent-primary)' }}>
                「{flagshipWork.highlight}」
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-2 text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
                {flagshipWork.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full border" style={{ borderColor: 'var(--border-subtle)' }}>
                    {t}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenCase(flagshipWork.id)}
                className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-3 py-1 rounded-full inline-flex items-center gap-2 text-xs font-medium cursor-pointer"
                style={{ color: 'var(--accent-primary)' }}
              >
                <span>查看项目详情</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </SpotlightCard>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryWorks.map((work) => (
            <SpotlightCard
              key={work.id}
              className="anye-card group rounded-[24px] p-4 border flex flex-col justify-between gap-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => onOpenCase(work.id)}
                  className="w-full text-left overflow-hidden rounded-[16px] cursor-pointer"
                  aria-label={`打开深度案例：${work.title}`}
                >
                  <div className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.025]">
                    <WorkMotif motif={work.visualMotif} title={work.title} />
                  </div>
                </button>
                <div className="flex flex-col gap-2 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenCase(work.id)}
                      className="min-h-[44px] sm:min-h-[32px] text-left font-display-zh text-lg font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      {work.id === 'xiao-ye' && <OrblingMini size={16} />}
                      <span>{work.title}</span>
                    </button>
                    {work.url ? (
                      <a
                        href={work.url}
                        target="_blank"
                        rel="noreferrer"
                        className="min-w-[44px] min-h-[44px] sm:min-h-[32px] font-mono-meta text-xs shrink-0 inline-flex items-center justify-center gap-1 px-3 py-1 rounded-full transition-opacity hover:opacity-85 whitespace-nowrap"
                        style={{
                          backgroundColor: 'var(--bg-accent-subtle)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        <span>访问</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono-meta text-xs shrink-0" style={{ color: 'var(--accent-primary)' }}>
                        {work.index}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-[1.75] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                    {work.oneLiner}
                  </p>
                </div>
              </div>

              <div className="pt-3 px-1 border-t flex items-center justify-between text-xs font-mono-meta" style={{ borderColor: 'var(--border-subtle)' }}>
                <span style={{ color: 'var(--text-muted)' }}>{work.role}</span>
                <button
                  type="button"
                  onClick={() => onOpenCase(work.id)}
                  className="anye-state-layer min-h-[44px] sm:min-h-[32px] min-w-[44px] px-3 py-1 rounded-full inline-flex items-center justify-center gap-1 cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>详情</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div>
          <button
            type="button"
            onClick={() => onNavigate('works')}
            className="group min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-2 text-sm cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span>查看全部作品与实验</span>
            <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
              ({WORKS.length})
            </span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* 03 最近的思考 & 碎碎念 */}
      <section className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--text-muted)' }}>03</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              最近的思考与碎碎念
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>WRITING &amp; NOTES</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 flex flex-col gap-8">
            {featuredArticles.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => onNavigate('articles', art.id)}
                className="group text-left cursor-pointer flex flex-col gap-2"
              >
                <span className="flex flex-wrap items-center gap-3 text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
                  <span>{art.index}</span>
                  <span>·</span>
                  <span style={{ color: 'var(--accent-primary)' }}>{art.category}</span>
                  <span>·</span>
                  <span>{art.date}</span>
                  <span>·</span>
                  <span>{art.readTime}</span>
                </span>
                <span className="font-display-zh text-xl sm:text-2xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {art.title}
                </span>
                <span className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                  {art.excerpt}
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="group self-start min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-2 text-sm cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>阅读全部文章</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              <span>RECENT NOTES · 还在生长的想法</span>
              <OrblingMini size={16} />
            </div>
            <div className="flex flex-col gap-4">
              {recentNotes.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => onNavigate('notes')}
                  className="anye-card text-left p-4 rounded-2xl cursor-pointer border flex flex-col gap-2"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <span className="flex items-center justify-between text-xs font-mono-meta">
                    <span style={{ color: 'var(--text-muted)' }}>{note.date}</span>
                    <span style={{ color: 'var(--accent-primary)' }}>{note.topic}</span>
                  </span>
                  <span className="text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                    {note.content}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="group self-start min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-2 text-sm cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>查看全部碎碎念</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* 04 愿景与价值交换 — Editorial 5:7 Asymmetric Split */}
      <section className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div
          id="value-exchange"
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--text-muted)' }}>04</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              我的愿景与价值交换
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>VISION &amp; EXCHANGE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h3 className="font-display-zh text-2xl sm:text-3xl leading-snug font-medium text-[var(--text-primary)]">
              {VALUE_EXCHANGE.visionHeadline}
            </h3>
            <div className="flex flex-col gap-3 text-sm sm:text-[15px] leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
              {VALUE_EXCHANGE.visionBody.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {VALUE_EXCHANGE.note}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="anye-press group self-start min-h-[44px] sm:min-h-[40px] cursor-pointer"
            >
              <span
                className="anye-press-inner inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                }}
              >
                <span>了解我与交流方式</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </button>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="anye-surface-plate p-6 sm:p-8 rounded-[24px] flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display-zh text-lg font-medium text-[var(--text-primary)]">我可以提供</h4>
                <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                  OFFER
                </span>
              </div>
              <ul className="flex flex-col gap-3 text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                {VALUE_EXCHANGE.offer.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="anye-surface-plate p-6 sm:p-8 rounded-[24px] flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display-zh text-lg font-medium text-[var(--text-primary)]">我愿意寻找与购买</h4>
                <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                  SEEK
                </span>
              </div>
              <ul className="flex flex-col gap-3 text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                {VALUE_EXCHANGE.seek.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                      style={{ backgroundColor: 'var(--text-muted)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Epigraph — Pure, Poised, Zero Gimmicks */}
      <section className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <OrblingDivider label="ANYE SPACE" />
        <div className="text-center flex flex-col items-center gap-3">
          <p className="font-display-zh text-2xl sm:text-3xl text-[var(--text-primary)] tracking-wide">
            心有所安，志在旷野。
          </p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            这里记录我的探索，而不是一个已经完成的答案。
          </p>
        </div>
      </section>
    </div>
  );
};
