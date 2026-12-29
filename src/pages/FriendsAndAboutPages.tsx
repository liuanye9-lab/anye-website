import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ABOUT_DATA, FRIENDS_DATA, PageId } from '../content/siteData';
import { AnyeSignature } from '../components/BrandMarks';
import { OrblingDivider, OrblingMini } from '../components/OrblingElements';

export const FriendsPage: React.FC = () => {
  const { bonjour, socials } = FRIENDS_DATA;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-20 flex flex-col gap-14">
      <header className="flex flex-col gap-4 max-w-2xl">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          05 FRIENDS &amp; CONNECT · 友链与社交连接
        </div>
        <h1 className="font-display-zh text-3xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
          去认识认真创造的人。
        </h1>
        <p className="text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          {FRIENDS_DATA.intro}
        </p>
      </header>

      {/* 01 Bonjour Digital Card & Social Platforms */}
      <section className="flex flex-col gap-6">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--accent-primary)' }}>01</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">数字名片与社交平台</h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>BONJOUR · SOCIAL</span>
        </div>

        {/* Featured Bonjour Card */}
        <a
          href={bonjour.url}
          target="_blank"
          rel="noreferrer"
          className="anye-card anye-press group relative overflow-hidden p-6 sm:p-8 rounded-[24px] border block"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <span className="anye-press-inner flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <span className="flex flex-col gap-4 max-w-xl">
              <span className="flex items-center gap-3.5">
                <span
                  className="w-12 h-12 rounded-[16px] border flex items-center justify-center p-2.5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-rotate-6 group-hover:scale-105"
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
                </span>
                <span className="flex flex-col gap-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {bonjour.name}
                    </span>
                    <span
                      className="font-mono-meta text-xs px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: 'var(--bg-accent-subtle)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {bonjour.badge}
                    </span>
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {bonjour.headline}
                  </span>
                </span>
              </span>

              <span className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {bonjour.description}
              </span>

              <span className="flex flex-wrap gap-2">
                {bonjour.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono-meta px-3 py-1 rounded-full border"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </span>
            </span>

            <span className="sm:self-end shrink-0">
              <span
                className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium whitespace-nowrap transition-transform duration-200 group-hover:translate-x-0.5"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                }}
              >
                <span>{bonjour.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </span>
          </span>
        </a>

        {/* Other Social Platforms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="anye-card anye-press group h-full p-5 rounded-[20px] border block"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span className="anye-press-inner flex items-start gap-4">
                <span
                  className={`w-11 h-11 rounded-[12px] border flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105 ${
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
                </span>
                <span className="flex-1 min-w-0 flex flex-col gap-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {s.name}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </span>
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                    {s.tagline}
                  </span>
                  <span className="text-xs leading-relaxed pt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {s.description}
                  </span>
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <OrblingDivider label="EXCHANGE" />

      {/* 02 Open Link Exchange */}
      <section className="flex flex-col gap-6">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--accent-primary)' }}>02</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">独立站友链交换</h2>
          </div>
          <span style={{ color: 'var(--accent-primary)' }}>OPEN</span>
        </div>

        <div
          className="anye-surface-plate p-6 sm:p-8 rounded-[24px] border flex flex-col gap-6"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-primary)' }}>
            我特别期待认识关注以下方向的独立站与创作者：
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {FRIENDS_DATA.lookingFor.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <OrblingMini size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p
            className="text-sm leading-[1.85] pt-4 border-t text-pretty-zh"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
          >
            {FRIENDS_DATA.closing}
          </p>
        </div>
      </section>
    </div>
  );
};

interface AboutProps {
  onNavigate?: (page: PageId, detailId?: string) => void;
}

export const AboutPage: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-14 sm:py-20 flex flex-col gap-16">
      {/* Intro */}
      <header className="flex flex-col gap-6">
        <div className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
          06 ABOUT · 关于安野
        </div>
        <div className="flex flex-wrap items-end gap-4">
          <h1 className="font-display-zh text-3xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
            你好，我是安野。
          </h1>
          <AnyeSignature height={40} className="text-[var(--text-primary)] opacity-85" />
        </div>
        <div className="flex flex-col gap-4 text-[15.5px] sm:text-[16.5px] leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          {ABOUT_DATA.intro.map((p, idx) => (
            <p key={idx} className={idx === 0 ? 'text-[var(--text-primary)] font-medium' : ''}>
              {p}
            </p>
          ))}
        </div>
      </header>

      {/* Why Anye */}
      <section className="flex flex-col gap-6">
        <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">为什么叫安野？</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {ABOUT_DATA.nameStory.map((n) => (
            <div
              key={n.char}
              className="anye-surface-plate p-6 rounded-[24px] border flex flex-col gap-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display-zh text-4xl font-normal" style={{ color: 'var(--accent-primary)' }}>
                  {n.char}
                </span>
                <span className="text-sm font-medium text-[var(--text-primary)]">{n.title}</span>
              </div>
              <p className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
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

      {/* Journey Timeline */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">我的成长轨迹</h2>
          <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
            JOURNEY
          </span>
        </div>

        <ol className="relative border-l ml-2 flex flex-col gap-6 pl-6" style={{ borderColor: 'var(--border-strong)' }}>
          {ABOUT_DATA.journey.map((step, i) => (
            <li key={i} className="relative flex flex-col gap-1">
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
              <p className="text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Beliefs */}
      <section className="flex flex-col gap-6">
        <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">我相信什么</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ABOUT_DATA.beliefs.map((b, idx) => (
            <div
              key={b.title}
              className="anye-surface-plate p-5 rounded-[20px] border flex flex-col gap-2"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                  0{idx + 1}
                </span>
                <h3 className="text-base font-medium text-[var(--text-primary)]">{b.title}</h3>
              </div>
              <p className="text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Beyond Work */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">工作之外</h2>
        <div className="flex flex-col gap-3 text-sm sm:text-[15px] leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          {ABOUT_DATA.beyondWork.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </section>

      <OrblingDivider label="ANYE · ORBLING" />

      {/* Contact & Direct Social Bridge */}
      <section
        className="anye-surface-plate p-6 sm:p-8 rounded-[24px] border flex flex-col gap-5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display-zh text-2xl font-normal inline-flex items-center gap-2.5 text-[var(--text-primary)]">
            <span>一起聊聊</span>
            <OrblingMini size={20} />
          </h2>
          <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
            CONNECT
          </span>
        </div>
        <div className="flex flex-col gap-3 text-sm sm:text-[15px] leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          {ABOUT_DATA.contact.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
        <div
          className="pt-5 border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={FRIENDS_DATA.bonjour.url}
              target="_blank"
              rel="noreferrer"
              className="anye-press min-h-[44px] sm:min-h-[40px] inline-flex items-center"
            >
              <span
                className="anye-press-inner inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                }}
              >
                <span>在 Bonjour 交换名片</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('friends')}
                className="anye-state-layer min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-full border inline-flex items-center gap-2 text-xs font-medium cursor-pointer"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <span>查看全部社交入口</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
            心有所安 · 志在旷野
          </span>
        </div>
      </section>
    </div>
  );
};
