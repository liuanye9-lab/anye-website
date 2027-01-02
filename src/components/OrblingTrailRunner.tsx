import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Compass, Search, Sun, Moon, X } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../content/siteData';
import { triggerPrairieGust } from '../utils/prairieBus';

interface Props {
  activePage: PageId;
  theme: 'dark' | 'light';
  onNavigate: (page: PageId, detailId?: string) => void;
  onOpenCase: (workId: string) => void;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

interface HomeAct {
  id: string;
  num: string;
  label: string;
  whisper: string;
}

const HOME_ACTS: HomeAct[] = [
  { id: 'anye-hero', num: '00', label: '起点', whisper: '正站在旷野起点，向下滑就一起往前跑。' },
  { id: 'anye-manifesto', num: '01', label: '安野', whisper: '试着拖一下「安 ↔ 野」滑杆，草原的风会跟着变。' },
  { id: 'anye-timeline', num: '02', label: '轨迹', whisper: '正在穿越冰雪大世界、发布会与出书的高光现场。' },
  { id: 'anye-now', num: '03', label: '正在做', whisper: 'Personal OS、小叶和设计素材库都在持续打磨。' },
  { id: 'anye-works', num: '04', label: '作品', whisper: '从原型到真实企业交付，每件都有复盘。' },
  { id: 'anye-thinking', num: '05', label: '思考', whisper: '边走边记，把想清楚的事留在长文和碎碎念里。' },
  { id: 'anye-vision', num: '06', label: '愿景', whisper: '心有所安，志在旷野——欢迎同频的朋友直接来聊。' },
];

const PAGE_WHISPERS: Record<PageId, string> = {
  home: '沿着草原星轨陪你一路往前跑。',
  works: '这里收着 8 项真实实践与原型，点开任意卡片看完整复盘。',
  articles: '长文区风会轻一点，适合安安静静读完一篇思考。',
  notes: '碎碎念像路边随手记下的风声切片，随时更新。',
  uses: '从 AI 工作台到 iPhone 6 → 17，都是陪伴创造的顺手工具。',
  friends: '旷野里并不孤单，这里放着同频的朋友与我的 Bonjour 名片。',
  about: '关于我、为什么叫「安野」，以及完整的人生时间轴都在这里。',
};

const RAIL_TRAVEL_PX = 196;

/**
 * Trail-Running Translucent Jade Orbling (初代光核小灵 · 旷野伴行领航)
 * - Desktop xl+: rides a minimal luminous journey rail along the right prairie margin,
 *   gliding smoothly with scroll progress & leaning into running momentum (Zero-Idle when still!).
 * - Below xl / Mobile: sleek compact floating jade orb button at bottom-right clearing all content.
 */
export const OrblingTrailRunner: React.FC<Props> = ({
  activePage,
  theme,
  onNavigate,
  onOpenCase,
  onToggleTheme,
  onOpenCommand,
}) => {
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeActIdx, setActiveActIdx] = useState(0);
  const [squishing, setSquishing] = useState(false);
  const [sparkles, setSparkles] = useState<number[]>([]);

