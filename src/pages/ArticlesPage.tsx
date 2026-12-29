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

interface Props {
  theme: 'dark' | 'light';
  initialArticleId?: string;
}

type ReadingDensity = 'standard' | 'relaxed';

export const ArticlesPage: React.FC<Props> = ({ initialArticleId }) => {
  const [category, setCategory] = useState<string>('全部');
  const [activeId, setActiveId] = useState<string | null>(initialArticleId || null);
  const [density, setDensity] = useState<ReadingDensity>('standard');

  useEffect(() => {
    if (initialArticleId) setActiveId(initialArticleId);
  }, [initialArticleId]);

  const activeArticle = activeId ? ARTICLES.find((a) => a.id === activeId) : null;

  // Quiet Long-Form Editorial Reader (Pure gallery silence)
  if (activeArticle) {
    const currentIdx = ARTICLES.findIndex((a) => a.id === activeArticle.id);
    const prevArt = currentIdx > 0 ? ARTICLES[currentIdx - 1] : null;
    const nextArt = currentIdx < ARTICLES.length - 1 ? ARTICLES[currentIdx + 1] : null;

    return (
      <article className="max-w-2xl mx-auto px-4 sm:px-8 pt-14 sm:pt-20 pb-28 flex flex-col gap-10 animate-settle">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveId(null)}
            className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border inline-flex items-center gap-2 text-xs font-mono-meta cursor-pointer"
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

        <header className="flex flex-col gap-4 pb-8 border-b" style={{ borderColor: 'var(--border-strong)' }}>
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

        {/* Unboxed Essay Sign-off */}
        <div
          className="pt-8 border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-4">
            <OrblingMini size={28} />
            <div className="flex flex-col gap-1 text-xs">
              <div className="text-[var(--text-primary)] font-medium">读完这篇思考</div>
              <div style={{ color: 'var(--text-muted)' }}>欢迎带着你观察到的反例或新视角来交流</div>
            </div>
          </div>
          <AnyeSignature height={24} className="text-[var(--text-secondary)]" />
        </div>

        <footer
          className="pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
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
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-28 flex flex-col gap-14">
      {/* Pure Architectural Broadsheet Header */}
      <header className="pb-10 border-b flex flex-col gap-5" style={{ borderColor: 'var(--border-strong)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
          <span style={{ color: 'var(--accent-primary)' }}>02 · ARTICLES · 原创思考</span>
          <span style={{ color: 'var(--text-muted)' }}>0{ARTICLES.length} ESSAYS</span>
        </div>
        <h1 className="font-display-zh text-4xl sm:text-6xl font-normal tracking-tight text-[var(--text-primary)]">
          把问题想深一点。
        </h1>
        <p className="max-w-2xl text-sm sm:text-base leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          记录关于 AI、商业、组织、认知与生活的长文写作。不急着给标准答案，只把推演脉络和随时可被新证据推翻的判断坦诚展开。
        </p>
      </header>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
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
          {String(filtered.length).padStart(2, '0')} PUBLISHED
        </span>
      </div>

      {/* Unboxed Broadsheet Lead Essay */}
      {leadEssay && (
        <button
          type="button"
          onClick={() => {
            setActiveId(leadEssay.id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="anye-state-layer anye-stagger group w-full text-left py-8 px-3 -mx-3 border-y rounded-[16px] cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          style={{ borderColor: 'var(--border-subtle)', ['--stagger' as string]: 0 }}
        >
          <span className="lg:col-span-8 flex flex-col gap-4">
            <span className="flex flex-wrap items-center gap-3 text-xs font-mono-meta">
              <span style={{ color: 'var(--accent-primary)' }}>置顶长文 · {leadEssay.category}</span>
              <span style={{ color: 'var(--text-muted)' }}>· {leadEssay.date}</span>
              <span style={{ color: 'var(--text-muted)' }}>· {leadEssay.readTime}</span>
            </span>
            <span className="font-display-zh text-3xl sm:text-4xl font-normal leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
              {leadEssay.title}
            </span>
            <span className="text-sm sm:text-base leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
              {leadEssay.excerpt}
            </span>
          </span>

          <span
            className="lg:col-span-4 lg:pl-8 lg:border-l flex flex-col justify-between gap-6"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <span className="font-display-zh text-lg leading-relaxed text-[var(--text-primary)]">
              「守住那 10% 的判断支点，让 Agent 替你展开剩下 90% 的创造空间。」
            </span>
            <span
              className="inline-flex items-center gap-2 text-xs font-medium"
              style={{ color: 'var(--accent-primary)' }}
            >
              <BookOpen className="w-4 h-4" />
              <span>沉浸阅读全文</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </span>
        </button>
      )}

      {/* Unboxed Numbered Essay Ledger */}
      <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
        {restEssays.map((art, idx) => (
          <button
            key={art.id}
            type="button"
            onClick={() => {
              setActiveId(art.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="anye-state-layer anye-stagger group w-full text-left py-8 px-3 -mx-3 rounded-[16px] cursor-pointer grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-baseline"
            style={{ borderColor: 'var(--border-subtle)', ['--stagger' as string]: Math.min(idx + 1, 6) }}
          >
            <span className="sm:col-span-3 flex sm:flex-col gap-2 text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              <span>{art.index}</span>
              <span>{art.date}</span>
              <span style={{ color: 'var(--accent-primary)' }}>{art.category}</span>
            </span>
            <span className="sm:col-span-9 flex flex-col gap-3">
              <span className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                {art.title}
              </span>
              <span className="text-sm sm:text-[15px] leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {art.excerpt}
              </span>
              <span
                className="inline-flex items-center gap-2 text-xs font-mono-meta pt-1"
                style={{ color: 'var(--text-muted)' }}
              >
                <span>阅读全文 · {art.readTime}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Upcoming Direction — Clean Hairline Index */}
      <section
        className="pt-10 border-t flex flex-col gap-6"
        style={{ borderColor: 'var(--border-strong)' }}
      >
        <div className="flex items-center justify-between text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
          <span>UPCOMING · 后续创作方向（草稿构思中）</span>
          <span>0{UPCOMING_TOPICS.length} TOPICS</span>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
          {UPCOMING_TOPICS.map((topic, i) => (
            <li
              key={i}
              className="py-3 border-b flex items-baseline gap-4"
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
  );
};
