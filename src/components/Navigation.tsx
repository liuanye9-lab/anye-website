import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../content/siteData';
import { AnyeLockup } from './BrandMarks';
import { OrblingMini } from './OrblingElements';

interface Props {
  activePage: PageId;
  drawerOpen: boolean;
  onNavigate: (page: PageId) => void;
  onToggleDrawer: (open: boolean) => void;
}

export const Navigation: React.FC<Props> = ({
  activePage,
  drawerOpen,
  onNavigate,
  onToggleDrawer,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) onToggleDrawer(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, onToggleDrawer]);

  const handleSelect = (id: PageId) => {
    onNavigate(id);
    onToggleDrawer(false);
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 h-14 border-b anye-glass-chrome transition-colors"
        style={{
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4">
          <AnyeLockup onClick={() => handleSelect('home')} size="sm" />

          <div className="flex items-center gap-4 sm:gap-6">
            {/* Desktop single-row links */}
            <nav className="hidden md:flex items-center gap-4 text-[13px]" aria-label="主导航">
              {NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className="relative min-h-[32px] px-2 py-1 transition-colors cursor-pointer hover:text-[var(--text-primary)]"
                    style={{
                      color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontWeight: isActive ? 500 : 400,
                    }}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                        style={{ backgroundColor: 'var(--accent-primary)' }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              {/* Minimal two-line drawer button */}
              <button
                type="button"
                onClick={() => onToggleDrawer(!drawerOpen)}
                aria-expanded={drawerOpen}
                aria-label={drawerOpen ? '关闭目录导航' : '打开编号目录导航'}
                className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg inline-flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer hover:bg-[var(--bg-surface)]"
                style={{ color: 'var(--text-primary)' }}
              >
                {drawerOpen ? (
                  <X className="w-4 h-4" strokeWidth={1.6} />
                ) : (
                  <>
                    <span className="w-4 h-[1.5px] rounded-full bg-current block" />
                    <span className="w-4 h-[1.5px] rounded-full bg-current block" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Numbered Directory Drawer (00 首页 ~ 06 关于, with Wild-Green Active Dot) */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="站点目录"
          className="fixed inset-0 top-14 z-40 anye-canvas-texture overflow-y-auto animate-settle"
          style={{ backgroundColor: 'var(--bg-canvas)' }}
        >
          <div className="max-w-3xl mx-auto px-6 sm:px-10 py-8 sm:py-12">
            <div className="border-t" style={{ borderColor: 'var(--border-strong)' }}>
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    style={{
                      borderColor: 'var(--border-subtle)',
                      animationDelay: `${idx * 35}ms`,
                    }}
                    className="animate-drawer-row group w-full py-5 sm:py-6 border-b flex items-center justify-between text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline gap-6 sm:gap-8">
                      <span
                        className="font-mono-meta text-xs tracking-wider"
                        style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)' }}
                      >
                        {item.index}
                      </span>
                      <span
                        className="text-xl sm:text-2xl tracking-wide transition-transform duration-200 group-hover:translate-x-1.5"
                        style={{
                          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                          fontWeight: isActive ? 500 : 400,
                        }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="hidden sm:inline font-display-en italic text-base"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.en}
                      </span>
                    </div>

                    {isActive && (
                      <span className="inline-flex items-center gap-2" aria-label="当前页面">
                        <OrblingMini size={22} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div
              className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-meta"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>自主地生活，自由地创造 · LIVE WITH AGENCY</span>
              <span>ESC 关闭 · G 网格</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
