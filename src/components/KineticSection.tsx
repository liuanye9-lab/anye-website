import React, { useEffect, useRef } from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  /** Maximum subtle vertical glide offset in px before settling into focus */
  offsetPx?: number;
}

/**
 * Scroll-Linked Spatial Arrival Wrapper (Zero-Idle, BC-16 & BC-18 Compliant)
 * - Pure passive scroll listener throttled by one-shot rAF (0 idle CPU when stationary).
 * - Never hides content at opacity: 0; smoothly settles spatial depth (translate3d + subtle scale)
 *   as each chapter glides up from the prairie horizon, locking to transform: none once settled.
 */
export const KineticSection: React.FC<Props> = ({
  children,
  className = '',
  offsetPx = 22,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafPending = false;

    const update = () => {
      rafPending = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // 0 when entering bottom edge -> 1 once cleanly inside lower-middle viewport
      const raw = (vh * 0.98 - rect.top) / (vh * 0.36);
      const p = Math.max(0, Math.min(1, raw));
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - p, 3);

      if (eased >= 0.995) {
        el.style.transform = '';
      } else {
        const y = (1 - eased) * offsetPx;
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      el.style.transform = '';
    };
  }, [offsetPx]);

  return (
    <div ref={ref} className={`anye-kinetic ${className}`}>
      {children}
    </div>
  );
};
