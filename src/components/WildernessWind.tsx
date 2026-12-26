import React, { useEffect, useState } from 'react';

interface GustMote {
  id: number;
  top: number;
  delay: number;
  duration: number;
  size: number;
  driftY: number;
  opacity: number;
}

const GUST_LINES = [
  { top: '26%', delay: 0.05, width: '36vw' },
  { top: '48%', delay: 0.22, width: '44vw' },
  { top: '71%', delay: 0.38, width: '32vw' },
];

/* Delicate, non-blocking 'Wilderness Wind Gust' Easter Egg overlay.
   Triggered by pressing 'W' or clicking '吹一阵旷野的风'. */
export const WildernessWind: React.FC = () => {
  const [gustKey, setGustKey] = useState(0);
  const [motes, setMotes] = useState<GustMote[]>([]);

  useEffect(() => {
    const onGust = () => {
      const nextKey = Date.now();
      setGustKey(nextKey);
      const batch: GustMote[] = Array.from({ length: 14 }, (_, idx) => ({
        id: nextKey + idx,
        top: 12 + ((idx * 6.4 + (idx % 3) * 4) % 76),
        delay: (idx % 5) * 0.11,
        duration: 1.85 + (idx % 4) * 0.28,
        size: idx % 3 === 0 ? 4 : 2.5,
        driftY: (idx % 2 === 0 ? -1 : 1) * (16 + (idx % 4) * 10),
        opacity: 0.35 + (idx % 3) * 0.18,
      }));
      setMotes(batch);
      window.setTimeout(() => {
        setMotes((curr) => (curr === batch ? [] : curr));
      }, 3000);
    };

    window.addEventListener('anye:wind-gust', onGust);
    return () => window.removeEventListener('anye:wind-gust', onGust);
  }, []);

  if (motes.length === 0) return null;

  return (
    <div
      key={gustKey}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none overflow-hidden"
    >
      {/* Ultra-faint silk wind ribbons */}
      {GUST_LINES.map((line, i) => (
        <span
          key={i}
          className="animate-wind-ribbon absolute left-0 h-px rounded-full"
          style={{
            top: line.top,
            width: line.width,
            animationDelay: `${line.delay}s`,
            background:
              'linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--accent-primary) 52%, transparent) 50%, transparent 100%)',
          }}
        />
      ))}

      {/* Luminous prairie dandelion / grass-seed light motes */}
      {motes.map((m) => (
        <span
          key={m.id}
          className="animate-wind-mote absolute -left-4 rounded-full"
          style={
            {
              top: `${m.top}%`,
              width: `${m.size}px`,
              height: `${m.size}px`,
              opacity: m.opacity,
              backgroundColor: 'var(--accent-primary)',
              boxShadow: '0 0 10px color-mix(in srgb, var(--accent-primary) 65%, transparent)',
              animationDelay: `${m.delay}s`,
              animationDuration: `${m.duration}s`,
              '--wy': `${m.driftY}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
