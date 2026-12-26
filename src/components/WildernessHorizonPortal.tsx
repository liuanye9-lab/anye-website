import React, { useEffect, useRef, useState } from 'react';
import { Wind } from 'lucide-react';

interface Props {
  onTriggerWind: () => void;
}

/* Authored Kinetic Moment (Core 05 §1):
   '破界入旷野' — Scroll-driven horizon expansion with ultra-minimal distant running silhouettes.
   - Pure GPU transforms only (zero layout reflow, zero scrolljacking)
   - Strict Zero-Idle discipline: rAF runs ONLY while catching up to scroll target, then terminates */
export const WildernessHorizonPortal: React.FC<Props> = ({ onTriggerWind }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const runnersRef = useRef<HTMLDivElement | null>(null);
  const [gusting, setGusting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyVisuals = (p: number) => {
      // Smoothly expand from poised Anchor frame (0.93) to boundless Wilderness (1.0)
      const frameScale = 0.93 + p * 0.07;
      const imgScale = 1.03 + p * 0.09;
      const imgShiftX = p * -14;
      const runnerShiftX = p * 54;

      if (frameRef.current) {
        frameRef.current.style.transform = `scale3d(${frameScale}, 1, 1)`;
      }
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(${imgShiftX}px, 0, 0) scale(${imgScale})`;
      }
      if (runnersRef.current) {
        runnersRef.current.style.transform = `translate3d(${runnerShiftX}px, 0, 0)`;
      }
    };

    if (prefersReduced) {
      applyVisuals(1);
      return;
    }

    const tick = () => {
      const diff = targetRef.current - progressRef.current;
      if (Math.abs(diff) < 0.0008 || document.hidden) {
        progressRef.current = targetRef.current;
        applyVisuals(progressRef.current);
        rafRef.current = null;
        return;
      }
      progressRef.current += diff * 0.14;
      applyVisuals(progressRef.current);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const y = window.scrollY;
      targetRef.current = Math.min(1, Math.max(0, y / 380));
      if (rafRef.current === null && !document.hidden) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => {
      if (document.hidden && rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    // Apply initial poised state synchronously (zero idle loop on load)
    const initialP = Math.min(1, Math.max(0, window.scrollY / 380));
    progressRef.current = initialP;
    targetRef.current = initialP;
    applyVisuals(initialP);

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const onGust = () => {
      setGusting(true);
      window.setTimeout(() => setGusting(false), 2200);
    };
    window.addEventListener('anye:wind-gust', onGust);
    return () => window.removeEventListener('anye:wind-gust', onGust);
  }, []);

  return (
    <div ref={containerRef} className="w-full max-w-5xl mx-auto px-4 sm:px-8">
      {/* Concentric outer container: R_outer = 24px, Padding = 8px -> R_inner = 16px (BC-03) */}
      <div
        ref={frameRef}
        className="anye-surface-plate rounded-[24px] p-2 border origin-center"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="relative rounded-[16px] overflow-hidden aspect-[16/6] sm:aspect-[24/5] bg-[#1A201A]">
          {/* Windswept Prairie Horizon Photograph */}
          <img
            ref={imgRef}
            src="/images/wilderness-horizon.jpg"
            alt="无边无际的旷野草原与远处奔跑剪影"
            draggable={false}
            className="w-full h-full object-cover object-center block"
          />

          {/* Atmospheric dark scrim for high-contrast APCA legibility in both themes */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,19,16,0.82) 0%, rgba(16,19,16,0.34) 48%, rgba(16,19,16,0.72) 100%)',
            }}
          />

          {/* Tiny poetic running silhouettes along the distant grassland ridge */}
          <div
            ref={runnersRef}
            aria-hidden="true"
            className={`absolute bottom-[13%] left-[52%] sm:left-[56%] flex items-end gap-5 pointer-events-none ${
              gusting ? 'animate-runner-gust' : ''
            }`}
          >
            {/* Lead runner silhouette (tiny, restrained, atmospheric backlit ink) */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-85 drop-shadow-[0_1px_4px_rgba(220,235,212,0.35)]"
            >
              <circle cx="15.5" cy="5.5" r="1.9" fill="#172017" />
              <path
                d="M13.8 8.3l-2.6 2.9 2.9 2.4-1.4 5.2M11.6 11.4l-4.2-1.1M13.5 9.2l4.2 1.2M10.8 13.7l-4.1 3.7"
                stroke="#172017"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {/* Companion runner slightly further in the distance */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-65 -mb-0.5"
            >
              <circle cx="15.5" cy="5.5" r="2" fill="#1D271D" />
              <path
                d="M13.8 8.5l-2.7 2.8 2.8 2.5-1.6 4.8M11.5 11.4l-4-1.2M13.6 9.3l3.9 1.4M10.7 13.8l-3.9 3.5"
                stroke="#1D271D"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Crisp Editorial Overlay */}
          <div className="absolute inset-0 px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
            <div className="space-y-1 text-left">
              <div className="font-mono-meta text-xs tracking-[0.14em] uppercase text-[#DDE8D6]">
                ANCHOR × WILDERNESS
              </div>
              <p className="font-display-zh text-sm sm:text-lg text-[#F6F5F0] leading-snug">
                心有所安，志在旷野。向下滚动，推门迎风。
              </p>
            </div>

            <button
              type="button"
              onClick={onTriggerWind}
              className="anye-press min-h-[44px] sm:min-h-[36px] shrink-0 cursor-pointer"
              aria-label="吹一阵旷野的风（快捷键 W）"
            >
              <span className="anye-press-inner inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-meta bg-[#151A15]/85 text-[#F2F4EE] border border-[#B1CF9F]/45 hover:border-[#B1CF9F] transition-colors">
                <Wind className="w-3.5 h-3.5 text-[#B1CF9F]" />
                <span className="hidden sm:inline">吹一阵风 · W</span>
                <span className="sm:hidden">吹风</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
