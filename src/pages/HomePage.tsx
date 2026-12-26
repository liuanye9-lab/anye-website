import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, Cpu, Layers, Smartphone, Wind, X } from 'lucide-react';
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
import { OrblingDivider, OrblingMini, ScrollReveal } from '../components/OrblingElements';
import { AnYeManifesto } from '../components/AnYeManifesto';

interface Props {
  onNavigate: (page: PageId, detailId?: string) => void;
  onTriggerWind: () => void;
}

const FLOAT_CLASSES = ['animate-float-slow', 'animate-float-delayed-1', 'animate-float-delayed-2'];

export const HomePage: React.FC<Props> = ({ onNavigate, onTriggerWind }) => {
  const [selectedSticker, setSelectedSticker] = useState<PersonalStickerItem | null>(null);
  const [windSway, setWindSway] = useState(false);

  useEffect(() => {
    const onGust = () => {
      setWindSway(true);
      window.setTimeout(() => setWindSway(false), 1800);
    };
    window.addEventListener('anye:wind-gust', onGust);
    return () => window.removeEventListener('anye:wind-gust', onGust);
  }, []);

  const featuredWorks = WORKS.slice(0, 4);
  const featuredArticles = ARTICLES.slice(0, 3);
  const recentNotes = NOTES.slice(0, 4);

  const leftStickers = PERSONAL_STICKERS.filter((s) => s.side === 'left');
  const rightStickers = PERSONAL_STICKERS.filter((s) => s.side === 'right');

  const summonPet = () => {
    window.dispatchEvent(new CustomEvent('orbling:summon'));
  };

  return (
    <div className="space-y-24 sm:space-y-32 pb-16">
      {/* 00 HERO — Pure, Uncluttered Canvas + Centered Editorial Identity + Levitating 3D Personal Stickers */}
      <section className="relative min-h-[calc(100vh-3.5rem)] flex flex-col justify-between">
        <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-10 flex-1 flex flex-col justify-center">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            {/* Left Peripheral 3D Stickers (Desktop) */}
            <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-between gap-11 py-2">
              {leftStickers.map((item, idx) => (
                <div
                  key={item.id}
                  className={`${idx === 1 ? '-translate-x-5' : idx === 2 ? 'translate-x-3' : 'translate-x-1'} ${
                    windSway ? 'animate-sticker-sway' : ''
                  }`}
                >
                  <PersonalSticker
                    item={item}
                    active={selectedSticker?.id === item.id}
                    floatDelayClass={FLOAT_CLASSES[idx % 3]}
                    onSelect={() =>
                      setSelectedSticker((prev) => (prev?.id === item.id ? null : item))
                    }
                  />
                </div>
              ))}
            </div>

            {/* Center Editorial Narrative */}
            <div className="lg:col-span-8 flex flex-col items-center text-center space-y-7 animate-settle">
              {/* Brand Signature & Cultural Motto */}
              <div className="flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={summonPet}
                  className="group inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono-meta border cursor-pointer transition-all duration-200 hover:border-[var(--accent-primary)] hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <OrblingMini size={16} />
                  <span>自主地生活，自由地创造</span>
                </button>

                <AnyeSignature height={66} className="text-[var(--text-primary)] mt-1" />

                <p
                  className="font-display-en italic text-lg sm:text-xl tracking-wide"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Live with agency. Create with freedom.
                </p>
              </div>

              {/* Two-Tone Editorial Bio with Inline Tactile Pills & Orbling Cursor */}
              <div
                className="max-w-2xl text-xl sm:text-[26px] leading-[1.82] sm:leading-[1.92] font-normal tracking-tight"
                style={{ color: 'var(--text-muted)' }}
              >
                <p>
                  你好，我是
                  <strong className="font-medium text-[var(--text-primary)]">安野 Anye</strong>
                  ，也是 Lay。
                </p>
                <p className="mt-0.5">
                  从
                  <strong className="font-medium text-[var(--text-primary)]">设计</strong>
                  出发，走向{' '}
                  <strong className="font-medium text-[var(--text-primary)]">
                    AI、商业与组织
                  </strong>
                  ，把脑海里的想法做成真正有用的东西：
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 text-sm sm:text-[16px]">
                  <button
                    type="button"
                    onClick={() => onNavigate('works', 'personal-os')}
                    className="anye-card inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Compass className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    <span className="font-medium">Personal OS</span>
                  </button>
                  <span>、</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('works', 'xiao-ye')}
                    className="anye-card inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <OrblingMini size={16} pulse={false} />
                    <span className="font-medium">小叶 · Xiao Ye</span>
                  </button>
                  <span>、</span>
                  <a
                    href="https://form.lay28.top"
                    target="_blank"
                    rel="noreferrer"
                    className="anye-card inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Layers className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    <span className="font-medium">form.LAY28.top</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75" style={{ color: 'var(--accent-primary)' }} />
                  </a>
                  <span>与</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('works', 'ai-coding-skills')}
                    className="anye-card inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Cpu className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    <span className="font-medium">AI Coding × Skills</span>
                  </button>
                  <span>。</span>
                </div>

                <p className="mt-3 text-base sm:text-lg leading-[1.85]">
                  探索 AI 时代的
                  <span className="text-[var(--text-primary)]">人与智能体协作</span>、
                  <span className="text-[var(--text-primary)]">企业如何创造价值</span>，
                  以及个人如何获得更多
                  <span className="text-[var(--text-primary)]">创造与选择的自由</span>
                  <button
                    type="button"
                    onClick={summonPet}
                    title="唤出光核小灵 Orbling"
                    aria-label="唤出光核小灵 Orbling"
                    className="inline-flex align-middle ml-2 cursor-pointer transition-transform duration-200 hover:scale-125"
                  >
                    <OrblingMini size={20} />
                  </button>
                </p>
              </div>

              {/* Selected Sticker Story Card */}
              {selectedSticker && (
                <div
                  className="max-w-md w-full px-4 py-3.5 rounded-2xl border text-left flex items-center justify-between gap-3.5 animate-settle backdrop-blur-md shadow-lg"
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
                  <div className="space-y-1 flex-1">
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
                    className="p-1 rounded-md cursor-pointer self-start"
                    style={{ color: 'var(--text-muted)' }}
                    aria-label="关闭物品说明"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Compact Meta Strip */}
              <div
                className="pt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-mono-meta"
                style={{ color: 'var(--text-muted)' }}
              >
                <button
                  type="button"
                  onClick={() => onNavigate('works')}
                  className="hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                >
                  {WORKS.length} 项真实实践
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('articles')}
                  className="hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                >
                  4 篇原创思考
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('uses')}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                  <span>iPhone 6 → 17 历代见证</span>
                </button>
              </div>

              {/* Mobile Personal Item Sticker Ribbon */}
              <div className="lg:hidden w-full overflow-x-auto pt-2 pb-1">
                <div className="inline-flex items-center gap-4 px-2">
                  {PERSONAL_STICKERS.map((item, idx) => (
                    <PersonalSticker
                      key={item.id}
                      item={item}
                      active={selectedSticker?.id === item.id}
                      floatDelayClass={FLOAT_CLASSES[idx % 3]}
                      onSelect={() =>
                        setSelectedSticker((prev) => (prev?.id === item.id ? null : item))
                      }
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Peripheral 3D Stickers (Desktop) */}
            <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-between gap-11 py-2">
              {rightStickers.map((item, idx) => (
                <div
                  key={item.id}
                  className={`${idx === 1 ? 'translate-x-5' : idx === 2 ? '-translate-x-3' : '-translate-x-1'} ${
                    windSway ? 'animate-sticker-sway' : ''
                  }`}
                >
                  <PersonalSticker
                    item={item}
                    active={selectedSticker?.id === item.id}
                    floatDelayClass={FLOAT_CLASSES[(idx + 1) % 3]}
                    onSelect={() =>
                      setSelectedSticker((prev) => (prev?.id === item.id ? null : item))
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Fold Cue */}
        <div className="max-w-5xl w-full mx-auto px-5 sm:px-8 pb-5">
          <div
            className="pt-4 border-t flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
          >
            <div className="flex items-center gap-3">
              <span>00</span>
              <span className="font-sans text-[var(--text-secondary)]">何为安野 · 旷野世界观</span>
            </div>
            <span>点两侧贴纸看故事 · 按 W 吹一阵旷野的风</span>
          </div>
        </div>
      </section>

      {/* 00 何为安野 · 精神内核、旷野地平线与以终为始路径 */}
      <AnYeManifesto onNavigate={onNavigate} onTriggerWind={onTriggerWind} />

      {/* 01 我正在做什么 */}
      <ScrollReveal className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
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
          <span style={{ color: 'var(--text-muted)' }}>NOW</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {DOING_NOW.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 70}>
              <button
                type="button"
                onClick={() => onNavigate(item.targetPage)}
                className="anye-card group w-full h-full p-6 rounded-2xl border text-left space-y-3 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between text-xs font-mono-meta">
                  <span style={{ color: 'var(--text-muted)' }}>{item.index}</span>
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: 'var(--bg-accent-subtle)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <span
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                    {item.status}
                  </span>
                </div>
                <h3 className="font-display-zh text-lg sm:text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors flex items-center gap-1.5">
                  <span>{item.title}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                </h3>
                <p className="text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                  {item.summary}
                </p>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </ScrollReveal>

      {/* 02 精选作品 */}
      <ScrollReveal className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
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
          <span style={{ color: 'var(--text-muted)' }}>
            {featuredWorks.length} / {WORKS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-11">
          {featuredWorks.map((work, idx) => (
            <ScrollReveal key={work.id} delayMs={idx * 70}>
              <article
                onClick={() => onNavigate('works', work.id)}
                className="group cursor-pointer space-y-3.5"
              >
                <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
                  <WorkMotif motif={work.visualMotif} title={work.title} />
                </div>
                <div className="space-y-1.5 px-0.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2">
                      {work.id === 'xiao-ye' && <OrblingMini size={16} pulse={false} />}
                      <span>{work.title}</span>
                    </h3>
                    {work.url ? (
                      <a
                        href={work.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono-meta text-[11px] shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full transition-opacity hover:opacity-85"
                        style={{
                          backgroundColor: 'var(--bg-accent-subtle)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        <span>访问站点</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ) : (
                      <span
                        className="font-mono-meta text-[11px] shrink-0"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {work.status}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {work.subtitle} — {work.paragraphs[0]}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => onNavigate('works')}
            className="group inline-flex items-center gap-2 text-sm cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span>查看全部作品与实验</span>
            <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
              ({WORKS.length})
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </ScrollReveal>

      {/* 03 最近的思考 & 碎碎念 */}
      <ScrollReveal className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div className="lg:col-span-7 space-y-9">
            {featuredArticles.map((art) => (
              <article
                key={art.id}
                onClick={() => onNavigate('articles', art.id)}
                className="group cursor-pointer space-y-2.5 transition-transform duration-200 hover:translate-x-1"
              >
                <div className="flex items-center gap-3 text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
                  <span>{art.index}</span>
                  <span>·</span>
                  <span style={{ color: 'var(--accent-primary)' }}>{art.category}</span>
                  <span>·</span>
                  <span>{art.date}</span>
                  <span>·</span>
                  <span>{art.readTime}</span>
                </div>
                <h3 className="font-display-zh text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {art.title}
                </h3>
                <p className="text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                  {art.excerpt}
                </p>
              </article>
            ))}

            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="group inline-flex items-center gap-1.5 text-sm cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>阅读全部文章</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              <span>RECENT NOTES · 还在生长的想法</span>
              <OrblingMini size={14} pulse={false} />
            </div>
            <div className="space-y-4">
              {recentNotes.map((note) => (
                <div
                  key={note.id}
                  onClick={() => onNavigate('notes')}
                  className="anye-card p-4 rounded-xl cursor-pointer border"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono-meta mb-2">
                    <span style={{ color: 'var(--text-muted)' }}>{note.date}</span>
                    <span style={{ color: 'var(--accent-primary)' }}>{note.topic}</span>
                  </div>
                  <p className="text-[13.5px] leading-[1.75]" style={{ color: 'var(--text-secondary)' }}>
                    {note.content}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="group inline-flex items-center gap-1.5 text-sm cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>查看全部碎碎念</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* 04 愿景与价值交换 */}
      <ScrollReveal className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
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

        <div className="max-w-3xl space-y-4">
          <h3 className="font-display-zh text-2xl sm:text-3xl leading-snug font-medium text-[var(--text-primary)]">
            {VALUE_EXCHANGE.visionHeadline}
          </h3>
          <div className="space-y-2.5 text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
            {VALUE_EXCHANGE.visionBody.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div
            className="anye-card p-6 sm:p-7 rounded-2xl border space-y-4 overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-medium text-[var(--text-primary)]">我可以提供</h4>
              <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                OFFER
              </span>
            </div>
            <ul className="space-y-3 text-sm leading-[1.75]" style={{ color: 'var(--text-secondary)' }}>
              {VALUE_EXCHANGE.offer.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="anye-card p-6 sm:p-7 rounded-2xl border space-y-4 overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-medium text-[var(--text-primary)]">我愿意寻找与购买</h4>
              <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                SEEK
              </span>
            </div>
            <ul className="space-y-3 text-sm leading-[1.75]" style={{ color: 'var(--text-secondary)' }}>
              {VALUE_EXCHANGE.seek.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                    style={{ backgroundColor: 'var(--text-muted)' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-sm leading-relaxed max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            {VALUE_EXCHANGE.note}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium shrink-0 self-start sm:self-auto cursor-pointer transition-all hover:opacity-90 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--text-on-accent)',
            }}
          >
            <span>了解我与交流方式</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </ScrollReveal>

      {/* Closing Epigraph with Signature Orbling Divider */}
      <ScrollReveal className="max-w-5xl mx-auto px-5 sm:px-8 pt-4 space-y-8">
        <OrblingDivider label="ANYE SPACE" />
        <div className="text-center space-y-3">
          <p className="font-display-zh text-xl sm:text-2xl text-[var(--text-primary)] tracking-wide">
            心有所安，志在旷野。
          </p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            这里记录我的探索，而不是一个已经完成的答案。
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={onTriggerWind}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-mono-meta cursor-pointer transition-all hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              <Wind className="w-3.5 h-3.5" />
              <span>吹一阵旷野的风 · W</span>
            </button>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
