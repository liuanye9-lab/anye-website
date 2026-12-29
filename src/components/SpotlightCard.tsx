import React, { useRef } from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Apple Studio × M3 Expressive Tactile Spotlight Surface.
 * - Tracks pointer coordinates smoothly on hover ONLY (zero idle rAF, zero layout shift).
 * - Renders a restrained sage-ivory optical sheen across the surface like brushed glass.
 */
export const SpotlightCard: React.FC<Props> = ({ children, className = '', style }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty('--spot-x', `${x}px`);
    ref.current.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={`anye-spotlight ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};
