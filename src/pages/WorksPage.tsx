import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { WORKS, WorkItem } from '../content/siteData';
import { WorkMotif } from '../components/WorkMotif';
import { OrblingMini } from '../components/OrblingElements';
import { SegmentedControl } from '../components/SegmentedControl';

interface Props {
  onOpenCase: (workId: string) => void;
}

type FilterKind = 'all' | WorkItem['kind'];

export const WorksPage: React.FC<Props> = ({ onOpenCase }) => {
  const [filter, setFilter] = useState<FilterKind>('all');

  const list = filter === 'all' ? WORKS : WORKS.filter((w) => w.kind === filter);

  const filterOptions: { id: FilterKind; label: string; count: number }[] = [
    { id: 'all', label: '全部', count: WORKS.length },
    { id: 'research', label: '研究与原型', count: WORKS.filter((w) => w.kind === 'research').length },
    { id: 'experiment', label: '工具与站点', count: WORKS.filter((w) => w.kind === 'experiment').length },
    { id: 'client', label: '商业客户实战', count: WORKS.filter((w) => w.kind === 'client').length },
    { id: 'experience', label: '一线组织样本', count: WORKS.filter((w) => w.kind === 'experience').length },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-14 sm:py-20 flex flex-col gap-12">
      {/* Header */}
      <header className="flex flex-col gap-4 max-w-2xl">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          01 WORKS · 作品与实战档案
        </div>
        <h1 className="font-display-zh text-3xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
          把判断做成真实的东西。
        </h1>
        <p className="text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          收录我的系统架构原型、独立站点、商业客户交付与一线组织观察。每一件都按「核心命题 · 破局判断 · 系统拆解 · 诚实边界」完整归档——轻点任意作品展开深度案例页。
        </p>
      </header>

      {/* Apple HIG × M3 Expressive Sliding Filter Bar */}
      <div
        className="pb-5 border-b flex flex-wrap items-center justify-between gap-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <SegmentedControl<FilterKind>
          ariaLabel="按作品类型筛选"
          size="sm"
          value={filter}
          onChange={setFilter}
          options={filterOptions}
        />
        <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
          SHOWING {String(list.length).padStart(2, '0')} / {String(WORKS.length).padStart(2, '0')}
        </span>
      </div>

      {/* 2-Column Museum Exhibition Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {list.map((work) => (
          <article
            key={work.id}
            className="anye-card group rounded-[24px] p-4 sm:p-5 border flex flex-col justify-between gap-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex flex-col gap-5">
              {/* Museum Sculpture Plate — Concentric Inner Radius (24 - 8 = 16px) */}
              <button
                type="button"
                onClick={() => onOpenCase(work.id)}
                className="w-full text-left overflow-hidden rounded-[16px] cursor-pointer block"
                aria-label={`打开深度案例：${work.title}`}
              >
                <div className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.025]">
                  <WorkMotif motif={work.visualMotif} title={work.title} />
                </div>
              </button>

              {/* Editorial Summary */}
              <div className="flex flex-col gap-3 px-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
                  <span style={{ color: 'var(--text-muted)' }}>
                    {work.index} · {work.role}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: 'var(--bg-accent-subtle)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {work.status}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCase(work.id)}
                  className="min-h-[44px] sm:min-h-[36px] text-left cursor-pointer inline-flex items-center"
                >
                  <h2 className="font-display-zh text-2xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors inline-flex items-center gap-2">
                    <span>{work.title}</span>
                    {work.id === 'xiao-ye' && <OrblingMini size={20} />}
                  </h2>
                </button>

                <p className="text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                  {work.oneLiner}
                </p>

                {work.highlight && (
                  <p
                    className="text-xs font-display-zh pt-1"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    「{work.highlight}」
                  </p>
                )}

                <div className="flex flex-wrap gap-2 text-xs font-mono-meta pt-1" style={{ color: 'var(--text-muted)' }}>
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div
              className="pt-4 px-1 border-t flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={() => onOpenCase(work.id)}
                className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full inline-flex items-center gap-2 text-xs font-medium cursor-pointer"
                style={{ color: 'var(--text-primary)' }}
              >
                <span>阅读深度拆解</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              {work.url && (
                <a
                  href={work.url}
                  target="_blank"
                  rel="noreferrer"
                  className="anye-press min-h-[44px] sm:min-h-[36px] inline-flex items-center"
                >
                  <span
                    className="anye-press-inner inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--text-on-accent)',
                    }}
                  >
                    <span>在线访问</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
