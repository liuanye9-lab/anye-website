import React, { useEffect, useRef, useState } from 'react';
import { Wind } from 'lucide-react';

interface Props {
  onTriggerWind: () => void;
}

/* Authored Kinetic Moment (Core 05 §1):
   Cinema-scale '破界入旷野' — Near-full-bleed horizon stage expanding outward on native scroll,
   carrying 3 layered micro-scale backlit running silhouettes striding freely across the distant ridge.
   - Pure GPU transforms only (zero layout reflow, zero scrolljacking)
   - Strict Zero-Idle discipline: rAF runs ONLY while catching up to scroll target, then terminates */
export const WildernessHorizonPortal: React.FC<Props> = ({ onTriggerWind }) => {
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
      // Smoothly expand from poised Anchor frame (0.90) to boundless Wilderness (1.00)
      const frameScale = 0.90 + p * 0.10;
      const imgScale = 1.03 + p * 0.11;
      const imgShiftX = p * -18;
      const runnerShiftX = p * 74;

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
      targetRef.current = Math.min(1, Math.max(0, window.scrollY / 400));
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

    const initialP = Math.min(1, Math.max(0, window.scrollY / 400));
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
    <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8">
      {/* Concentric outer container: R_outer = 28px, Padding = 8px -> R_inner = 20px (BC-03 exact) */}
      <div
        ref={frameRef}
        className="anye-surface-plate rounded-[28px] p-2 border origin-center"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="relative rounded-[20px] overflow-hidden aspect-[16/7] sm:aspect-[24/6] bg-[#181E18]">
          {/* Windswept Prairie Horizon Photograph */}
          <img
            ref={imgRef}
            src="/images/wilderness-horizon.jpg"
            alt="无边无际的旷野草原与远处奔跑剪影"
            draggable={false}
            className="w-full h-full object-cover object-center block"
          />

          {/* Layered Dusk/Dawn Atmospheric Scrim (preserves luminous golden sky + APCA text contrast) */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(14,17,14,0.82) 0%, rgba(14,17,14,0.22) 48%, rgba(14,17,14,0.68) 100%)',
            }}
          />

          {/* Three layered micro-scale backlit running silhouettes along the distant grassland crest */}
          <div
            ref={runnersRef}
            aria-hidden="true"
            className={`absolute bottom-[12%] left-[48%] sm:left-[53%] flex items-end gap-6 pointer-events-none ${
              gusting ? 'animate-runner-gust' : ''
            }`}
          >
            {/* Lead runner */}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-90 drop-shadow-[0_1px_4px_rgba(230,242,222,0.4)]"
            >
              <circle cx="15.5" cy="5.5" r="1.9" fill="#141C14" />
              <path
                d="M13.8 8.3l-2.6 2.9 2.9 2.4-1.4 5.2M11.6 11.4l-4.2-1.1M13.5 9.2l4.2 1.2M10.8 13.7l-4.1 3.7"
                stroke="#141C14"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {/* Second runner slightly behind */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-72"
            >
              <circle cx="15.5" cy="5.5" r="2" fill="#1A241A" />
              <path
                d="M13.8 8.5l-2.7 2.8 2.8 2.5-1.6 4.8M11.5 11.4l-4-1.2M13.6 9.3l3.9 1.4M10.7 13.8l-3.9 3.5"
                stroke="#1A241A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {/* Distant third runner on the far ridge */}
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              className="hidden sm:block opacity-55"
            >
              <circle cx="15.5" cy="5.5" r="2.2" fill="#202B20" />
              <path
                d="M13.8 8.5l-2.7 2.8 2.8 2.5-1.6 4.8M11.5 11.4l-4-1.2M13.6 9.3l3.9 1.4M10.7 13.8l-3.9 3.5"
                stroke="#202B20"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Crisp Editorial Overlay in KingHwaOldSong + Source Serif 4 */}
          <div className="absolute inset-0 px-6 sm:px-10 py-4 flex items-center justify-between gap-4">
            <div className="flex flex-col gap-1 text-left">
              <span className="font-mono-meta text-xs tracking-[0.16em] uppercase text-[#DCE9D4]">
                ANCHOR × WILDERNESS
              </span>
              <p className="font-display-zh text-lg sm:text-2xl text-[#F7F6F1] leading-snug">
                心有所安，志在旷野。
              </p>
              <span className="hidden sm:inline text-xs text-[#E4ECE0]">
                向下滚动，让视野从书房锚点奔向无边草原。
              </span>
            </div>

            <button
              type="button"
              onClick={onTriggerWind}
              className="anye-press min-h-[44px] sm:min-h-[40px] shrink-0 cursor-pointer"
              aria-label="吹一阵旷野的风（快捷键 W）"
            >
              <span className="anye-press-inner inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-meta bg-[#131813]/85 text-[#F4F6F0] border border-[#B5D4A3]/50 hover:border-[#B5D4A3] transition-colors">
                <Wind className="w-4 h-4 text-[#B5D4A3]" />
                <span className="hidden sm:inline">吹一阵旷野的风 · W</span>
                <span className="sm:hidden">吹风</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
