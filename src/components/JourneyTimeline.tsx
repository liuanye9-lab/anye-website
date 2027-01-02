import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import { PageId } from '../content/siteData';
import { SegmentedControl } from './SegmentedControl';
import { OrblingMini } from './OrblingElements';
import { prairieBus, triggerPrairieGust } from '../utils/prairieBus';

export interface TimelineMilestone {
  id: string;
  era: string;
  tag: string;
  kind: 'highlight' | 'journey';
  title: string;
  summary: string;
  detail: string;
  statusNote?: string;
  action?: { label: string; page: PageId; detailId?: string };
}

/**
 * 真实人生与创造时间轴数据：
 * - 严守真实原则，不编造具体日期、奖项或未确认细节；
 * - 冰雪大世界、得到发布会、Force 大会、AFFT 书籍出版均为安野亲述真实高光节点，
 *   预留清晰的位置与结构，待补充具体年份、复盘与现场照片后可直接点亮图文展板。
 */
export const LIFE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'design-origin',
    era: '2023',
    tag: '起点 · 设计',
    kind: 'journey',
    title: '从设计起步，建立观察世界的方式',
    summary: '以设计作为起点，慢慢建立对空间、视觉、结构与人的体验直觉。',
    detail:
      '设计让我习惯先观察人怎么感受一个空间或一件产品，也成了我后来跨进 AI 与商业世界时一直带着的审美底色。',
  },
  {
    id: 'ice-snow-world',
    era: '大学期间',
    tag: '大型实景项目',
    kind: 'highlight',
    title: '参与冰雪大世界项目实践',
    summary: '走出纸面作业，真正参与大型实体项目的落地协作与现场体验。',
    detail:
      '在超大尺度的真实公共空间项目里，第一次直面从构想到实景呈现之间的复杂约束——也让我明白好设计最终都要经得起真实世界的检验。',
    statusNote: '现场照片与幕后故事整理中',
  },
  {
    id: 'cs-minor',
    era: '大学期间',
    tag: '跨界 · 技术',
    kind: 'journey',
    title: '辅修计算机，迈进 AI 与产品原型',
    summary: '开始接触大模型、工作流与代码实现，把脑海里的想法亲手搭成原型。',
    detail:
      '不再只停留在画图阶段，而是补齐工程与系统视角，尝试用 AI Coding 和工作流把想法真正跑起来。',
    action: { label: '看 AI Coding × Skills', page: 'works', detailId: 'ai-coding-skills' },
  },
  {
    id: 'industry-research',
    era: '2025',
    tag: '商业与行研',
    kind: 'journey',
    title: '切入行业研究与商业分析',
    summary: '跳出纯设计或纯技术视角，开始系统思考技术如何真正产生商业价值。',
    detail:
      '这段经历让我学会问更本质的问题：需求到底真不真实、谁愿意买单、以及商业模式本身能不能成立。',
  },
  {
    id: 'dedao-force-events',
    era: '高光现场',
    tag: '行业大会与发布',
    kind: 'highlight',
    title: '得到发布会 · Force 大会现场经历',
    summary: '走进一线产品发布与 AI 技术大会现场，近距离置身时代变化的前排。',
    detail:
      '亲身参与得到发布会与 Force 大会这样的一线行业现场，比起隔着屏幕看二手资讯，直接和真实创造者、产品与技术浪潮面对面，带来了完全不一样的视野冲击。',
    statusNote: '现场实拍与瞬间记录整理中',
  },
  {
    id: 'afft-book',
    era: '重要输出',
    tag: '书籍出版',
    kind: 'highlight',
    title: 'AFFT 书籍出版',
    summary: '把阶段性的思考与实践真正沉淀并印成纸页，完成一次扎实的长周期输出。',
    detail:
      '出版一本书和发一篇短文完全不同，它逼着人把零散观点理成完整结构，接受更长久、更公开的检验。',
    statusNote: '书封与出版细节待补充',
  },
  {
    id: 'enterprise-ai-startup',
    era: '2026 上半年',
    tag: '真实商业交付',
    kind: 'journey',
    title: '企业 AI 创业落地：门店调研到云端交付',
    summary: '走进本地生活连锁门店梳理经营规则，随团队完成签约、源码交付与云端部署验收。',
    detail:
      '深刻上了一课：在上 AI 之前，先把真实业务流程与异常处理规则定义清楚，比盲目堆技术重要得多。',
    action: { label: '看项目复盘', page: 'works', detailId: 'enterprise-ai' },
  },
  {
    id: 'feishu-frontline',
    era: '2026 下半年',
    tag: '组织一线',
    kind: 'journey',
    title: '飞书一线：企业 AI 商业化与复杂组织协作',
    summary: '近距离参与企业 AI 场景、Workshop、客户培训与工作流原型验证。',
    detail:
      '看到技术如何穿越复杂组织里的角色博弈与使用习惯，真正理解“产品功能只是起点，让一线业务用起来才是落地”。',
    action: { label: '看实践记录', page: 'works', detailId: 'feishu-ai' },
  },
  {
    id: 'now-wilderness',
    era: '现在',
    tag: '持续生长',
    kind: 'highlight',
    title: 'Personal OS · form.LAY28.top · 社区 Builder',
    summary: '一边搭建个人协作系统与设计素材库，一边持续记录、连接同频的创造者。',
    detail:
      '安野空间不是一份写完就封存的简历，而是一条还在往前奔跑的旷野轨迹。下一站永远在路上。',
    action: { label: '看 Personal OS', page: 'works', detailId: 'personal-os' },
  },
];

