import React, { useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

interface Props {
  theme: 'dark' | 'light';
  soundEnabled: boolean;
  onToggle: (origin?: { x: number; y: number }) => void;
  onFollowSystem: () => void;
}

function playSoftClick() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.055);
  } catch {
    // Ignore audio context restriction
  }
}

export const PullCordLamp: React.FC<Props> = ({
  theme,
  soundEnabled,
  onToggle,
  onFollowSystem,
}) => {
  const [pulling, setPulling] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const bulbRef = useRef<HTMLSpanElement | null>(null);
  const holdTimer = useRef<number | null>(null);
  const longPressed = useRef(false);

  const handlePointerDown = () => {
    longPressed.current = false;
    holdTimer.current = window.setTimeout(() => {
      longPressed.current = true;
      setPulling(true);
      if (soundEnabled) playSoftClick();
      setRippleKey((k) => k + 1);
      onFollowSystem();
      window.setTimeout(() => setPulling(false), 180);
    }, 550);
  };

  const clearHold = () => {
    if (holdTimer.current) {
      window.clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
  };

  const handleClick = () => {
    clearHold();
    if (longPressed.current) return;
    const rect = bulbRef.current?.getBoundingClientRect();
    const origin = rect
      ? { x: Math.round(rect.left + rect.width / 2), y: Math.round(rect.top + rect.height / 2) }
      : undefined;
    setPulling(true);
    if (soundEnabled) playSoftClick();
    setRippleKey((k) => k + 1);
    window.setTimeout(() => {
      onToggle(origin);
      setPulling(false);
    }, 110);
  };

  const isDark = theme === 'dark';

  return (
    <div className="fixed top-14 right-4 sm:right-8 z-40 flex flex-col items-center select-none">
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerUp={clearHold}
        onPointerLeave={clearHold}
        onClick={handleClick}
        title={isDark ? '安 · 静夜灯下 — 拉灯前往「野 · 晨光旷野」（长按跟随系统）' : '野 · 晨光旷野 — 关灯回到「安 · 静夜灯下」（长按跟随系统）'}
        aria-label={isDark ? '开灯切换至晨光旷野暖白模式' : '关灯切换至静夜墨黑深色模式'}
        className={`lamp-cord-button group flex flex-col items-center cursor-pointer ${
          pulling ? 'is-pulling' : ''
        }`}
      >
        <span
          className="block w-px h-8 sm:h-11 transition-colors"
          style={{ backgroundColor: 'var(--border-strong)' }}
        />
        <span className="relative flex items-center justify-center">
          {rippleKey > 0 && (
            <span
              key={rippleKey}
              aria-hidden="true"
              className="animate-lamp-ripple absolute inset-0 rounded-full border pointer-events-none"
              style={{
                borderColor: isDark ? '#53664A' : '#E5C17B',
              }}
            />
          )}
          <span
            ref={bulbRef}
            className="relative w-11 h-11 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border transition-colors duration-200"
            style={{
              backgroundColor: isDark ? '#222721' : '#FAF9F6',
              borderColor: isDark ? '#455143' : '#C9C5BC',
              boxShadow: isDark
                ? '0 0 18px rgba(229, 193, 123, 0.24), 0 4px 12px rgba(0, 0, 0, 0.35)'
                : '0 4px 14px rgba(23, 25, 23, 0.08)',
            }}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#E5C17B] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
            ) : (
              <Moon className="w-4 h-4 text-[#3B4E33] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
            )}
          </span>
        </span>
      </button>
    </div>
  );
};
