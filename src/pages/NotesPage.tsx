import React, { useState } from 'react';
import { Shuffle } from 'lucide-react';
import { NOTES } from '../content/siteData';
import { OrblingMini } from '../components/OrblingElements';
import { SegmentedControl } from '../components/SegmentedControl';
import { WildernessPageHeader } from '../components/WildernessPageHeader';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  theme: 'dark' | 'light';
}

export const NotesPage: React.FC<Props> = ({ theme }) => {
  const topics = ['全部', ...Array.from(new Set(NOTES.map((n) => n.topic)))];
  const [activeTopic, setActiveTopic] = useState('全部');
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  const filtered =
    activeTopic === '全部'
      ? NOTES
      : NOTES.filter((n) => n.topic === activeTopic);

  const grouped = filtered.reduce<Record<string, typeof NOTES>>((acc, item) => {
    if (!acc[item.month]) acc[item.month] = [];
    acc[item.month].push(item);
    return acc;
  }, {});

  const randomNote = NOTES[spotlightIdx % NOTES.length];

  const handleShuffle = () => {
    setSpotlightIdx((prev) => (prev + 1) % NOTES.length);
  };

  return (
    <div className="flex flex-col pb-24">
      <WildernessPageHeader
        theme={theme}
        vantage="notes"
        index="03"
        enLabel="NOTES · 碎碎念"
        coordinate="行路风声 · DRIFTING FRAGMENTS"
        title="一些还在生长的想法。"
        subtitle="不必等到绝对完整才开口。记录日常里突然冒出来的切面、阶段性判断和仍在悬停中的好问题。"
      />

      <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 pt-10 sm:pt-12 flex flex-col gap-10">
        {/* Quiet "Wilderness Thought Card" Interactive Spotlight */}
        <SpotlightCard
          className="anye-surface-plate anye-stagger rounded-[24px] p-6 sm:p-8 border flex flex-col gap-5"
          style={{ borderColor: 'var(--border-subtle)', ['--stagger' as string]: 0 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono-meta">
              <OrblingMini size={18} />
              <span style={{ color: 'var(--accent-primary)' }}>此刻偶遇 · {randomNote.topic}</span>
              <span style={{ color: 'var(--text-muted)' }}>· {randomNote.date}</span>
            </div>

            <button
              type="button"
              onClick={handleShuffle}
              className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full border inline-flex items-center gap-2 text-xs font-medium cursor-pointer"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Shuffle className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>换一条想法</span>
            </button>
          </div>

          <p
            key={randomNote.id}
            className="font-display-zh text-xl sm:text-2xl leading-[1.7] text-[var(--text-primary)] animate-settle max-w-3xl"
          >
            「{randomNote.content}」
          </p>
        </SpotlightCard>

        {/* Apple HIG × M3 Sliding Topic Control */}
        <div
          className="pb-6 border-b flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <SegmentedControl<string>
            ariaLabel="按主题筛选碎碎念"
            size="sm"
            value={activeTopic}
            onChange={setActiveTopic}
            options={topics.map((t) => ({ id: t, label: t }))}
          />
          <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
            {String(filtered.length).padStart(2, '0')} ENTRIES
          </span>
        </div>

        {/* Monthly Grouped Asymmetric Editorial Notebook Grid */}
        <div className="flex flex-col gap-10">
          {Object.entries(grouped).map(([month, items]) => (
            <section key={month} className="flex flex-col gap-5">
              <div className="flex items-center gap-3 font-mono-meta text-xs">
                <OrblingMini size={16} />
                <span className="text-[var(--text-primary)]">{month}</span>
                <span style={{ color: 'var(--text-muted)' }}>
                  {String(items.length).padStart(2, '0')} 条记录
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {items.map((note, idx) => (
                  <SpotlightCard
                    key={note.id}
                    className={`anye-card anye-stagger p-6 rounded-[24px] border flex flex-col justify-between gap-4 ${
                      idx === 0 && items.length > 2 ? 'md:col-span-2' : ''
                    }`}
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                      ['--stagger' as string]: Math.min(idx + 1, 6),
                    }}
                  >
                    <div className="flex items-center justify-between gap-3 text-xs font-mono-meta">
                      <span style={{ color: 'var(--text-muted)' }}>{note.date}</span>
                      <span
                        className="px-3 py-1 rounded-full text-xs"
                        style={{
                          backgroundColor: 'var(--bg-accent-subtle)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        {note.topic}
                      </span>
                    </div>
                    <p
                      className={`leading-[1.85] text-pretty-zh ${
                        idx === 0 && items.length > 2
                          ? 'font-display-zh text-xl sm:text-2xl text-[var(--text-primary)]'
                          : 'text-[15px] text-[var(--text-primary)]'
                      }`}
                    >
                      {note.content}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
