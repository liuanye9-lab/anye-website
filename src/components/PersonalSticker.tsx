import React, { useState } from 'react';
import { PersonalStickerItem } from '../content/personalItems';

interface Props {
  item: PersonalStickerItem;
  active: boolean;
  windSway?: boolean;
  onSelect: () => void;
}

/* BC-17 & BC-18 compliant sticker:
   - Stationary outer button hit-box (never escapes cursor on hover)
   - Inner visual container receives smooth hover lift/rotation & wind sway
   - Zero infinite idle floating loops (paired with parent damped pointer parallax) */
export const PersonalSticker: React.FC<Props> = ({
  item,
  active,
  windSway = false,
  onSelect,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className="anye-press group relative min-w-[44px] min-h-[44px] flex flex-col items-center gap-2 p-2 cursor-pointer"
      aria-label={`${item.name} · ${item.story}`}
      aria-pressed={active}
    >
      <span
        className={`anye-press-inner block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108 group-hover:-translate-y-1 ${
          windSway ? 'animate-sticker-sway' : ''
        }`}
        style={{
          transform: active ? 'rotate(0deg) scale(1.06)' : `rotate(${item.rotation})`,
        }}
      >
        {!imgFailed ? (
          <img
            src={item.imagePath}
            alt={item.name}
            draggable={false}
            onError={() => setImgFailed(true)}
            className={`w-20 h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 object-contain transition-[filter] duration-300 ${
              active
                ? 'drop-shadow-[0_14px_24px_rgba(177,207,159,0.28)]'
                : 'drop-shadow-[0_14px_22px_rgba(0,0,0,0.42)] group-hover:drop-shadow-[0_18px_28px_rgba(0,0,0,0.52)]'
            }`}
          />
        ) : (
          <span
            className="w-20 h-20 xl:w-24 xl:h-24 rounded-[20px] border flex flex-col items-center justify-center gap-1"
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
        className={`px-3 py-1 rounded-full text-xs font-mono-meta border transition-opacity duration-200 whitespace-nowrap ${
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
