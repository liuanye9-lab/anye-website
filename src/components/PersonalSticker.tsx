import React, { useState } from 'react';
import { PersonalStickerItem } from '../content/personalItems';

interface Props {
  item: PersonalStickerItem;
  active: boolean;
  floatDelayClass?: string;
  onSelect: () => void;
}

export const PersonalSticker: React.FC<Props> = ({
  item,
  active,
  floatDelayClass = 'animate-float-slow',
  onSelect,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={active ? '' : floatDelayClass}>
      <button
        type="button"
        onClick={onSelect}
        style={{
          transform: `rotate(${active ? '0deg' : item.rotation})`,
        }}
        className="group relative flex flex-col items-center cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-112 hover:-translate-y-1.5 hover:rotate-0 focus-visible:outline-none"
        aria-label={`${item.name} · ${item.story}`}
      >
        {!imgFailed ? (
          <img
            src={item.imagePath}
            alt={item.name}
            draggable={false}
            onError={() => setImgFailed(true)}
            className={`w-24 h-24 xl:w-28 xl:h-28 object-contain transition-all duration-300 ${
              active
                ? 'drop-shadow-[0_18px_28px_rgba(148,179,131,0.35)] scale-105'
                : 'drop-shadow-[0_14px_24px_rgba(0,0,0,0.44)] group-hover:drop-shadow-[0_20px_30px_rgba(0,0,0,0.52)]'
            }`}
          />
        ) : (
          <div
            className="w-20 h-20 xl:w-24 xl:h-24 rounded-[22px] border flex flex-col items-center justify-center gap-1.5 backdrop-blur-md shadow-[0_14px_30px_rgba(0,0,0,0.28)] transition-all duration-300"
            style={{
              background: `linear-gradient(145deg, ${item.accentTint}, var(--bg-elevated))`,
              borderColor: active ? 'var(--accent-primary)' : 'var(--border-strong)',
            }}
          >
            <span
              className="font-mono-meta text-[9px] tracking-[0.18em]"
              style={{ color: 'var(--accent-primary)' }}
            >
              {item.badge}
            </span>
            <span className="text-xs font-medium text-[var(--text-primary)]">{item.name}</span>
          </div>
        )}

        <span
          className={`mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-meta border transition-all duration-200 whitespace-nowrap ${
            active
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'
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
    </div>
  );
};
