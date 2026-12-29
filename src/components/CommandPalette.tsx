import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Compass, FileText, Hash, Search, Sparkles, Wrench, X } from 'lucide-react';
import {
  ARTICLES,
  NAV_ITEMS,
  NOTES,
  PageId,
  USES_SECTIONS,
  WORKS,
} from '../content/siteData';
import { OrblingMini } from './OrblingElements';

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, detailId?: string) => void;
  onOpenCase: (workId: string) => void;
  onToggleTheme: () => void;
}

interface SearchEntry {
  id: string;
  kind: 'page' | 'work' | 'article' | 'note' | 'tool';
  badge: string;
  title: string;
  subtitle: string;
  keywords: string;
  action: () => void;
}

const QUICK_QA: { id: string; q: string; a: string; ctaLabel: string; page: PageId; detailId?: string }[] = [
  {
    id: 'who',
    q: '15 秒认识安野是谁？',
    a: '安野（Anye / Lay），从设计出发，走向 AI、商业与组织。正在构建 Personal OS、个人 Agent 小叶与设计素材库 form.LAY28.top，把思考变成可验证的真实产品。',
    ctaLabel: '读「关于安野」',
    page: 'about',
  },
  {
    id: 'anye',
    q: '「安」与「野」怎么理解？',
    a: '安是内在有根（独立判断、自我秩序、以终为始），野是向外无界（打破单一标签、国际化视野、去无边旷野奔跑创造）。安是根，野是翼。',
    ctaLabel: '回首页看坐标',
    page: 'home',
  },
  {
    id: 'now',
    q: '目前主线在做什么？',
    a: '三条主线：① Personal OS 人-Agent 协作底座原型迭代；② 研究 AI 时代的商业化与组织生产关系；③ 持续经营安野空间与设计素材库 form.LAY28.top。',
    ctaLabel: '看 Personal OS 拆解',
    page: 'works',
    detailId: 'personal-os',
  },
  {
    id: 'connect',
    q: '适合聊什么 / 怎么联系？',
    a: '欢迎带着一个真实问题来聊 AI 产品、Agent 工作流、设计体系或企业 AI 诊断；也欢迎用具体反例挑战我的观点。可直接访问 Bonjour 数字名片（Lay - 社区 Builder）或添加微信 Lay--28。',
    ctaLabel: '前往名片与联系方式',
    page: 'friends',
  },
];

