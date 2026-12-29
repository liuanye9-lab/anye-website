import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { ABOUT_DATA, FRIENDS_DATA, PageId } from '../content/siteData';
import {
  BONJOUR_CARD,
  REAL_FRIENDS,
  SPIRITUAL_REFERENCES,
  VERIFIED_PORTALS,
  WECHAT_CONTACT,
} from '../content/socialLinks';
import { PERSONAL_STICKERS } from '../content/personalItems';
import { AnyeSignature } from '../components/BrandMarks';
import { OrblingDivider, OrblingMini } from '../components/OrblingElements';
import { WildernessPageHeader } from '../components/WildernessPageHeader';
import { SpotlightCard } from '../components/SpotlightCard';

interface FriendsProps {
  theme: 'dark' | 'light';
  onToast?: (msg: string) => void;
}

export const FriendsPage: React.FC<FriendsProps> = ({ theme, onToast }) => {
  const [copiedExchange, setCopiedExchange] = useState(false);
  const [copiedWechat, setCopiedWechat] = useState(false);

  const handleCopyWechat = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_CONTACT.wechatId);
      setCopiedWechat(true);
      onToast?.(`已复制微信号 ${WECHAT_CONTACT.wechatId}，欢迎备注来意添加`);
      window.setTimeout(() => setCopiedWechat(false), 2200);
    } catch {
      onToast?.(`微信号：${WECHAT_CONTACT.wechatId}`);
    }
  };

  const handleCopyExchange = async () => {
    const info = `名称：安野 Anye\n网址：https://anye.space\n简介：心有所安，志在旷野。自主地生活，自由地创造。`;
    try {
      await navigator.clipboard.writeText(info);
      setCopiedExchange(true);
      onToast?.('已复制安野友链信息，欢迎加微信 Lay--28 交换链接');
      window.setTimeout(() => setCopiedExchange(false), 2200);
    } catch {
      onToast?.('安野 Anye · https://anye.space');
    }
  };

  return (
    <div className="flex flex-col pb-24">
      <WildernessPageHeader
        theme={theme}
        vantage="friends"
        index="05"
        enLabel="FRIENDS & CONNECT · 友链与真实连接"
        coordinate="旷野同行 · FELLOW TRAVELERS"
        title="去认识认真创造的人。"
        subtitle={FRIENDS_DATA.intro}
      />

      <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 pt-10 sm:pt-12 flex flex-col gap-14">
        {/* 01 Bonjour Digital Card, WeChat & GitHub */}
        <section className="flex flex-col gap-6">
          <div
            className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-3">
              <span style={{ color: 'var(--accent-primary)' }}>01</span>
              <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">数字名片与联系方式</h2>
            </div>
            <span style={{ color: 'var(--text-muted)' }}>BONJOUR · WECHAT · GITHUB</span>
          </div>

          {/* Featured Live Bonjour Card (https://bonjour.bio/s57w0q) */}
          <SpotlightCard
            className="anye-card anye-stagger rounded-[24px] border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              ['--stagger' as string]: 0,
            }}
          >
            <a
              href={BONJOUR_CARD.url}
              target="_blank"
              rel="noreferrer"
              className="anye-press group relative p-6 sm:p-8 block"
            >
              <span className="anye-press-inner flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <span className="flex flex-col gap-4 max-w-xl">
                  <span className="flex items-center gap-4">
                    <span
                      className="w-12 h-12 rounded-[16px] border flex items-center justify-center p-2 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-rotate-6 group-hover:scale-105"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      <img
                        src={BONJOUR_CARD.logoSrc}
                        alt="Bonjour logo"
                        className="w-full h-full object-contain rounded-full"
                        draggable={false}
                      />
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                          {BONJOUR_CARD.title}
                        </span>
                        <span
                          className="font-mono-meta text-xs px-3 py-1 rounded-full"
                          style={{
                            backgroundColor: 'var(--bg-accent-subtle)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          {BONJOUR_CARD.badge}
                        </span>
                      </span>
                      <span className="text-xs font-mono-meta" style={{ color: 'var(--text-muted)' }}>
                        bonjour.bio/s57w0q
                      </span>
                    </span>
                  </span>

                  <span className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                    {BONJOUR_CARD.description}
                  </span>

                  <span className="flex flex-wrap gap-2">
                    {BONJOUR_CARD.highlights.map((tag) => (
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
                    className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-transform duration-200 group-hover:translate-x-0.5"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--text-on-accent)',
                    }}
                  >
                    <span>{BONJOUR_CARD.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </span>
              </span>
            </a>
          </SpotlightCard>

          {/* Direct Verified Portals: WeChat (1-Click Copy Lay--28) + GitHub (@liuanye9-lab) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VERIFIED_PORTALS.map((portal, idx) => {
              if (portal.copyValue) {
                return (
                  <SpotlightCard
                    key={portal.id}
                    className="anye-card anye-stagger h-full rounded-[20px] border"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: copiedWechat ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      ['--stagger' as string]: idx + 1,
                    }}
                  >
                    <button
                      type="button"
                      onClick={handleCopyWechat}
                      className="anye-press group w-full h-full p-6 text-left cursor-pointer block"
                    >
                      <span className="anye-press-inner flex items-start gap-4 h-full">
                        <span
                          className="w-11 h-11 rounded-[12px] border flex items-center justify-center shrink-0 p-2 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-strong)',
                          }}
                        >
                          <img
                            src={portal.logoSrc}
                            alt={`${portal.name} logo`}
                            className="w-6 h-6 object-contain"
                            draggable={false}
                          />
                        </span>

                        <span className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                          <span className="flex flex-col gap-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                                {portal.name}
                              </span>
                              <span
                                className="inline-flex items-center gap-1 font-mono-meta text-xs px-3 py-1 rounded-full shrink-0"
                                style={{
                                  backgroundColor: 'var(--bg-accent-subtle)',
                                  color: 'var(--accent-primary)',
                                }}
                              >
                                {copiedWechat ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    <span>已复制</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{portal.handle}</span>
                                  </>
                                )}
                              </span>
                            </span>
                            <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                              {portal.tagline}
                            </span>
                            <span className="text-xs leading-[1.8] pt-1" style={{ color: 'var(--text-secondary)' }}>
                              {portal.description}
                            </span>
                          </span>
                        </span>
                      </span>
                    </button>
                  </SpotlightCard>
                );
              }

              return (
                <SpotlightCard
                  key={portal.id}
                  className="anye-card anye-stagger h-full rounded-[20px] border"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    ['--stagger' as string]: idx + 1,
                  }}
                >
                  <a
                    href={portal.url || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="anye-press group h-full p-6 block"
                  >
                    <span className="anye-press-inner flex items-start gap-4 h-full">
                      <span
                        className="w-11 h-11 rounded-[12px] border flex items-center justify-center shrink-0 p-2 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-strong)',
                        }}
                      >
                        <img
                          src={portal.logoSrc}
                          alt={`${portal.name} logo`}
                          className={`w-6 h-6 object-contain ${portal.logoMono ? 'logo-mono' : ''}`}
                          draggable={false}
                        />
                      </span>
                      <span className="flex-1 min-w-0 flex flex-col gap-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                            {portal.name} · {portal.handle}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                        </span>
                        <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                          {portal.tagline}
                        </span>
                        <span className="text-xs leading-[1.8] pt-1" style={{ color: 'var(--text-secondary)' }}>
                          {portal.description}
                        </span>
                      </span>
                    </span>
                  </a>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        <OrblingDivider label="EXCHANGE" />

        {/* 02 Real Friend / Sister Sites & Open Link Exchange */}
        <section className="flex flex-col gap-6">
          <div
            className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-3">
              <span style={{ color: 'var(--accent-primary)' }}>02</span>
              <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">独立站友链与开放交换</h2>
            </div>
            <span style={{ color: 'var(--accent-primary)' }}>OPEN</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REAL_FRIENDS.map((site) => (
              <SpotlightCard
                key={site.id}
                className="anye-card rounded-[20px] border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <a
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  className="anye-press group p-5 flex flex-col gap-2 block"
                >
                  <span className="anye-press-inner flex flex-col gap-2">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-display-zh text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {site.name}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--accent-primary)]" />
                    </span>
                    <span className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {site.tagline}
                    </span>
                  </span>
                </a>
              </SpotlightCard>
            ))}
          </div>

          <SpotlightCard
            className="anye-surface-plate p-6 sm:p-8 rounded-[24px] border flex flex-col gap-6"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <p className="text-sm sm:text-base leading-[1.85]" style={{ color: 'var(--text-primary)' }}>
              真实友链位持续虚位以待——我特别期待认识关注以下方向的独立站与创作者：
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {FRIENDS_DATA.lookingFor.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <OrblingMini size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div
              className="pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <p className="text-sm leading-[1.85] text-pretty-zh sm:max-w-xl" style={{ color: 'var(--text-muted)' }}>
                {FRIENDS_DATA.closing}
              </p>

              <button
                type="button"
                onClick={handleCopyExchange}
                className="anye-state-layer self-start sm:self-center shrink-0 min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-full border inline-flex items-center gap-2 text-xs font-medium cursor-pointer whitespace-nowrap"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                {copiedExchange ? (
                  <>
                    <Check className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>已复制本站名片</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>复制本站友链信息</span>
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>
        </section>

        {/* 03 Long-Term Design & Philosophy References */}
        <section className="flex flex-col gap-6">
          <div
            className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-3">
              <span style={{ color: 'var(--accent-primary)' }}>03</span>
              <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">审美与思想坐标（长期研读参考）</h2>
            </div>
            <span style={{ color: 'var(--text-muted)' }}>CANON REFERENCES</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SPIRITUAL_REFERENCES.map((ref) => (
              <SpotlightCard
                key={ref.id}
                className="anye-card rounded-[20px] border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="anye-press group p-5 flex flex-col gap-2 h-full block"
                >
                  <span className="anye-press-inner flex flex-col gap-2">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {ref.name}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0" />
                    </span>
                    <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                      {ref.category} · {ref.domain}
                    </span>
                    <span className="text-xs leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                      {ref.reason}
                    </span>
                  </span>
                </a>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

interface AboutProps {
  theme: 'dark' | 'light';
  onNavigate?: (page: PageId, detailId?: string) => void;
  onToast?: (msg: string) => void;
}

export const AboutPage: React.FC<AboutProps> = ({ theme, onNavigate, onToast }) => {
  const [activeMilestone, setActiveMilestone] = useState<number>(ABOUT_DATA.journey.length - 1);
  const [copiedWx, setCopiedWx] = useState(false);

  const handleCopyWx = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_CONTACT.wechatId);
      setCopiedWx(true);
      onToast?.(`已复制微信号 ${WECHAT_CONTACT.wechatId}，欢迎备注来意添加`);
      window.setTimeout(() => setCopiedWx(false), 2200);
    } catch {
      onToast?.(`微信号：${WECHAT_CONTACT.wechatId}`);
    }
  };

  return (
    <div className="flex flex-col pb-24">
      <WildernessPageHeader
        theme={theme}
        vantage="about"
        index="06"
        enLabel="ABOUT · 关于安野"
        coordinate="安与野的原点 · ORIGIN & HORIZON"
        title="你好，我是安野。"
        titleExtra={<AnyeSignature height={40} className="text-[var(--text-primary)] opacity-90" />}
        subtitle="从设计出发，走向 AI、商业与组织。守住内在的「安」，奔赴无边的「野」。"
      />

      <div className="max-w-4xl w-full mx-auto px-4 sm:px-8 pt-10 sm:pt-12 flex flex-col gap-16">
        {/* Intro Narrative */}
        <section className="flex flex-col gap-4 max-w-3xl text-base leading-[1.95] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          {ABOUT_DATA.intro.map((p, idx) => (
            <p key={idx} className={idx === 0 ? 'text-[var(--text-primary)] font-medium text-lg' : ''}>
              {p}
            </p>
          ))}
        </section>

        {/* Why Anye */}
        <section className="flex flex-col gap-6">
          <div
            className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">为什么叫安野？</h2>
            <span style={{ color: 'var(--accent-primary)' }}>ANCHOR × WILD</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ABOUT_DATA.nameStory.map((n, idx) => (
              <SpotlightCard
                key={n.char}
                className="anye-surface-plate anye-stagger p-6 sm:p-8 rounded-[24px] border flex flex-col gap-4"
                style={{ borderColor: 'var(--border-subtle)', ['--stagger' as string]: idx }}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display-zh text-5xl font-normal" style={{ color: 'var(--accent-primary)' }}>
                    {n.char}
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">{n.title}</span>
                </div>
                <p className="text-sm sm:text-[15px] leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                  {n.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>

          <p className="font-display-zh text-xl text-[var(--text-primary)]">
            自主地生活，自由地创造。
            <span className="font-display-en italic text-base ml-3" style={{ color: 'var(--text-muted)' }}>
              Live with agency. Create with freedom.
            </span>
          </p>
        </section>

        {/* Interactive Growth Journey Timeline */}
        <section className="flex flex-col gap-6">
          <div
            className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">我的成长轨迹</h2>
            <span style={{ color: 'var(--text-muted)' }}>JOURNEY · 点击节点聚焦</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ABOUT_DATA.journey.map((step, i) => {
              const active = activeMilestone === i;
              return (
                <button
                  key={step.year}
                  type="button"
                  onClick={() => setActiveMilestone(i)}
                  aria-pressed={active}
                  className="anye-card anye-press p-5 rounded-[20px] border text-left cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  }}
                >
                  <span className="anye-press-inner flex flex-col gap-2">
                    <span className="flex items-center justify-between text-xs font-mono-meta">
                      <span style={{ color: 'var(--accent-primary)' }}>{step.year}</span>
                      <span style={{ color: 'var(--text-muted)' }}>0{i + 1}</span>
                    </span>
                    <span className="text-sm leading-[1.8] text-pretty-zh" style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                      {step.text}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Asymmetric 5-Pillar Beliefs Bento (2 + 3 Magazine Rhythm) */}
        <section className="flex flex-col gap-6">
          <div
            className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">我相信什么</h2>
            <span style={{ color: 'var(--text-muted)' }}>05 BELIEFS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
            {ABOUT_DATA.beliefs.map((b, idx) => (
              <SpotlightCard
                key={b.title}
                className={`anye-surface-plate p-6 rounded-[20px] border flex flex-col gap-2 ${
                  idx < 2 ? 'sm:col-span-3' : 'sm:col-span-2'
                }`}
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-medium text-[var(--text-primary)]">{b.title}</h3>
                </div>
                <p className="text-sm leading-[1.8] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                  {b.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Beyond Work + Visual Objects Bridge */}
        <section className="flex flex-col gap-6">
          <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">工作之外</h2>
          <div className="flex flex-col gap-3 text-sm sm:text-base leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
            {ABOUT_DATA.beyondWork.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div
            className="anye-surface-low p-5 rounded-[20px] border flex flex-wrap items-center justify-between gap-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-3">
              {PERSONAL_STICKERS.map((s) => (
                <img
                  key={s.id}
                  src={s.imagePath}
                  alt={s.name}
                  className="w-10 h-10 object-contain"
                  draggable={false}
                />
              ))}
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('uses')}
                className="anye-state-layer min-h-[44px] sm:min-h-[36px] px-4 py-2 rounded-full inline-flex items-center gap-2 text-xs font-medium cursor-pointer"
                style={{ color: 'var(--accent-primary)' }}
              >
                <span>查看我的随身器物与在用清单</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </section>

        <OrblingDivider label="ANYE · ORBLING" />

        {/* Contact & Verified Direct Bridge (Bonjour + WeChat Lay--28) */}
        <SpotlightCard
          className="anye-surface-plate p-6 sm:p-8 rounded-[24px] border flex flex-col gap-5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display-zh text-2xl font-normal inline-flex items-center gap-3 text-[var(--text-primary)]">
              <span>一起聊聊</span>
              <OrblingMini size={20} />
            </h2>
            <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
              CONNECT
            </span>
          </div>
          <div className="flex flex-col gap-3 text-sm sm:text-base leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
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
                href={BONJOUR_CARD.url}
                target="_blank"
                rel="noreferrer"
                className="anye-press min-h-[44px] sm:min-h-[40px] inline-flex items-center"
              >
                <span
                  className="anye-press-inner inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--text-on-accent)',
                  }}
                >
                  <span>Bonjour 数字名片</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyWx}
                className="anye-state-layer min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-full border inline-flex items-center gap-2 text-xs font-medium cursor-pointer whitespace-nowrap"
                style={{
                  borderColor: copiedWx ? 'var(--accent-primary)' : 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                {copiedWx ? (
                  <>
                    <Check className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>已复制微信 {WECHAT_CONTACT.wechatId}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>微信：{WECHAT_CONTACT.wechatId}</span>
                  </>
                )}
              </button>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('friends')}
                  className="anye-state-layer min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-full inline-flex items-center gap-2 text-xs font-medium cursor-pointer whitespace-nowrap"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>友链与坐标</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
              心有所安 · 志在旷野
            </span>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
};
