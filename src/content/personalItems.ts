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
    story: '写代码和思考久了弹一会儿，很容易让注意力静下来。',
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
    story: '很多想法刚冒出来时都是模糊的，动笔画几笔，结构就会清楚很多。',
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
    story: '保持运动和健身的习惯。体力跟得上，很多想做的事才扛得住长期投入。',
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
    story: '有空就出去骑一圈，在开阔的路上迎着风，思路会清净很多。',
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
    story: '平时录语音笔记、做对话记录或内容创作时用，收音省心。',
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
    story: '每天用得最久的主力工作台，设计、写代码和日常 AI 实验都在上面完成。',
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
  { model: 'iPhone 6', year: '2014', finish: 'Space Gray', colorHex: '#6E7073', accentHex: '#9FA3A7', cameraStyle: 'single', note: '第一次用大屏圆润金属机身，手感很轻薄' },
  { model: 'iPhone 7', year: '2016', finish: 'Matte Black', colorHex: '#232526', accentHex: '#434648', cameraStyle: 'single', note: '磨砂黑一体机身配线性马达，很耐看' },
  { model: 'iPhone 8', year: '2017', finish: 'Silver Glass', colorHex: '#D8D6D1', accentHex: '#B6B4AE', cameraStyle: 'single', note: '回到玻璃背板，多了无线充电' },
  { model: 'iPhone X', year: '2017', finish: 'Stainless', colorHex: '#2D3033', accentHex: '#676B70', cameraStyle: 'dual-v', note: '第一次用全面屏和手势操作，确实惊艳' },
  { model: 'iPhone 11', year: '2019', finish: 'Midnight Green', colorHex: '#4B564C', accentHex: '#6F7E70', cameraStyle: 'triple', note: '暗夜绿太戳我了，从那时候就特别偏爱低饱和绿' },
  { model: 'iPhone 12', year: '2020', finish: 'Graphite', colorHex: '#3A3C3F', accentHex: '#66696E', cameraStyle: 'triple', note: '直角边框回归，加上磁吸 MagSafe 很顺手' },
  { model: 'iPhone 13', year: '2021', finish: 'Alpine Green', colorHex: '#4E5F4E', accentHex: '#7A907A', cameraStyle: 'triple', note: '苍岭绿配高刷屏，用完就回不去了' },
  { model: 'iPhone 14', year: '2022', finish: 'Space Black', colorHex: '#26282A', accentHex: '#4C5054', cameraStyle: 'triple', note: '灵动岛把挖孔变成了挺有意思的小交互' },
  { model: 'iPhone 15', year: '2023', finish: 'Natural Titanium', colorHex: '#8C8982', accentHex: '#B3AFA7', cameraStyle: 'triple', note: '原色钛金属手感轻了不少，终于换上 USB-C' },
  { model: 'iPhone 16', year: '2024', finish: 'Desert Titanium', colorHex: '#9F8E7A', accentHex: '#C2B3A0', cameraStyle: 'triple', note: '多了相机控制键，随手抓拍更顺手' },
  { model: 'iPhone 17', year: '2025', finish: 'Sage Titanium', colorHex: '#5D6E56', accentHex: '#94B383', cameraStyle: 'bar', note: '现在随身在用的主力机' },
];
