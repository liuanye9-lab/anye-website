/**
 * ============================================================================
 * 安野 Anye · 公开联系渠道与真实友链集中配置
 * 仅收录已核实的真实链接与微信号。
 * ============================================================================
 */

export interface VerifiedLink {
  id: string;
  name: string;
  handle: string;
  tagline: string;
  description: string;
  url: string | null;
  copyValue?: string;
  ctaLabel: string;
  logoSrc: string;
  logoMono?: boolean;
  logoRounded?: boolean;
}

export interface ReferenceCoordinate {
  id: string;
  name: string;
  domain: string;
  category: string;
  url: string;
  reason: string;
}

export interface FriendSite {
  id: string;
  name: string;
  url: string;
  tagline: string;
}

export const BONJOUR_CARD = {
  name: 'Bonjour!',
  badge: 'DIGITAL CARD · 数字名片',
  title: 'Lay - 社区 Builder | Bonjour! 数字名片',
  headline: '在 Bonjour 上看看我的最新动态',
  description:
    '这里放着我实时更新的个人名片，记录着最近在做的项目、参与的社区和关注的话题，欢迎直接加好友、交换名片。',
  url: 'https://bonjour.bio/s57w0q',
  cta: '访问 Bonjour 名片',
  logoSrc: '/images/logos/bonjour-icon.png',
  highlights: ['Lay · 社区 Builder', '个人近况名片', '直接加好友'],
};

export const WECHAT_CONTACT = {
  id: 'wechat',
  name: '微信 · WeChat',
  wechatId: 'Lay--28',
  tagline: '直接交流 · 备注来意',
  description: '聊 AI 产品、聊设计、交换独立站友链，或带着一个具体问题交流，都可以直接加微信。',
  logoSrc: '/images/logos/wechat.svg',
};

/** 01 真实可直达的个人联系坐标 */
export const VERIFIED_PORTALS: VerifiedLink[] = [
  {
    id: 'wechat',
    name: '微信 · WeChat',
    handle: 'Lay--28',
    tagline: '直接交流 · 欢迎备注来意',
    description: '聊 AI 产品、聊设计、交换独立站友链，或带着一个具体问题交流，点一下就能复制微信号。',
    url: null,
    copyValue: 'Lay--28',
    ctaLabel: '复制微信号 Lay--28',
    logoSrc: '/images/logos/wechat.svg',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@liuanye9-lab',
    tagline: '开源代码与个人项目',
    description: '存放这个网站的源码、AI Coding Skills 和平时写的一些小实验。',
    url: 'https://github.com/liuanye9-lab',
    ctaLabel: '访问 GitHub 主页',
    logoSrc: '/images/logos/github.svg',
    logoMono: true,
  },
];

/** 02 真实友链名单 */
export const REAL_FRIENDS: FriendSite[] = [
  {
    id: 'form-lay28',
    name: 'form.LAY28.top',
    url: 'https://form.lay28.top',
    tagline: '我自己搭建和维护的线上设计素材库，随时欢迎去翻翻',
  },
];

/** 03 平时常翻看的设计与哲学参考（与友链分开） */
export const SPIRITUAL_REFERENCES: ReferenceCoordinate[] = [
  {
    id: 'apple-hig',
    name: 'Apple Human Interface Guidelines',
    domain: 'developer.apple.com',
    category: '交互与审美',
    url: 'https://developer.apple.com/design/human-interface-guidelines/',
    reason: '清晰、克制、不抢戏，提醒我视觉终究要服务于内容本身。',
  },
  {
    id: 'material-3',
    name: 'Google Material Design 3',
    domain: 'm3.material.io',
    category: '色彩与动效',
    url: 'https://m3.material.io/',
    reason: '在层级、色彩和动效反馈上写得很透，做界面时经常拿来翻查。',
  },
  {
    id: 'zhuangzi-sep',
    name: 'Zhuangzi · Stanford Philosophy',
    domain: 'plato.stanford.edu',
    category: '开放视角',
    url: 'https://plato.stanford.edu/entries/zhuangzi/',
    reason: '偶尔跳出习惯的思路和标签，换个更宽的视角看自己正在做的选择。',
  },
  {
    id: 'autonomy-sep',
    name: 'Autonomy · Stanford Philosophy',
    domain: 'plato.stanford.edu',
    category: '自主选择',
    url: 'https://plato.stanford.edu/entries/autonomy-moral/',
    reason: '关于「自主地生活」很扎实的讨论：自己想清楚、自己做决定、自己负责。',
  },
];
