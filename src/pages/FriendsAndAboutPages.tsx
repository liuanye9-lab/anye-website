import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_DATA, FRIENDS_DATA } from '../content/siteData';
import { AnyeSignature } from '../components/BrandMarks';
import { OrblingDivider, OrblingMini, ScrollReveal } from '../components/OrblingElements';

export const FriendsPage: React.FC = () => {
  const { bonjour, socials } = FRIENDS_DATA;

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-14 animate-settle">
      <header className="space-y-4 max-w-2xl">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          05 FRIENDS & CONNECT · 友链与社交连接
        </div>
        <h1 className="font-display-zh text-3xl sm:text-4xl font-medium tracking-tight">
          去认识认真创造的人。
        </h1>
        <p className="text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
          {FRIENDS_DATA.intro}
        </p>
      </header>

      {/* 01 Bonjour Digital Card & Social Platforms */}
      <section className="space-y-6">
        <div className="flex items-center justify-between text-xs font-mono-meta">
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--text-muted)' }}>01</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">数字名片与社交平台</h2>
          </div>
          <span style={{ color: 'var(--accent-primary)' }}>BONJOUR · SOCIAL</span>
        </div>

        {/* Featured Bonjour Card */}
        <ScrollReveal>
          <a
            href={bonjour.url}
            target="_blank"
            rel="noreferrer"
            className="anye-card group relative overflow-hidden p-6 sm:p-8 rounded-2xl border block"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-3.5 max-w-xl">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl border flex items-center justify-center p-2.5 shrink-0 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <img
                      src={bonjour.logoSrc}
                      alt="Bonjour logo"
                      className="w-full h-full object-contain logo-mono"
                      draggable={false}
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {bonjour.name}
                      </span>
                      <span
                        className="font-mono-meta text-[10px] px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--bg-accent-subtle)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        {bonjour.badge}
                      </span>
                    </div>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {bonjour.headline}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
                  {bonjour.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-0.5">
                  {bonjour.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono-meta px-2.5 py-1 rounded-full border"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sm:self-end shrink-0">
                <span
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--text-on-accent)',
                  }}
                >
                  <span>{bonjour.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </a>
        </ScrollReveal>

        {/* Other Social Platforms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {socials.map((s, idx) => (
            <ScrollReveal key={s.id} delayMs={(idx % 2) * 70}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="anye-card group h-full p-5 rounded-2xl border flex items-start gap-4 block"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105 ${
                    s.logoRounded ? 'p-0' : 'p-2.5'
                  }`}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <img
                    src={s.logoSrc}
                    alt={`${s.name} logo`}
                    className={`${s.logoRounded ? 'w-full h-full object-cover' : 'w-6 h-6 object-contain'} ${
                      s.logoMono ? 'logo-mono' : ''
                    }`}
                    draggable={false}
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {s.name}
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>
                  <div className="font-mono-meta text-[11px]" style={{ color: 'var(--accent-primary)' }}>
                    {s.tagline}
                  </div>
                  <p className="text-xs leading-relaxed pt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {s.description}
                  </p>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <OrblingDivider label="EXCHANGE" />

      {/* 02 Open Link Exchange */}
      <ScrollReveal>
        <section className="space-y-5">
          <div className="flex items-center justify-between text-xs font-mono-meta">
            <div className="flex items-center gap-3">
              <span style={{ color: 'var(--text-muted)' }}>02</span>
              <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">独立站友链交换</h2>
            </div>
            <span style={{ color: 'var(--accent-primary)' }}>OPEN</span>
          </div>

          <div
            className="anye-card p-6 sm:p-8 rounded-2xl border space-y-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p className="text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-primary)' }}>
              我特别期待认识关注以下方向的独立站与创作者：
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {FRIENDS_DATA.lookingFor.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <OrblingMini size={14} pulse={false} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p
              className="text-sm leading-[1.8] pt-4 border-t"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              {FRIENDS_DATA.closing}
            </p>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16 animate-settle">
      {/* Intro */}
      <header className="space-y-6">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          06 ABOUT · 关于安野
        </div>
        <div className="flex flex-wrap items-end gap-4">
          <h1 className="font-display-zh text-3xl sm:text-4xl font-medium tracking-tight">
            你好，我是安野。
          </h1>
          <AnyeSignature height={40} className="text-[var(--text-primary)] opacity-85" />
        </div>
        <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.9]" style={{ color: 'var(--text-secondary)' }}>
          {ABOUT_DATA.intro.map((p, idx) => (
            <p key={idx} className={idx === 0 ? 'text-[var(--text-primary)] font-medium' : ''}>
              {p}
            </p>
          ))}
        </div>
      </header>

      {/* Why Anye */}
      <ScrollReveal>
        <section className="space-y-6">
          <h2 className="font-display-zh text-2xl font-medium">为什么叫安野？</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ABOUT_DATA.nameStory.map((n) => (
              <div
                key={n.char}
                className="anye-card p-6 rounded-2xl border space-y-3"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display-zh text-3xl font-medium" style={{ color: 'var(--accent-primary)' }}>
                    {n.char}
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">{n.title}</span>
                </div>
                <p className="text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                  {n.desc}
                </p>
              </div>
            ))}
          </div>
          <p className="font-display-zh text-lg text-[var(--text-primary)]">
            自主地生活，自由地创造。
            <span className="font-display-en italic text-base ml-3" style={{ color: 'var(--text-muted)' }}>
              Live with agency. Create with freedom.
            </span>
          </p>
        </section>
      </ScrollReveal>

      {/* Journey Timeline */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display-zh text-2xl font-medium">我的成长轨迹</h2>
          <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
            JOURNEY
          </span>
        </div>

        <ol className="relative border-l ml-2 space-y-6 pl-6" style={{ borderColor: 'var(--border-strong)' }}>
          {ABOUT_DATA.journey.map((step, i) => (
            <li key={i} className="relative space-y-1">
              <span
                className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border-2"
                style={{
                  backgroundColor: i === ABOUT_DATA.journey.length - 1 ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                  borderColor: 'var(--accent-primary)',
                }}
              />
              <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                {step.year}
              </div>
              <p className="text-sm sm:text-[15px] leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Beliefs */}
      <ScrollReveal>
        <section className="space-y-6">
          <h2 className="font-display-zh text-2xl font-medium">我相信什么</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_DATA.beliefs.map((b, idx) => (
              <div
                key={b.title}
                className="anye-card p-5 rounded-2xl border space-y-2"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-medium text-[var(--text-primary)]">{b.title}</h3>
                </div>
                <p className="text-sm leading-[1.75]" style={{ color: 'var(--text-secondary)' }}>
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Beyond Work */}
      <section className="space-y-4">
        <h2 className="font-display-zh text-2xl font-medium">工作之外</h2>
        <div className="space-y-3 text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
          {ABOUT_DATA.beyondWork.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </section>

      <OrblingDivider label="ANYE · ORBLING" />

      {/* Contact & Agent Access (Strictly respects pre-publish rule #6: no unconfirmed private email/WeChat!) */}
      <ScrollReveal>
        <section
          className="anye-card p-6 sm:p-8 rounded-2xl border space-y-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display-zh text-2xl font-medium inline-flex items-center gap-2.5">
              <span>联系</span>
              <OrblingMini size={20} />
            </h2>
            <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
              CONTACT
            </span>
          </div>
          <div className="space-y-3 text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
            {ABOUT_DATA.contact.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div
            className="pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
          >
            <span>公开联系渠道上线前由本人核实配置</span>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-primary)]"
            >
              <span>Agent Access · llms.txt</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
