import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { WORKS, WorkItem } from '../content/siteData';
import { WorkMotif } from './WorkMotif';
import { OrblingMini } from './OrblingElements';

interface Props {
  work: WorkItem | null;
  onClose: () => void;
  onSelectWork: (id: string) => void;
}

/**
 * Apple HIG Editorial Modal Sheet × M3 Expressive Case Study Presentation.
 * - Full focus-restore & scroll-lock cleanup (BC-12 / BC-15).
 * - Esc & backdrop dismiss, direct Prev/Next case navigation.
 */
export const WorkCaseSheet: React.FC<Props> = ({ work, onClose, onSelectWork }) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const sheetScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!work) return;

    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into sheet cleanly
    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [work, onClose]);

  useEffect(() => {
    if (work && sheetScrollRef.current) {
      sheetScrollRef.current.scrollTop = 0;
    }
  }, [work?.id]);

  if (!work) return null;

  const idx = WORKS.findIndex((w) => w.id === work.id);
  const prevWork = idx > 0 ? WORKS[idx - 1] : WORKS[WORKS.length - 1];
  const nextWork = idx < WORKS.length - 1 ? WORKS[idx + 1] : WORKS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-sheet-title"
    >
      {/* Dimmed Backdrop Scrim */}
      <div
        className="fixed inset-0 animate-backdrop-in"
        style={{ backgroundColor: 'var(--surface-scrim)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Apple HIG Sheet Container */}
      <div
        ref={sheetScrollRef}
        className="animate-sheet-in relative z-10 w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto rounded-t-[24px] sm:rounded-[24px] border flex flex-col"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-sheet)',
        }}
      >
        {/* Sticky Apple Liquid Glass Header */}
        <div
          className="sticky top-0 z-20 px-4 sm:px-8 py-4 border-b anye-glass-chrome flex items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-meta text-xs shrink-0" style={{ color: 'var(--accent-primary)' }}>
              CASE {work.index} / 0{WORKS.length}
            </span>
            <span className="hidden sm:inline text-xs font-mono-meta truncate" style={{ color: 'var(--text-muted)' }}>
              · {work.role} · {work.year}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {work.url && (
              <a
                href={work.url}
                target="_blank"
                rel="noreferrer"
                className="anye-press min-h-[44px] sm:min-h-[36px] inline-flex items-center"
              >
                <span
                  className="anye-press-inner inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--text-on-accent)',
                  }}
                >
                  <span>访问线上站点</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="关闭案例详情"
              className="anye-state-layer min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-full border inline-flex items-center justify-center cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sheet Body */}
        <div className="p-6 sm:p-8 flex flex-col gap-8">
          {/* Editorial Title Header */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-meta">
              <span
                className="px-3 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--bg-accent-subtle)',
                  color: 'var(--accent-primary)',
                }}
              >
                {work.status}
              </span>
              {work.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <h2
                id="case-sheet-title"
                className="font-display-zh text-3xl sm:text-4xl font-normal text-[var(--text-primary)] inline-flex items-center gap-3"
              >
                <span>{work.title}</span>
                {work.id === 'xiao-ye' && <OrblingMini size={26} />}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {work.oneLiner}
              </p>
            </div>
          </div>

          {/* Museum Sculpture Cover Plate */}
          <div className="overflow-hidden rounded-[20px]">
            <WorkMotif motif={work.visualMotif} title={work.title} />
          </div>

          {/* Chapter 01 & 02: Core Proposition vs First-Principles Judgment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section
              className="anye-surface-plate p-6 rounded-[20px] flex flex-col gap-3 border"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between text-xs font-mono-meta">
                <span style={{ color: 'var(--text-muted)' }}>01 · THE QUESTION</span>
                <span style={{ color: 'var(--accent-primary)' }}>核心命题</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {work.proposition}
              </p>
            </section>

            <section
              className="anye-surface-plate p-6 rounded-[20px] flex flex-col gap-3 border"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between text-xs font-mono-meta">
                <span style={{ color: 'var(--text-muted)' }}>02 · THE INSIGHT</span>
                <span style={{ color: 'var(--accent-primary)' }}>破局判断</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {work.judgment}
              </p>
            </section>
          </div>

          {/* Chapter 03: Structured 3-Pillar Architecture Breakdown */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs font-mono-meta">
              <span className="text-[var(--text-primary)] font-sans text-sm font-medium">系统拆解与关键路径</span>
              <span style={{ color: 'var(--text-muted)' }}>03 · ARCHITECTURE</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {work.architecture.map((step) => (
                <div
                  key={step.label}
                  className="anye-surface-low p-5 rounded-[16px] border flex flex-col gap-2"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                    {step.label}
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-medium text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Editorial Pull-Quote + Honest Reality Edge */}
          <section
            className="anye-surface-elevated p-6 sm:p-7 rounded-[20px] border flex flex-col gap-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {work.highlight && (
              <blockquote className="font-display-zh text-xl sm:text-2xl leading-snug text-[var(--text-primary)]">
                「{work.highlight}」
              </blockquote>
            )}
            <div className="flex flex-col gap-1.5 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                04 · HONEST EDGE · 当前进展与诚实边界
              </span>
              <p className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {work.reality}
              </p>
            </div>
          </section>

          {/* Prev / Next Case Switcher */}
          <footer
            className="pt-5 border-t flex items-center justify-between gap-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() => onSelectWork(prevWork.id)}
              className="anye-state-layer min-h-[44px] px-3.5 py-2 rounded-[12px] inline-flex items-center gap-2 text-xs sm:text-sm cursor-pointer text-left"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-[130px] sm:max-w-[220px]">{prevWork.title}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectWork(nextWork.id)}
              className="anye-state-layer min-h-[44px] px-3.5 py-2 rounded-[12px] inline-flex items-center gap-2 text-xs sm:text-sm cursor-pointer text-right"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span className="truncate max-w-[130px] sm:max-w-[220px]">{nextWork.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
};
