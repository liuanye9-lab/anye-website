import React, { useEffect, useRef } from 'react';

export type HorizonVantage =
  | 'works'
  | 'articles'
  | 'notes'
  | 'uses'
  | 'friends'
  | 'about';

interface Props {
  theme: 'dark' | 'light';
  vantage: HorizonVantage;
  index: string;
  enLabel: string;
  title: string;
  subtitle: string;
  /** Cultural poetic tag on the right side of the horizon bar */
  coordinate: string;
  /** Optional inline accent element beside title (e.g. AnyeSignature on About) */
  titleExtra?: React.ReactNode;
}

/**
 * Different camera vantage positions across the exact same twilight/morning prairie,
 * so moving between subpages feels like walking along different ridges of one living world.
 */
const VANTAGE_FOCUS: Record<HorizonVantage, { pos: string; zoom: number }> = {
  works: { pos: '56% 52%', zoom: 1.06 },
  articles: { pos: '44% 42%', zoom: 1.05 },
  notes: { pos: '52% 48%', zoom: 1.08 },
  uses: { pos: '36% 62%', zoom: 1.06 },
  friends: { pos: '64% 55%', zoom: 1.05 }, // frames the twin distant running silhouettes
  about: { pos: '50% 56%', zoom: 1.04 },
};

/**
 * Atmospheric Living Horizon Header shared across all 6 subpages.
 * - Brings the twilight (安) <-> morning (野) brand prairie continuously into every page.
 * - Pure Zero-Idle motion: only moves smoothly on scroll/pointer events, never idles rAF.
 * - Strictly APCA >= 75 over typography via calibrated upper & left optical scrims.
 */
export const WildernessPageHeader: React.FC<Props> = ({
  theme,
  vantage,
  index,
  enLabel,
  title,
  subtitle,
  coordinate,
  titleExtra,
}) => {
  const bgRef = useRef<HTMLDivElement | null>(null);
  const isDark = theme === 'dark';
  const focus = VANTAGE_FOCUS[vantage];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let targetY = 0;
    let currentY = 0;
    let targetMX = 0;
    let currentMX = 0;
    let rafId: number | null = null;

    const apply = () => {
      if (!bgRef.current) return;
      bgRef.current.style.transform = `translate3d(${currentMX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(${focus.zoom})`;
    };

    const tick = () => {
      const dy = targetY - currentY;
      const dx = targetMX - currentMX;
      if ((Math.abs(dy) < 0.08 && Math.abs(dx) < 0.08) || document.hidden) {
        currentY = targetY;
        currentMX = targetMX;
        apply();
        rafId = null;
        return;
      }
      currentY += dy * 0.14;
      currentMX += dx * 0.12;
      apply();
      rafId = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (rafId === null && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const s = Math.min(360, Math.max(0, window.scrollY));
      targetY = s * 0.14;
      wake();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.clientY > 420) return;
      const nx = (e.clientX / (window.innerWidth || 1440)) * 2 - 1;
      targetMX = -nx * 10;
      wake();
    };

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [focus.zoom]);

  return (
    <section className="relative w-full overflow-hidden border-b" style={{ borderColor: 'var(--border-subtle)' }}>
      {/* Continuous Prairie Backdrop (crossfades cleanly with dusk/dawn lamp switch) */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-0 will-change-transform pointer-events-none select-none"
        style={{ transform: `scale(${focus.zoom})` }}
      >
        <img
          src="/images/wilderness-twilight.jpg"
          alt=""
          draggable={false}
          style={{ objectPosition: focus.pos }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <img
          src="/images/wilderness-morning.jpg"
          alt=""
          draggable={false}
          style={{ objectPosition: focus.pos }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
            isDark ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      {/* Calibrated Editorial Legibility Scrim + Seamless Bottom Dissolve into --bg-canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(16,18,16,0.72) 0%, rgba(16,18,16,0.58) 52%, rgba(16,18,16,0.88) 84%, var(--bg-canvas) 100%)'
            : 'linear-gradient(180deg, rgba(246,244,239,0.78) 0%, rgba(246,244,239,0.62) 52%, rgba(246,244,239,0.90) 84%, var(--bg-canvas) 100%)',
        }}
      />

      {/* Poised Header Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-10 sm:pb-14 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-meta">
          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border"
            style={{
              backgroundColor: 'var(--surface-glass)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-primary)',
            }}
          >
            <span>{index}</span>
            <span>·</span>
            <span>{enLabel}</span>
          </span>

          <span
            className="px-3 py-1 rounded-full border"
            style={{
              backgroundColor: 'var(--surface-glass)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            {coordinate}
          </span>
        </div>

        <div className="flex flex-col gap-3 max-w-2xl">
          <div className="flex flex-wrap items-end gap-4">
            <h1
              className="font-display-zh text-3xl sm:text-5xl font-normal tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {title}
            </h1>
            {titleExtra}
          </div>
          <p
            className="text-sm sm:text-base leading-[1.85] text-pretty-zh"
            style={{ color: 'var(--text-secondary)' }}
          >
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
};
