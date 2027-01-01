import React, { useEffect, useRef } from 'react';

interface Props {
  theme: 'dark' | 'light';
}

/**
 * Anye Brand Signature Graphic —「稳定锚点，开放场域」(Anchor × Open Field)
 * Directly translated from Anye's Brand Visual Board (Design.md §5.4):
 * - One poised anchor dot surrounded by delicate hairline concentric rings
 * - Flowing translucent wilderness-sage open field curves sweeping gracefully outward
 * - Zero-Idle Motion (BC-18 compliant): responds gently to mouse parallax and halts cleanly when idle
 */
export const AnchorFieldBackdrop: React.FC<Props> = ({ theme }) => {
  const fieldRef = useRef<SVGSVGElement | null>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId: number | null = null;

    const render = () => {
      if (!fieldRef.current) return;
      fieldRef.current.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
    };

    const tick = () => {
      const dx = tx - cx;
      const dy = ty - cy;
      if ((Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) || document.hidden) {
        cx = tx;
        cy = ty;
        render();
        rafId = null;
        return;
      }
      cx += dx * 0.09;
      cy += dy * 0.09;
      render();
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.clientY > window.innerHeight) return;
      const nx = (e.clientX / (window.innerWidth || 1440)) * 2 - 1;
      const ny = (e.clientY / (window.innerHeight || 900)) * 2 - 1;
      tx = -nx * 10;
      ty = -ny * 6;
      if (rafId === null && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const lineStroke = isDark ? 'rgba(244, 243, 238, 0.055)' : 'rgba(23, 25, 23, 0.065)';
  const ringStroke = isDark ? 'rgba(181, 212, 163, 0.12)' : 'rgba(83, 102, 74, 0.16)';
  const anchorFill = isDark ? '#B5D4A3' : '#53664A';

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      <svg
        ref={fieldRef}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full will-change-transform"
      >
        <defs>
          <linearGradient id="anye-field-1" x1="0.48" y1="0.52" x2="1" y2="0.06">
            <stop
              offset="0%"
              stopColor={isDark ? '#8BA67B' : '#53664A'}
              stopOpacity={isDark ? '0.02' : '0.04'}
            />
            <stop
              offset="52%"
              stopColor={isDark ? '#9BB889' : '#53664A'}
              stopOpacity={isDark ? '0.11' : '0.16'}
            />
            <stop
              offset="100%"
              stopColor={isDark ? '#B5D4A3' : '#6A7F5E'}
              stopOpacity={isDark ? '0.04' : '0.08'}
            />
          </linearGradient>

          <linearGradient id="anye-field-2" x1="0.48" y1="0.52" x2="1" y2="0.82">
            <stop
              offset="0%"
              stopColor={isDark ? '#8BA67B' : '#53664A'}
              stopOpacity={isDark ? '0.01' : '0.02'}
            />
            <stop
              offset="60%"
              stopColor={isDark ? '#8BA67B' : '#6E7F65'}
              stopOpacity={isDark ? '0.065' : '0.095'}
            />
            <stop
              offset="100%"
              stopColor={isDark ? '#8BA67B' : '#A5A8A3'}
              stopOpacity="0.01"
            />
          </linearGradient>

          <linearGradient id="anye-field-3" x1="0.48" y1="0.52" x2="0" y2="0.68">
            <stop
              offset="0%"
              stopColor={isDark ? '#8BA67B' : '#53664A'}
              stopOpacity={isDark ? '0.035' : '0.05'}
            />
            <stop
              offset="100%"
              stopColor={isDark ? '#8BA67B' : '#A5A8A3'}
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {/* Quiet orthogonal architectural hairlines intersecting at the anchor */}
        <line x1="0" y1="590" x2="1440" y2="590" stroke={lineStroke} strokeWidth="1" />
        <line x1="720" y1="0" x2="720" y2="900" stroke={lineStroke} strokeWidth="1" />

        {/* Concentric Anchor Coordinate Rings (安) */}
        <circle cx="720" cy="590" r="64" fill="none" stroke={ringStroke} strokeWidth="1" />
        <circle cx="720" cy="590" r="142" fill="none" stroke={lineStroke} strokeWidth="1" />
        <circle cx="720" cy="590" r="248" fill="none" stroke={lineStroke} strokeWidth="1" />

        {/* Flowing Open Field Ribbons expanding gently from the anchor (野) */}
        <path
          d="M 720 590 C 900 584, 1080 410, 1440 175 L 1440 430 C 1140 520, 930 596, 720 590 Z"
          fill="url(#anye-field-1)"
        />
        <path
          d="M 720 590 C 910 598, 1130 530, 1440 410 L 1440 690 C 1140 645, 920 605, 720 590 Z"
          fill="url(#anye-field-2)"
        />
        <path
          d="M 720 590 C 520 596, 310 665, 0 770 L 0 580 C 280 572, 510 586, 720 590 Z"
          fill="url(#anye-field-3)"
        />

        {/* Delicate structural contour stroke along upper ridge */}
        <path
          d="M 720 590 C 900 584, 1080 410, 1440 175"
          fill="none"
          stroke={ringStroke}
          strokeWidth="1"
        />
        <path
          d="M 720 590 C 910 598, 1130 530, 1440 410"
          fill="none"
          stroke={lineStroke}
          strokeWidth="1"
        />

        {/* Quiet Single Anchor Point */}
        <circle cx="720" cy="590" r="4" fill={anchorFill} opacity={isDark ? '0.85' : '0.9'} />
      </svg>
    </div>
  );
};
