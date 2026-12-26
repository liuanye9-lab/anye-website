export interface PersonalStickerItem {
  id: string;
  name: string;
  en: string;
  side: 'left' | 'right';
  rotation: string;
  story: string;
  imagePath: string;
  badge: string;
  accentTint: string;
}

export const PERSONAL_STICKERS: PersonalStickerItem[] = [
  {
    id: 'piano',
    name: '钢琴',
    en: 'Piano',
    side: 'left',
    rotation: '-5deg',
    story: '在理性与代码之外，用黑白键保持节奏感、审美直觉与内心安定。',
    imagePath: '/images/stickers/piano.png',
    badge: 'MUSIC',
    accentTint: 'rgba(148, 179, 131, 0.22)',
  },
  {
    id: 'sketchpad',
    name: '画板',
    en: 'Sketchboard',
    side: 'left',
    rotation: '4deg',
    story: '设计是我观察世界的起点——把脑海里模糊的构想先画成看得见的结构。',
    imagePath: '/images/stickers/sketchpad.png',
    badge: 'DESIGN',
    accentTint: 'rgba(214, 169, 108, 0.22)',
  },
  {
    id: 'sneaker',
    name: '运动鞋',
    en: 'Sneaker',
    side: 'left',
    rotation: '-3deg',
    story: '健身与日常行动力的象征：保持充沛体力，才有底气走得更远。',
    imagePath: '/images/stickers/sneaker.png',
    badge: 'FITNESS',
    accentTint: 'rgba(165, 168, 163, 0.22)',
  },
  {
    id: 'roadbike',
    name: '公路自行车',
    en: 'Road Bike',
    side: 'right',
    rotation: '5deg',
    story: '速度、风与开阔地平线——把“志在旷野”骑进真实世界。',
    imagePath: '/images/stickers/roadbike.png',
    badge: 'RIDE',
    accentTint: 'rgba(148, 179, 131, 0.24)',
  },
  {
    id: 'djimic',
    name: '大疆 Mic',
    en: 'DJI Mic',
    side: 'right',
    rotation: '-4deg',
    story: '记录真实的对话、表达与内容创作，把思考清晰地传递出去。',
    imagePath: '/images/stickers/djimic.png',
    badge: 'AUDIO',
    accentTint: 'rgba(214, 169, 108, 0.20)',
  },
  {
    id: 'macbook',
    name: 'MacBook',
    en: 'MacBook',
    side: 'right',
    rotation: '3deg',
    story: 'Personal OS、AI Coding 与创造实践的主力工作台。',
    imagePath: '/images/stickers/macbook.png',
    badge: 'STUDIO',
    accentTint: 'rgba(165, 168, 163, 0.22)',
  },
];

export interface IPhoneGen {
  model: string;
  year: string;
  finish: string;
  colorHex: string;
  accentHex: string;
  cameraStyle: 'single' | 'dual-h' | 'dual-v' | 'triple' | 'bar';
  note: string;
}

export const IPHONE_LINEUP: IPhoneGen[] = [
  { model: 'iPhone 6', year: '2014', finish: 'Space Gray', colorHex: '#6E7073', accentHex: '#9FA3A7', cameraStyle: 'single', note: '大屏圆润金属机身时代的起点' },
  { model: 'iPhone 7', year: '2016', finish: 'Matte Black', colorHex: '#232526', accentHex: '#434648', cameraStyle: 'single', note: '极简一体磨砂黑与线性马达' },
  { model: 'iPhone 8', year: '2017', finish: 'Silver Glass', colorHex: '#D8D6D1', accentHex: '#B6B4AE', cameraStyle: 'single', note: '玻璃背板回归与无线充电' },
  { model: 'iPhone X', year: '2017', finish: 'Stainless', colorHex: '#2D3033', accentHex: '#676B70', cameraStyle: 'dual-v', note: '全面屏手势重构移动交互范式' },
  { model: 'iPhone 11', year: '2019', finish: 'Midnight Green', colorHex: '#4B564C', accentHex: '#6F7E70', cameraStyle: 'triple', note: '暗夜绿——第一次与低饱和绿共鸣' },
  { model: 'iPhone 12', year: '2020', finish: 'Graphite', colorHex: '#3A3C3F', accentHex: '#66696E', cameraStyle: 'triple', note: '直角工业边框回归与 MagSafe 生态' },
  { model: 'iPhone 13', year: '2021', finish: 'Alpine Green', colorHex: '#4E5F4E', accentHex: '#7A907A', cameraStyle: 'triple', note: '苍岭绿与 ProMotion 高刷体验' },
  { model: 'iPhone 14', year: '2022', finish: 'Space Black', colorHex: '#26282A', accentHex: '#4C5054', cameraStyle: 'triple', note: '灵动岛把硬件缺口转化为交互语言' },
  { model: 'iPhone 15', year: '2023', finish: 'Natural Titanium', colorHex: '#8C8982', accentHex: '#B3AFA7', cameraStyle: 'triple', note: '原色钛金属与 USB-C 统一接口' },
  { model: 'iPhone 16', year: '2024', finish: 'Desert Titanium', colorHex: '#9F8E7A', accentHex: '#C2B3A0', cameraStyle: 'triple', note: '相机控制键与端侧智能入口' },
  { model: 'iPhone 17', year: '2025', finish: 'Sage Titanium', colorHex: '#5D6E56', accentHex: '#94B383', cameraStyle: 'bar', note: '最新一代主力随身计算设备' },
];
