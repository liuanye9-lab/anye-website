import React, { useEffect, useRef, useState } from 'react';
import { Compass, Moon, Sparkles, Sun, Wind, X } from 'lucide-react';
import { ARTICLES, NOTES, PageId, WORKS } from '../content/siteData';

interface Props {
  theme: 'dark' | 'light';
  activePage: PageId;
  onNavigate: (page: PageId, detailId?: string) => void;
  onToggleTheme: () => void;
  onTriggerWind: () => void;
}

type PetMood = 'awake' | 'happy' | 'sleepy' | 'dragging' | 'breeze';

interface SparkleParticle {
  id: number;
  sx: number;
  left: number;
}

const WIND_PROVERBS = [
  '起风了！人生不是轨道，是无边无际、可以迎风奔跑的旷野。',
  '名字寄托着安居乐业，但我更想留住内心的锚，去旷野里野蛮生长。',
  '安是根，野是翼；自主地生活，自由地创造。',
  '迎着风往前跑吧，真正的答案不在书桌里，在真实世界的旷野里。',
];

const PAGE_GREETINGS: Record<PageId, string> = {
  home: '欢迎来到安野空间，按 W 可以吹一阵旷野的风，也可以点我抽一条碎碎念。',
  works: `这里记录了 ${WORKS.length} 项真实探索与实践，包括已上线的 form.LAY28.top 设计素材库。`,
  articles: '长文阅读模式：我会安静漂在角落，绝不打扰你的思考。',
  notes: '碎碎念是我最喜欢收集的灵感碎片，点我可以随机拾遗。',
  uses: '这里收着陪伴安野日常创造的真实物件、iPhone 历代贴纸墙和主力 AI 工具。',
  friends: '在 Bonjour 上认识更立体的安野，或者交换彼此的独立站。',
  about: '心有所安，志在旷野。欢迎带着一个真实问题来交流。',
};

