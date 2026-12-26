import React, { useState } from 'react';
import { WorkItem } from '../content/siteData';

const COVER_META: Record<
  WorkItem['visualMotif'],
  { gradientDark: string; gradientLight: string; label: string; imagePath: string }
> = {
  orbit: {
    gradientDark: 'radial-gradient(circle at 72% 34%, rgba(148,179,131,0.34), rgba(29,32,29,0.96) 66%)',
    gradientLight: 'radial-gradient(circle at 72% 34%, rgba(83,102,74,0.22), rgba(236,233,226,0.98) 68%)',
    label: 'HUMAN OS · AGENT OS · HARNESS',
    imagePath: '/images/works/personal-os.jpg',
  },
  node: {
    gradientDark: 'radial-gradient(circle at 35% 40%, rgba(148,179,131,0.30), rgba(26,29,26,0.98) 65%)',
    gradientLight: 'radial-gradient(circle at 35% 40%, rgba(111,135,99,0.24), rgba(236,233,226,0.98) 68%)',
    label: 'XIAO YE · MEMORY & CONTEXT',
    imagePath: '/images/works/xiao-ye.jpg',
  },
  library: {
    gradientDark: 'radial-gradient(circle at 70% 30%, rgba(148,179,131,0.36), rgba(25,28,25,0.98) 65%)',
    gradientLight: 'radial-gradient(circle at 70% 30%, rgba(83,102,74,0.24), rgba(236,233,226,0.98) 68%)',
    label: 'FORM.LAY28.TOP · DESIGN LIBRARY',
    imagePath: '/images/works/form-lay28.jpg',
  },
  flow: {
    gradientDark: 'radial-gradient(circle at 65% 65%, rgba(214,169,108,0.22), rgba(29,32,29,0.97) 68%)',
    gradientLight: 'radial-gradient(circle at 65% 65%, rgba(186,144,86,0.20), rgba(236,233,226,0.98) 68%)',
    label: 'ENTERPRISE AI · FIELD DIAGNOSIS',
    imagePath: '/images/works/enterprise-ai.jpg',
  },
  grid: {
    gradientDark: 'radial-gradient(circle at 50% 30%, rgba(148,179,131,0.25), rgba(25,28,25,0.98) 70%)',
    gradientLight: 'radial-gradient(circle at 50% 30%, rgba(83,102,74,0.18), rgba(236,233,226,0.98) 70%)',
    label: 'FEISHU · ORG COLLABORATION',
    imagePath: '/images/works/feishu-ai.jpg',
  },
  harness: {
    gradientDark: 'radial-gradient(circle at 76% 42%, rgba(148,179,131,0.32), rgba(28,31,28,0.98) 64%)',
    gradientLight: 'radial-gradient(circle at 76% 42%, rgba(83,102,74,0.20), rgba(236,233,226,0.98) 66%)',
    label: 'AI CODING · SKILLS PIPELINE',
    imagePath: '/images/works/ai-coding-skills.jpg',
  },
  vault: {
    gradientDark: 'radial-gradient(circle at 30% 60%, rgba(165,178,152,0.24), rgba(26,29,26,0.98) 66%)',
    gradientLight: 'radial-gradient(circle at 30% 60%, rgba(83,102,74,0.18), rgba(236,233,226,0.98) 68%)',
    label: 'COGNITIVE ASSETS · ARCHIVE',
    imagePath: '/images/works/cognitive-vault.jpg',
  },
  space: {
    gradientDark: 'radial-gradient(circle at 50% 70%, rgba(214,169,108,0.22), rgba(27,30,27,0.98) 68%)',
    gradientLight: 'radial-gradient(circle at 50% 70%, rgba(186,144,86,0.18), rgba(236,233,226,0.98) 68%)',
    label: 'OPC · SHARED SPACE RESEARCH',
    imagePath: '/images/works/opc-space.jpg',
  },
};

/* Renders AI-generated cover artwork (/images/works/*.jpg) automatically once available,
   with a refined atmospheric editorial plate fallback (zero wireframe SVGs). */
export const WorkMotif: React.FC<{ motif: WorkItem['visualMotif']; title?: string }> = ({
  motif,
  title = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const meta = COVER_META[motif];

  return (
    <div
      className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border transition-colors"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {!imgFailed ? (
        <img
          src={meta.imagePath}
          alt={title || meta.label}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover block"
        />
      ) : (
        <div
          className="w-full h-full relative flex flex-col justify-between p-5 sm:p-6"
          style={{
            backgroundImage:
              typeof document !== 'undefined' &&
              document.documentElement.getAttribute('data-theme') === 'light'
                ? meta.gradientLight
                : meta.gradientDark,
          }}
        >
          {/* Quiet horizon light film */}
          <div
            className="absolute inset-x-0 top-1/2 h-px opacity-25"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          />
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-meta" style={{ color: 'var(--text-muted)' }}>
            <span>{meta.label}</span>
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            />
          </div>
          <div className="relative z-10 flex items-end justify-between">
            <span
              className="font-display-en italic text-xl sm:text-2xl opacity-75"
              style={{ color: 'var(--text-primary)' }}
            >
              {title}
            </span>
            <span className="font-mono-meta text-[10px] opacity-65" style={{ color: 'var(--text-muted)' }}>
              ARTWORK SLOT · AI COVER READY
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
