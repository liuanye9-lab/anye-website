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
    <footer className="border-t mt-20" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-16 space-y-14">
        {/* Top CTA Band (guizang.ai inspired calm & directness, 100% Anye voice) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <h2 className="font-display-zh text-2xl sm:text-[28px] font-medium text-[var(--text-primary)]">
              如果你在探索相似的问题，欢迎从一个真实问题开始交流。
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              无论是 AI 产品共创、企业场景诊断、独立站友链，还是对某篇思考的具体反例，都很欢迎交流。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="px-4 py-2 rounded-full font-medium cursor-pointer transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--text-on-accent)',
              }}
            >
              联系与交流 ↗
            </button>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full border inline-flex items-center gap-1.5 transition-colors hover:border-[var(--accent-primary)]"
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

        {/* 4-Column Quiet Directory */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
          <div className="space-y-3">
            <div className="font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              站内
            </div>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              探索主线
            </div>
            <ul className="space-y-2.5" style={{ color: 'var(--text-secondary)' }}>
              <li>Personal OS</li>
              <li>小叶 · Xiao Ye</li>
              <li>AI 组织与商业</li>
              <li>AI Coding × Skills</li>
              <li>个人认知资产</li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              品牌底座
            </div>
            <ul className="space-y-2.5" style={{ color: 'var(--text-secondary)' }}>
              <li>自主地生活，自由地创造</li>
              <li>随遇而安 × 野蛮生长</li>
              <li>心有所安，志在旷野</li>
              <li>Design.md V4.1</li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-mono-meta" style={{ color: 'var(--text-muted)' }}>
              系统与 colophon
            </div>
            <ul className="space-y-2.5 font-mono-meta" style={{ color: 'var(--text-secondary)' }}>
              <li>Noto Serif SC · Inter</li>
              <li>Instrument Serif · IBM Mono</li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--accent-primary)] transition-colors"
                >
                  llms.txt · Agent Access
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onToggleGrid}
                  className="inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span
                    className="px-1.5 py-0.5 rounded border text-[10px]"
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

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('orbling:summon'))}
              title="呼唤光核小灵"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all cursor-pointer hover:border-[var(--accent-primary)] hover:-translate-y-0.5"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <OrblingMini size={16} />
              <span className="text-[11px]">哈尔滨 / 北京 {timeStr}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-1 cursor-pointer transition-colors hover:text-[var(--text-primary)]"
          >
            <span>回到顶部</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
