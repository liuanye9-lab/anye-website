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
  headline: '在 Bonjour 上认识更立体的安野（Lay · 社区 Builder）',
  description:
    '这里有我的实时动态「个人说明书」——正在推进的 Side Project、社区实践、关注的问题与喜欢的物件，欢迎直接加我好友、交换数字名片。',
  url: 'https://bonjour.bio/s57w0q',
  cta: '访问 Bonjour 名片 · 加好友',
  logoSrc: '/images/logos/bonjour-icon.png',
  highlights: ['Lay · 社区 Builder', '动态个人说明书', '一键交换好友名片'],
};

export const WECHAT_CONTACT = {
  id: 'wechat',
  name: '微信 · WeChat',
  wechatId: 'Lay--28',
  tagline: '直接交流 · 备注来意',
  description: '无论是 AI 产品共创、设计交流、企业场景探讨还是独立站友链，都欢迎直接加微信聊。',
  logoSrc: '/images/logos/wechat.svg',
};

/** 01 真实可直达的个人联系坐标 */
export const VERIFIED_PORTALS: VerifiedLink[] = [
  {
    id: 'wechat',
    name: '微信 · WeChat',
    handle: 'Lay--28',
    tagline: '直接交流 · 欢迎备注来意',
    description: 'AI 产品共创、设计切磋、独立站友链或带着一个具体问题来聊，点一下即可复制微信号。',
    url: null,
    copyValue: 'Lay--28',
    ctaLabel: '复制微信号 Lay--28',
    logoSrc: '/images/logos/wechat.svg',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@liuanye9-lab',
    tagline: '开源代码与站点源码',
    description: '存放安野空间源码、AI Coding Skills 与 Personal OS 工程实验。',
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
    tagline: '安野自建的设计素材库与视觉参考馆藏（姐妹站点）',
  },
];

/** 03 长期研读的真实思想与设计坐标（来自 Design.md 文化底座，明确区分于友链） */
export const SPIRITUAL_REFERENCES: ReferenceCoordinate[] = [
  {
    id: 'apple-hig',
    name: 'Apple Human Interface Guidelines',
    domain: 'developer.apple.com',
    category: '审美与交互秩序',
    url: 'https://developer.apple.com/design/human-interface-guidelines/',
    reason: '清晰、克制与深度——提醒一切视觉服务于内容本身，而非装饰喧宾夺主。',
  },
  {
    id: 'material-3',
    name: 'Google Material Design 3',
    domain: 'm3.material.io',
    category: '色彩与动效物理',
    url: 'https://m3.material.io/',
    reason: '色调表面层级、状态层与有物理因果的弹性动效，让理性系统保有温度。',
  },
  {
    id: 'zhuangzi-sep',
    name: 'Zhuangzi · Stanford Philosophy',
    domain: 'plato.stanford.edu',
    category: '开放视角与精神自由',
    url: 'https://plato.stanford.edu/entries/zhuangzi/',
    reason: '打破习以为常的身份与文化边界，以更开阔的视角看待选择与人生。',
  },
  {
    id: 'autonomy-sep',
    name: 'Autonomy · Stanford Philosophy',
    domain: 'plato.stanford.edu',
    category: '自我治理与主体性',
    url: 'https://plato.stanford.edu/entries/autonomy-moral/',
    reason: '「自主地生活」的底层注解：依据独立判断作选择，并对真实结果负责。',
  },
];
