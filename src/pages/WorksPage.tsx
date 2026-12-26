import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WORKS, WorkItem } from '../content/siteData';
import { WorkMotif } from '../components/WorkMotif';
import { OrblingMini, ScrollReveal } from '../components/OrblingElements';

interface Props {
  initialFocusId?: string;
}

const FILTERS: { id: 'all' | WorkItem['kind']; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'research', label: '研究与原型' },
  { id: 'client', label: '真实客户项目' },
  { id: 'experience', label: '组织实践经历' },
  { id: 'experiment', label: '持续实验与建设' },
];

export const WorksPage: React.FC<Props> = ({ initialFocusId }) => {
  const [filter, setFilter] = useState<'all' | WorkItem['kind']>('all');
  const [expandedId, setExpandedId] = useState<string | null>(initialFocusId || null);

  const list = filter === 'all' ? WORKS : WORKS.filter((w) => w.kind === filter);

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12 animate-settle">
      {/* Header */}
      <header className="space-y-4 max-w-2xl">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          01 WORKS · 作品与实践
        </div>
        <h1 className="font-display-zh text-3xl sm:text-4xl font-medium tracking-tight">
          把想法变成真实的东西。
        </h1>
        <p className="text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
          这里收录我的产品构想、原型、工具、研究和实践案例。有的已经交付，有的仍在探索。我会如实标注它们的进展，也会记录做这些事情的原因与尚未解决的问题。
        </p>
      </header>

      {/* Filter Bar */}
      <div
        className="pb-4 border-b flex flex-wrap items-center justify-between gap-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className="px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-accent-subtle)' : 'transparent',
                  color: active ? 'var(--accent-primary)' : 'var(--text-muted)',
                  fontWeight: active ? 500 : 400,
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
          {list.length} / {WORKS.length}
        </span>
      </div>

      {/* 2-Column Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
        {list.map((work, index) => {
          const isOpen = expandedId === work.id;
          return (
            <ScrollReveal key={work.id} delayMs={(index % 2) * 90}>
              <article className="space-y-4">
                <div
                  onClick={() => setExpandedId(isOpen ? null : work.id)}
                  className="anye-card rounded-2xl cursor-pointer overflow-hidden"
                >
                  <WorkMotif motif={work.visualMotif} title={work.title} />
                </div>

                <div className="space-y-3 px-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                        {work.index}
                      </span>
                      <h2 className="font-display-zh text-xl font-medium text-[var(--text-primary)] inline-flex items-center gap-2">
                        <span>{work.title}</span>
                        {work.id === 'xiao-ye' && <OrblingMini size={20} />}
                      </h2>
                    </div>
                    <span
                      className="font-mono-meta text-[11px] px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: 'var(--bg-accent-subtle)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {work.status}
                    </span>
                  </div>

                  <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {work.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-2 text-[11px] font-mono-meta" style={{ color: 'var(--text-muted)' }}>
                    {work.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded border"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2.5 pt-1 text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                    {(isOpen ? work.paragraphs : work.paragraphs.slice(0, 2)).map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {work.highlight && (
                      <blockquote
                        className="pl-3.5 py-1 border-l-2 text-[var(--text-primary)] font-medium"
                        style={{ borderColor: 'var(--accent-primary)' }}
                      >
                        {work.highlight}
                      </blockquote>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {work.url && (
                      <a
                        href={work.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-opacity hover:opacity-90"
                        style={{
                          backgroundColor: 'var(--accent-primary)',
                          color: 'var(--text-on-accent)',
                        }}
                      >
                        <span>访问 {work.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {work.paragraphs.length > 2 && (
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : work.id)}
                        className="text-xs font-mono-meta cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {isOpen ? '收起详情 ↑' : '展开完整记录 ↓'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
};
