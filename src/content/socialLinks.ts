/**
 * ============================================================================
 * 安野 Anye · 公开链接与真实友链集中配置
 * 仅填写已核实的真实链接；未配置直链的平台如实标注状态，绝不跳往平台官网充数。
 * ============================================================================
 */

export interface VerifiedLink {
  id: string;
  name: string;
  handle: string;
  tagline: string;
  description: string;
  url: string | null; // null = 暂未绑定个人直链（不提供假链接）
  statusNote?: string;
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

/** 01 真实可直达的个人坐标与社交配置 */
export const VERIFIED_PORTALS: VerifiedLink[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@liuanye9-lab',
    tagline: '开源代码与站点源码',
    description: '存放安野空间源码、AI Coding Skills 与 Personal OS 工程实验。',
    url: 'https://github.com/liuanye9-lab',
    logoSrc: '/images/logos/github.svg',
    logoMono: true,
  },
  {
    id: 'bonjour',
    name: 'Bonjour!',
    handle: '数字名片 · 即将绑定直链',
    tagline: '赛博个人说明书与好友交换',
    description: '面向 AI 创客与独立手艺人的数字名片社区，个人主页直链核实后将立刻挂接。',
    url: null,
    statusNote: '直链配置中 · 暂通过 GitHub 联系',
    logoSrc: '/images/logos/bonjour-icon.png',
    logoMono: true,
  },
  {
    id: 'jike',
    name: '即刻',
    handle: '日常碎片与 AI 讨论',
    tagline: '独立开发者与产品人社区',
    description: '和同频创造者交流正在发生的想法与产品观察。',
    url: null,
    statusNote: '直链待补充',
    logoSrc: '/images/logos/jike-app.jpg',
    logoRounded: true,
  },
  {
    id: 'xiaohongshu',
    name: '小红书',
    handle: '生活方式与设计记录',
    tagline: '审美、数码物件与运动日常',
    description: '记录视觉探索、随身器物、骑行健身与创造日常。',
    url: null,
    statusNote: '直链待补充',
    logoSrc: '/images/logos/xiaohongshu.svg',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    handle: '国际视野与前沿观察',
    tagline: '全球 AI 与独立产品动态',
    description: '跨语言追踪 AI 生态、设计系统与独立创造者思考。',
    url: null,
    statusNote: '直链待补充',
    logoSrc: '/images/logos/x.svg',
    logoMono: true,
  },
];

/** 02 真实友链名单（每新增一位真正建立联系的独立站朋友即补充于此） */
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
