import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface SegmentOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface Props<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: 'sm' | 'md';
  variant?: 'accent' | 'surface';
}

/**
 * Apple HIG Segmented Control × Material Design 3 Expressive Sliding Pill.
 * - Animates exclusively via GPU compositor `clip-path: inset(... round 16px)`
 *   (zero layout reflow, zero border-radius distortion, multi-line safe).
 * - Stationary outer hit-boxes (BC-17), >= 44px touch targets on mobile (BC-12).
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'md',
  variant = 'surface',
}: Props<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const [clipInset, setClipInset] = useState<string | null>(null);
  const [hasMeasured, setHasMeasured] = useState(false);

  const measure = useCallback(() => {
    const container = containerRef.current;
    const activeBtn = btnRefs.current.get(value);
    if (!container || !activeBtn) return;
    const cw = container.clientWidth;
    const ch = container.clientHeight;
    if (cw <= 0 || ch <= 0) return;

    const top = activeBtn.offsetTop;
    const left = activeBtn.offsetLeft;
    const right = Math.max(0, cw - (left + activeBtn.offsetWidth));
    const bottom = Math.max(0, ch - (top + activeBtn.offsetHeight));
    setClipInset(`inset(${top}px ${right}px ${bottom}px ${left}px round 16px)`);
  }, [value]);

  useLayoutEffect(() => {
    measure();
    const raf = window.requestAnimationFrame(() => setHasMeasured(true));
    return () => window.cancelAnimationFrame(raf);
  }, [measure, options.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, [measure]);

  const isAccent = variant === 'accent';

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className="relative inline-flex flex-wrap items-center p-1 rounded-[20px] border gap-1"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Pure Compositor Clip-Path Spring Pill Indicator */}
      {clipInset && (
        <span
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            clipPath: clipInset,
            transition: hasMeasured ? 'clip-path 340ms var(--ease-spring)' : 'none',
            backgroundColor: isAccent ? 'var(--accent-primary)' : 'var(--bg-surface)',
          }}
        />
      )}

      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              if (el) btnRefs.current.set(opt.id, el);
              else btnRefs.current.delete(opt.id);
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 whitespace-nowrap rounded-[16px] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200 ${
              size === 'sm'
                ? 'min-h-[44px] sm:min-h-[36px] px-4 text-xs'
                : 'min-h-[44px] sm:min-h-[36px] px-4 text-xs sm:text-[13px]'
            }`}
            style={{
              backgroundColor: active
                ? isAccent
                  ? 'var(--accent-primary)'
                  : 'var(--bg-surface)'
                : 'transparent',
              color: active
                ? isAccent
                  ? 'var(--text-on-accent)'
                  : 'var(--text-primary)'
                : 'var(--text-secondary)',
              fontWeight: active ? 500 : 400,
            }}
          >
            <span>{opt.label}</span>
            {typeof opt.count === 'number' && (
              <span
                className="font-mono-meta text-xs"
                style={{
                  color: active
                    ? isAccent
                      ? 'var(--text-on-accent)'
                      : 'var(--accent-primary)'
                    : 'var(--text-muted)',
                }}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
