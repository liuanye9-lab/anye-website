import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../content/siteData';
import { AnyeBadge, AnyeSignature } from './BrandMarks';
import { OrblingMini } from './OrblingElements';

interface Props {
  activePage: PageId;
  showGrid: boolean;
  onToggleGrid: () => void;
  onNavigate: (page: PageId) => void;
}

const CHAPTER_TRAIL: Record<PageId, { next: PageId; num: string; title: string; subtitle: string }> = {
  home: { next: 'works', num: '01', title: '作品 · 把想法变成真实的东西', subtitle: '继续向前，看看从原型到商业落地的 8 项实践。' },
  works: { next: 'articles', num: '02', title: '文章 · 把想清楚的事写下来', subtitle: '走过实践，进入关于 AI、产品与组织的长文笔记。' },
  articles: { next: 'notes', num: '03', title: '碎碎念 · 正在发生的日常切片', subtitle: '比长文轻一点，记录旅途里的实时观察与灵感。' },
  notes: { next: 'uses', num: '04', title: '在用 · 陪伴创造的工具与物件', subtitle: '从 AI 工作台到随身设备，看看支撑这套系统的工具箱。' },
  uses: { next: 'friends', num: '05', title: '友链 · 同频的朋友与连接', subtitle: '旷野里并不孤单，去认识一起同行的人与坐标。' },
  friends: { next: 'about', num: '06', title: '关于 · 为什么叫安野与人生时间轴', subtitle: '回到名字本身，完整走一遍跨界与高光节点。' },
  about: { next: 'home', num: '00', title: '回到起点 · 再次踏上旷野', subtitle: '一圈走完，视野重新打开，回到开阔的起点。' },
};

export const Footer: React.FC<Props> = ({ activePage, showGrid, onToggleGrid, onNavigate }) => {
  const [timeStr, setTimeStr] = useState('');
  const nextChapter = CHAPTER_TRAIL[activePage];
  const currentIdx = Math.max(0, NAV_ITEMS.findIndex((item) => item.id === activePage));

  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat('zh-CN', {
          timeZone: 'Asia/Shanghai',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeStr(fmt);
      } catch {
        setTimeStr('--:--');
      }
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer
      className="relative z-10 border-t mt-16 anye-glass-chrome"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-12">
        {/* Continuous Cross-Page Prairie Trail — threads every chapter seamlessly */}
        <button
          type="button"
          onClick={() => onNavigate(nextChapter.next)}
          className="anye-card anye-surface-plate group w-full p-5 sm:p-6 rounded-[24px] border text-left cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-3 text-xs font-mono-meta">
              <span style={{ color: 'var(--accent-primary)' }}>
                旷野下一站 · {nextChapter.num}
              </span>
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                {NAV_ITEMS.map((item, idx) => (
                  <span
                    key={item.id}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: idx === currentIdx ? 16 : 5,
                      backgroundColor:
                        idx === currentIdx ? 'var(--accent-primary)' : 'var(--border-strong)',
                    }}
                  />
                ))}
              </span>
            </div>
            <p className="font-display-zh text-xl sm:text-2xl text-[var(--text-primary)] leading-snug">
              {nextChapter.title}
            </p>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {nextChapter.subtitle}
            </p>
          </div>
          <span
            className="self-start sm:self-center shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-colors group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <span>继续前行</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </button>

        {/* Top CTA Band */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-xl">
            <h2 className="font-display-zh text-2xl sm:text-[28px] font-medium text-[var(--text-primary)] leading-snug">
              如果你也在琢磨类似的问题，欢迎直接来聊。
            </h2>
            <p className="text-sm leading-relaxed text-pretty-zh" style={{ color: 'var(--text-muted)' }}>
              无论是 AI 产品、设计、企业落地，还是想交换友链、聊点不同的看法，都很欢迎。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="anye-press min-h-[44px] sm:min-h-[36px] cursor-pointer"
            >
              <span
                className="anye-press-inner inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                }}
              >
                <span>联系与交流</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>

        {/* 4-Column Quiet Directory (All interactive links >= 32px desktop / 44px mobile) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
          <div className="flex flex-col gap-3">
            <div className="font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              站内
            </div>
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="min-w-[44px] min-h-[44px] sm:min-h-[32px] py-1 text-left cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <div className="font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              探索主线
            </div>
            <ul className="flex flex-col gap-3" style={{ color: 'var(--text-secondary)' }}>
              <li>Personal OS</li>
              <li>小叶 · Xiao Ye</li>
              <li>form.LAY28.top</li>
              <li>AI 组织与商业</li>
              <li>AI Coding × Skills</li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <div className="font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              品牌底座
            </div>
            <ul className="flex flex-col gap-3" style={{ color: 'var(--text-secondary)' }}>
              <li>自主地生活，自由地创造</li>
              <li>随遇而安 × 野蛮生长</li>
              <li>心有所安，志在旷野</li>
              <li>Design.md V4.3</li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <div className="font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              系统与 colophon
            </div>
            <ul className="flex flex-col gap-2 font-mono-meta" style={{ color: 'var(--text-secondary)' }}>
              <li>KingHwaOldSong · Source Serif 4</li>
              <li>PingFang · MiSans VF · DM Sans</li>
              <li>
                <button
                  type="button"
                  onClick={onToggleGrid}
                  className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-2 cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span
                    className="px-2 py-0.5 rounded border text-xs"
                    style={{
                      borderColor: showGrid ? 'var(--accent-primary)' : 'var(--border-strong)',
                      color: showGrid ? 'var(--accent-primary)' : 'var(--text-muted)',
                    }}
                  >
                    G
                  </span>
                  <span>{showGrid ? '隐藏设计网格' : '按 G 显示网格'}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Seal & Live Clock */}
        <div
          className="pt-8 border-t flex flex-wrap items-center justify-between gap-4 text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          <div className="flex items-center gap-3">
            <AnyeBadge size={20} variant="wild" />
            <AnyeSignature height={18} className="text-[var(--text-secondary)]" />
            <span>© 2026 安野 Anye</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            title="关于安野"
            className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-2 px-3 py-1 rounded-full border transition-colors cursor-pointer hover:border-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            <OrblingMini size={14} />
            <span>UTC+8 · {timeStr}</span>
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group min-h-[44px] sm:min-h-[32px] px-2 inline-flex items-center gap-2 cursor-pointer transition-colors hover:text-[var(--text-primary)]"
          >
            <span>回到顶部</span>
            <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