  const desktopOrbRef = useRef<HTMLButtonElement | null>(null);
  const mobileOrbRef = useRef<HTMLButtonElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setPanelOpen(false);
    setActiveActIdx(0);
  }, [activePage]);

  // Passive scroll listener throttled by one-shot rAF — ZERO idle CPU when stationary!
  useEffect(() => {
    let rafPending = false;
    let prevY = window.scrollY || 0;
    let settleTimer: number | null = null;

    const update = () => {
      rafPending = false;
      const doc = document.documentElement;
      const sy = window.scrollY || 0;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const prog = Math.max(0, Math.min(1, sy / max));

      const delta = sy - prevY;
      prevY = sy;
      // Dynamic forward lean while running (clamped cleanly to +-15deg)
      const tilt = Math.max(-15, Math.min(15, delta * 0.28));

      if (desktopOrbRef.current) {
        const yPx = prog * RAIL_TRAVEL_PX;
        desktopOrbRef.current.style.transform = `translate3d(0, ${yPx.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
      }
      if (mobileOrbRef.current) {
        mobileOrbRef.current.style.transform = `rotate(${(tilt * 0.8).toFixed(1)}deg)`;
      }
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${Math.max(0.04, prog).toFixed(4)})`;
      }

      // Settle back upright shortly after scroll stops (zero idle loop)
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        if (desktopOrbRef.current) {
          const curDoc = document.documentElement;
          const curMax = Math.max(1, curDoc.scrollHeight - window.innerHeight);
          const curProg = Math.max(0, Math.min(1, (window.scrollY || 0) / curMax));
          desktopOrbRef.current.style.transform = `translate3d(0, ${(curProg * RAIL_TRAVEL_PX).toFixed(1)}px, 0) rotate(0deg)`;
        }
        if (mobileOrbRef.current) {
          mobileOrbRef.current.style.transform = 'rotate(0deg)';
        }
      }, 150);

      // Track active chapter on HomePage
      if (activePage === 'home') {
        const vh = window.innerHeight || 900;
        let current = 0;
        for (let i = 0; i < HOME_ACTS.length; i++) {
          const el = document.getElementById(HOME_ACTS[i].id);
          if (el && el.getBoundingClientRect().top <= vh * 0.48) {
            current = i;
          }
        }
        setActiveActIdx(current);
      }
    };

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (settleTimer !== null) window.clearTimeout(settleTimer);
    };
  }, [activePage]);

  const handleClickOrb = () => {
    setSquishing(true);
    setSparkles([Date.now(), Date.now() + 1, Date.now() + 2]);
    triggerPrairieGust(0.55);
    setPanelOpen((prev) => !prev);
    window.setTimeout(() => setSquishing(false), 420);
    window.setTimeout(() => setSparkles([]), 720);
  };

  const jumpToHomeAct = (id: string) => {
    triggerPrairieGust(0.8);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentWhisper =
    activePage === 'home'
      ? HOME_ACTS[activeActIdx]?.whisper ?? PAGE_WHISPERS.home
      : PAGE_WHISPERS[activePage];

  const currentChapterLabel =
    activePage === 'home'
      ? `${HOME_ACTS[activeActIdx]?.num ?? '00'} · ${HOME_ACTS[activeActIdx]?.label ?? '起点'}`
      : NAV_ITEMS.find((n) => n.id === activePage)?.label ?? '安野空间';

  const nextPageIdx = (NAV_ITEMS.findIndex((n) => n.id === activePage) + 1) % NAV_ITEMS.length;
  const nextPage = NAV_ITEMS[nextPageIdx];

  const renderPanel = (positionClass: string) =>
    panelOpen ? (
      <div
        role="dialog"
        aria-label="光核小灵伴行导览"
        className={`${positionClass} w-72 rounded-[22px] border p-4 anye-glass-chrome flex flex-col gap-3 animate-settle shadow-2xl`}
        style={{ borderColor: 'var(--border-strong)' }}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/mascot/xiao-ye-orbling.png"
              alt="光核小灵"
              className="w-7 h-7 object-contain"
            />
            <div className="flex flex-col">
              <span className="text-xs font-medium text-[var(--text-primary)]">
                光核小灵 · 伴行领航
              </span>
              <span className="text-xs font-mono-meta" style={{ color: 'var(--accent-primary)' }}>
                {currentChapterLabel}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPanelOpen(false)}
            aria-label="关闭小灵导览"
            className="min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center cursor-pointer anye-state-layer"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p
          className="text-xs leading-relaxed text-pretty-zh"
          style={{ color: 'var(--text-secondary)' }}
        >
          {currentWhisper}
        </p>

        <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
          <button
            type="button"
            onClick={() => {
              onToggleTheme();
              triggerPrairieGust(0.7);
            }}
            className="anye-state-layer min-h-[40px] px-3 py-2 rounded-xl border inline-flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--surface-low)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            ) : (
              <Moon className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            )}
            <span>{theme === 'dark' ? '切晨光' : '切暮夜'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPanelOpen(false);
              onOpenCommand();
            }}
            className="anye-state-layer min-h-[40px] px-3 py-2 rounded-xl border inline-flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--surface-low)',
              color: 'var(--text-primary)',
            }}
          >
            <Search className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>速览 ⌘K</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPanelOpen(false);
              onOpenCase('xiao-ye');
            }}
            className="anye-state-layer min-h-[40px] px-3 py-2 rounded-xl border inline-flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--surface-low)',
              color: 'var(--text-primary)',
            }}
          >
            <Compass className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>认识小叶</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPanelOpen(false);
              triggerPrairieGust(0.9);
              onNavigate(nextPage.id);
            }}
            className="anye-state-layer min-h-[40px] px-3 py-2 rounded-xl border inline-flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              borderColor: 'var(--accent-primary)',
              backgroundColor: 'var(--bg-accent-subtle)',
              color: 'var(--accent-primary)',
            }}
          >
            <span>去{nextPage.label}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    ) : null;

  return (
    <>
      {/* ========================================================================
          DESKTOP XL+: RIGHT MARGIN PRAIRIE JOURNEY RAIL + RUNNING JADE ORBLING
          Clear of center max-w-5xl content and clear of top-right pull-cord lamp.
          ======================================================================== */}
      <aside
        aria-label="旷野旅程星轨与光核小灵"
        className="hidden xl:flex fixed right-3 2xl:right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 select-none"
      >
        {renderPanel('absolute right-24 top-1/2 -translate-y-1/2')}

        <div className="relative flex items-center gap-3">
          {/* Chapter Beacon Dots (clickable smooth glide!) */}
          <div className="flex flex-col justify-between h-[228px] py-1">
            {(activePage === 'home' ? HOME_ACTS : NAV_ITEMS).map((item, idx) => {
              const isActive =
                activePage === 'home'
                  ? idx === activeActIdx
                  : item.id === activePage;
              const label = 'num' in item ? `${item.num} ${item.label}` : item.label;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    activePage === 'home'
                      ? jumpToHomeAct(item.id)
                      : (triggerPrairieGust(0.8), onNavigate(item.id as PageId))
                  }
                  title={label}
                  aria-label={`跳转到 ${label}`}
                  className="group min-w-[32px] min-h-[32px] flex items-center justify-end gap-2 cursor-pointer"
                >
                  <span
                    className={`font-mono-meta text-xs transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)' }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="rounded-full transition-all duration-200"
                    style={{
                      width: isActive ? 8 : 5,
                      height: isActive ? 8 : 5,
                      backgroundColor: isActive ? 'var(--accent-primary)' : 'var(--border-strong)',
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Vertical Luminous Trail Spine + Running Translucent Jade Orbling */}
          <div className="relative w-12 h-[240px] flex justify-center">
            <div
              className="w-[2px] h-full rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--border-subtle)' }}
            >
              <div
                ref={railFillRef}
                className="w-full h-full origin-top will-change-transform"
                style={{
                  transform: 'scaleY(0.05)',
                  background: 'linear-gradient(180deg, var(--accent-primary), #D9E8CE)',
                }}
              />
            </div>

            <button
              ref={desktopOrbRef}
              type="button"
              onClick={handleClickOrb}
              aria-label="打开光核小灵伴行导览"
              aria-expanded={panelOpen}
              className="absolute top-0 left-1/2 -ml-6 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-150 will-change-transform"
              style={{ transform: 'translate3d(0, 0px, 0)' }}
            >
              <span
                className={`relative w-11 h-11 rounded-full flex items-center justify-center ${
                  squishing ? 'animate-orbling-squish' : ''
                }`}
              >
                <img
                  src="/images/mascot/xiao-ye-orbling.png"
                  alt="光核小灵"
                  draggable={false}
                  className="w-11 h-11 object-contain drop-shadow-[0_6px_14px_rgba(165,204,148,0.42)]"
                />
                {sparkles.map((id, idx) => (
                  <span
                    key={id}
                    aria-hidden="true"
                    className="animate-sparkle absolute top-1 left-1/2 w-1.5 h-1.5 rounded-full pointer-events-none"
                    style={
                      {
                        backgroundColor: 'var(--accent-primary)',
                        '--sx': `${(idx - 1) * 14}px`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* ========================================================================
          MOBILE / TABLET (< xl): FLOATING BOTTOM-RIGHT JADE ORBLING COMPANION
          ======================================================================== */}
      <div className="xl:hidden fixed bottom-5 right-4 z-40">
        {renderPanel('absolute bottom-16 right-0')}

        <button
          ref={mobileOrbRef}
          type="button"
          onClick={handleClickOrb}
          aria-label="打开光核小灵伴行导览"
          aria-expanded={panelOpen}
          className="anye-glass-chrome min-w-[52px] min-h-[52px] w-[52px] h-[52px] rounded-full border flex items-center justify-center cursor-pointer shadow-lg transition-transform duration-150"
          style={{ borderColor: panelOpen ? 'var(--accent-primary)' : 'var(--border-strong)' }}
        >
          <span className={squishing ? 'animate-orbling-squish inline-flex' : 'inline-flex'}>
            <img
              src="/images/mascot/xiao-ye-orbling.png"
              alt="光核小灵"
              draggable={false}
              className="w-10 h-10 object-contain drop-shadow-[0_4px_10px_rgba(165,204,148,0.36)]"
            />
          </span>
        </button>
      </div>
    </>
  );
};
