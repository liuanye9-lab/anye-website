import React, { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS, PageId, WORKS } from './content/siteData';
import { Navigation } from './components/Navigation';
import { PullCordLamp } from './components/PullCordLamp';
import { WildernessLivingCanvas } from './components/WildernessLivingCanvas';
import { ReadingProgressOrb } from './components/OrblingElements';
import { OrblingTrailRunner } from './components/OrblingTrailRunner';
import { WorkCaseSheet } from './components/WorkCaseSheet';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { triggerPrairieGust } from './utils/prairieBus';
import { HomePage } from './pages/HomePage';
import { WorksPage } from './pages/WorksPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { NotesPage } from './pages/NotesPage';
import { UsesPage } from './pages/UsesPage';
import { AboutPage, FriendsPage } from './pages/FriendsAndAboutPages';

const VALID_PAGES = new Set<PageId>(NAV_ITEMS.map((n) => n.id));

function parseHashRoute(): { page: PageId; detailId?: string } {
  if (typeof window === 'undefined') return { page: 'home' };
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home' };
  const [seg, id] = raw.split('/');
  if (VALID_PAGES.has(seg as PageId)) {
    return { page: seg as PageId, detailId: id || undefined };
  }
  return { page: 'home' };
}

function getInitialTheme(): 'dark' | 'light' {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
  }
  return 'dark';
}

export function App() {
  const initialRoute = parseHashRoute();
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [activePage, setActivePage] = useState<PageId>(initialRoute.page);
  const [detailId, setDetailId] = useState<string | undefined>(initialRoute.detailId);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(
    initialRoute.page === 'works' && initialRoute.detailId ? initialRoute.detailId : null
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Native Browser Back/Forward hash navigation support
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setActivePage(next.page);
      setDetailId(next.detailId);
      setActiveCaseId(next.page === 'works' && next.detailId ? next.detailId : null);
      setDrawerOpen(false);
      setCommandOpen(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keyboard shortcuts: Cmd/Ctrl+K opens Command Hub; 'G' toggles 12-column architectural grid
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'g' || e.key === 'G') {
        setShowGrid((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const applyTheme = useCallback((next: 'dark' | 'light') => {
    // Let the persistent root WebGL2 prairie world perform its continuous 60fps
    // chromatic dusk <-> sunrise light sweep smoothly across every page!
    document.documentElement.setAttribute('data-theme', next);
    setTheme(next);
  }, []);

  const handleToggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('anye-theme', next);
    } catch {
      // ignore storage errors
    }
  };

  const handleFollowSystem = () => {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const next = prefersLight ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('anye-theme', 'system');
    } catch {
      // ignore
    }
    triggerToast(`已跟随系统外观（${next === 'dark' ? '暮夜深色' : '晨光暖白'}）`);
  };

  const syncHash = (page: PageId, nextDetail?: string) => {
    const targetHash =
      page === 'home' && !nextDetail
        ? ''
        : nextDetail
        ? `#${page}/${nextDetail}`
        : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname + window.location.search);
    }
  };

  const handleNavigate = (page: PageId, nextDetail?: string) => {
    if (page === 'works' && nextDetail && WORKS.some((w) => w.id === nextDetail)) {
      setActivePage('works');
      setDetailId(nextDetail);
      setActiveCaseId(nextDetail);
      setDrawerOpen(false);
      syncHash('works', nextDetail);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    // Keep the persistent WebGL2 prairie panning at unbroken 60fps across page transitions
    if (page !== activePage) {
      triggerPrairieGust(0.95);
    }
    setActivePage(page);
    setDetailId(nextDetail);
    setActiveCaseId(null);
    setDrawerOpen(false);
    syncHash(page, nextDetail);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenCase = useCallback((workId: string) => {
    setActiveCaseId(workId);
    const targetHash = `#works/${workId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, []);

  const handleCloseCase = useCallback(() => {
    setActiveCaseId(null);
    const fallbackHash = activePage === 'home' ? '' : `#${activePage}`;
    if (window.location.hash !== fallbackHash) {
      window.history.replaceState(null, '', fallbackHash || window.location.pathname + window.location.search);
    }
  }, [activePage]);

  const activeCaseWork = activeCaseId ? WORKS.find((w) => w.id === activeCaseId) ?? null : null;

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Persistent Continuous Running Prairie World Layer (lives unbroken behind all sections & pages) */}
      <WildernessLivingCanvas theme={theme} activePage={activePage} />

      {/* Designer 12-Column Grid Easter Egg ('G' key) */}
      {showGrid && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-50 pointer-events-none max-w-5xl mx-auto px-4 sm:px-8 grid grid-cols-4 sm:grid-cols-12 gap-4"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-full border-x"
              style={{
                borderColor: 'var(--accent-primary)',
                opacity: 0.14,
                backgroundColor: 'var(--accent-primary)',
                backgroundClip: 'padding-box',
              }}
            />
          ))}
        </div>
      )}

      {/* Top Navigation & Fullscreen Directory Drawer */}
      <Navigation
        activePage={activePage}
        drawerOpen={drawerOpen}
        onNavigate={(p) => handleNavigate(p)}
        onToggleDrawer={setDrawerOpen}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Reading Progress Hairline */}
      <ReadingProgressOrb />

      {/* Hanging Pull-Cord Lamp Switch (Dusk <-> Dawn) */}
      <PullCordLamp
        theme={theme}
        soundEnabled={true}
        onToggle={handleToggleTheme}
        onFollowSystem={handleFollowSystem}
      />

      {/* Trail-Running Translucent Jade Orbling & Prairie Journey Rail */}
      <OrblingTrailRunner
        activePage={activePage}
        theme={theme}
        onNavigate={handleNavigate}
        onOpenCase={handleOpenCase}
        onToggleTheme={handleToggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Main Page View with Continuous Atmosphere & Fluid Transition */}
      <main key={activePage} className="flex-1 relative z-10 animate-settle">
        {activePage === 'home' && (
          <HomePage
            theme={theme}
            onNavigate={handleNavigate}
            onOpenCase={handleOpenCase}
          />
        )}
        {activePage === 'works' && (
          <WorksPage
            theme={theme}
            onOpenCase={handleOpenCase}
          />
        )}
        {activePage === 'articles' && (
          <ArticlesPage
            theme={theme}
            initialArticleId={detailId}
          />
        )}
        {activePage === 'notes' && <NotesPage theme={theme} />}
        {activePage === 'uses' && <UsesPage theme={theme} />}
        {activePage === 'friends' && <FriendsPage theme={theme} onToast={triggerToast} />}
        {activePage === 'about' && (
          <AboutPage theme={theme} onNavigate={handleNavigate} onToast={triggerToast} />
        )}
      </main>

      <Footer
        activePage={activePage}
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid((prev) => !prev)}
        onNavigate={(p) => handleNavigate(p)}
      />

      {/* Global Editorial Case Study Modal Sheet (Apple HIG × M3 Expressive) */}
      <WorkCaseSheet
        work={activeCaseWork}
        onClose={handleCloseCase}
        onSelectWork={handleOpenCase}
      />

      {/* Global ⌘K Command Palette & Quick Anye Guide */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={handleNavigate}
        onOpenCase={handleOpenCase}
        onToggleTheme={() => handleToggleTheme()}
      />

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full text-xs font-mono-meta border shadow-lg animate-settle"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
