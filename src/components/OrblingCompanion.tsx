import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  Grid2x2,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { NOTES, PageId } from '../content/siteData';

export type OrblingFormId = 'anchor' | 'wild' | 'spark' | 'rest';

interface Props {
  theme: 'dark' | 'light';
  activePage: PageId;
  hasActiveCase: boolean;
  onNavigate: (page: PageId, detailId?: string) => void;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onToggleGrid: () => void;
}

interface OrblingFormSpec {
  id: OrblingFormId;
  label: string;
  short: string;
  en: string;
  image: string;
  desc: string;
  auraDark: string;
  auraLight: string;
}

export const ORBLING_FORMS: Record<OrblingFormId, OrblingFormSpec> = {
  anchor: {
    id: 'anchor',
    label: '安 · 锚定态',
    short: '锚定',
    en: 'ANCHOR',
    image: '/images/mascot/xiao-ye-orbling.png',
    desc: '内在有根，稳态星环——适合深夜静思与聚焦秩序。',
    auraDark: 'rgba(181, 212, 163, 0.24)',
    auraLight: 'rgba(55, 75, 48, 0.16)',
  },
  wild: {
    id: 'wild',
    label: '野 · 旷野态',
    short: '旷野',
    en: 'WILD',
    image: '/images/mascot/orbling-wild.png',
    desc: '晨露双环，轻盈跃动——适合开启巡游与跨界漫游。',
    auraDark: 'rgba(164, 216, 178, 0.28)',
    auraLight: 'rgba(67, 108, 72, 0.20)',
  },
  spark: {
    id: 'spark',
    label: '思 · 共鸣态',
    short: '共鸣',
    en: 'SPARK',
    image: '/images/mascot/orbling-spark.png',
    desc: '暖金光核，三星环绕——在阅读深度案例与写作时点亮灵感。',
    auraDark: 'rgba(229, 193, 123, 0.28)',
    auraLight: 'rgba(180, 134, 58, 0.20)',
  },
  rest: {
    id: 'rest',
    label: '栖 · 静息态',
    short: '静息',
    en: 'REST',
    image: '/images/mascot/orbling-rest.png',
    desc: '闭目蓄能，低噪守候——不打扰你的长文阅读与片刻留白。',
    auraDark: 'rgba(155, 188, 162, 0.18)',
    auraLight: 'rgba(73, 104, 78, 0.14)',
  },
};

const FORM_LIST: OrblingFormId[] = ['anchor', 'wild', 'spark', 'rest'];

interface TelemetryState {
  an: number;
  ye: number;
  visitedPages: string[];
  interactions: number;
}

const STORAGE_KEY = 'anye-orbling-telemetry-v1';

function loadTelemetry(): TelemetryState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<TelemetryState>;
      return {
        an: Number(parsed.an) || 12,
        ye: Number(parsed.ye) || 15,
        visitedPages: Array.isArray(parsed.visitedPages) ? parsed.visitedPages : ['home'],
        interactions: Number(parsed.interactions) || 0,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { an: 12, ye: 15, visitedPages: ['home'], interactions: 0 };
}

function getResonanceRank(total: number): { level: string; title: string; nextAt: number } {
  if (total >= 100) return { level: 'Lv.MAX', title: '安野同行者', nextAt: 100 };
  if (total >= 65) return { level: 'Lv.3', title: '旷野知己', nextAt: 100 };
  if (total >= 35) return { level: 'Lv.2', title: '同频旅人', nextAt: 65 };
  return { level: 'Lv.1', title: '初遇访客', nextAt: 35 };
}

interface SparkleParticle {
  id: number;
  sx: number;
  left: number;
}

