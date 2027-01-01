import React, { useEffect, useState } from 'react';

/**
 * 1. Minimal Architectural Anchor-Orbit Mark (Replaces the clunky corner ball mascot).
 *    Crisp vector geometry directly from Design.md §5.4: inner anchor core + delicate tilted orbit.
 */
export const OrblingMini: React.FC<{
  size?: number;
  className?: string;
  pulse?: boolean;
}> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`inline-block align-middle shrink-0 ${className}`}
  >
    <ellipse
      cx="12"
      cy="12"
      rx="10"
      ry="4.2"
      transform="rotate(-22 12 12)"
      stroke="currentColor"
      strokeWidth="1.25"
      style={{ color: 'var(--accent-primary)', opacity: 0.72 }}
    />
    <circle
      cx="12"
      cy="12"
      r="4.2"
      style={{ fill: 'var(--accent-primary)' }}
    />
  </svg>
);

/**
 * 2. Continuous Prairie Horizon Section Connector
 *    Visually links consecutive acts on the page so scrolling feels like one unbroken run.
 */
export const OrblingDivider: React.FC<{ label?: string }> = ({ label }) => (
  <div className="flex flex-col items-center gap-3 py-2" aria-hidden="true">
    <span
      className="w-px h-10"
      style={{
        background:
          'linear-gradient(180deg, transparent 0%, var(--border-strong) 55%, var(--accent-primary) 100%)',
      }}
    />
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border anye-glass-pill" style={{ borderColor: 'var(--border-subtle)' }}>
      <OrblingMini size={14} />
      {label && (
        <span className="font-mono-meta text-xs tracking-[0.14em] uppercase" style={{ color: 'var(--text-muted)' }}>
          {label}
        </span>
      )}
    </div>
  </div>
);

/**
 * 3. Top Continuous Journey Progress Hairline — Pure GPU Compositor scaleX()
 */
export const ReadingProgressOrb: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 40) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (progress <= 0.01) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-14 left-0 right-0 z-50 h-[2px] pointer-events-none overflow-hidden"
      style={{ backgroundColor: 'transparent' }}
    >
      <div
        className="w-full h-full origin-left will-change-transform"
        style={{
          transform: `scaleX(${progress})`,
          backgroundColor: 'var(--accent-primary)',
        }}
      />
    </div>
  );
};

/** 4. Non-Flashing Scroll Wrapper (BC-16 compliant) */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);
