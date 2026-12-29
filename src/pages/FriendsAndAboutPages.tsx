import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { ABOUT_DATA, FRIENDS_DATA, PageId } from '../content/siteData';
import {
  REAL_FRIENDS,
  SPIRITUAL_REFERENCES,
  VERIFIED_PORTALS,
} from '../content/socialLinks';
import { PERSONAL_STICKERS } from '../content/personalItems';
import { AnyeSignature } from '../components/BrandMarks';
import { OrblingDivider, OrblingMini } from '../components/OrblingElements';

interface FriendsProps {
  theme: 'dark' | 'light';
  onToast?: (msg: string) => void;
}

export const FriendsPage: React.FC<FriendsProps> = ({ onToast }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyExchange = async () => {
    const info = `名称：安野 Anye\n网址：https://anye.space\n简介：心有所安，志在旷野。自主地生活，自由地创造。`;
    try {
      await navigator.clipboard.writeText(info);
      setCopied(true);
      onToast?.('已复制安野友链信息，欢迎交换链接');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast?.('安野 Anye · https://anye.space');
    }
  };

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-28 flex flex-col gap-16">
      {/* Architectural Header */}
      <header className="pb-10 border-b flex flex-col gap-5" style={{ borderColor: 'var(--border-strong)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
          <span style={{ color: 'var(--accent-primary)' }}>05 · FRIENDS &amp; CONNECT · 友链与真实连接</span>
          <span style={{ color: 'var(--text-muted)' }}>REAL CONNECTIONS · 真实连接</span>
        </div>
        <h1 className="font-display-zh text-4xl sm:text-6xl font-normal tracking-tight text-[var(--text-primary)]">
          去认识认真创造的人。
        </h1>
        <p className="max-w-2xl text-sm sm:text-base leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          相比单向关注，我更期待与认真思考、持续创造的同行者建立真实连接。本页仅放置已核实的真实链接——尚未挂接个人主页直链的平台如实标注，绝不跳往空壳官网。
        </p>
      </header>

      {/* 01 Verified Portals & Honest Social Ledger */}
      <section className="flex flex-col gap-2">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--accent-primary)' }}>01</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">我的在线坐标与数字名片</h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>PORTALS &amp; SOCIAL</span>
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {VERIFIED_PORTALS.map((portal) => {
            const inner = (
              <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-4 flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 overflow-hidden ${
                      portal.logoRounded ? 'p-0' : 'p-2'
                    }`}
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    <img
                      src={portal.logoSrc}
                      alt={`${portal.name} logo`}
                      className={`${portal.logoRounded ? 'w-full h-full object-cover' : 'w-6 h-6 object-contain'} ${
                        portal.logoMono ? 'logo-mono' : ''
                      }`}
                      draggable={false}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {portal.name}
                    </span>
                    <span className="font-mono-meta text-xs" style={{ color: portal.url ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                      {portal.handle}
                    </span>
                  </div>
                </div>

                <p className="sm:col-span-5 text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                  {portal.description}
                </p>

                <div className="sm:col-span-3 flex sm:justify-end text-xs font-mono-meta">
                  {portal.url ? (
                    <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent-primary)' }}>
                      <span>访问主页</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  ) : (
                    <span style={{ color: 'var(--text-muted)' }}>{portal.statusNote}</span>
                  )}
                </div>
              </div>
            );

            return portal.url ? (
              <a
                key={portal.id}
                href={portal.url}
                target="_blank"
                rel="noreferrer"
                className="anye-state-layer group block px-3 -mx-3 rounded-[16px]"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {inner}
              </a>
            ) : (
              <div key={portal.id} className="px-3 -mx-3" style={{ borderColor: 'var(--border-subtle)' }}>
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      {/* 02 Real Friend & Sister Sites + Open Link Exchange */}
      <section className="flex flex-col gap-8">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--accent-primary)' }}>02</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">独立站友链与开放交换</h2>
          </div>
          <span style={{ color: 'var(--accent-primary)' }}>OPEN EXCHANGE</span>
        </div>

        {/* Real Connected Sites */}
        <div className="divide-y border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          {REAL_FRIENDS.map((site) => (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noreferrer"
              className="anye-state-layer group py-6 px-3 -mx-3 rounded-[16px] grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
            >
              <span className="sm:col-span-4 font-display-zh text-xl text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors inline-flex items-center gap-2">
                <span>{site.name}</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <span className="sm:col-span-8 text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                {site.tagline}
              </span>
            </a>
          ))}
        </div>

        {/* Open Exchange Invitation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <p className="text-sm sm:text-base leading-[1.85]" style={{ color: 'var(--text-primary)' }}>
              真实友链位持续虚位以待——如果你也在经营自己的独立站点，特别期待认识关注以下方向的创造者：
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {FRIENDS_DATA.lookingFor.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <OrblingMini size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="lg:col-span-5 lg:pl-8 lg:border-l flex flex-col gap-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <p className="text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-muted)' }}>
              {FRIENDS_DATA.closing}
            </p>
            <button
              type="button"
              onClick={handleCopyExchange}
              className="anye-state-layer self-start min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-full border inline-flex items-center gap-2 text-xs font-medium cursor-pointer whitespace-nowrap"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              {copied ? (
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
        </div>
      </section>

      {/* 03 Long-Term Design & Philosophy References (Clearly Distinguished from Friends) */}
      <section className="flex flex-col gap-2">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: 'var(--accent-primary)' }}>03</span>
            <h2 className="font-sans text-sm font-medium text-[var(--text-primary)]">审美与思想坐标（长期研读参考）</h2>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>CANON REFERENCES</span>
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {SPIRITUAL_REFERENCES.map((ref) => (
            <a
              key={ref.id}
              href={ref.url}
              target="_blank"
              rel="noreferrer"
              className="anye-state-layer group py-6 px-3 -mx-3 rounded-[16px] grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="sm:col-span-5 flex flex-col gap-1">
                <span className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors inline-flex items-center gap-2">
                  <span>{ref.name}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </span>
                <span className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                  {ref.category} · {ref.domain}
                </span>
              </div>
              <p className="sm:col-span-7 text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
                {ref.reason}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

interface AboutProps {
  theme: 'dark' | 'light';
  onNavigate?: (page: PageId, detailId?: string) => void;
}

export const AboutPage: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-28 flex flex-col gap-16">
      {/* Architectural Header */}
      <header className="pb-10 border-b flex flex-col gap-6" style={{ borderColor: 'var(--border-strong)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta">
          <span style={{ color: 'var(--accent-primary)' }}>06 · ABOUT · 关于安野</span>
          <span style={{ color: 'var(--text-muted)' }}>ORIGIN &amp; HORIZON</span>
        </div>
        <div className="flex flex-wrap items-end gap-5">
          <h1 className="font-display-zh text-4xl sm:text-6xl font-normal tracking-tight text-[var(--text-primary)]">
            你好，我是安野。
          </h1>
          <AnyeSignature height={44} className="text-[var(--text-primary)] opacity-90" />
        </div>
      </header>

      {/* First-Person Intro Narrative */}
      <section className="flex flex-col gap-5 max-w-3xl text-base leading-[1.95] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
        {ABOUT_DATA.intro.map((p, idx) => (
          <p key={idx} className={idx === 0 ? 'text-[var(--text-primary)] font-medium text-lg' : ''}>
            {p}
          </p>
        ))}
      </section>

      {/* Why Anye — Unboxed 2-Column Architectural Spread */}
      <section className="flex flex-col gap-8">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">为什么叫安野？</h2>
          <span style={{ color: 'var(--accent-primary)' }}>ANCHOR × WILD</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {ABOUT_DATA.nameStory.map((n, idx) => (
            <div
              key={n.char}
              className={`flex flex-col gap-4 ${idx === 1 ? 'sm:pl-10 sm:border-l' : ''}`}
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display-zh text-6xl font-normal leading-none" style={{ color: 'var(--accent-primary)' }}>
                  {n.char}
                </span>
                <span className="text-sm font-medium text-[var(--text-primary)]">{n.title}</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {n.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="font-display-zh text-xl text-[var(--text-primary)] pt-2">
          自主地生活，自由地创造。
          <span className="font-display-en italic text-base ml-3" style={{ color: 'var(--text-muted)' }}>
            Live with agency. Create with freedom.
          </span>
        </p>
      </section>

      {/* Clean Chronological Ledger Timeline */}
      <section className="flex flex-col gap-2">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">我的成长轨迹</h2>
          <span style={{ color: 'var(--text-muted)' }}>JOURNEY</span>
        </div>

        <ol className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {ABOUT_DATA.journey.map((step, i) => (
            <li
              key={step.year}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="sm:col-span-3 flex items-baseline gap-3 font-mono-meta text-xs">
                <span style={{ color: 'var(--text-muted)' }}>0{i + 1}</span>
                <span style={{ color: 'var(--accent-primary)' }}>{step.year}</span>
              </div>
              <p className="sm:col-span-9 text-sm sm:text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Unboxed 5-Belief Editorial Index */}
      <section className="flex flex-col gap-2">
        <div
          className="pb-4 border-b flex items-center justify-between text-xs font-mono-meta"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">我相信什么</h2>
          <span style={{ color: 'var(--text-muted)' }}>05 BELIEFS</span>
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {ABOUT_DATA.beliefs.map((b, idx) => (
            <div
              key={b.title}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="sm:col-span-4 flex items-baseline gap-3">
                <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
                  0{idx + 1}
                </span>
                <h3 className="font-display-zh text-xl font-normal text-[var(--text-primary)]">{b.title}</h3>
              </div>
              <p className="sm:col-span-8 text-sm leading-[1.85] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Beyond Work + Floating Objects Bridge */}
      <section className="flex flex-col gap-6">
        <h2 className="font-display-zh text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">工作之外</h2>
        <div className="flex flex-col gap-3 text-sm sm:text-base leading-[1.9] text-pretty-zh" style={{ color: 'var(--text-secondary)' }}>
          {ABOUT_DATA.beyondWork.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div
          className="py-6 border-y flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-4">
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

      {/* Direct Honest Contact */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display-zh text-3xl font-normal inline-flex items-center gap-3 text-[var(--text-primary)]">
            <span>一起聊聊</span>
            <OrblingMini size={22} />
          </h2>
          <span className="font-mono-meta text-xs" style={{ color: 'var(--accent-primary)' }}>
            CONNECT
          </span>
        </div>
        <div className="flex flex-col gap-3 text-sm sm:text-base leading-[1.9] text-pretty-zh max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
          {ABOUT_DATA.contact.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://github.com/liuanye9-lab"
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
              <span>前往 GitHub @liuanye9-lab</span>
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
              <span>查看友链与在线坐标</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
