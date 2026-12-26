import React, { useState } from 'react';
import { NOTES } from '../content/siteData';
import { OrblingMini, ScrollReveal } from '../components/OrblingElements';

export const NotesPage: React.FC = () => {
  const topics = ['全部', ...Array.from(new Set(NOTES.map((n) => n.topic)))];
  const [activeTopic, setActiveTopic] = useState('全部');

  const filtered =
    activeTopic === '全部'
      ? NOTES
      : NOTES.filter((n) => n.topic === activeTopic);

  // Group by month (matching Screenshot 2: "2026 · 12   08")
  const grouped = filtered.reduce<Record<string, typeof NOTES>>((acc, item) => {
    if (!acc[item.month]) acc[item.month] = [];
    acc[item.month].push(item);
    return acc;
  }, {});

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12 animate-settle">
      <header className="space-y-4">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          03 NOTES · 碎碎念
        </div>
        <h1 className="font-display-zh text-3xl sm:text-4xl font-medium tracking-tight">
          一些还在生长的想法。
        </h1>
        <p className="text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
          不一定完整，也不一定正确。记录在日常生活中突然产生的想法、阶段性的理解和仍然没有答案的问题。
        </p>
      </header>

      {/* Topic Pills */}
      <div className="flex flex-wrap gap-2 text-xs">
        {topics.map((t) => {
          const active = activeTopic === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setActiveTopic(t)}
              className="px-3 py-1.5 rounded-full transition-colors cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--bg-accent-subtle)' : 'var(--bg-surface)',
                color: active ? 'var(--accent-primary)' : 'var(--text-muted)',
                fontWeight: active ? 500 : 400,
              }}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* Monthly Grouped Quiet Card Stream */}
      <div className="space-y-10">
        {Object.entries(grouped).map(([month, items], groupIdx) => (
          <ScrollReveal key={month} delayMs={groupIdx * 70}>
            <section className="space-y-4">
              <div className="flex items-center gap-2.5 font-mono-meta text-xs">
                <OrblingMini size={16} pulse={false} />
                <span className="text-[var(--text-primary)]">{month}</span>
                <span style={{ color: 'var(--text-muted)' }}>
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>

              <div className="space-y-4">
                {items.map((note) => (
                  <article
                    key={note.id}
                    className="anye-card p-5 sm:p-6 rounded-2xl border space-y-3"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-center gap-3 text-xs font-mono-meta">
                      <span style={{ color: 'var(--text-muted)' }}>{note.date}</span>
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px]"
                        style={{
                          backgroundColor: 'var(--bg-accent-subtle)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        {note.topic}
                      </span>
                    </div>
                    <p
                      className="text-[15px] sm:text-[16px] leading-[1.85]"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {note.content}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};
