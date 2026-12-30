import React, { useState } from 'react';
import { PersonalStickerItem } from '../content/personalItems';

interface Props {
  item: PersonalStickerItem;
  active: boolean;
  compact?: boolean;
  onSelect: () => void;
}

/* BC-17 & BC-18 compliant floating 3D object sticker:
   - Stationary outer button hit-box (never escapes cursor on hover)
   - Inner visual container receives smooth hover lift/rotation */
export const PersonalSticker: React.FC<Props> = ({
  item,
  active,
  compact = false,
  onSelect,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const imgSizeClass = compact
    ? 'w-14 h-14 sm:w-16 sm:h-16'
    : 'w-20 h-20 xl:w-24 xl:h-24';

  return (
    <button
      type="button"
      onClick={onSelect}
      className="anye-press group relative min-w-[44px] min-h-[44px] inline-flex flex-col items-center justify-center p-2 cursor-pointer"
      aria-label={`${item.name} · ${item.story}`}
      aria-pressed={active}
    >
      <span
        className="anye-press-inner block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-translate-y-1"
        style={{
          transform: active ? 'rotate(0deg) scale(1.08)' : `rotate(${item.rotation})`,
        }}
      >
        {!imgFailed ? (
          <img
            src={item.imagePath}
            alt={item.name}
            draggable={false}
            onError={() => setImgFailed(true)}
            className={`${imgSizeClass} object-contain transition-[filter] duration-300 ${
              active
                ? 'drop-shadow-[0_14px_24px_rgba(177,207,159,0.36)]'
                : 'drop-shadow-[0_12px_20px_rgba(0,0,0,0.36)] group-hover:drop-shadow-[0_18px_28px_rgba(0,0,0,0.48)]'
            }`}
          />
        ) : (
          <span
            className={`${imgSizeClass} rounded-[20px] border flex flex-col items-center justify-center gap-1`}
            style={{
              background: `linear-gradient(145deg, ${item.accentTint}, var(--bg-elevated))`,
              borderColor: active ? 'var(--accent-primary)' : 'var(--border-strong)',
            }}
          >
            <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
              {item.badge}
            </span>
            <span className="text-xs font-medium text-[var(--text-primary)]">{item.name}</span>
          </span>
        )}
      </span>

      <span
        className={`pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-mono-meta border transition-opacity duration-200 whitespace-nowrap z-20 ${
          active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
        }`}
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: active ? 'var(--accent-primary)' : 'var(--border-strong)',
          color: 'var(--text-primary)',
        }}
      >
        {item.name}
      </span>
    </button>
  );
};