export const OrblingCompanion: React.FC<Props> = ({
  theme,
  activePage,
  onNavigate,
  onToggleTheme,
  onTriggerWind,
}) => {
  const [mood, setMood] = useState<PetMood>('awake');
  const [bubble, setBubble] = useState<{ tag: string; text: string } | null>(null);
  const [petCount, setPetCount] = useState(0);
  const [noteIdx, setNoteIdx] = useState(0);
  const [squishing, setSquishing] = useState(false);
  // Start tucked as a compact pill on narrow mobile screens (< 640px) so it never overlaps stickers/text
  const [hidden, setHidden] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);

  // Subtle magnetic gaze tilt toward cursor
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  // Draggable offset relative to default bottom-right anchor
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ active: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const petRef = useRef<HTMLDivElement | null>(null);
  const prevTheme = useRef(theme);
  const prevPage = useRef(activePage);
  const bubbleTimer = useRef<number | null>(null);
  const idleTimer = useRef<number | null>(null);
  const sparkleId = useRef(1);

  const showBubble = (tag: string, text: string, ms = 5200) => {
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
      window.setTimeout(() => setSquishing(false), 480);
    });
  };

  // Gentle cursor gaze tracking + sleepy idle detection (26s without pointer movement)
  useEffect(() => {
    const resetIdle = () => {
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      setMood((m) => (m === 'sleepy' ? 'awake' : m));
      idleTimer.current = window.setTimeout(() => {
        setMood((m) => (m === 'dragging' ? m : 'sleepy'));
      }, 26000);
    };

    const onMove = (e: PointerEvent) => {
      resetIdle();
      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
          dragRef.current.moved = true;
          setMood('dragging');
        }
        // Keep comfortably within viewport bounds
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
          setMood('awake');
          triggerSquish();
          showBubble('光核小灵 · 落锚', '新坐标很舒服，我就先停在这里陪你。', 2800);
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

  // React warmly to pull-cord lamp switch (An / Ye cultural metaphor)
  useEffect(() => {
    if (prevTheme.current !== theme) {
      prevTheme.current = theme;
      setMood('happy');
      triggerSquish();
      spawnSparkles();
      if (theme === 'light') {
        showBubble('野 · 晨光旷野', '天亮了，走出书房，去无边无际的旷野吹吹风！', 4000);
      } else {
        showBubble('安 · 静夜灯下', '回到深墨工作室，稳住内在锚点，继续以终为始地创造。', 4000);
      }
      window.setTimeout(() => setMood('awake'), 1600);
    }
  }, [theme]);

  // React joyfully to wilderness wind gust ('W' easter egg)
  useEffect(() => {
    const onWind = () => {
      setHidden(false);
      setMood('breeze');
      triggerSquish();
      spawnSparkles();
      const quote = WIND_PROVERBS[Math.floor(Math.random() * WIND_PROVERBS.length)];
      showBubble('风起旷野 · WIND', quote, 4600);
      window.setTimeout(() => setMood('awake'), 2200);
    };
    window.addEventListener('anye:wind-gust', onWind);
    return () => window.removeEventListener('anye:wind-gust', onWind);
  }, []);

  // Subtle contextual whisper on page transitions (only if bubble wasn't just manually opened)
  useEffect(() => {
    if (prevPage.current !== activePage) {
      prevPage.current = activePage;
      setMenuOpen(false);
      triggerSquish();
      showBubble('光核小灵', PAGE_GREETINGS[activePage], 3800);
    }
  }, [activePage]);

  // External summon listener (e.g. clicking the mini Orbling cursor in Hero!)
  useEffect(() => {
    const onSummon = () => {
      setHidden(false);
      setMood('happy');
      triggerSquish();
      spawnSparkles();
      showBubble('光核小灵 · Orbling', '嗨！我是安野空间的守护光灵——可以拖动我、戳我抽碎碎念，或者一起拉灯切换夜航/暖白模式。', 5500);
      window.setTimeout(() => setMood('awake'), 1600);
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
        <img
          src="/images/mascot/xiao-ye-orbling.png"
          alt=""
          className="w-4 h-4 object-contain"
        />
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
    const nextCount = petCount + 1;
    setPetCount(nextCount);
    setMood('happy');
    triggerSquish();
    spawnSparkles();
    if (nextCount === 5) {
      showBubble(
        '解锁彩蛋 · 旷野同行者',
        '你已经和光核小灵击掌 5 次！愿你我都能心有所安、志在旷野，永远保有出发的自由。',
        7500
      );
      window.setTimeout(() => setMood('awake'), 1800);
      return;
    }
    const n = NOTES[noteIdx % NOTES.length];
    setNoteIdx((i) => i + 1);
    showBubble(`光核拾遗 #${nextCount} · ${n.topic}`, n.content, 6500);
    window.setTimeout(() => setMood('awake'), 1400);
  };

  const handleWander = () => {
    setMenuOpen(false);
    const pool: { page: PageId; id?: string }[] = [
      ...WORKS.map((w) => ({ page: 'works' as PageId, id: w.id })),
      ...ARTICLES.map((a) => ({ page: 'articles' as PageId, id: a.id })),
      { page: 'uses' },
      { page: 'notes' },
    ];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    onNavigate(pick.page, pick.id);
  };

  const moodLabel =
    mood === 'dragging'
      ? '移动锚点中…'
      : mood === 'breeze'
        ? '迎风奔跑中 ~'
        : mood === 'sleepy'
          ? '安静打盹中 zZ'
          : mood === 'happy'
            ? '灵感发光中 ✨'
            : theme === 'dark'
              ? '安 · 夜航陪伴'
              : '野 · 晨光陪伴';

  return (
    <div
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className="fixed bottom-4 right-4 sm:right-6 z-40 flex flex-col items-end gap-3 select-none"
    >
      {/* Speech Bubble */}
      {bubble && (
        <div
          className="max-w-[270px] sm:max-w-[305px] p-3.5 rounded-2xl border backdrop-blur-md shadow-xl animate-settle text-left space-y-2"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--bg-elevated) 92%, transparent)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono-meta">
            <span style={{ color: 'var(--accent-primary)' }}>{bubble.tag}</span>
            <button
              type="button"
              onClick={() => setBubble(null)}
              className="p-0.5 rounded cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
              aria-label="关闭气泡"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
          <p className="text-xs leading-[1.72]" style={{ color: 'var(--text-secondary)' }}>
            {bubble.text}
          </p>
        </div>
      )}

      {/* Compact Desktop Pet Action Dock (appears on toggle) */}
      {menuOpen && (
        <div
          className="p-1.5 rounded-2xl border backdrop-blur-md shadow-xl animate-settle flex items-center gap-1 text-[11px] font-mono-meta"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--bg-elevated) 95%, transparent)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-secondary)',
          }}
        >
          <button
            type="button"
            onClick={handlePetClick}
            className="px-2.5 py-1.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--accent-primary)]"
          >
            <Sparkles className="w-3 h-3" />
            <span>拾遗</span>
          </button>
          <button
            type="button"
            onClick={handleWander}
            className="px-2.5 py-1.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--accent-primary)]"
          >
            <Compass className="w-3 h-3" />
            <span>漫游</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onTriggerWind();
            }}
            className="px-2.5 py-1.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--accent-primary)]"
          >
            <Wind className="w-3 h-3" />
            <span>吹风</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onToggleTheme();
            }}
            className="px-2.5 py-1.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--accent-primary)]"
          >
            {theme === 'dark' ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
            <span>{theme === 'dark' ? '开灯' : '关灯'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setHidden(true);
            }}
            className="p-1.5 rounded-xl cursor-pointer transition-colors hover:bg-[var(--bg-surface)]"
            title="暂时收起"
            aria-label="暂时收起光核小灵"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Main Draggable & Pettable Orbling Figure */}
      <div
        ref={petRef}
        className="relative group flex flex-col items-end"
      >
        {/* Floating Sparkle Particles on Pet */}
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

        {/* Sleepy zZ indicator (Zero-Idle: static calm text, no infinite pulse) */}
        {mood === 'sleepy' && (
          <span
            className="font-mono-meta text-xs mr-2 opacity-85"
            style={{ color: 'var(--accent-primary)' }}
          >
            zZ
          </span>
        )}

        <div className="flex items-center gap-2">
          {/* Quick Pet Status Pill on Hover */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 min-h-[32px] px-3 py-1 rounded-full text-xs font-mono-meta border backdrop-blur-md cursor-pointer hover:border-[var(--accent-primary)]"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--bg-elevated) 92%, transparent)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            {moodLabel} · 菜单
          </button>

          {/* The Pure Original Orbling Desktop Pet (Zero-Idle when still, responsive on interaction!) */}
          <button
            type="button"
            onPointerDown={handlePointerDown}
            onClick={handlePetClick}
            onContextMenu={(e) => {
              e.preventDefault();
              setMenuOpen((o) => !o);
            }}
            title="点击摸一摸抽碎碎念 · 按住可拖动到任意角落 · 右键开桌宠菜单"
            aria-label="光核小灵 Orbling 桌宠（点击互动或拖动）"
            className={`relative w-[72px] h-[72px] sm:w-[80px] sm:h-[80px] flex items-center justify-center ${
              mood === 'dragging' ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Soft Ambient Glow Aura */}
            <span
              aria-hidden="true"
              className="absolute inset-2 rounded-full blur-xl transition-opacity duration-300"
              style={{
                backgroundColor:
                  mood === 'happy' || mood === 'breeze'
                    ? 'rgba(177, 207, 159, 0.42)'
                    : theme === 'dark'
                      ? 'rgba(177, 207, 159, 0.22)'
                      : 'rgba(59, 78, 51, 0.14)',
              }}
            />
            <div className="relative w-full h-full">
              <div
                className={`w-full h-full transition-transform duration-300 ${
                  squishing ? 'animate-orbling-squish' : ''
                }`}
                style={{
                  transform:
                    mood === 'dragging'
                      ? 'scale(1.06)'
                      : mood === 'breeze'
                        ? 'perspective(260px) rotateZ(12deg) translateX(6px) scale(1.06)'
                        : `perspective(260px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                <img
                  src="/images/mascot/xiao-ye-orbling.png"
                  alt="光核小灵 · Orbling"
                  draggable={false}
                  className={`w-full h-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)] transition-opacity duration-300 ${
                    mood === 'sleepy' ? 'opacity-80' : 'opacity-100'
                  }`}
                />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
