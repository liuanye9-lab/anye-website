import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  UPCOMING_TOPICS,
} from '../content/siteData';
import { AnyeSignature } from '../components/BrandMarks';
import { OrblingMini } from '../components/OrblingElements';
import { SegmentedControl } from '../components/SegmentedControl';

interface Props {
  initialArticleId?: string;
}

export const ArticlesPage: React.FC<Props> = ({ initialArticleId }) => {
  const [category, setCategory] = useState<string>('全部');
  const [activeId, setActiveId] = useState<string | null>(initialArticleId || null);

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
      <article className="max-w-2xl mx-auto px-4 sm:px-8 py-14 sm:py-20 flex flex-col gap-10 animate-settle">
        <button
          type="button"
          onClick={() => setActiveId(null)}
          className="anye-state-layer self-start min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-full inline-flex items-center gap-2 text-xs font-mono-meta cursor-pointer"
          style={{ color: 'var(--text-secondary)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回文章目录</span>
        </button>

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
          className="flex flex-col gap-6 text-[16.5px] sm:text-[17.5px] leading-[1.95] text-pretty-zh"
          style={{ color: 'var(--text-primary)' }}
        >
          {activeArticle.body.map((para, idx) => (
            <p key={idx} className={idx === activeArticle.body.length - 1 ? 'opacity-90' : ''}>
              {para}
            </p>
          ))}
        </div>

        {/* Personal Essay Sign-off */}
        <div
          className="anye-surface-plate p-6 rounded-[20px] border flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3.5">
            <OrblingMini size={28} />
            <div className="flex flex-col gap-1 text-xs">
              <div className="text-[var(--text-primary)] font-medium">读完这篇思考</div>
              <div style={{ color: 'var(--text-muted)' }}>欢迎带着你观察到的反例或新视角来交流</div>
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
              className="anye-state-layer min-h-[44px] px-3 py-2 rounded-[12px] inline-flex items-center gap-2 cursor-pointer text-left"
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
              className="anye-state-layer min-h-[44px] px-3 py-2 rounded-[12px] inline-flex items-center gap-2 cursor-pointer text-right"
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

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-20 flex flex-col gap-12">
      <header className="flex flex-col gap-4 max-w-2xl">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          02 ARTICLES · 原创思考
        </div>
        <h1 className="font-display-zh text-3xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
          把问题想深一点。
        </h1>
        <p className="text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          记录关于 AI、商业、组织、认知与生活的长文写作。不急着给标准答案，只把推演脉络和随时可被新证据推翻的判断坦诚展开。
        </p>
      </header>

      {/* Apple HIG × M3 Expressive Sliding Category Filter */}
      <div
        className="pb-5 border-b flex flex-wrap items-center justify-between gap-4"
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
          {filtered.length} ESSAYS
        </span>
      </div>

      {/* Editorial Numbered Article List */}
      <div className="flex flex-col gap-6">
        {filtered.map((art) => (
          <button
            key={art.id}
            type="button"
            onClick={() => {
              setActiveId(art.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="anye-card anye-press group w-full text-left p-6 sm:p-8 rounded-[24px] border cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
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
  );
};
