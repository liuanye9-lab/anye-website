import React, { useState } from 'react';
import { NOTES } from '../content/siteData';
import { OrblingMini } from '../components/OrblingElements';
import { SegmentedControl } from '../components/SegmentedControl';

export const NotesPage: React.FC = () => {
  const topics = ['全部', ...Array.from(new Set(NOTES.map((n) => n.topic)))];
  const [activeTopic, setActiveTopic] = useState('全部');

  const filtered =
    activeTopic === '全部'
      ? NOTES
      : NOTES.filter((n) => n.topic === activeTopic);

  const grouped = filtered.reduce<Record<string, typeof NOTES>>((acc, item) => {
    if (!acc[item.month]) acc[item.month] = [];
    acc[item.month].push(item);
    return acc;
  }, {});

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-14 sm:py-20 flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          03 NOTES · 碎碎念
        </div>
        <h1 className="font-display-zh text-3xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
          一些还在生长的想法。
        </h1>
        <p className="text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          不必等到绝对完整才开口。记录日常里突然冒出来的切面、阶段性判断和仍在悬停中的好问题。
        </p>
      </header>

      {/* Apple HIG × M3 Sliding Topic Control */}
      <div>
        <SegmentedControl<string>
          ariaLabel="按主题筛选碎碎念"
          size="sm"
          value={activeTopic}
          onChange={setActiveTopic}
          options={topics.map((t) => ({ id: t, label: t }))}
        />
      </div>

      {/* Monthly Grouped Quiet Card Stream */}
      <div className="flex flex-col gap-10">
        {Object.entries(grouped).map(([month, items]) => (
          <section key={month} className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5 font-mono-meta text-xs">
              <OrblingMini size={16} />
              <span className="text-[var(--text-primary)]">{month}</span>
              <span style={{ color: 'var(--text-muted)' }}>
                {String(items.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {items.map((note) => (
                <article
                  key={note.id}
                  className="anye-card p-6 rounded-[20px] border flex flex-col gap-3"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3 text-xs font-mono-meta">
                    <span style={{ color: 'var(--text-muted)' }}>{note.date}</span>
                    <span
                      className="px-2.5 py-0.5 rounded-full text-xs"
                      style={{
                        backgroundColor: 'var(--bg-accent-subtle)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {note.topic}
                    </span>
                  </div>
                  <p
                    className="text-[15px] sm:text-base leading-[1.85] text-pretty-zh"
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