export const CommandPalette: React.FC<Props> = ({
  open,
  onClose,
  onNavigate,
  onOpenCase,
  onToggleTheme,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeQaId, setActiveQaId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];

    for (const w of WORKS) {
      entries.push({
        id: `work-${w.id}`,
        kind: 'work',
        badge: `作品 ${w.index}`,
        title: w.title,
        subtitle: w.oneLiner,
        keywords: `${w.title} ${w.subtitle} ${w.oneLiner} ${w.tags.join(' ')} ${w.role}`,
        action: () => {
          onClose();
          onOpenCase(w.id);
        },
      });
    }

    for (const a of ARTICLES) {
      entries.push({
        id: `art-${a.id}`,
        kind: 'article',
        badge: `文章 · ${a.category}`,
        title: a.title,
        subtitle: a.excerpt,
        keywords: `${a.title} ${a.category} ${a.excerpt}`,
        action: () => {
          onClose();
          onNavigate('articles', a.id);
        },
      });
    }

    for (const n of NOTES) {
      entries.push({
        id: `note-${n.id}`,
        kind: 'note',
        badge: `碎碎念 · ${n.topic}`,
        title: n.content.slice(0, 44) + (n.content.length > 44 ? '…' : ''),
        subtitle: `${n.date} · ${n.topic}`,
        keywords: `${n.topic} ${n.content}`,
        action: () => {
          onClose();
          onNavigate('notes');
        },
      });
    }

    for (const sec of USES_SECTIONS) {
      for (const t of sec.items) {
        entries.push({
          id: `tool-${t.name}`,
          kind: 'tool',
          badge: `在用 · ${t.role}`,
          title: t.name,
          subtitle: t.usage,
          keywords: `${t.name} ${t.role} ${t.usage}`,
          action: () => {
            onClose();
            onNavigate('uses');
          },
        });
      }
    }

    for (const nav of NAV_ITEMS) {
      entries.push({
        id: `page-${nav.id}`,
        kind: 'page',
        badge: `页面 ${nav.index}`,
        title: `${nav.label} · ${nav.en}`,
        subtitle: `前往「${nav.label}」板块`,
        keywords: `${nav.label} ${nav.en} ${nav.index}`,
        action: () => {
          onClose();
          onNavigate(nav.id);
        },
      });
    }

    return entries;
  }, [onClose, onNavigate, onOpenCase]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 8);
    return allEntries
      .filter((e) => e.keywords.toLowerCase().includes(q))
      .slice(0, 10);
  }, [allEntries, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length > 0 ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length > 0 ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].action();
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
  }, [open, filtered, selectedIdx, onClose]);

  if (!open) return null;

  const activeQa = activeQaId ? QUICK_QA.find((item) => item.id === activeQaId) : null;

  const iconFor = (kind: SearchEntry['kind']) => {
    if (kind === 'work') return <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />;
    if (kind === 'article') return <FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />;
    if (kind === 'note') return <Hash className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />;
    if (kind === 'tool') return <Wrench className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />;
    return <Compass className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="光核小灵全局速搜与安野向导"
    >
      <div
        className="fixed inset-0 animate-backdrop-in"
        style={{ backgroundColor: 'var(--surface-scrim)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="animate-sheet-in relative z-10 w-full max-w-2xl rounded-[24px] border overflow-hidden flex flex-col max-h-[78vh]"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-sheet)',
        }}
      >
        {/* Search Input Header (>= 16px font floor to prevent iOS zoom, BC-12) */}
        <div
          className="px-5 py-4 border-b flex items-center gap-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value.trim()) setActiveQaId(null);
            }}
            placeholder="搜索作品、文章、碎碎念、工具，或问小灵…"
            aria-label="全站搜索"
            className="flex-1 bg-transparent text-base outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭搜索面板"
            className="anye-state-layer min-w-[44px] min-h-[44px] sm:min-w-[32px] sm:min-h-[32px] rounded-full inline-flex items-center justify-center cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 15-Second Anye Guide (Ask Orbling Quick Pills) */}
        {!query.trim() && (
          <div
            className="px-5 py-4 border-b flex flex-col gap-3"
            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-low)' }}
          >
            <div className="flex items-center justify-between text-xs font-mono-meta">
              <span className="inline-flex items-center gap-2" style={{ color: 'var(--accent-primary)' }}>
                <OrblingMini size={16} />
                <span>ASK 小灵 · 15 秒认识安野</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onToggleTheme();
                }}
                className="anye-state-layer px-3 py-1 rounded-full text-xs cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                切换暮夜 / 晨光
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {QUICK_QA.map((item) => {
                const active = activeQaId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveQaId(active ? null : item.id)}
                    className="anye-state-layer min-h-[44px] sm:min-h-[32px] px-3 py-1 rounded-full border text-xs cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--bg-accent-subtle)' : 'var(--bg-surface)',
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {item.q}
                  </button>
                );
              })}
            </div>

            {activeQa && (
              <div
                key={activeQa.id}
                className="p-4 rounded-[16px] border flex flex-col gap-3 animate-settle"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <p className="text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-primary)' }}>
                  {activeQa.a}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (activeQa.page === 'works' && activeQa.detailId) {
                      onOpenCase(activeQa.detailId);
                    } else {
                      onNavigate(activeQa.page, activeQa.detailId);
                    }
                  }}
                  className="self-start inline-flex items-center gap-2 text-xs font-medium cursor-pointer"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <span>{activeQa.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Instant Search Results */}
        <div className="overflow-y-auto p-3 flex flex-col gap-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center flex flex-col items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
              <OrblingMini size={28} />
              <span>没有找到与「{query}」直接相关的内容，试试搜 Personal OS、最小知识集或飞书。</span>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.action}
                  className="w-full px-4 py-3 rounded-[16px] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                  }}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-1">{iconFor(item.kind)}</span>
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {item.title}
                      </span>
                      <span className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    className="font-mono-meta text-xs shrink-0 px-2 py-1 rounded-full"
                    style={{
                      backgroundColor: active ? 'var(--bg-accent-subtle)' : 'transparent',
                      color: active ? 'var(--accent-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {item.badge}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div
          className="px-5 py-3 border-t flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          <span>↑↓ 选择 · ENTER 直达 · ESC 关闭</span>
          <span>⌘K / CTRL+K</span>
        </div>
      </div>
    </div>
  );
};