export const OrblingCompanion: React.FC<Props> = ({
  theme,
  activePage,
  hasActiveCase,
  onNavigate,
  onToggleTheme,
  onOpenCommand,
  onToggleGrid,
}) => {
  const [pinnedForm, setPinnedForm] = useState<OrblingFormId | null>(null);
  const [isSleepy, setIsSleepy] = useState(false);
  const [roaming, setRoaming] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [bubble, setBubble] = useState<{ tag: string; text: string } | null>(null);
  const [noteIdx, setNoteIdx] = useState(0);
  const [squishing, setSquishing] = useState(false);
  const [hidden, setHidden] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);
  const [telemetry, setTelemetry] = useState<TelemetryState>(loadTelemetry);

  // Subtle magnetic gaze tilt toward cursor
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  // Offset relative to default bottom-right anchor (used for drag & free roam)
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const petRef = useRef<HTMLDivElement | null>(null);
  const prevTheme = useRef(theme);
  const prevPage = useRef(activePage);
  const bubbleTimer = useRef<number | null>(null);
  const idleTimer = useRef<number | null>(null);
  const sparkleId = useRef(1);

  // Derive active form automatically from context unless manually pinned
  const autoForm: OrblingFormId = isSleepy
    ? 'rest'
    : hasActiveCase || activePage === 'articles' || activePage === 'works'
      ? 'spark'
      : roaming || theme === 'light'
        ? 'wild'
        : 'anchor';

  const activeFormId: OrblingFormId = pinnedForm ?? autoForm;
  const activeForm = ORBLING_FORMS[activeFormId];

  const persistTelemetry = (updater: (prev: TelemetryState) => TelemetryState) => {
    setTelemetry((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const showBubble = (tag: string, text: string, ms = 4800) => {
    if (bubbleTimer.current) window.clearTimeout(bubbleTimer.current);
    setBubble({ tag, text });
    bubbleTimer.current = window.setTimeout(() => setBubble(null), ms);
  };

  const spawnSparkles = () => {
    const batch: SparkleParticle[] = [-22, -6, 12, 24].map((sx, idx) => ({
      id: sparkleId.current++,
      sx,
      left: 26 + idx * 14,
    }));
    setSparkles((prev) => [...prev, ...batch]);
    window.setTimeout(() => {
      setSparkles((prev) => prev.filter((p) => !batch.some((b) => b.id === p.id)));
    }, 820);
  };

  const triggerSquish = () => {
    setSquishing(false);
    window.requestAnimationFrame(() => {
      setSquishing(true);
      window.setTimeout(() => setSquishing(false), 440);
    });
  };

  // Record real page exploration telemetry
  useEffect(() => {
    if (prevPage.current !== activePage) {
      prevPage.current = activePage;
      setConsoleOpen(false);
      triggerSquish();
      persistTelemetry((prev) => {
        const visited = prev.visitedPages.includes(activePage)
          ? prev.visitedPages
          : [...prev.visitedPages, activePage];
        const isAnPage = activePage === 'articles' || activePage === 'about' || activePage === 'notes';
        return {
          ...prev,
          an: Math.min(100, prev.an + (isAnPage ? 6 : 2)),
          ye: Math.min(100, prev.ye + (isAnPage ? 2 : 6)),
          visitedPages: visited,
        };
      });
    }
  }, [activePage]);

  // Record deep case exploration
  useEffect(() => {
    if (hasActiveCase) {
      persistTelemetry((prev) => ({ ...prev, an: Math.min(100, prev.an + 5) }));
    }
  }, [hasActiveCase]);

  // React to theme pull-cord switch
  useEffect(() => {
    if (prevTheme.current !== theme) {
      prevTheme.current = theme;
      setPinnedForm(null); // Return to auto-adaptive form on dawn/twilight switch
      triggerSquish();
      spawnSparkles();
      persistTelemetry((prev) => ({
        ...prev,
        an: Math.min(100, prev.an + (theme === 'dark' ? 5 : 1)),
        ye: Math.min(100, prev.ye + (theme === 'light' ? 6 : 1)),
      }));
      if (theme === 'light') {
        showBubble('野 · 旷野态觉醒', '晨光漫过山脊，双环展开，随时准备出发。', 3800);
      } else {
        showBubble('安 · 锚定态归位', '夜色落定，稳住内心秩序，以终为始。', 3800);
      }
    }
  }, [theme]);

  // Gentle cursor gaze tracking + sleepy idle detection (26s)
  useEffect(() => {
    const resetIdle = () => {
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      setIsSleepy(false);
      idleTimer.current = window.setTimeout(() => {
        setIsSleepy(true);
      }, 26000);
    };

    const onMove = (e: PointerEvent) => {
      resetIdle();
      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
          dragRef.current.moved = true;
          setRoaming(false);
        }
        const maxLeft = -(window.innerWidth - 110);
        const maxUp = -(window.innerHeight - 140);
        setOffset({
          x: Math.min(12, Math.max(maxLeft, dragRef.current.origX + dx)),
          y: Math.min(12, Math.max(maxUp, dragRef.current.origY + dy)),
        });
        return;
      }

      if (!petRef.current) return;
      const rect = petRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 360));
      setTilt({ rx: -ny * 10, ry: nx * 12 });
    };

    const onUp = () => {
      if (dragRef.current.active) {
        const wasMoved = dragRef.current.moved;
        dragRef.current.active = false;
        if (wasMoved) {
          triggerSquish();
          showBubble('光核小灵 · 新锚点', '已在此处落锚，随时听候调遣。', 2600);
        }
      }
    };

    resetIdle();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      if (bubbleTimer.current) window.clearTimeout(bubbleTimer.current);
    };
  }, []);

  // Optional Free-Roam Desktop Pet Mode (OFF by default -> Zero-Idle compliant!)
  useEffect(() => {
    if (!roaming) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRoaming(false);
      return;
    }

    let step = 0;
    const glideNext = () => {
      if (document.hidden || dragRef.current.active || consoleOpen) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const waypoints = [
        { x: -Math.round(vw * 0.14), y: -Math.round(vh * 0.16) },
        { x: -Math.round(vw * 0.34), y: -24 },
        { x: -Math.round(vw * 0.68), y: -Math.round(vh * 0.12) },
        { x: 0, y: 0 },
      ];
      const next = waypoints[step % waypoints.length];
      step += 1;
      setOffset(next);
    };

    glideNext();
    const timer = window.setInterval(glideNext, 5400);
    return () => window.clearInterval(timer);
  }, [roaming, consoleOpen]);

  // External summon listener
  useEffect(() => {
    const onSummon = () => {
      setHidden(false);
      setConsoleOpen(true);
      triggerSquish();
      spawnSparkles();
    };
    window.addEventListener('orbling:summon', onSummon);
    return () => window.removeEventListener('orbling:summon', onSummon);
  }, []);

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => {
          setHidden(false);
          triggerSquish();
          spawnSparkles();
        }}
        title="唤出光核小灵 · Orbling"
        className="fixed bottom-4 right-4 z-30 min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full text-xs font-mono-meta border backdrop-blur-md cursor-pointer transition-colors hover:border-[var(--accent-primary)] inline-flex items-center gap-2"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-primary)',
        }}
      >
        <img src={activeForm.image} alt="" className="w-5 h-5 object-contain" />
        <span>光核小灵</span>
      </button>
    );
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePetClick = () => {
    if (dragRef.current.moved) return;
    triggerSquish();
    spawnSparkles();
    persistTelemetry((prev) => ({
      ...prev,
      ye: Math.min(100, prev.ye + 3),
      interactions: prev.interactions + 1,
    }));
    setConsoleOpen((open) => !open);
  };

  const handlePickNote = () => {
    const n = NOTES[noteIdx % NOTES.length];
    setNoteIdx((i) => i + 1);
    triggerSquish();
    spawnSparkles();
    persistTelemetry((prev) => ({
      ...prev,
      an: Math.min(100, prev.an + 4),
      interactions: prev.interactions + 1,
    }));
    showBubble(`灵感拾遗 · ${n.topic}`, n.content, 6000);
  };

  const handleSelectForm = (id: OrblingFormId) => {
    setPinnedForm(id);
    if (id !== 'wild') setRoaming(false);
    triggerSquish();
    spawnSparkles();
    showBubble(ORBLING_FORMS[id].label, ORBLING_FORMS[id].desc, 3600);
  };

  const handleToggleRoam = () => {
    const next = !roaming;
    setRoaming(next);
    if (next) {
      setPinnedForm('wild');
      setConsoleOpen(false);
      showBubble('野 · 自由巡游启动', '已展开双环沿页面自由漫游，随时点我或拖拽落锚。', 3800);
    } else {
      setOffset({ x: 0, y: 0 });
      showBubble('安 · 归位落锚', '已回到右下角锚点，安静陪你浏览。', 2600);
    }
  };

  const totalScore = Math.round((telemetry.an + telemetry.ye) / 2);
  const rank = getResonanceRank(totalScore);

  return (
    <div
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: dragRef.current.active
          ? 'none'
          : roaming
            ? 'transform 2200ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 420ms var(--ease-poised)',
      }}
      className="fixed bottom-4 right-4 sm:right-6 z-40 flex flex-col items-end gap-3 select-none"
    >
      {/* Speech Bubble */}
      {bubble && !consoleOpen && (
        <div
          className="max-w-[272px] sm:max-w-[312px] p-4 rounded-[20px] border anye-glass-chrome shadow-xl animate-settle text-left flex flex-col gap-2"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <div className="flex items-center justify-between gap-2 text-xs font-mono-meta">
            <span style={{ color: 'var(--accent-primary)' }}>{bubble.tag}</span>
            <button
              type="button"
              onClick={() => setBubble(null)}
              className="min-w-[28px] min-h-[28px] rounded-full inline-flex items-center justify-center cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
              aria-label="关闭气泡"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs leading-[1.75] text-pretty-zh" style={{ color: 'var(--text-primary)' }}>
            {bubble.text}
          </p>
        </div>
      )}

      {/* Orbling Multi-Form & Utility Command Console */}
      {consoleOpen && (
        <div
          role="dialog"
          aria-label="光核小灵控制台"
          className="w-[300px] sm:w-[328px] p-4 rounded-[24px] border anye-glass-chrome animate-sheet-in flex flex-col gap-4"
          style={{
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-sheet)',
          }}
        >
          {/* Console Header: Active Form + Rank */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <img src={activeForm.image} alt="" className="w-6 h-6 object-contain shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-medium text-[var(--text-primary)] truncate">
                  光核小灵 · {activeForm.label}
                </span>
                <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                  {rank.level} {rank.title}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setConsoleOpen(false)}
              aria-label="收起小灵面板"
              className="anye-state-layer min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Real An / Ye Resonance Attributes */}
          <div
            className="p-3 rounded-[16px] border flex flex-col gap-2 text-xs font-mono-meta"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between">
              <span style={{ color: 'var(--text-secondary)' }}>安 · 沉静阅读</span>
              <span style={{ color: 'var(--accent-primary)' }}>{telemetry.an}%</span>
            </div>
            <div className="h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <div
                className="h-full origin-left rounded-full"
                style={{
                  transform: `scaleX(${telemetry.an / 100})`,
                  backgroundColor: 'var(--accent-primary)',
                }}
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span style={{ color: 'var(--text-secondary)' }}>野 · 旷野探索</span>
              <span style={{ color: 'var(--accent-primary)' }}>{telemetry.ye}%</span>
            </div>
            <div className="h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <div
                className="h-full origin-left rounded-full"
                style={{
                  transform: `scaleX(${telemetry.ye / 100})`,
                  backgroundColor: 'var(--accent-primary)',
                }}
              />
            </div>

            <div className="pt-1 flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
              <span>已探索板块 {telemetry.visitedPages.length}/7</span>
              <span>互动 {telemetry.interactions} 次</span>
            </div>
          </div>

          {/* 4-Form Morphing Selector */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-mono-meta">
              <span style={{ color: 'var(--text-muted)' }}>形态变换 · MORPH</span>
              {pinnedForm && (
                <button
                  type="button"
                  onClick={() => setPinnedForm(null)}
                  className="cursor-pointer hover:text-[var(--accent-primary)]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  恢复自动感应
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {FORM_LIST.map((fid) => {
                const f = ORBLING_FORMS[fid];
                const isSelected = activeFormId === fid;
                return (
                  <button
                    key={fid}
                    type="button"
                    onClick={() => handleSelectForm(fid)}
                    aria-pressed={isSelected}
                    className="anye-state-layer min-h-[56px] p-2 rounded-[12px] border flex flex-col items-center justify-center gap-1 cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? 'var(--bg-accent-subtle)' : 'var(--bg-surface)',
                      borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    }}
                  >
                    <img src={f.image} alt={f.label} className="w-7 h-7 object-contain" />
                    <span
                      className="text-xs font-medium"
                      style={{ color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)' }}
                    >
                      {f.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Utility Powers */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setConsoleOpen(false);
                onOpenCommand();
              }}
              className="anye-press col-span-2 min-h-[44px] sm:min-h-[40px] cursor-pointer"
            >
              <span
                className="anye-press-inner w-full h-full px-4 py-2 rounded-[12px] inline-flex items-center justify-between font-medium"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  <span>全站速搜 · 15 秒认识安野</span>
                </span>
                <span className="font-mono-meta text-xs">⌘K</span>
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleRoam}
              className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-3 py-2 rounded-[12px] border inline-flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: roaming ? 'var(--bg-accent-subtle)' : 'var(--bg-surface)',
                borderColor: roaming ? 'var(--accent-primary)' : 'var(--border-subtle)',
                color: roaming ? 'var(--accent-primary)' : 'var(--text-primary)',
              }}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{roaming ? '归位落锚' : '自由巡游'}</span>
            </button>

            <button
              type="button"
              onClick={handlePickNote}
              className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-3 py-2 rounded-[12px] border inline-flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>灵感拾遗</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setConsoleOpen(false);
                onToggleTheme();
              }}
              className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-3 py-2 rounded-[12px] border inline-flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{theme === 'dark' ? '切晨光' : '切暮夜'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onToggleGrid();
                setConsoleOpen(false);
              }}
              className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-3 py-2 rounded-[12px] border inline-flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <Grid2x2 className="w-3.5 h-3.5" />
              <span>建筑栅格</span>
            </button>
          </div>

          <div className="flex items-center justify-between text-xs font-mono-meta pt-1" style={{ color: 'var(--text-muted)' }}>
            <button
              type="button"
              onClick={() => {
                setConsoleOpen(false);
                onNavigate('works');
              }}
              className="cursor-pointer hover:text-[var(--accent-primary)]"
            >
              去逛作品 →
            </button>
            <button
              type="button"
              onClick={() => {
                setConsoleOpen(false);
                setRoaming(false);
                setHidden(true);
              }}
              className="cursor-pointer hover:text-[var(--text-primary)]"
            >
              暂时收起
            </button>
          </div>
        </div>
      )}

      {/* Main Draggable & Morphing Orbling Avatar */}
      <div ref={petRef} className="relative group flex flex-col items-end">
        {/* Floating Sparkles on Morph / Pet */}
        <div className="pointer-events-none absolute -top-2 inset-x-0 h-10 overflow-visible">
          {sparkles.map((p) => (
            <span
              key={p.id}
              className="animate-sparkle absolute bottom-0 w-1.5 h-1.5 rounded-full"
              style={
                {
                  left: `${p.left}%`,
                  backgroundColor: 'var(--accent-primary)',
                  boxShadow: '0 0 8px var(--accent-primary)',
                  '--sx': `${p.sx}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <button
          type="button"
          onPointerDown={handlePointerDown}
          onClick={handlePetClick}
          aria-expanded={consoleOpen}
          aria-label={`光核小灵（${activeForm.label}）：点击打开形态与速搜控制台，可拖拽移动`}
          title={`光核小灵 · ${activeForm.label}（点击展开形态与 ⌘K 速搜，拖拽可落锚）`}
          className={`relative w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing ${
            squishing ? 'animate-orbling-squish' : ''
          }`}
        >
          {/* Soft form-responsive atmospheric aura */}
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-full blur-md pointer-events-none transition-colors duration-500"
            style={{
              backgroundColor: theme === 'dark' ? activeForm.auraDark : activeForm.auraLight,
            }}
          />
          <img
            src={activeForm.image}
            alt={activeForm.label}
            draggable={false}
            style={{
              transform: `perspective(240px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 160ms ease-out',
            }}
            className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.38)]"
          />
        </button>
      </div>
    </div>
  );
};
