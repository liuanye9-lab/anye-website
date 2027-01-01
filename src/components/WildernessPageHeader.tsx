import React from 'react';

export type HorizonVantage =
  | 'works'
  | 'articles'
  | 'notes'
  | 'uses'
  | 'friends'
  | 'about';

interface Props {
  theme: 'dark' | 'light';
  vantage: HorizonVantage;
  index: string;
  enLabel: string;
  title: string;
  subtitle: string;
  /** Short editorial coordinate tag on the right */
  coordinate: string;
  /** Optional inline accent element beside title (e.g. AnyeSignature on About) */
  titleExtra?: React.ReactNode;
}

/**
 * Unified Pure Editorial Page Header shared across all 6 subpages.
 * Replaces conflicting full-bleed photographic banners with one calm, cohesive
 * gallery language echoing Anye's Brand Visual Board (Anchor × Open Field).
 */
export const WildernessPageHeader: React.FC<Props> = ({
  theme,
  index,
  enLabel,
  title,
  subtitle,
  coordinate,
  titleExtra,
}) => {
  const isDark = theme === 'dark';
  const arcStroke = isDark ? 'rgba(181, 212, 163, 0.14)' : 'rgba(83, 102, 74, 0.18)';
  const lineStroke = isDark ? 'rgba(244, 243, 238, 0.05)' : 'rgba(23, 25, 23, 0.06)';

  return (
    <section
      className="relative w-full overflow-hidden border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Whisper-quiet brand anchor-to-field corner motif (shared DNA across all subpages) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 240"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute top-0 right-0 h-full w-1/2 pointer-events-none select-none opacity-80"
      >
        <circle cx="520" cy="128" r="36" fill="none" stroke={arcStroke} strokeWidth="1" />
        <circle cx="520" cy="128" r="96" fill="none" stroke={lineStroke} strokeWidth="1" />
        <path
          d="M 520 128 C 560 126, 595 82, 640 36"
          fill="none"
          stroke={arcStroke}
          strokeWidth="1"
        />
        <circle
          cx="520"
          cy="128"
          r="3"
          fill={isDark ? '#B5D4A3' : '#53664A'}
          opacity="0.7"
        />
      </svg>

      {/* Poised Editorial Header Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12 flex flex-col gap-5 animate-settle">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-meta">
          <span className="inline-flex items-center gap-2" style={{ color: 'var(--accent-primary)' }}>
            <span>{index}</span>
            <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>/</span>
            <span>{enLabel}</span>
          </span>

          <span style={{ color: 'var(--text-muted)' }}>
            {coordinate}
          </span>
        </div>

        <div className="flex flex-col gap-3 max-w-2xl">
          <div className="flex flex-wrap items-end gap-4">
            <h1
              className="font-display-zh text-3xl sm:text-5xl font-normal tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {title}
            </h1>
            {titleExtra}
          </div>
          <p
            className="text-sm sm:text-base leading-[1.85] text-pretty-zh"
            style={{ color: 'var(--text-secondary)' }}
          >
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
};
