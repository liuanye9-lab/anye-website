import React, { useEffect, useState } from 'react';
import { PageId } from './content/siteData';
import { Navigation } from './components/Navigation';
import { PullCordLamp } from './components/PullCordLamp';
import { OrblingCompanion } from './components/OrblingCompanion';
import { ReadingProgressOrb } from './components/OrblingElements';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { WorksPage } from './pages/WorksPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { NotesPage } from './pages/NotesPage';
import { UsesPage } from './pages/UsesPage';
import { AboutPage, FriendsPage } from './pages/FriendsAndAboutPages';

function getInitialTheme(): 'dark' | 'light' {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
  }
  return 'dark';
}

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [detailId, setDetailId] = useState<string | undefined>(undefined);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Designer Easter egg: press 'G' to toggle architectural 12-column grid overlay
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if ((e.key === 'g' || e.key === 'G') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setShowGrid((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleToggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('anye-theme', next);
    } catch {
      // ignore storage errors
    }
  };

  const handleFollowSystem = () => {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const next = prefersLight ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('anye-theme', 'system');
    } catch {
      // ignore
    }
    triggerToast(`已跟随系统外观（当前：${next === 'dark' ? '墨黑深色' : '暖白浅色'}）`);
  };

  const handleNavigate = (page: PageId, nextDetailId?: string) => {
    setActivePage(page);
    setDetailId(nextDetailId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen anye-canvas-texture flex flex-col relative">
      {/* Optional Architectural 12-Column Grid Overlay (Press G) */}
      {showGrid && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-30 max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-4 sm:grid-cols-12 gap-4 opacity-25"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-full border-x"
              style={{ borderColor: 'var(--accent-primary)' }}
            />
          ))}
        </div>
      )}

      <Navigation
        activePage={activePage}
        drawerOpen={drawerOpen}
        soundEnabled={soundEnabled}
        onNavigate={(p) => handleNavigate(p)}
        onToggleDrawer={setDrawerOpen}
        onToggleSound={() => setSoundEnabled((s) => !s)}
      />

      {/* Signature Top Reading Progress Hairline tipped with Mini Orbling */}
      {!drawerOpen && <ReadingProgressOrb />}

      {/* Pull-Cord Lamp Switch (Hidden while fullscreen menu drawer is open) */}
      {!drawerOpen && (
        <PullCordLamp
          theme={theme}
          soundEnabled={soundEnabled}
          onToggle={handleToggleTheme}
          onFollowSystem={handleFollowSystem}
        />
      )}

      {/* Subtle Toast for long-press system sync */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full text-xs font-mono-meta border shadow-lg animate-settle"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          {toast}
        </div>
      )}

      <main className="flex-1" key={`${activePage}-${detailId || ''}`}>
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'works' && <WorksPage key={detailId || 'works'} initialFocusId={detailId} />}
        {activePage === 'articles' && <ArticlesPage key={detailId || 'articles'} initialArticleId={detailId} />}
        {activePage === 'notes' && <NotesPage />}
        {activePage === 'uses' && <UsesPage />}
        {activePage === 'friends' && <FriendsPage />}
        {activePage === 'about' && <AboutPage />}
      </main>

      {/* Interactive Collectible Desktop Pet: 光核小灵 · Orbling */}
      {!drawerOpen && (
        <OrblingCompanion
          theme={theme}
          activePage={activePage}
          onNavigate={handleNavigate}
          onToggleTheme={handleToggleTheme}
        />
      )}

      <Footer
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid((g) => !g)}
        onNavigate={(p) => handleNavigate(p)}
      />
    </div>
  );
}

export default App;
