import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  UPCOMING_TOPICS,
} from '../content/siteData';
import { AnyeSignature } from '../components/BrandMarks';
import { OrblingMini } from '../components/OrblingElements';
import { SegmentedControl } from '../components/SegmentedControl';
import { WildernessPageHeader } from '../components/WildernessPageHeader';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  theme: 'dark' | 'light';
  initialArticleId?: string;
}

type ReadingDensity = 'standard' | 'relaxed';

export const ArticlesPage: React.FC<Props> = ({ theme, initialArticleId }) => {
  const [category, setCategory] = useState<string>('全部');
  const [activeId, setActiveId] = useState<string | null>(initialArticleId || null);
  const [density, setDensity] = useState<ReadingDensity>('standard');

  useEffect(() => {
    if (initialArticleId) setActiveId(initialArticleId);
  }, [initialArticleId]);

  const activeArticle = activeId ? ARTICLES.find((a) => a.id === activeId) : null;

  // Quiet Long-Form Apple Books Editorial Reader
  if (activeArticle) {
    const currentIdx = ARTICLES.findIndex((a) => a.id === activeArticle.id);
    const prevArt = currentIdx > 0 ? ARTICLES[currentIdx - 1] : null;
    const nextArt = currentIdx < ARTICLES.length - 1 ? ARTICLES[currentIdx + 1] : null;

    return (
      <article className="max-w-3xl mx-auto px-4 sm:px-8 py-10 sm:py-14 flex flex-col gap-8 animate-settle">
        {/* Quiet Reader Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveId(null)}
            className="anye-glass-pill anye-state-layer min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border inline-flex items-center gap-2 text-xs font-mono-meta cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回文章目录</span>
          </button>

          <SegmentedControl<ReadingDensity>
            ariaLabel="切换阅读排版密度"
            size="sm"
            value={density}
            onChange={setDensity}
            options={[
              { id: 'standard', label: '标准排版' },
              { id: 'relaxed', label: '舒缓阅读' },
            ]}
          />
        </div>

        <div
          className="anye-surface-plate p-6 sm:p-10 rounded-[24px] border flex flex-col gap-8"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
        <header className="flex flex-col gap-4 pb-8 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
            <span style={{ color: 'var(--accent-primary)' }}>{activeArticle.category}</span>
            <span>·</span>
            <span>{activeArticle.date}</span>
            <span>·</span>
            <span>{activeArticle.readTime}</span>
          </div>
          <h1 className="font-display-zh text-3xl sm:text-4xl leading-snug font-normal text-[var(--text-primary)]">
            {activeArticle.title}
          </h1>
          <p className="text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
            {activeArticle.excerpt}
          </p>
        </header>

        <div
          className={`flex flex-col text-pretty-zh ${
            density === 'relaxed'
              ? 'gap-8 text-lg sm:text-[19px] leading-[2.05]'
              : 'gap-6 text-base sm:text-[17px] leading-[1.95]'
          }`}
          style={{ color: 'var(--text-primary)' }}
        >
          {activeArticle.body.map((para, idx) => (
            <p key={idx} className={idx === activeArticle.body.length - 1 ? 'opacity-90' : ''}>
              {para}
            </p>
          ))}
        </div>
        </div>

        {/* Personal Essay Sign-off */}
        <div
          className="anye-surface-plate p-6 rounded-[20px] border flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-4">
            <OrblingMini size={28} />
            <div className="flex flex-col gap-1 text-xs">
              <div className="text-[var(--text-primary)] font-medium">谢谢读到这里</div>
              <div style={{ color: 'var(--text-muted)' }}>如果你有不同的看法或真实反例，很欢迎来交流</div>
            </div>
          </div>
          <AnyeSignature height={24} className="text-[var(--text-secondary)]" />
        </div>

        <footer
          className="pt-8 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {prevArt ? (
            <button
              type="button"
              onClick={() => {
                setActiveId(prevArt.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="anye-state-layer min-h-[44px] px-4 py-2 rounded-[12px] inline-flex items-center gap-2 cursor-pointer text-left"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>上一篇：{prevArt.title}</span>
            </button>
          ) : (
            <span />
          )}

          {nextArt && (
            <button
              type="button"
              onClick={() => {
                setActiveId(nextArt.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="anye-state-layer min-h-[44px] px-4 py-2 rounded-[12px] inline-flex items-center gap-2 cursor-pointer text-right"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>下一篇：{nextArt.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          )}
        </footer>
      </article>
    );
  }

  const filtered =
    category === '全部'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === category);

  const leadEssay = category === '全部' ? filtered[0] : null;
  const restEssays = leadEssay ? filtered.slice(1) : filtered;

  return (
    <div className="flex flex-col pb-24">
      <WildernessPageHeader
        theme={theme}
        vantage="articles"
        index="02"
        enLabel="ARTICLES · 文章"
        coordinate="持续写作 · WRITING"
        title="把问题想深一点。"
        subtitle="关于 AI、商业、组织、认知与生活的长文思考。不是为了给标准答案，而是记录我当时如何理解一个问题，以及哪些新证据可能会让我修正原来的判断。"
      />

      <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 pt-10 sm:pt-12 flex flex-col gap-10">
        {/* Category Filter */}
        <div
          className="pb-6 border-b flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <SegmentedControl<string>
            ariaLabel="按文章主题筛选"
            size="sm"
            value={category}
            onChange={setCategory}
            options={ARTICLE_CATEGORIES.map((cat) => ({
              id: cat,
              label: cat,
              count: cat === '全部' ? ARTICLES.length : ARTICLES.filter((a) => a.category === cat).length,
            }))}
          />
          <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
            {String(filtered.length).padStart(2, '0')} ESSAYS
          </span>
        </div>

        {/* Lead Featured Essay Card */}
        {leadEssay && (
          <SpotlightCard
            className="anye-card anye-stagger rounded-[24px] p-6 sm:p-8 border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              ['--stagger' as string]: 0,
            }}
          >
            <button
              type="button"
              onClick={() => {
                setActiveId(leadEssay.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="anye-press group w-full text-left cursor-pointer"
            >
              <span className="anye-press-inner grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <span className="lg:col-span-8 flex flex-col gap-4">
                  <span className="flex flex-wrap items-center gap-3 text-xs font-mono-meta">
                    <span
                      className="px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: 'var(--bg-accent-subtle)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      精选置顶 · {leadEssay.category}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>{leadEssay.date}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{leadEssay.readTime}</span>
                  </span>
                  <span className="font-display-zh text-2xl sm:text-4xl font-normal leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {leadEssay.title}
                  </span>
                  <span className="text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                    {leadEssay.excerpt}
                  </span>
                </span>

                <span
                  className="lg:col-span-4 anye-surface-low p-6 rounded-[16px] border flex flex-col justify-between gap-6 h-full"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="font-display-zh text-base leading-relaxed text-[var(--text-primary)]">
                    「先把最核心的那一小块认知吃透，剩下的大量执行，才敢放心交给 Agent。」
                  </span>
                  <span
                    className="inline-flex items-center gap-2 text-xs font-medium"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>阅读全文</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </span>
              </span>
            </button>
          </SpotlightCard>
        )}

        {/* Editorial Numbered Article List */}
        <div className="flex flex-col gap-5">
          {restEssays.map((art, idx) => (
            <SpotlightCard
              key={art.id}
              className="anye-card anye-stagger rounded-[24px] border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                ['--stagger' as string]: Math.min(idx + 1, 6),
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveId(art.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="anye-press group w-full text-left p-6 sm:p-8 cursor-pointer block"
              >
                <span className="anye-press-inner grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline">
                  <span className="sm:col-span-3 flex sm:flex-col gap-2 text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
                    <span>{art.index}</span>
                    <span>{art.date}</span>
                    <span style={{ color: 'var(--accent-primary)' }}>{art.category}</span>
                  </span>
                  <span className="sm:col-span-9 flex flex-col gap-3">
                    <span className="font-display-zh text-xl sm:text-2xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {art.title}
                    </span>
                    <span className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                      {art.excerpt}
                    </span>
                    <span
                      className="inline-flex items-center gap-2 text-xs font-mono-meta pt-1"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span>阅读全文 · {art.readTime}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </span>
              </button>
            </SpotlightCard>
          ))}
        </div>

        {/* Upcoming Direction */}
        <section
          className="pt-10 border-t flex flex-col gap-5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
            <span>UPCOMING · 后续创作方向（草稿构思中）</span>
            <span>0{UPCOMING_TOPICS.length} TOPICS</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {UPCOMING_TOPICS.map((topic, i) => (
              <li
                key={i}
                className="anye-surface-low px-4 py-3 rounded-[16px] border flex items-center gap-3"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                  0{i + 1}
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
