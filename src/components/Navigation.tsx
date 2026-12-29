import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../content/siteData';
import { AnyeLockup } from './BrandMarks';
import { OrblingMini } from './OrblingElements';

interface Props {
  activePage: PageId;
  drawerOpen: boolean;
  onNavigate: (page: PageId) => void;
  onToggleDrawer: (open: boolean) => void;
  onOpenCommand: () => void;
}

const DESKTOP_NAV_ITEMS = NAV_ITEMS.filter((item) => item.id !== 'home');

export const Navigation: React.FC<Props> = ({
  activePage,
  drawerOpen,
  onNavigate,
  onToggleDrawer,
  onOpenCommand,
}) => {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const firstItemRef = useRef<HTMLButtonElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Map<PageId, HTMLButtonElement>>(new Map());
  const [pillClip, setPillClip] = useState<string | null>(null);
  const [hasMeasured, setHasMeasured] = useState(false);

  const measurePill = useCallback(() => {
    const nav = navRef.current;
    const activeBtn = itemRefs.current.get(activePage);
    if (!nav || !activeBtn) {
      setPillClip(null);
      return;
    }
    const cw = nav.clientWidth;
    const ch = nav.clientHeight;
    if (cw <= 0 || ch <= 0) return;

    const top = activeBtn.offsetTop;
    const left = activeBtn.offsetLeft;
    const right = Math.max(0, cw - (left + activeBtn.offsetWidth));
    const bottom = Math.max(0, ch - (top + activeBtn.offsetHeight));
    setPillClip(`inset(${top}px ${right}px ${bottom}px ${left}px round 9999px)`);
  }, [activePage]);

  useLayoutEffect(() => {
    measurePill();
    const raf = window.requestAnimationFrame(() => setHasMeasured(true));
    return () => window.cancelAnimationFrame(raf);
  }, [measurePill]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const ro = new ResizeObserver(measurePill);
    ro.observe(nav);
    return () => ro.disconnect();
  }, [measurePill]);

  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      firstItemRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onToggleDrawer(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [drawerOpen, onToggleDrawer]);

  const handleSelect = (id: PageId) => {
    onNavigate(id);
    onToggleDrawer(false);
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 h-14 border-b anye-glass-chrome transition-colors"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4">
          <AnyeLockup onClick={() => handleSelect('home')} size="sm" />

          <div className="flex items-center gap-3 sm:gap-5">
            {/* Desktop Apple Liquid Glass × M3 Expressive Sliding Active Pill Nav */}
            <nav
              ref={navRef}
              className="relative hidden md:flex items-center gap-1 text-[13px]"
              aria-label="主导航"
            >
              {pillClip && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    clipPath: pillClip,
                    backgroundColor: 'var(--bg-accent-subtle)',
                    transition: hasMeasured ? 'clip-path 340ms var(--ease-spring)' : 'none',
                  }}
                />
              )}

              {DESKTOP_NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      if (el) itemRefs.current.set(item.id, el);
                      else itemRefs.current.delete(item.id);
                    }}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className="anye-state-layer relative z-10 min-h-[36px] px-4 py-1 rounded-full whitespace-nowrap cursor-pointer"
                    style={{
                      backgroundColor: isActive ? 'var(--bg-accent-subtle)' : 'transparent',
                      color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      fontWeight: isActive ? 500 : 400,
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Quiet ⌘K Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="打开全站速搜与小灵向导 (Ctrl+K)"
              className="anye-state-layer min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-[36px] px-3 py-1 rounded-full border inline-flex items-center justify-center gap-2 text-xs font-mono-meta cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            {/* Minimal two-line drawer button */}
            <button
              ref={triggerRef}
              type="button"
              onClick={() => onToggleDrawer(!drawerOpen)}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? '关闭目录导航' : '打开编号目录导航'}
              className="anye-state-layer min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-[12px] inline-flex flex-col items-center justify-center gap-1.5 cursor-pointer"
              style={{ color: 'var(--text-primary)' }}
            >
              {drawerOpen ? (
                <X className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <>
                  <span className="w-4 h-[1.5px] rounded-full bg-current block" />
                  <span className="w-4 h-[1.5px] rounded-full bg-current block" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Numbered Directory Drawer (00 首页 ~ 06 关于) */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="站点目录"
          className="fixed inset-0 top-14 z-40 anye-canvas-texture overflow-y-auto animate-settle"
          style={{ backgroundColor: 'var(--bg-canvas)' }}
        >
          <div className="max-w-3xl mx-auto px-5 sm:px-10 py-8 sm:py-12">
            <div className="border-t" style={{ borderColor: 'var(--border-strong)' }}>
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    ref={idx === 0 ? firstItemRef : undefined}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    style={{
                      borderColor: 'var(--border-subtle)',
                      animationDelay: `${idx * 30}ms`,
                    }}
                    className="animate-drawer-row anye-state-layer group w-full py-5 sm:py-6 px-3 rounded-[12px] border-b flex items-center justify-between text-left cursor-pointer"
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
              <span>心有所安，志在旷野 · LIVE WITH AGENCY</span>
              <span>ESC 关闭 · G 栅格线</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
