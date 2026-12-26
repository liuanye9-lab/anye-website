import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../content/siteData';
import { AnyeBadge, AnyeSignature } from './BrandMarks';
import { OrblingMini } from './OrblingElements';

interface Props {
  showGrid: boolean;
  onToggleGrid: () => void;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<Props> = ({ showGrid, onToggleGrid, onNavigate }) => {
  const [timeStr, setTimeStr] = useState('');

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
    <footer className="border-t mt-16" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-12">
        {/* Top CTA Band */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-xl">
            <h2 className="font-display-zh text-2xl sm:text-[28px] font-medium text-[var(--text-primary)] leading-snug">
              如果你在探索相似的问题，欢迎从一个真实问题开始交流。
            </h2>
            <p className="text-sm leading-relaxed text-pretty-zh" style={{ color: 'var(--text-muted)' }}>
              无论是 AI 产品共创、企业场景诊断、独立站友链，还是对某篇思考的具体反例，都很欢迎交流。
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
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border inline-flex items-center gap-2 transition-colors hover:border-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-secondary)',
              }}
            >
              <span className="font-mono-meta">llms.txt</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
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
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] sm:min-h-[32px] inline-flex items-center hover:text-[var(--accent-primary)] transition-colors"
                >
                  llms.txt · Agent Access
                </a>
              </li>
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
            onClick={() => window.dispatchEvent(new CustomEvent('orbling:summon'))}
            title="呼唤光核小灵"
            className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-2 px-3 py-1 rounded-full border transition-colors cursor-pointer hover:border-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            <OrblingMini size={16} />
            <span>哈尔滨 / 北京 {timeStr}</span>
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
