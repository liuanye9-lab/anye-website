import React, { useState } from 'react';
import { Shuffle } from 'lucide-react';
import { NOTES } from '../content/siteData';
import { OrblingMini } from '../components/OrblingElements';
import { SegmentedControl } from '../components/SegmentedControl';

interface Props {
  theme: 'dark' | 'light';
}

export const NotesPage: React.FC<Props> = () => {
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

  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-28 flex flex-col gap-14">
      {/* Architectural Header */}
      <header className="pb-10 border-b flex flex-col gap-5" style={{ borderColor: 'var(--border-strong)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
          <span style={{ color: 'var(--accent-primary)' }}>03 · NOTES · 碎碎念</span>
          <span style={{ color: 'var(--text-muted)' }}>0{NOTES.length} FRAGMENTS</span>
        </div>
        <h1 className="font-display-zh text-4xl sm:text-6xl font-normal tracking-tight text-[var(--text-primary)]">
          一些还在生长的想法。
        </h1>
        <p className="max-w-2xl text-sm sm:text-base leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          不必等到绝对完整才开口。记录日常里突然冒出来的切面、阶段性判断和仍在悬停中的好问题。
        </p>
      </header>

      {/* Open Unboxed "Wilderness Epigraph" Random Thought */}
      <section
        className="py-8 border-b flex flex-col gap-5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono-meta">
            <OrblingMini size={18} />
            <span style={{ color: 'var(--accent-primary)' }}>此刻偶遇 · {randomNote.topic}</span>
            <span style={{ color: 'var(--text-muted)' }}>· {randomNote.date}</span>
          </div>

          <button
            type="button"
            onClick={() => setSpotlightIdx((prev) => (prev + 1) % NOTES.length)}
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
          className="font-display-zh text-2xl sm:text-3xl leading-[1.7] text-[var(--text-primary)] animate-settle max-w-3xl"
        >
          「{randomNote.content}」
        </p>
      </section>

      {/* Topic Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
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

      {/* Clean Unboxed Monthly Notebook Stream */}
      <div className="flex flex-col gap-12">
        {Object.entries(grouped).map(([month, items]) => (
          <section key={month} className="flex flex-col gap-4">
            <div className="flex items-center gap-3 font-mono-meta text-xs pb-2">
              <OrblingMini size={16} />
              <span className="text-[var(--text-primary)]">{month}</span>
              <span style={{ color: 'var(--text-muted)' }}>
                {String(items.length).padStart(2, '0')} 条记录
              </span>
            </div>

            <div className="divide-y border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              {items.map((note, idx) => (
                <article
                  key={note.id}
                  className="anye-stagger py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline"
                  style={{ borderColor: 'var(--border-subtle)', ['--stagger' as string]: Math.min(idx, 6) }}
                >
                  <div className="sm:col-span-3 flex sm:flex-col gap-2 text-xs font-mono-meta">
                    <span style={{ color: 'var(--text-muted)' }}>{note.date}</span>
                    <span style={{ color: 'var(--accent-primary)' }}>{note.topic}</span>
                  </div>
                  <p
                    className="sm:col-span-9 text-base leading-[1.9] text-pretty-zh"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {note.content}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