type TimelineFilter = 'all' | 'highlight' | 'journey';

interface Props {
  compact?: boolean;
  /** Desktop sticky pinned horizontal horizon run (used on HomePage); gracefully adapts on mobile & reduced motion */
  stickyHorizontal?: boolean;
  onNavigate?: (page: PageId, detailId?: string) => void;
  onOpenCase?: (workId: string) => void;
}

export const JourneyTimeline: React.FC<Props> = ({
  compact = false,
  stickyHorizontal = false,
  onNavigate,
  onOpenCase,
}) => {
  const [filter, setFilter] = useState<TimelineFilter>('all');
  const [activeId, setActiveId] = useState<string>('ice-snow-world');
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isDesktopSticky, setIsDesktopSticky] = useState<boolean>(false);

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const runnerRef = useRef<HTMLDivElement | null>(null);
  const mobileCarouselRef = useRef<HTMLDivElement | null>(null);

  const items =
    filter === 'all' ? LIFE_MILESTONES : LIFE_MILESTONES.filter((m) => m.kind === filter);

  // Detect desktop >= 1024px & reduced-motion for Sticky Pinned Horizontal Run
  useEffect(() => {
    if (!stickyHorizontal) {
      setIsDesktopSticky(false);
      return;
    }
    const updateMode = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsDesktopSticky(!reduced && window.innerWidth >= 1024);
    };
    updateMode();
    window.addEventListener('resize', updateMode, { passive: true });
    return () => window.removeEventListener('resize', updateMode);
  }, [stickyHorizontal]);

  // Pure passive-scroll + rAF horizontal horizon choreography (Zero idle CPU when stationary!)
  useEffect(() => {
    if (!isDesktopSticky) {
      prairieBus.timelineOpen = 0;
      prairieBus.timelineProgress = 0;
      return;
    }

    let rafPending = false;
    let lastReportedIdx = -1;

    const syncHorizontal = () => {
      rafPending = false;
      const runway = runwayRef.current;
      const stage = stageRef.current;
      const track = trackRef.current;
      if (!runway || !stage || !track) return;

      const rect = runway.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const stickyOffset = 56; // top-14 nav height
      const scrollSpan = Math.max(1, runway.offsetHeight - (vh - stickyOffset));
      const traveled = stickyOffset - rect.top;
      const progress = Math.max(0, Math.min(1, traveled / scrollSpan));

      // Compute smooth open veil signal: 0 before entry -> 1 across runway -> 0 after exit
      const enterFactor = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.65)));
      const exitFactor = Math.max(0, Math.min(1, (rect.bottom - vh * 0.25) / (vh * 0.65)));
      prairieBus.timelineOpen = Math.min(enterFactor, exitFactor);
      prairieBus.timelineProgress = progress;

      // Apply exact GPU horizontal glide on the card track
      const maxShift = Math.max(0, track.scrollWidth - stage.clientWidth + 64);
      track.style.transform = `translate3d(${(-progress * maxShift).toFixed(1)}px, 0, 0)`;

      // Sync luminous horizon rail & gliding Jade Orbling runner
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleX(${Math.max(0.03, progress).toFixed(4)})`;
      }
      if (runnerRef.current) {
        runnerRef.current.style.left = `${(progress * 100).toFixed(2)}%`;
      }

      const idx = Math.min(items.length - 1, Math.round(progress * Math.max(0, items.length - 1)));
      if (idx !== lastReportedIdx) {
        lastReportedIdx = idx;
        setActiveIdx(idx);
      }
    };

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(syncHorizontal);
    };

    syncHorizontal();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      prairieBus.timelineOpen = 0;
      prairieBus.timelineProgress = 0;
    };
  }, [isDesktopSticky, items.length]);

  const handleAction = (action: NonNullable<TimelineMilestone['action']>) => {
    if (action.page === 'works' && action.detailId && onOpenCase) {
      onOpenCase(action.detailId);
      return;
    }
    onNavigate?.(action.page, action.detailId);
  };

  const scrollToMilestoneIndex = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, targetIdx));
    triggerPrairieGust(0.75);
    if (isDesktopSticky && runwayRef.current) {
      const runway = runwayRef.current;
      const vh = window.innerHeight || 900;
      const stickyOffset = 56;
      const scrollSpan = Math.max(1, runway.offsetHeight - (vh - stickyOffset));
      const runwayDocTop = runway.getBoundingClientRect().top + window.scrollY;
      const frac = items.length <= 1 ? 0 : clamped / (items.length - 1);
      window.scrollTo({
        top: runwayDocTop - stickyOffset + frac * scrollSpan,
        behavior: 'smooth',
      });
      setActiveIdx(clamped);
      return;
    }
    if (mobileCarouselRef.current) {
      const child = mobileCarouselRef.current.children[clamped] as HTMLElement | undefined;
      child?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setActiveIdx(clamped);
    }
  };

  const currentNode = items[Math.min(activeIdx, items.length - 1)] ?? items[0];

  /* ==========================================================================
     MODE 1: DESKTOP STICKY PINNED HORIZONTAL HORIZON RUN (HomePage lg+)
     Vertical scrolling turns smoothly into running horizontally along the open
     living prairie horizon while all 9 milestones glide past in crystal clarity.
     ========================================================================== */
  if (isDesktopSticky) {
    const runwayVh = Math.max(210, items.length * 38);

    return (
      <section
        id="anye-timeline"
        ref={runwayRef}
        className="scroll-mt-20 relative w-full"
        style={{ height: `${runwayVh}vh` }}
      >
        <div
          ref={stageRef}
          className="sticky top-14 h-[calc(100vh-3.5rem)] w-full overflow-x-clip flex flex-col justify-between py-6 xl:py-8"
        >
          {/* Top Compact Header + Filter + Mileage Counter */}
          <div className="max-w-5xl w-full mx-auto px-8 flex flex-col gap-4 shrink-0">
            <div
              className="pb-4 border-b flex flex-wrap items-center justify-between gap-4"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3 text-xs font-mono-meta">
                  <span style={{ color: 'var(--accent-primary)' }}>01</span>
                  <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
                    人生与创造时间轴 · 地平线奔跑轨迹
                  </h2>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  向下滑动即沿草原地平线向前穿行——大型实景项目、行业大会现场、书籍出版与 AI 商业落地连成一线。
                </p>
              </div>

              <SegmentedControl<TimelineFilter>
                ariaLabel="筛选时间轴节点"
                size="sm"
                value={filter}
                onChange={(next) => {
                  setFilter(next);
                  setActiveIdx(0);
                }}
                options={[
                  { id: 'all', label: '全部节点', count: LIFE_MILESTONES.length },
                  {
                    id: 'highlight',
                    label: '高光与出版',
                    count: LIFE_MILESTONES.filter((m) => m.kind === 'highlight').length,
                  },
                  {
                    id: 'journey',
                    label: '跨界轨迹',
                    count: LIFE_MILESTONES.filter((m) => m.kind === 'journey').length,
                  },
                ]}
              />
            </div>

            {/* Luminous Horizon Rail with Gliding Jade Orbling Runner */}
            <div className="flex items-center gap-4">
              <div className="relative flex-1 h-7 flex items-center">
                <div
                  className="w-full h-[2px] rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--border-strong)' }}
                >
                  <div
                    ref={railFillRef}
                    className="w-full h-full origin-left will-change-transform"
                    style={{
                      transform: 'scaleX(0.05)',
                      background:
                        'linear-gradient(90deg, var(--accent-primary) 0%, #D9E8CE 100%)',
                    }}
                  />
                </div>
                <div
                  ref={runnerRef}
                  aria-hidden="true"
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none"
                  style={{ left: '0%' }}
                >
                  <OrblingMini size={26} />
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 text-xs font-mono-meta">
                <span
                  className="px-3 py-1 rounded-full anye-glass-pill border"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  {String(activeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · {currentNode?.era}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToMilestoneIndex(activeIdx - 1)}
                  disabled={activeIdx <= 0}
                  aria-label="上一节点"
                  className="min-w-[36px] min-h-[36px] rounded-full border anye-glass-pill inline-flex items-center justify-center cursor-pointer disabled:opacity-35 hover:border-[var(--accent-primary)] transition-colors"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToMilestoneIndex(activeIdx + 1)}
                  disabled={activeIdx >= items.length - 1}
                  aria-label="下一节点"
                  className="min-w-[36px] min-h-[36px] rounded-full border anye-glass-pill inline-flex items-center justify-center cursor-pointer disabled:opacity-35 hover:border-[var(--accent-primary)] transition-colors"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Gliding Milestone Track Over the Wide-Open Living Prairie */}
          <div className="w-full my-auto py-4">
            <div
              ref={trackRef}
              className="flex items-stretch gap-6 pl-[max(2rem,calc((100vw-64rem)/2+2rem))] pr-[28vw] will-change-transform"
            >
              {items.map((node, idx) => {
                const isHighlight = node.kind === 'highlight';
                const isCurrent = idx === activeIdx;

                return (
                  <article
                    key={node.id}
                    className="anye-card shrink-0 w-[356px] xl:w-[392px] rounded-[24px] border p-6 flex flex-col justify-between gap-5 transition-colors"
                    style={{
                      backgroundColor: isCurrent ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                      borderColor: isCurrent
                        ? 'var(--accent-primary)'
                        : isHighlight
                        ? 'var(--border-strong)'
                        : 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex flex-col gap-4">
                      {/* Era + Tag + Index */}
                      <div className="flex items-center justify-between gap-2 text-xs font-mono-meta">
                        <span style={{ color: 'var(--accent-primary)' }}>
                          {String(idx + 1).padStart(2, '0')} · {node.era}
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full"
                          style={{
                            backgroundColor: isHighlight
                              ? 'var(--bg-accent-subtle)'
                              : 'var(--surface-low)',
                            color: isHighlight ? 'var(--accent-primary)' : 'var(--text-muted)',
                          }}
                        >
                          {isHighlight ? (
                            <Sparkles className="w-3.5 h-3.5" />
                          ) : (
                            <Compass className="w-3.5 h-3.5" />
                          )}
                          <span>{node.tag}</span>
                        </span>
                      </div>

                      <h3 className="font-display-zh text-2xl font-normal text-[var(--text-primary)] leading-snug">
                        {node.title}
                      </h3>

                      <p
                        className="text-sm leading-[1.8] text-pretty-zh"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {node.summary}
                      </p>

                      <p
                        className="text-xs sm:text-sm leading-[1.8] text-pretty-zh pt-3 border-t"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {node.detail}
                      </p>
                    </div>

                    {/* Footer Status / Action */}
                    <div className="flex items-center justify-between gap-3 pt-2">
                      {node.statusNote ? (
                        <span
                          className="inline-flex items-center gap-2 text-xs font-mono-meta px-3 py-1 rounded-full border"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          <BookOpen
                            className="w-3.5 h-3.5"
                            style={{ color: 'var(--accent-primary)' }}
                          />
                          <span>{node.statusNote}</span>
                        </span>
                      ) : (
                        <span className="text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
                          ANYE TRAIL · {String(idx + 1).padStart(2, '0')}
                        </span>
                      )}

                      {node.action && (
                        <button
                          type="button"
                          onClick={() => handleAction(node.action!)}
                          className="anye-state-layer min-h-[36px] px-4 py-2 rounded-full inline-flex items-center gap-2 text-xs font-medium cursor-pointer shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          <span>{node.action.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Bottom Interactive Milestone Quick-Jump Dots */}
          <div className="max-w-5xl w-full mx-auto px-8 flex items-center justify-between gap-4 text-xs font-mono-meta shrink-0">
            <div className="flex items-center gap-2 flex-wrap">
              {items.map((node, idx) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => scrollToMilestoneIndex(idx)}
                    className="min-h-[32px] px-3 py-1 rounded-full border cursor-pointer transition-colors"
                  style={{
                    borderColor:
                      idx === activeIdx ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    backgroundColor:
                      idx === activeIdx ? 'var(--bg-accent-subtle)' : 'var(--surface-glass)',
                    color:
                      idx === activeIdx ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {String(idx + 1).padStart(2, '0')} {node.tag.split(' · ')[0]}
                </button>
              ))}
            </div>
            <span className="hidden xl:inline whitespace-nowrap shrink-0" style={{ color: 'var(--text-muted)' }}>
              继续滚轮穿越草原 ↓
            </span>
          </div>
        </div>
      </section>
    );
  }

  /* ==========================================================================
     MODE 2: MOBILE HORIZONTAL SWIPE CAROUSEL (when stickyHorizontal=true on < lg)
     ========================================================================== */
  if (stickyHorizontal) {
    return (
      <section
        id="anye-timeline"
        className="scroll-mt-24 max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-6"
      >
        <div
          className="pb-4 border-b flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3 text-xs font-mono-meta">
              <span style={{ color: 'var(--accent-primary)' }}>01</span>
              <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
                人生与创造时间轴
              </h2>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              左右轻滑穿越我的 9 个成长与高光节点。
            </p>
          </div>

          <SegmentedControl<TimelineFilter>
            ariaLabel="筛选时间轴节点"
            size="sm"
            value={filter}
            onChange={(next) => {
              setFilter(next);
              setActiveIdx(0);
            }}
            options={[
              { id: 'all', label: '全部节点', count: LIFE_MILESTONES.length },
              {
                id: 'highlight',
                label: '高光与出版',
                count: LIFE_MILESTONES.filter((m) => m.kind === 'highlight').length,
              },
              {
                id: 'journey',
                label: '跨界轨迹',
                count: LIFE_MILESTONES.filter((m) => m.kind === 'journey').length,
              },
            ]}
          />
        </div>

        <div
          ref={mobileCarouselRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory anye-no-scrollbar pb-2 -mx-4 px-4"
        >
          {items.map((node, idx) => {
            const isHighlight = node.kind === 'highlight';
            return (
              <article
                key={node.id}
                className="anye-card snap-center shrink-0 w-[84vw] max-w-[360px] rounded-[20px] border p-5 flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: isHighlight ? 'var(--border-strong)' : 'var(--border-subtle)',
                }}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-meta">
                    <span style={{ color: 'var(--accent-primary)' }}>
                      {String(idx + 1).padStart(2, '0')} · {node.era}
                    </span>
                    <span
                      className="px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: isHighlight
                          ? 'var(--bg-accent-subtle)'
                          : 'var(--surface-low)',
                        color: isHighlight ? 'var(--accent-primary)' : 'var(--text-muted)',
                      }}
                    >
                      {node.tag}
                    </span>
                  </div>
                  <h3 className="font-display-zh text-xl font-normal text-[var(--text-primary)] leading-snug">
                    {node.title}
                  </h3>
                  <p className="text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                    {node.summary}
                  </p>
                  <p
                    className="text-xs leading-[1.8] pt-3 border-t"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  >
                    {node.detail}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  {node.statusNote && (
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-mono-meta px-3 py-1 rounded-full border"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                    >
                      <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                      <span>{node.statusNote}</span>
                    </span>
                  )}
                  {node.action && (
                    <button
                      type="button"
                      onClick={() => handleAction(node.action!)}
                      className="anye-state-layer min-h-[44px] px-3 py-2 rounded-full inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <span>{node.action.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  /* ==========================================================================
     MODE 3: VERTICAL CONTINUOUS SPINE TIMELINE (AboutPage)
     ========================================================================== */
  return (
    <section
      id="anye-timeline"
      className="scroll-mt-24 max-w-5xl w-full mx-auto px-4 sm:px-8 flex flex-col gap-8"
    >
      <div
        className="pb-4 border-b flex flex-wrap items-center justify-between gap-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 text-xs font-mono-meta">
            <span style={{ color: 'var(--accent-primary)' }}>{compact ? '01' : 'TIMELINE'}</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">
              人生与创造时间轴
            </h2>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            从大型实景项目、行业大会现场、书籍出版到 AI 商业落地——走过的每一步都连成现在的方向。
          </p>
        </div>

        <SegmentedControl<TimelineFilter>
          ariaLabel="筛选时间轴节点"
          size="sm"
          value={filter}
          onChange={setFilter}
          options={[
            { id: 'all', label: '全部节点', count: LIFE_MILESTONES.length },
            {
              id: 'highlight',
              label: '高光与出版',
              count: LIFE_MILESTONES.filter((m) => m.kind === 'highlight').length,
            },
            {
              id: 'journey',
              label: '跨界轨迹',
              count: LIFE_MILESTONES.filter((m) => m.kind === 'journey').length,
            },
          ]}
        />
      </div>

      <div className="relative flex flex-col gap-4 pl-6 sm:pl-10">
        <span
          aria-hidden="true"
          className="absolute left-[9px] sm:left-[15px] top-3 bottom-3 w-px"
          style={{
            background:
              'linear-gradient(180deg, var(--accent-primary) 0%, var(--border-strong) 55%, var(--accent-primary) 100%)',
          }}
        />

        {items.map((node, idx) => {
          const isActive = activeId === node.id;
          const isHighlight = node.kind === 'highlight';

          return (
            <div key={node.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-6 sm:-left-10 top-6 w-[19px] h-[19px] sm:w-[31px] sm:h-[31px] flex items-center justify-center"
              >
                <span
                  className="rounded-full transition-transform duration-300"
                  style={{
                    width: isActive ? 12 : isHighlight ? 10 : 8,
                    height: isActive ? 12 : isHighlight ? 10 : 8,
                    backgroundColor:
                      isActive || isHighlight ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                    border: `2px solid ${
                      isActive || isHighlight ? 'var(--accent-primary)' : 'var(--border-strong)'
                    }`,
                    boxShadow: isActive ? '0 0 12px var(--accent-primary)' : 'none',
                  }}
                />
              </span>

              <div
                className="anye-card rounded-[20px] border transition-colors"
                style={{
                  backgroundColor: isActive ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                  borderColor: isActive ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(isActive ? '' : node.id)}
                  aria-expanded={isActive}
                  className="w-full p-5 sm:p-6 text-left cursor-pointer flex flex-col gap-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
                    <div className="flex flex-wrap items-center gap-2">
                      <span style={{ color: 'var(--accent-primary)' }}>
                        {String(idx + 1).padStart(2, '0')} · {node.era}
                      </span>
                      <span
                        className="px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: isHighlight
                            ? 'var(--bg-accent-subtle)'
                            : 'var(--surface-low)',
                          color: isHighlight ? 'var(--accent-primary)' : 'var(--text-muted)',
                        }}
                      >
                        {node.tag}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                      {isHighlight ? (
                        <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                      ) : (
                        <Compass className="w-3.5 h-3.5" />
                      )}
                      <span>{isActive ? '收起' : '展开瞬间'}</span>
                    </span>
                  </div>

                  <h3 className="font-display-zh text-xl sm:text-2xl font-normal text-[var(--text-primary)] leading-snug">
                    {node.title}
                  </h3>

                  <p className="text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                    {node.summary}
                  </p>
                </button>

                {isActive && (
                  <div
                    className="px-5 sm:px-6 pb-6 pt-4 border-t flex flex-col gap-4 animate-settle"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <p
                      className="text-sm sm:text-[15px] leading-[1.85] text-pretty-zh"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {node.detail}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {node.statusNote ? (
                        <span
                          className="inline-flex items-center gap-2 text-xs font-mono-meta px-3 py-1 rounded-full border"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                          <span>{node.statusNote}</span>
                        </span>
                      ) : (
                        <span />
                      )}

                      {node.action && (
                        <button
                          type="button"
                          onClick={() => handleAction(node.action!)}
                          className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full inline-flex items-center gap-2 text-xs font-medium cursor-pointer"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          <span>{node.action.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
