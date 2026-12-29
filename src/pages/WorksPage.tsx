import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { WORKS, WorkItem } from '../content/siteData';
import { WorkMotif } from '../components/WorkMotif';
import { OrblingMini } from '../components/OrblingElements';
import { SegmentedControl } from '../components/SegmentedControl';

interface Props {
  theme: 'dark' | 'light';
  onOpenCase: (workId: string) => void;
}

type FilterKind = 'all' | WorkItem['kind'];

export const WorksPage: React.FC<Props> = ({ onOpenCase }) => {
  const [filter, setFilter] = useState<FilterKind>('all');

  const list = filter === 'all' ? WORKS : WORKS.filter((w) => w.kind === filter);
  const showSpotlight = filter === 'all' && list.length > 0;
  const leadWork = showSpotlight ? list[0] : null;
  const galleryWorks = showSpotlight ? list.slice(1) : list;

  const filterOptions: { id: FilterKind; label: string; count: number }[] = [
    { id: 'all', label: '全部', count: WORKS.length },
    { id: 'research', label: '研究与原型', count: WORKS.filter((w) => w.kind === 'research').length },
    { id: 'experiment', label: '工具与站点', count: WORKS.filter((w) => w.kind === 'experiment').length },
    { id: 'client', label: '商业客户实战', count: WORKS.filter((w) => w.kind === 'client').length },
    { id: 'experience', label: '一线组织样本', count: WORKS.filter((w) => w.kind === 'experience').length },
  ];

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-28 flex flex-col gap-14">
      {/* Pure Architectural Gallery Header */}
      <header className="pb-10 border-b flex flex-col gap-5" style={{ borderColor: 'var(--border-strong)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
          <span style={{ color: 'var(--accent-primary)' }}>01 · WORKS · 作品与实战档案</span>
          <span style={{ color: 'var(--text-muted)' }}>0{WORKS.length} ARCHIVED CASES</span>
        </div>
        <h1 className="font-display-zh text-4xl sm:text-6xl font-normal tracking-tight text-[var(--text-primary)]">
          把判断做成真实的东西。
        </h1>
        <p className="max-w-2xl text-sm sm:text-base leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          收录我的系统架构原型、独立站点、商业客户交付与一线组织观察。每一件都按「核心命题 · 破局判断 · 系统拆解 · 诚实边界」归档——轻点任意作品展开深度案例页。
        </p>
      </header>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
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

      {/* Unboxed Lead Exhibition Feature */}
      {leadWork && (
        <article
          className="anye-stagger pb-14 border-b grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          style={{ borderColor: 'var(--border-subtle)', ['--stagger' as string]: 0 }}
        >
          <button
            type="button"
            onClick={() => onOpenCase(leadWork.id)}
            className="lg:col-span-7 w-full text-left overflow-hidden rounded-[16px] cursor-pointer group"
            aria-label={`打开深度案例：${leadWork.title}`}
          >
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.02]">
              <WorkMotif motif={leadWork.visualMotif} title={leadWork.title} />
            </div>
          </button>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
              <span style={{ color: 'var(--accent-primary)' }}>
                {leadWork.index} · FLAGSHIP SYSTEM
              </span>
              <span style={{ color: 'var(--text-muted)' }}>{leadWork.status}</span>
            </div>

            <button
              type="button"
              onClick={() => onOpenCase(leadWork.id)}
              className="min-h-[44px] sm:min-h-[36px] text-left cursor-pointer group inline-flex items-center"
            >
              <h2 className="font-display-zh text-3xl sm:text-4xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                {leadWork.title}
              </h2>
            </button>

            <p className="text-sm sm:text-[15px] leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
              {leadWork.oneLiner}
            </p>

            {/* Unboxed Hairline 3-Step Architecture Blueprint */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              {leadWork.architecture.map((step) => (
                <div key={step.label} className="flex flex-col gap-1">
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                    {step.label.split(' · ')[0]}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-primary)] truncate">
                    {step.title.split('（')[0]}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onOpenCase(leadWork.id)}
                className="anye-press min-h-[44px] sm:min-h-[40px] inline-flex items-center cursor-pointer"
              >
                <span
                  className="anye-press-inner inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--text-on-accent)',
                  }}
                >
                  <span>展开完整案例拆解</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                {leadWork.year}
              </span>
            </div>
          </div>
        </article>
      )}

      {/* Borderless 2-Column Museum Exhibition Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
        {galleryWorks.map((work, idx) => (
          <article
            key={work.id}
            className="anye-stagger group flex flex-col justify-between gap-5"
            style={{ ['--stagger' as string]: Math.min(idx + 1, 6) }}
          >
            <div className="flex flex-col gap-5">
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

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
                  <span style={{ color: 'var(--text-muted)' }}>
                    {work.index} · {work.role}
                  </span>
                  <span style={{ color: 'var(--accent-primary)' }}>{work.status}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCase(work.id)}
                  className="min-h-[44px] sm:min-h-[36px] text-left cursor-pointer inline-flex items-center"
                >
                  <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors inline-flex items-center gap-2">
                    <span>{work.title}</span>
                    {work.id === 'xiao-ye' && <OrblingMini size={20} />}
                  </h2>
                </button>

                <p className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                  {work.oneLiner}
                </p>

                {work.highlight && (
                  <p className="text-xs font-display-zh" style={{ color: 'var(--accent-primary)' }}>
                    「{work.highlight}」
                  </p>
                )}
              </div>
            </div>

            <div
              className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={() => onOpenCase(work.id)}
                className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-3 -mx-3 py-1 rounded-full inline-flex items-center gap-2 text-xs font-medium cursor-pointer"
                style={{ color: 'var(--text-primary)' }}
              >
                <span>阅读深度拆解</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              {work.url ? (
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
              ) : (
                <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                  {work.tags.slice(0, 2).join(' · ')}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
