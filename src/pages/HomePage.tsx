import React, { useEffect, useRef, useState } from 'react';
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

interface Props {
  theme: 'dark' | 'light';
  onNavigate: (page: PageId, detailId?: string) => void;
}

export const HomePage: React.FC<Props> = ({ theme, onNavigate }) => {
  const [selectedSticker, setSelectedSticker] = useState<PersonalStickerItem | null>(null);

  // Zero-Idle cinematic scroll depth parallax on the full-bleed wilderness photograph
  const heroBgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let currentP = 0;
    let targetP = 0;
    let rafId: number | null = null;

    const apply = (p: number) => {
      if (!heroBgRef.current) return;
      const translateY = p * 56;
      const scale = 1.02 + p * 0.08;
      heroBgRef.current.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
    };

    const tick = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.0008 || document.hidden) {
        currentP = targetP;
        apply(currentP);
        rafId = null;
        return;
      }
      currentP += diff * 0.12;
      apply(currentP);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      targetP = Math.min(1, Math.max(0, window.scrollY / vh));
      if (rafId === null && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onVis = () => {
      if (document.hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const initP = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight || 900)));
    currentP = initP;
    targetP = initP;
    apply(initP);

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const flagshipWork = WORKS[0]; // Personal OS
  const secondaryWorks = WORKS.slice(1, 4); // Xiao Ye, form.LAY28.top, Enterprise AI
  const featuredArticles = ARTICLES.slice(0, 3);
  const recentNotes = NOTES.slice(0, 4);

  const isDark = theme === 'dark';

  const scrollToStudio = () => {
    const el = document.getElementById('anye-studio-entry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const summonPet = () => {
    window.dispatchEvent(new CustomEvent('orbling:summon'));
  };

  return (
    <div className="flex flex-col gap-20 sm:gap-28 pb-24 sm:pb-16">
      {/* ========================================================================
          00 IMMERSIVE FULL-VIEWPORT HERO —「心有所安，志在旷野」
          Full-bleed dusk (安) <-> dawn (野) highland grassland cinema canvas.
          Typography sits in the calm upper sky; ridge & distant runners stay 100% open.
          ======================================================================== */}
      <section className="relative w-full min-h-[calc(100vh-3.5rem)] flex flex-col justify-between overflow-hidden">
        {/* Parallax Photographic World Layer (crossfades smoothly when lamp cord is pulled) */}
        <div
          ref={heroBgRef}
          aria-hidden="true"
          className="absolute inset-0 will-change-transform pointer-events-none select-none"
        >
          <img
            src="/images/wilderness-twilight.jpg"
            alt=""
            draggable={false}
            className={`absolute inset-0 w-full h-full object-cover object-[66%_58%] sm:object-[50%_58%] transition-opacity duration-700 ease-out ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <img
            src="/images/wilderness-morning.jpg"
            alt=""
            draggable={false}
            className={`absolute inset-0 w-full h-full object-cover object-[66%_58%] sm:object-[50%_58%] transition-opacity duration-700 ease-out ${
              isDark ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </div>

        {/* Restrained Optical Legibility Scrim — ensures APCA >= 75 in upper sky & seamless bottom dissolve */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(16,18,16,0.52) 0%, rgba(16,18,16,0.22) 44%, rgba(16,18,16,0.06) 68%, rgba(16,18,16,0.88) 92%, var(--bg-canvas) 100%)'
              : 'linear-gradient(180deg, rgba(246,244,239,0.58) 0%, rgba(246,244,239,0.28) 44%, rgba(246,244,239,0.04) 68%, rgba(246,244,239,0.86) 92%, var(--bg-canvas) 100%)',
          }}
        />

        {/* Upper Sky Poised Centerpiece — The Anchor (安) overlooking the open Wilderness (野) */}
        <div className="relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-8 flex flex-col items-center text-center gap-5 animate-settle">
          <AnyeSignature
            height={68}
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

          <p
            className="max-w-xl text-base sm:text-lg leading-[1.8]"
            style={{ color: isDark ? '#E2E6DF' : '#262C25' }}
          >
            你好，我是{' '}
            <span
              className="font-display-zh text-[1.12em] inline-block"
              style={{ color: isDark ? '#CBE4BC' : '#2D4127' }}
            >
              安野 Anye
            </span>
            （Lay）。从{' '}
            <span
              className="font-display-zh text-[1.12em] inline-block"
              style={{ color: isDark ? '#CBE4BC' : '#2D4127' }}
            >
              设计
            </span>{' '}
            出发，
            <br className="hidden sm:inline" />
            走向{' '}
            <span
              className="font-display-zh text-[1.12em] inline-block"
              style={{ color: isDark ? '#CBE4BC' : '#2D4127' }}
            >
              AI、商业与组织
            </span>
            ，把思考变成真实可验证的产品。
          </p>
        </div>

        {/* Open Horizon Breathing Space (leaves the ridge, grassland & tiny running silhouettes unobstructed!) */}
        <div className="relative z-10 flex-1 min-h-[180px] sm:min-h-[240px]" aria-hidden="true" />

        {/* Quiet Bottom Horizon Anchor Cue */}
        <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-8 pb-20 sm:pb-6 grid grid-cols-1 sm:grid-cols-3 items-center gap-2 text-xs font-mono-meta">
          <span
            className="hidden sm:inline justify-self-start"
            style={{ color: 'var(--text-muted)' }}
          >
            {isDark ? '暮夜守望 · ANCHOR' : '晨光草原 · WILDERNESS'}
          </span>

          <button
            type="button"
            onClick={scrollToStudio}
            className="group justify-self-center min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full inline-flex items-center gap-2 cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
            style={{ color: 'var(--text-primary)' }}
          >
            <span>步入安野空间</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>

          <span
            className="hidden sm:inline justify-self-end"
            style={{ color: 'var(--text-muted)' }}
          >
            拉右上角灯绳 · 切换暮夜与晨光
          </span>
        </div>
      </section>

      {/* ========================================================================
          STUDIO ENTRY — Quick Actions & Tactile 3D Personal Objects Shelf
          Cleanly separated below the immersive horizon so neither crowds the other.
          ======================================================================== */}
      <section id="anye-studio-entry" className="scroll-mt-24 max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-10">
        {/* Clean 4-Item Quick Entry Bar + Compact Index */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            <button
              type="button"
              onClick={() => onNavigate('works', 'personal-os')}
              className="anye-card anye-press min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <span className="anye-press-inner inline-flex items-center gap-2">
                <Compass className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                <span className="font-medium">Personal OS</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('works', 'xiao-ye')}
              className="anye-card anye-press min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <span className="anye-press-inner inline-flex items-center gap-2">
                <OrblingMini size={16} />
                <span className="font-medium">小叶 · Xiao Ye</span>
              </span>
            </button>

            <a
              href="https://form.lay28.top"
              target="_blank"
              rel="noreferrer"
              className="anye-card anye-press min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border cursor-pointer inline-flex items-center"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <span className="anye-press-inner inline-flex items-center gap-2">
                <Layers className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                <span className="font-medium">form.LAY28.top</span>
                <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
              </span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('works', 'ai-coding-skills')}
              className="anye-card anye-press min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <span className="anye-press-inner inline-flex items-center gap-2">
                <Cpu className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                <span className="font-medium">AI Coding × Skills</span>
              </span>
            </button>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-mono-meta"
            style={{ color: 'var(--text-muted)' }}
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

        {/* 6 Tactile Personal 3D Objects Shelf */}
        <div className="anye-surface-plate rounded-[24px] p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
            <span className="text-[var(--text-primary)]">随身物件 · 构成日常的六个切面</span>
            <span style={{ color: 'var(--text-muted)' }}>轻点任意物件查看背后故事</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-4 items-center justify-items-center">
            {PERSONAL_STICKERS.map((item) => (
              <PersonalSticker
                key={item.id}
                item={item}
                active={selectedSticker?.id === item.id}
                onSelect={() =>
                  setSelectedSticker((prev) => (prev?.id === item.id ? null : item))
                }
              />
            ))}
          </div>

          {selectedSticker && (
            <div
              className="p-4 rounded-2xl border text-left flex items-center justify-between gap-4 animate-settle"
              style={{
                backgroundColor: 'var(--bg-elevated)',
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
            onClick={() => onNavigate(DOING_NOW[0].targetPage, 'personal-os')}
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
              <span className="font-display-zh text-2xl sm:text-3xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2">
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
              <span style={{ color: 'var(--accent-primary)' }}>查看原型记录 →</span>
            </span>
          </button>

          <div className="md:col-span-5 flex flex-col gap-6">
            {DOING_NOW.slice(1).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.targetPage)}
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
                  <span className="font-display-zh text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2">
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

        <article className="anye-surface-plate rounded-[24px] p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            type="button"
            onClick={() => onNavigate('works', flagshipWork.id)}
            className="lg:col-span-7 w-full text-left overflow-hidden rounded-[16px] cursor-pointer group"
            aria-label={`查看作品详情：${flagshipWork.title}`}
          >
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
              <WorkMotif motif={flagshipWork.visualMotif} title={flagshipWork.title} />
            </div>
          </button>

          <div className="lg:col-span-5 flex flex-col gap-4 px-2">
            <div className="flex items-center justify-between gap-2 text-xs font-mono-meta">
              <span style={{ color: 'var(--text-muted)' }}>{flagshipWork.index} · FEATURED</span>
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
              onClick={() => onNavigate('works', flagshipWork.id)}
              className="min-h-[44px] sm:min-h-[36px] text-left cursor-pointer group inline-flex items-center"
            >
              <h3 className="font-display-zh text-2xl sm:text-3xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                {flagshipWork.title}
              </h3>
            </button>
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {flagshipWork.subtitle}
            </p>
            <p className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
              {flagshipWork.paragraphs[1]}
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              {flagshipWork.tags.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full border" style={{ borderColor: 'var(--border-subtle)' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryWorks.map((work) => (
            <article key={work.id} className="group flex flex-col gap-4">
              <button
                type="button"
                onClick={() => onNavigate('works', work.id)}
                className="w-full text-left overflow-hidden rounded-[20px] cursor-pointer"
                aria-label={`查看作品详情：${work.title}`}
              >
                <div className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
                  <WorkMotif motif={work.visualMotif} title={work.title} />
                </div>
              </button>
              <div className="flex flex-col gap-2 px-1">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('works', work.id)}
                    className="min-h-[44px] sm:min-h-[32px] text-left font-display-zh text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    {work.id === 'xiao-ye' && <OrblingMini size={16} />}
                    <span>{work.title}</span>
                  </button>
                  {work.url ? (
                    <a
                      href={work.url}
                      target="_blank"
                      rel="noreferrer"
                      className="min-w-[44px] min-h-[44px] sm:min-h-[32px] font-mono-meta text-xs shrink-0 inline-flex items-center justify-center gap-1 px-3 py-1 rounded-full transition-opacity hover:opacity-85"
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
                <p className="text-sm leading-relaxed text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                  {work.subtitle} — {work.paragraphs[0]}
                </p>
              </div>
            </article>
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
