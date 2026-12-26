import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  UPCOMING_TOPICS,
} from '../content/siteData';
import { AnyeSignature } from '../components/BrandMarks';
import { OrblingMini } from '../components/OrblingElements';

interface Props {
  initialArticleId?: string;
}

export const ArticlesPage: React.FC<Props> = ({ initialArticleId }) => {
  const [category, setCategory] = useState<string>('全部');
  const [activeId, setActiveId] = useState<string | null>(initialArticleId || null);

  const activeArticle = activeId ? ARTICLES.find((a) => a.id === activeId) : null;

  // Quiet Long-Form Reader View (Decoration fades out so content dominates)
  if (activeArticle) {
    const currentIdx = ARTICLES.findIndex((a) => a.id === activeArticle.id);
    const prevArt = currentIdx > 0 ? ARTICLES[currentIdx - 1] : null;
    const nextArt = currentIdx < ARTICLES.length - 1 ? ARTICLES[currentIdx + 1] : null;

    return (
      <article className="max-w-2xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-10 animate-settle">
        <button
          type="button"
          onClick={() => setActiveId(null)}
          className="inline-flex items-center gap-2 text-xs font-mono-meta cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回文章列表</span>
        </button>

        <header className="space-y-4 pb-8 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
            <span style={{ color: 'var(--accent-primary)' }}>{activeArticle.category}</span>
            <span>·</span>
            <span>{activeArticle.date}</span>
            <span>·</span>
            <span>{activeArticle.readTime}</span>
          </div>
          <h1 className="font-display-zh text-2xl sm:text-4xl leading-snug font-medium text-[var(--text-primary)]">
            {activeArticle.title}
          </h1>
        </header>

        <div
          className="space-y-6 text-[16.5px] sm:text-[17.5px] leading-[1.95]"
          style={{ color: 'var(--text-primary)' }}
        >
          {activeArticle.body.map((para, idx) => (
            <p key={idx} className={idx === activeArticle.body.length - 1 ? 'opacity-90' : ''}>
              {para}
            </p>
          ))}
        </div>

        {/* Personal Essay Sign-off featuring Anye Signature + Mini Orbling */}
        <div
          className="p-5 rounded-2xl border flex flex-wrap items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-3">
            <OrblingMini size={28} />
            <div className="space-y-0.5 text-xs">
              <div className="text-[var(--text-primary)] font-medium">读完这篇思考</div>
              <div style={{ color: 'var(--text-muted)' }}>欢迎带着你看到的反例或新视角来交流</div>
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
              className="inline-flex items-center gap-2 cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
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
              className="inline-flex items-center gap-2 cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>下一篇：{nextArt.title}</span>
              <ArrowRight className="w-3.5 h-3.5" />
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
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12 animate-settle">
      <header className="space-y-4 max-w-2xl">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          02 ARTICLES · 原创思考
        </div>
        <h1 className="font-display-zh text-3xl sm:text-4xl font-medium tracking-tight">
          把问题想深一点。
        </h1>
        <p className="text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
          这里是关于 AI、商业、组织、认知与生活的原创思考。不是试图给出标准答案，而是记录我如何理解一个问题，以及什么新的证据可能让我改变原来的判断。
        </p>
      </header>

      {/* Category Filter */}
      <div
        className="pb-4 border-b flex flex-wrap items-center justify-between gap-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {ARTICLE_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-accent-subtle)' : 'transparent',
                  color: active ? 'var(--accent-primary)' : 'var(--text-muted)',
                  fontWeight: active ? 500 : 400,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
          {filtered.length} 篇
        </span>
      </div>

      {/* Borderless Numbered Article List */}
      <div className="space-y-11">
        {filtered.map((art) => (
          <article
            key={art.id}
            onClick={() => {
              setActiveId(art.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group cursor-pointer grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
          >
            <div className="sm:col-span-3 flex sm:flex-col gap-2 text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              <span>{art.index}</span>
              <span>{art.date}</span>
              <span style={{ color: 'var(--accent-primary)' }}>{art.category}</span>
            </div>
            <div className="sm:col-span-9 space-y-2.5">
              <h2 className="font-display-zh text-xl sm:text-2xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                {art.title}
              </h2>
              <p className="text-sm leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
                {art.excerpt}
              </p>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-mono-meta pt-1"
                style={{ color: 'var(--text-muted)' }}
              >
                阅读全文 · {art.readTime} <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Upcoming Direction (Explicitly separated from published list per CONTENT.md) */}
      <section
        className="pt-10 border-t space-y-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center justify-between text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
          <span>UPCOMING · 后续创作方向（尚未成稿）</span>
          <span>{UPCOMING_TOPICS.length} TOPICS</span>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
          {UPCOMING_TOPICS.map((topic, i) => (
            <li
              key={i}
              className="px-4 py-3 rounded-xl border flex items-center gap-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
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
