import React, { useEffect, useState } from 'react';

/* 1. Miniature Orbling UI Emblem — Zero-Idle (no infinite idle pulse loop!) */
export const OrblingMini: React.FC<{
  size?: number;
  className?: string;
  pulse?: boolean;
}> = ({ size = 20, className = '' }) => (
  <span
    className={`relative inline-flex items-center justify-center align-middle shrink-0 ${className}`}
    style={{ width: size, height: size }}
    aria-hidden="true"
  >
    <img
      src="/images/mascot/xiao-ye-orbling.png"
      alt=""
      className="w-full h-full object-contain block"
      draggable={false}
    />
  </span>
);

/* 2. Anye Signature Section Divider — clean hairline + centered mini Orbling crest */
export const OrblingDivider: React.FC<{ label?: string }> = ({ label }) => (
  <div className="flex items-center gap-4 py-2" aria-hidden="true">
    <span className="flex-1 h-px" style={{ backgroundColor: 'var(--border-subtle)' }} />
    <div className="inline-flex items-center gap-2">
      <OrblingMini size={20} />
      {label && (
        <span className="font-mono-meta text-xs tracking-[0.16em] uppercase" style={{ color: 'var(--text-muted)' }}>
          {label}
        </span>
      )}
    </div>
    <span className="flex-1 h-px" style={{ backgroundColor: 'var(--border-subtle)' }} />
  </div>
);

/* 3. Top Reading Progress Hairline tipped with a gliding mini Orbling */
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
      className="fixed top-14 left-0 right-0 z-50 h-[2px] pointer-events-none"
      style={{ backgroundColor: 'transparent' }}
    >
      <div
        className="relative h-full transition-[width] duration-150 ease-out"
        style={{
          width: `${progress * 100}%`,
          backgroundColor: 'var(--accent-primary)',
        }}
      >
        <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2">
          <OrblingMini size={16} />
        </span>
      </div>
    </div>
  );
};

/* 4. Non-Flashing Scroll Wrapper (BC-16 compliant: NEVER hides content in opacity:0 flash-replay!)
      Preserves clean semantic spacing without triggering scroll-flash-replay. */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);
