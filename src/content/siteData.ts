export type PageId =
  | 'home'
  | 'works'
  | 'articles'
  | 'notes'
  | 'uses'
  | 'friends'
  | 'about';

export interface NavItem {
  id: PageId;
  index: string;
  label: string;
  en: string;
  fieldState: 'now' | 'lab' | 'thinking' | 'exchange';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', index: '00', label: '首页', en: 'Home', fieldState: 'now' },
  { id: 'works', index: '01', label: '作品', en: 'Works', fieldState: 'lab' },
  { id: 'articles', index: '02', label: '文章', en: 'Articles', fieldState: 'thinking' },
  { id: 'notes', index: '03', label: '碎碎念', en: 'Notes', fieldState: 'thinking' },
  { id: 'uses', index: '04', label: '在用', en: 'Uses', fieldState: 'lab' },
  { id: 'friends', index: '05', label: '友链', en: 'Friends', fieldState: 'exchange' },
  { id: 'about', index: '06', label: '关于', en: 'About', fieldState: 'now' },
];

export interface DoingItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  status: string;
  targetPage: PageId;
  detailId?: string;
}

export const DOING_NOW: DoingItem[] = [
  {
    id: 'personal-os',
    index: '01',
    title: 'Personal OS',
    summary:
      'AI 工具越用越多，但目标、笔记和经验还是散落在不同的软件里。我正在搭一套围绕个人记忆和工作流的协作系统，想让 AI 真正帮我省下注意力，而不是多一套要天天维护的东西。',
    status: '原型迭代中',
    targetPage: 'works',
    detailId: 'personal-os',
  },
  {
    id: 'ai-org',
    index: '02',
    title: 'AI 时代的商业与组织',
    summary:
      '模型能力越来越便宜，我更想知道的是：谁能找到真问题，把人和 AI 组织起来做出实际结果，并且把生意跑通。',
    status: '持续观察',
    targetPage: 'articles',
    detailId: 'who-organizes-intelligence',
  },
  {
    id: 'anye-space',
    index: '03',
    title: '安野空间',
    summary:
      '把平时做的项目、写下的想法、在用的工具都放在同一个地方，慢慢更新，也方便认识同频的朋友。',
    status: '长期更新',
    targetPage: 'about',
  },
];

export const VALUE_EXCHANGE = {
  visionHeadline: '发现值得解决的问题，组织人与 AI 把它变成现实。',
  visionBody: [
    '希望通过一直学、一直做、慢慢积累，让自己有独立的判断力，能做出真正有用的东西，也能按自己的节奏过日子。',
    '不想被某一个职业标签框死，也不想把判断力交给工具。认真做事的同时，也留住随时去探索更大世界的自由。',
  ],
  offer: [
    'AI 产品、个人 Agent 和工作流方向的共创与原型尝试。',
    '从真实需求出发的产品梳理、信息结构和界面交互设计。',
    '企业 AI 场景的业务流程诊断、方案梳理和小范围试点。',
    '平时用 AI 踩过的坑、跑通的方法，以及不绕弯子的真实反馈。',
  ],
  seek: [
    '一线创业者和经营者的真实行业经验与生意视角。',
    'Agent 工程、长期记忆和稳定交付方面的专业交流或帮助。',
    '真正能省时间、解决具体问题、值得长期用的好工具。',
    '愿意直接指出我盲点的朋友，以及目标清晰、能一起把事做成的伙伴。',
  ],
  note: '有意思的合作往往是从一个具体问题聊起来的。如果是商业合作，聊清楚目标、范围和交付标准就可以推进。',
};

export interface WorkArchitectureStep {
  label: string;
  title: string;
  detail: string;
}

export interface WorkItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  role: string;
  year: string;
  tags: string[];
  status: string;
  kind: 'research' | 'client' | 'experience' | 'experiment';
  visualMotif: 'orbit' | 'node' | 'library' | 'flow' | 'grid' | 'harness' | 'vault' | 'space';
  url?: string;
  /** Case Study Chapters */
  proposition: string;
  judgment: string;
  architecture: WorkArchitectureStep[];
  reality: string;
  paragraphs: string[];
  highlight?: string;
}

export const WORKS: WorkItem[] = [
  {
    id: 'personal-os',
    index: '01',
    title: 'Personal OS',
    subtitle: '围绕个人记忆与目标的人机协作系统',
    oneLiner: '把散落在十几个软件里的目标、笔记和任务理顺，做成一套自己能掌控的个人工作系统。',
    role: '发起人 · 产品与架构',
    year: '2026 · 持续迭代',
    tags: ['Human OS', 'Agent OS', 'Harness'],
    status: '原型迭代中',
    kind: 'research',
    visualMotif: 'orbit',
    proposition:
      '现在 AI 帮我干单点活已经很快了，但个人的长期目标、资料、上下文和复盘还是碎在聊天窗口、文档和各种软件里。工具装得越多，切换成本反而越高。',
    judgment:
      '我不想再多装一个笔记软件，而是想把分工理清楚：我自己管目标、判断和授权（Human OS），具体的调研、整理和执行交给 Agent（Agent OS），每次做完再通过验证把靠谱的经验留下来（Harness）。',
    architecture: [
      {
        label: '01 · 人的部分',
        title: 'Human OS（目标与判断）',
        detail: '集中管好阶段目标、常用参考、审美标准和关键决定，让不同 Agent 干活前都能对齐同一份上下文。',
      },
      {
        label: '02 · 执行部分',
        title: 'Agent OS（分工协作）',
        detail: '把查资料、写初稿、改代码这类具体任务拆给不同 Agent，共享同一套资料，不用每次从头解释背景。',
      },
      {
        label: '03 · 复盘部分',
        title: 'Harness（验收与复用）',
        detail: '用明确的检查标准把关结果，跑通的做法顺手记下来，下次遇到类似问题直接复用。',
      },
    ],
    reality:
      '我用来判断它成不成的标准很简单：在不增加每天整理负担的前提下，它能不能真的帮我省出时间去做更重要的事。目前还在我自己的日常工作里边用边改。',
    paragraphs: [
      '现在 AI 处理单个任务已经很顺手了，但个人的长期目标、记忆和经验还是散落在各种软件里。',
      '我正在试着搭一套由 Human OS、Agent OS 和 Harness 组成的个人系统：我自己把握方向和判断，Agent 帮我并行执行，结果再通过复盘留下来。',
      '最想验证的是：它能不能在不增加日常管理负担的情况下，帮我把精力留给真正重要的事。',
    ],
    highlight: '人管方向和判断，AI 负责把执行放大。',
  },
  {
    id: 'xiao-ye',
    index: '02',
    title: '小叶 · Xiao Ye',
    subtitle: '能长期记住上下文的个人 Agent',
    oneLiner: '不只是问一句答一句的聊天框，而是一个了解我在做什么、该提醒时会出声的个人助手。',
    role: '产品构想 · 记忆实验',
    year: '2026 · 持续实验',
    tags: ['Personal Agent', '长期记忆', '上下文'],
    status: '持续实践中',
    kind: 'research',
    visualMotif: 'node',
    proposition:
      '现在大部分 AI 助手都是“聊完就忘”，每次新开对话都得重新交代一遍背景；更不会在你跑偏或者卡住的时候，顺手提醒你一句。',
    judgment:
      '好用的个人 Agent 关键在于克制。记忆不是把所有聊天记录一股脑塞进去，而是分清哪些是长期原则、哪些是眼下任务；主动提醒也应该少而准，平时安安静静不打扰。',
    architecture: [
      {
        label: '01 · 记忆分层',
        title: '分清长期和临时信息',
        detail: '把个人习惯、阶段目标和具体项目资料分开存，加上时间标记，防止过时的信息干扰现在的判断。',
      },
      {
        label: '02 · 按需取用',
        title: '只带当前用得上的上下文',
        detail: '根据手头在做的事动态挑选相关背景，而不是把整座资料库全塞进对话框里。',
      },
      {
        label: '03 · 适度提醒',
        title: '少打扰，关键时再出声',
        detail: '只在发现重复踩坑、目标偏了或者有明显机会时轻推一下，平时就像桌角的光核小灵一样安静陪着。',
      },
    ],
    reality:
      '目前还在重点折腾两个难点：怎么及时更新或忘掉过时记忆，以及存下来的历史经验到底能不能在下次做决定时真正帮上忙。',
    paragraphs: [
      '我希望 AI 不只是回答眼前的问题，还能记住我在推进的事和踩过的坑，在合适的时候主动给个提醒或者不同视角。',
      '围绕长期记忆靠不靠谱、上下文怎么选、什么时候该主动说话，我一直在自己的日常环境里反复试。',
    ],
    highlight: '好的助手不是一直刷存在感，而是在关键时候正好帮上一把。',
  },
  {
    id: 'form-lay28',
    index: '03',
    title: 'form.LAY28.top',
    subtitle: '自己整理并搭建的线上设计素材库',
    oneLiner: '把平时随手收藏的好设计、版式参考和实用素材整理到一起，做成随时能打开翻看的在线库。',
    role: '策划 · 设计与搭建',
    year: '2026 · 已上线',
    tags: ['设计素材库', '独立站点', '视觉参考'],
    status: '已上线 · 持续更新',
    kind: 'experiment',
    visualMotif: 'library',
    url: 'https://form.lay28.top',
    proposition:
      '平时刷到好设计随手一存，不是沉在浏览器收藏夹底，就是散在各种截图文件夹里。真要动手做页面找参考的时候，又得从头满网翻。',
    judgment:
      '与其到处乱存，不如自己搭一个干净好查的小站点。只放自己真的觉得耐看、用得上的东西，平时自己顺手用，也开放给同样在做设计的朋友。',
    architecture: [
      {
        label: '01 · 筛选',
        title: '只收真正耐看的参考',
        detail: '不拼数量，只挑自己觉得在排版、配色、细节或交互上真的有启发的好案例和素材。',
      },
      {
        label: '02 · 检索',
        title: '按实际做图的习惯分类',
        detail: '按日常找灵感时的顺手逻辑来归类，想找哪类风格或组件，几秒就能翻到。',
      },
      {
        label: '03 · 维护',
        title: '独立部署，边用边加',
        detail: '自己配域名和服务器跑起来，平时在项目里发现好参考就顺手加进去，慢慢丰富起来。',
      },
    ],
    reality:
      '已经正式上线稳定运行，我现在做网页和视觉前经常会打开翻一翻，也会一直往里面添新内容，欢迎直接点进去逛。',
    paragraphs: [
      '这是我自己搭、平时也在维护的线上设计素材库，收着平时看过的优质界面、配色和排版参考。',
      '把散落各处的好设计收进一个随手能查的地方，每次开工找方向都轻松不少。',
    ],
    highlight: '好参考不用存一万张，够好、找得到就够了。',
  },
  {
    id: 'enterprise-ai',
    index: '04',
    title: '企业 AI 应用探索',
    subtitle: '从门店调研到源码交付的真实客户项目',
    oneLiner: '跑进本地生活连锁门店做 AI 落地，写代码之前，先帮对方把原本模糊的业务规则理清了。',
    role: '需求梳理 · 产品方案 · 交付协同',
    year: '2026 上半年 · 阶段交付',
    tags: ['企业 AI', '业务流程', '真实客户'],
    status: '真实客户 · 已阶段交付',
    kind: 'client',
    visualMotif: 'flow',
    proposition:
      '客户一开始想得很直接：“上个 AI 员工和智能客服，帮门店省点人力。”但真正去门店转了一圈才发现，很多日常接待口径、改期退款和客诉处理全靠老板和店长凭经验拍板，根本没有统一标准。',
    judgment:
      '如果业务规则本身还是糊的，直接把 AI 接上去只会把原来的混乱放大。动手开发之前，必须先把真实的门店流程和例外情况理明白，再挑最合适的小场景先试起来。',
    architecture: [
      {
        label: '01 · 现场调研',
        title: '去门店看真实怎么干活',
        detail: '跟着看预约、接待、改期和售后怎么流转，把老板想的、店长做的和员工卡住的地方对齐。',
      },
      {
        label: '02 · 规则整理',
        title: '先把流程和话术写清楚',
        detail: '把原本藏在个人经验里的服务标准、客户信息和异常处理条件整理成清楚的规则，AI 才知道该怎么答。',
      },
      {
        label: '03 · 落地交付',
        title: '方案推进与云端部署',
        detail: '参与客户沟通、需求梳理、产品方案和交付跟进，跟着团队完成了签约、源码交付和客户云服务器部署验收。',
      },
    ],
    reality:
      '这个项目完成了签约、源码交付和客户云部署的阶段验收。不过坦白说，系统在客户那边更长周期的实际使用效果还没做过完整回访，所以我不拿它吹过头的结论。',
    paragraphs: [
      '参与过一家本地生活连锁企业的 AI 落地。去到门店现场后才发现，比急着接模型更重要的是先把原本靠个人经验的经营规则统一起来。',
      '我参与了客户沟通、现场调研、需求梳理、产品方案和交付跟进，完成了签约、源码交付和云部署验收，也结结实实上了一课。',
    ],
    highlight: '上 AI 之前，先把真实问题和业务规则理清楚。',
  },
  {
    id: 'ai-coding-skills',
    index: '05',
    title: 'AI Coding × Skills',
    subtitle: '把零散踩坑变成能反复用的工作流',
    oneLiner: '不只是看 AI 写代码多快，而是把好用的做法和检查标准做成 Skills，换个项目也能稳稳复用。',
    role: '方法整理 · Skill 编写',
    year: '2026 · 持续实验',
    tags: ['AI Coding', 'Skills', '工作流'],
    status: '持续打磨中',
    kind: 'experiment',
    visualMotif: 'harness',
    proposition:
      '平时跟 AI 配合写代码、做页面，最累的不是“做不出来”，而是每次开新项目都要重复提醒同样的细节，出来的效果忽好忽坏，像开盲盒一样。',
    judgment:
      '与其每次临时写一堆长提示词，不如把验证过靠谱的原则和检查脚本做成固定的 Skill 和验收流程。让 AI 照着清楚的标准做，做完直接跑脚本检查，交付质量会稳很多。',
    architecture: [
      {
        label: '01 · 规则整理',
        title: '把好用的经验写成 Skill',
        detail: '把做设计、写 PPT、做调研和写代码里反复用到的判断逻辑整理出来，比如我现在一直在用的 Anye Design Skill。',
      },
      {
        label: '02 · 自动检查',
        title: '少靠肉眼猜，多用脚本验',
        detail: '用浏览器脚本自动跑一遍对比度、间距、移动端点击热区和动效流畅度，把低级毛病提前拦住。',
      },
      {
        label: '03 · 越用越顺',
        title: '踩过的新坑马上写回去',
        detail: '每次实际做项目碰到不好用或不好看的地方，修完顺手补进规则里，后面再做就能直接避开。',
      },
    ],
    reality:
      '现在已经攒出了设计审计、PPT 制作、信息调研和个人站开发部署几套常用工作流。你现在看到的这个网站，其实就是拿这套流程一点点磨出来的。',
    paragraphs: [
      '我一直在试着把拆需求、写规范、开发、测试、验收和部署串成一条能复用的 AI 工作流。',
      '目前攒了一些具体的小工具，比如设计检查 Skill、PPT Skill 和写作调研流程。比起生成有多快，我更在意最后交出来的东西靠不靠谱。',
    ],
    highlight: '比起偶尔抽出一张好卡，我更想要每次都稳定的好结果。',
  },
  {
    id: 'feishu-ai',
    index: '06',
    title: '企业 AI 场景与组织协作',
    subtitle: '在飞书一线看到的企业 AI 使用与协作',
    oneLiner: '在真实的大团队和企业场景里，近距离观察 AI 工具怎么落地，又常常卡在哪些地方。',
    role: '一线实践经历',
    year: '2026 下半年 · 实践经历',
    tags: ['ToB', '组织协作', '飞书'],
    status: '实践经历',
    kind: 'experience',
    visualMotif: 'grid',
    proposition:
      '很多 AI 方案做 Demo 时看着挺厉害，但一放进几百上千人的公司里就推不动了——不是功能不够强，而是不同部门的诉求、习惯和权责根本对不上。',
    judgment:
      '功能做出来只是第一步，真正难的是让一线业务同学真的听得懂、愿意用，而且用完确实省了事。很多卡点其实不在技术里，而在组织和人的协作方式里。',
    architecture: [
      {
        label: '01 · 现场交流',
        title: 'Workshop 与客户培训',
        detail: '参与企业 AI Workshop、客户培训和需求沟通，直观看到业务方从观望到真正上手的过程。',
      },
      {
        label: '02 · 场景搭建',
        title: '知识库、多维表格与原型',
        detail: '结合知识库、多维表格和轻量原型，去试哪些具体业务环节真的适合用 AI 提效。',
      },
      {
        label: '03 · 观察复盘',
        title: '看清组织里的真实阻力',
        detail: '这段经历让我更关心 AI 时代人和团队怎么配合，这些观察后来也写进了我的文章和产品思考里。',
      },
    ],
    reality:
      '说明一下：这是我在飞书参与过的一线业务实践经历，不是我自己独立开发的商业产品。',
    paragraphs: [
      '我在飞书接触过企业 AI 场景、Workshop、客户培训、知识库、工作流和原型搭建，也近距离看到不同角色在复杂组织里是怎么配合的。',
      '慢慢明白了一件事：功能上线只是起点，让一线业务人员真的用起来并且从中受益，才算真正落地。',
    ],
    highlight: '技术决定能做多快，理解人和组织才决定能不能真的用起来。',
  },
  {
    id: 'cognitive-vault',
    index: '07',
    title: '个人认知资产库',
    subtitle: '把看过的东西变成自己真的能用的知识',
    oneLiner: '不再只是“收藏吃灰”，试着把看过的书、文章和亲身经历理成随时能调出来的笔记。',
    role: '自己设计 · 长期维护',
    year: '2026 · 建设中',
    tags: ['知识管理', 'Human OS', 'Know-how'],
    status: '建设中',
    kind: 'experiment',
    visualMotif: 'vault',
    proposition:
      '现在看文章、让 AI 做总结太容易了，收藏夹越攒越厚，但真遇到新问题时脑子里还是一片空白。没经过自己消化和验证的东西，存再多也只是囤积。',
    judgment:
      '好不好用不看存了多少字，而看遇到问题时能不能马上派上用场。所以我记笔记不再抄原文摘要，而是重点记：这东西解决什么问题、为什么有效、什么时候会失效，以及我自己的判断。',
    architecture: [
      {
        label: '01 · 挑着看',
        title: '带着手头的问题找资料',
        detail: '围绕正在琢磨的事去读书、看访谈和复盘经历，只留和自己真实问题相关的东西。',
      },
      {
        label: '02 · 自己写',
        title: '用自己的话把道理讲透',
        detail: '按“是什么、解决什么、为什么管用、边界在哪”四个问题记成小卡片，全部存成纯文本 Markdown，以后随时能带走。',
      },
      {
        label: '03 · 用起来',
        title: '写文章和喂给 Agent 都顺手',
        detail: '既是写长文时的素材库，也能直接当成靠谱的背景资料给 Personal OS 和小叶用。',
      },
    ],
    reality:
      '目前主要用飞书多维表格配本地 Markdown 在维护，尽量保持简单顺手，既方便自己翻，也方便 AI 直接读。',
    paragraphs: [
      '围绕书、访谈、文章和实际做事的经历，搭了一套从收集、消化、找反例到输出的个人笔记习惯。',
      '留下的不只是摘要，更多是自己的问题、判断、反例和下一步打算试的事。',
    ],
    highlight: '一个行业的共识是地基，自己在实战里试出来的理解才是自己的房子。',
  },
  {
    id: 'opc-space',
    index: '08',
    title: '一人公司社群共享空间',
    subtitle: '给独立工作者和一人公司构想的线下空间',
    oneLiner: '越来越多独立创作者一个人配一群 AI 干活，现实里的空间该怎么同时照顾好独处和交流？',
    role: '空间研究 · 概念设计',
    year: '2026 · 课题深化中',
    tags: ['空间设计', 'OPC 社群', '工作方式'],
    status: '设计研究深化中',
    kind: 'research',
    visualMotif: 'space',
    proposition:
      'AI 让一个人就能干掉过去一个小团队的活，独立开发者和“一人公司”越来越多。但传统写字楼太压抑，一直宅在家里干活又容易闷着、缺少真实交流。',
    judgment:
      '我从自己最熟悉的设计出发去琢磨这件事：适合独立创作者的空间不该只是排满桌子的工位，而应该一边能让人安安静静进入专注状态，一边又能自然地看到别人在做什么、随时聊上两句。',
    architecture: [
      {
        label: '01 · 观察需求',
        title: '看独立创作者一天怎么过',
        detail: '去聊、去观察独立开发者、AI 创作者和自由职业者的日常节奏，搞清楚什么时候想独处、什么时候想找人聊。',
      },
      {
        label: '02 · 空间分区',
        title: '安静干活区和开放交流区',
        detail: '通过光线、隔断和动线，把沉浸干活的小角落、展示作品的小区域和能随便坐下聊的长桌自然分开。',
      },
      {
        label: '03 · 自然连接',
        title: '不用硬破冰的社群氛围',
        detail: '进门就能看到大家最近在做的小项目，因为共同的兴趣聊起来，比刻意搞社交活动舒服得多。',
      },
    ],
    reality:
      '目前还在设计研究和方案深化阶段，算是我把设计背景和 AI 时代工作方式结合起来的一次尝试。',
    paragraphs: [
      '从设计的角度观察 AI 时代独立工作者和“一人公司”的日常，试着构想一种既适合专注干活、又方便认识同行的线下空间。',
      '把安静独处和开放交流这两种需求放进同一套空间动线里，目前还在继续细化方案。',
    ],
    highlight: '工具让一个人能走得更远，好的空间让独立的人重新聚在一起。',
  },
];

export interface ArticleItem {
  id: string;
  index: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export const ARTICLE_CATEGORIES = [
  '全部',
  'AI 与组织',
  '商业实践',
  '认知与学习',
  '生活与成长',
] as const;

export const ARTICLES: ArticleItem[] = [
  {
    id: 'minimal-knowledge-set',
    index: '01',
    title: 'AI 时代的最小知识集：人如何掌控 Agent？',
    category: '认知与学习',
    date: '2026-12-26',
    readTime: '4 min',
    excerpt:
      '人学不过 Agent，也没必要背完一个领域的全部细节。但人必须把最核心的那一小块「最小知识集」弄明白，才能真的掌控方向，而不是靠抽卡碰运气。',
    body: [
      '最近在打磨自己的 Design Skill 和人机协作流程时，我一直在反复想一个问题：当 Agent 懂的东西比我多、干活比我快时，人到底还应该学什么？',
      '一个很现实的前提是：人肯定学不过 Agent。你不可能记住所有框架的 API、所有视觉参数或者每个细分行业的细节。但如果你因为“AI 都会”就干脆不学了，很快就会发现另一件事——你对结果失去了掌控力。',
      '你隐约觉得它做出来的东西“哪里怪怪的”，却说不出具体哪里不对，也不知道怎么指出来，更判断不了它给的方案是不是最好的，最后只能一遍遍重抽、碰运气。',
      '这让我越来越认同「最小知识集」这个概念：一个领域里最核心、最常用、必须搞明白的那几个概念和方法，其他大部分知识其实是长在它们上面的。',
      '那最小知识集去哪儿找？最靠谱的办法，往往不是刷零散的爆款帖，而是找一本这个领域经典的入门教材；如果没有现成的，就找行内公认的入门书或者系统课。先从目录看清整个领域的骨架，再把最核心的那几个概念挑出来，这就是你的最小知识集。',
      '找到之后，下一步才是把里面的东西真正弄明白。怎样才算弄明白？对我来说有四个问题：它是什么、用来解决什么问题、为什么管用，以及换了条件还灵不灵。前两步帮你认识工具，第三步逼你往深处想一层，而第四步——边界和什么时候会失效——才是真正拉开判断力的地方。',
      '举个具体的例子。之前我想在网页里做一个有空间感的 3D 场景，一开始完全不知道怎么跟 AI 提需求。补齐这块最小知识集之后，情况立马不一样了：我知道实现 3D 场景大概分轻重两条路——Three.js 偏轻量化和实时交互，Blender 建模烘焙偏重型写实光影。我清楚它们各自适合什么场景，也知道手机端性能吃紧或者要电影级光影时哪条路会扛不住。我不需要亲手写完每一行底层代码，但只要抓住这些概念和边界，就能准确告诉 Agent 我要什么、不要什么。',
      '放到设计上也一样。目标从来不是让 AI 死记某个好看网页的圆角和色号，而是让它理解好设计背后的判断逻辑，比如布局、间距、层级、交互反馈和整体一致性。而人自己，也得在调教 Agent 的同时，把自己的眼光和判断力提上去。',
      '所以真正顺手的人机协作，不是“人写死一份指令，AI 照着干”，而更像来回配合。人把握方向、审美和实际需求；Agent 像个反应很快的搭档，帮你想出更多方案、补齐你没注意到的细节。遇到确实好用的方法，就顺手收进自己的最小知识集，下次直接接着用。',
      '在 AI 时代，学习的目标大概不再是把脑子塞满，而是先把一个领域最核心的那一小块认知吃透。自己握稳方向和判断，剩下的大量执行，才敢放心交给 Agent。',
    ],
  },
  {
    id: 'who-organizes-intelligence',
    index: '02',
    title: '当智能不再稀缺，谁来组织智能？',
    category: 'AI 与组织',
    date: '2026-12-25',
    readTime: '3 min',
    excerpt:
      '如果未来越来越多人都能低成本调用强大的智能，那么更值得锻炼的，可能是发现对的问题、选对方向，并让人与 AI 一起做出真实结果的能力。',
    body: [
      '过去，企业很重要的一项能力，是找到拥有专业能力的人，并让这些人共同完成一件事。',
      '而 AI 正在改变其中的一个条件：很多原本稀缺的能力，开始变得可以低成本调用。一个人可以借助 AI 做研究、设计、开发和内容生产，但真正的任务往往不只需要其中的一项能力。',
      '当研究、数据、产品和执行 Agent 共同参与一个项目时，新的问题就出现了：它们是否理解同一个目标？上下文如何保持一致？错误会不会被后续环节放大？调用资源的成本由谁控制？结果又应该由谁验收、谁负责？',
      '这让我开始认为，AI 时代的重要问题之一，不再只是如何获取智能，而是如何组织智能。',
      '组织并不意味着智能体越多越好。只有分工带来的收益大于协调成本，多智能体才有存在的意义。我们需要明确目标、角色、权限和验收边界，让不同能力在一个共同的任务中形成可靠协同。',
      '对我个人而言，这也是我开始关注战略判断与组织能力的原因。',
      '如果未来越来越多人都能调用强大的智能，那么更值得锻炼的，可能是发现正确的问题、选择值得投入的方向，并让人与 AI 一起交付真实结果的能力。',
      '这仍然是一个需要实践验证的判断，而不是一个已经成立的结论。',
    ],
  },
  {
    id: 'my-know-how',
    index: '03',
    title: '我理解的 Know-how',
    category: '认知与学习',
    date: '2026-12-24',
    readTime: '2 min',
    excerpt:
      '一个领域的共识是地基，Know-how 是在这个地基上建出来的、真正属于自己的房子。AI 可以帮我们更快理解地基，却未必能直接替我们获得实践中的判断。',
    body: [
      '最近，我对 Know-how 有了新的一层理解。',
      '比如在视觉设计领域，我知道一些其他人可能不知道的东西。这并不一定是某个独家的技巧，而是在实际观察、练习和解决问题的过程中，形成了属于自己的理解与判断。',
      '但这种独特认知并不是凭空产生的。一个人必须先在某个领域拥有基本的知识、规则和共同认知，才可能进一步形成自己的方法。',
      '就像建房子。一个领域的共识是地基，Know-how 是在这个地基上建出来的、真正属于自己的房子。不同的人因为面对过不同的问题、收获过不同的反馈，会建出不同的房子。',
      'AI 可以帮助我们更快理解地基，也能提供更多参考，但它未必能直接替我们获得实践中的判断。',
      '因此，我希望自己积累的不只是知道更多东西，而是能够面对真实问题，形成可以反复使用、解释和修正的独特理解。',
    ],
  },
  {
    id: 'ai-or-better-rules',
    index: '04',
    title: '企业真正需要的是 AI，还是更好的业务规则？',
    category: '商业实践',
    date: '2026-12-23',
    readTime: '3 min',
    excerpt:
      '如果将尚未明确的经营规则直接交给 AI，它不会凭空理解企业真正想要的标准，反而可能把不一致的判断复制到更多场景。',
    body: [
      '参与真实客户项目之前，我也曾经认为：企业希望引入 AI，就应该尽快找到合适的技术方案。',
      '但我们走进一家本地生活连锁企业后，发现问题没有这么简单。',
      '老板希望 AI 员工能够回答客户问题、降低人工负担，但很多经营规则仍然依赖老板、店长或员工的个人经验。同一个客户问题，不同员工可能给出不同解释。遇到投诉、退款或者改期时，处理标准也不完全一致。',
      '如果将这些尚未明确的规则直接交给 AI，它不会凭空理解企业真正想要的标准，反而可能把不一致的判断复制到更多场景。',
      '所以那次项目的一项重要工作不是立刻开发，而是先理解门店的真实流程，整理话术、客户档案、服务规则和异常处理方式，再讨论什么场景值得率先试点。',
      '我从中获得的一个认知是：技术能力和业务基础需要匹配。',
      '企业想要 AI，未必意味着当前最应该购买的就是 AI。发现这个差异，是需求诊断和商业判断的一部分。',
    ],
  },
  {
    id: 'protecting-attention',
    index: '05',
    title: '我为什么越来越想保护自己的注意力？',
    category: '生活与成长',
    date: '2026-12-22',
    readTime: '2 min',
    excerpt:
      '效率不是在相同的时间里完成更多任务，而应该是在有限的时间和精力里，完成更值得完成的事情。保护注意力，是在保护理解、判断与创造。',
    body: [
      '有段时间我做了很多事情，也感觉自己一直很忙，但一天结束后，有时很难说清楚究竟完成了哪件真正重要的事情。',
      '琐碎任务的切换不断消耗注意力，真正需要思考、理解和创造的工作却被挤到了最后。',
      '这让我开始重新理解效率。效率不是在相同的时间里完成更多任务，而应该是在有限的时间和精力里，完成更值得完成的事情。',
      '因此，我希望逐渐建立一种自己的工作秩序：先判断什么重要，给重要的事情留出完整时间；对需要处理的琐碎事务设定合理标准，不因为想证明自己高效而接受所有任务。',
      '我也希望 AI 能帮助我减少重复劳动，而不是制造更多需要我检查的内容、任务和决策。',
      '保护注意力，其实是在保护那些无法简单交给别人的能力：理解、判断与创造。',
    ],
  },
];

export const UPCOMING_TOPICS = [
  '从 Personal OS 到 AI OS：人和 Agent 的生产关系',
  'AI Coding 为什么需要 Harness',
  '信息、知识与认知资产有什么不同？',
  '如何判断自己真正理解了一件事？',
  'AI 时代，个人如何持续积累自己的 Know-how？',
];

export interface NoteItem {
  id: string;
  date: string;
  month: string;
  topic: string;
  content: string;
}

export const NOTES: NoteItem[] = [
  {
    id: 'n1',
    date: '2026-12-25',
    month: '2026 · 12',
    topic: '认知边界',
    content:
      '人很难直接认识到自己认知以外的世界。一个语言和文化环境不只是我们使用的工具，也会塑造我们理解问题的方式。我开始想主动接触那些与已有认知体系不同、但同样有解释力的思想。',
  },
  {
    id: 'n2',
    date: '2026-12-24',
    month: '2026 · 12',
    topic: 'Know-how',
    content:
      '一个领域的普遍认知是地基，自己的 Know-how 是建立在地基上的房子。没有扎实的地基，独特的理解可能只是未经验证的想象。',
  },
  {
    id: 'n3',
    date: '2026-12-24',
    month: '2026 · 12',
    topic: 'Personal OS',
    content:
      '我想做的并不是又一个笔记工具，而是一个持续经营的系统。它应该帮助我把注意力放回重要方向，并让真实行动产生的经验不断积累，而不是增加每天需要维护的东西。',
  },
  {
    id: 'n4',
    date: '2026-12-24',
    month: '2026 · 12',
    topic: 'Agent 工作空间',
    content:
      '把多个 Agent 放在同一张无限画布上很有意思。但我更好奇的是，这种视觉结构有没有真正降低协作复杂性，还是只是让协作看起来更有组织。',
  },
  {
    id: 'n5',
    date: '2026-12-23',
    month: '2026 · 12',
    topic: 'AI 与组织',
    content:
      '当智能体越来越多，用户购买的可能不只是一个强大的能力，而是完成任务的确定性。管理复杂性本身，也许会成为一个重要的产品机会。',
  },
  {
    id: 'n6',
    date: '2026-12-23',
    month: '2026 · 12',
    topic: '上下文',
    content:
      '优质上下文并不等于越多信息越好。不同任务需要不同信息；真正重要的是共同目标和事实保持一致，而每个角色获得足够完成自己职责的内容。',
  },
  {
    id: 'n7',
    date: '2026-12-22',
    month: '2026 · 12',
    topic: '注意力',
    content:
      '不要因为想证明效率，就把所有事情都接下来。宁可让重要的事慢一点但做扎实，也不要在大量琐碎任务之间不断切换，最终什么都没有真正做好。',
  },
  {
    id: 'n8',
    date: '2026-12-19',
    month: '2026 · 12',
    topic: '语言',
    content:
      '如果学习英语时，始终先把声音转换成中文意思，我们是否多了一层不必要的处理？我希望研究语言、声音、场景和意义是怎样建立直接关联的。',
  },
];

export interface UseToolItem {
  name: string;
  role: string;
  usage: string;
  logoSrc: string;
  logoMono?: boolean;
}

export const USES_SECTIONS: {
  index: string;
  title: string;
  items: UseToolItem[];
}[] = [
  {
    index: '01',
    title: 'AI 与创造',
    items: [
      {
        name: 'ChatGPT',
        role: '日常思考',
        usage: '平时聊想法、查概念、拆问题和写东西时用得最多。',
        logoSrc: '/images/logos/chatgpt.svg',
        logoMono: true,
      },
      {
        name: 'Codex',
        role: '写代码和原型',
        usage: '把需求快速做成代码、文档和可以点着玩的产品原型。',
        logoSrc: '/images/logos/codex-color.svg',
      },
      {
        name: 'Claude Code',
        role: 'Agent 工程',
        usage: '主要用来试 AI 编程、多步骤 Agent 工作流和自动化任务。',
        logoSrc: '/images/logos/claude.svg',
      },
      {
        name: 'Gemini',
        role: '多模型对照',
        usage: '看图、读长资料，或者换个模型交叉对照一下思路。',
        logoSrc: '/images/logos/gemini.svg',
      },
      {
        name: 'Muse',
        role: '个人 Agent',
        usage: '体验不同形态的个人 Agent，看它在实际生活里能做到哪一步。',
        logoSrc: '/images/logos/muse-lobe.svg',
        logoMono: true,
      },
    ],
  },
  {
    index: '02',
    title: '信息与知识管理',
    items: [
      {
        name: '飞书',
        role: '日常协作',
        usage: '记文档、做协作、整理日常信息的主入口。',
        logoSrc: '/images/logos/feishu.png',
      },
      {
        name: '飞书多维表格',
        role: '结构化整理',
        usage: '拿来存项目资料、选题想法和各类对比清单，查起来直观。',
        logoSrc: '/images/logos/feishu-bitable.svg',
      },
      {
        name: 'GitHub',
        role: '代码与开源',
        usage: '放个人网站和各种 Skills 代码，也经常逛逛有意思的开源项目。',
        logoSrc: '/images/logos/github.svg',
        logoMono: true,
      },
      {
        name: 'Markdown',
        role: '纯文本写作',
        usage: '写文章和记笔记首选纯文本，不怕换软件，人读和给 AI 读都方便。',
        logoSrc: '/images/logos/markdown.svg',
        logoMono: true,
      },
    ],
  },
];

export const WORK_PRINCIPLES = [
  { name: '先看问题本身', desc: '先搞清楚到底要解决什么，再选工具和做法，不为了用工具而用工具。' },
  { name: '给 AI 定好标准', desc: '把背景、权限和验收门槛提前说清楚，靠流程稳住质量，不靠碰运气。' },
  { name: '好做法留成 Skill', desc: '试过好用的方法顺手整理成可复用的技能，下次直接接着用。' },
  { name: '数据握在自己手里', desc: '尽量用开放格式和通用接口，换工具不丢东西，资料始终归自己。' },
  { name: '回到现实里检验', desc: '做出来的东西好不好，拿去真用、给真人看、让市场反馈说了算。' },
];

export interface SocialPlatformItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  cta: string;
  logoSrc: string;
  logoMono?: boolean;
  logoRounded?: boolean;
}

export const FRIENDS_DATA = {
  intro:
    '比起单纯互关，我更喜欢认识真正在认真做东西、有自己想法的朋友。点开我的 Bonjour 名片，或者直接加微信 Lay--28 打个招呼就行。',
  bonjour: {
    name: 'Bonjour!',
    badge: 'DIGITAL CARD · 数字名片',
    headline: 'Lay - 社区 Builder | Bonjour! 数字名片',
    description:
      '这里放着我平时更新的个人名片——最近在折腾的小项目、社区活动和感兴趣的话题都在上面，可以直接加好友、换名片。',
    url: 'https://bonjour.bio/s57w0q',
    cta: '去 Bonjour 加好友',
    logoSrc: '/images/logos/bonjour-icon.png',
    highlights: ['Lay · 社区 Builder', '个人近况名片', '直接加好友'],
  },
  socials: [
    {
      id: 'github',
      name: 'GitHub',
      tagline: '开源与日常项目',
      description: '放着个人网站源码、Skills 和平时写的一些小实验。',
      url: 'https://github.com/liuanye9-lab',
      cta: '前往主页',
      logoSrc: '/images/logos/github.svg',
      logoMono: true,
    },
  ] as SocialPlatformItem[],
  lookingFor: [
    '做 AI 产品、Agent 和开源工具的朋友',
    '在意设计、交互和产品细节的人',
    '关注商业、一线经营和团队协作的实践者',
    '喜欢独立思考、愿意长期做点事的同行者',
  ],
  closing:
    '如果你也在写自己的独立网站，分享真实想法或者在做的项目，欢迎随时来换友链。不用观点完全一样，聊点不一样的往往更有意思。',
};

export const ABOUT_DATA = {
  intro: [
    '你好，我是安野（Anye），平时也可以叫我 Lay。',
    '我学设计出身，大学时也辅修了计算机。后来慢慢对 AI、商业和组织越来越感兴趣，喜欢研究复杂事情背后的规律，也喜欢把脑子里的想法真做出来。',
    '之前参与过行业研究，跑去真实客户现场做过企业 AI 创业项目，也在飞书一线近距离看过大组织里的 AI 落地和商业化。',
    '折腾完这些之后，我现在最常问自己的几个问题其实很朴素：一件事值不值得做、怎么做成，以及怎么让它真的在现实里站得住。',
    '现阶段最上头的几件事，是做自己的 Personal OS 和个人 Agent，同时继续研究 AI 时代的生意和协作方式。',
  ],
  nameStory: [
    {
      char: '安',
      title: '心里有数，不跟着瞎跑',
      desc: '本名里原本有“安居乐业”的意思，但我并不是那种保守本分的性格。我留下的是“安”里稳当的那一面：有自己的主见和节奏，知道想要什么，做事以终为始。',
    },
    {
      char: '野',
      title: '有干劲，想去更大的地方闯',
      desc: '我有很多想法，也有自己的野心，想创业，想做自己认准的事。不想被专业、标签或者既有的框框限制住，更想跳出局限，去开阔的世界里自由生长。',
    },
  ],
  journey: [
    { year: '2023', text: '从设计起步，慢慢练出对视觉、空间和体验的直觉。' },
    { year: '大学期间', text: '辅修计算机，开始接触大模型、工作流，自己动手做产品原型。' },
    { year: '2025', text: '接触行业研究和商业分析，不再只盯着功能好不好看，开始看生意逻辑。' },
    { year: '2026 上半年', text: '试着做企业 AI 创业，跑门店、理业务、写方案，把项目从签约一路做到交付上线。' },
    { year: '2026 下半年', text: '在飞书一线接触企业 AI 商业化，近距离看到复杂团队是怎么协作的。' },
    { year: '现在', text: '一边迭代 Personal OS、个人 Agent 和设计素材库，一边持续更新这个网站。' },
  ],
  beliefs: [
    { title: '自己做判断', desc: '不是为了唱反调，而是想明白再选，选了就自己认账。' },
    { title: '真做出来再说', desc: '想得再好也得放回现实里试一试，结果比口号靠谱得多。' },
    { title: '保持好奇', desc: '多去看看不熟悉的行业、文化和做法，别把自己关在舒适圈里。' },
    { title: '做能复利的事', desc: '尽量让每次折腾都能留下点下次用得上的经验、作品或者信任。' },
    { title: '交真诚的朋友', desc: '不追求认识多少人，更想和有趣、实在、也在认真做事的人一起聊点真东西。' },
  ],
  beyondWork: [
    '工作之外，我平时喜欢弹钢琴、画画、骑公路车、健身，也挺爱折腾各种数码产品，顺便练练英语、看看商业和投资。',
    '认真做事的同时，我也挺在意把生活过得舒展一点。人生不只是变得更强，还得有能力选自己喜欢的生活方式。',
  ],
  contact: [
    '如果你也在折腾 AI、设计、独立产品、商业化或者团队协作，欢迎带着你最近在琢磨的问题直接来聊。',
    '要是对我网站里写的某个观点有不同意见，也很欢迎带着具体例子来拍砖。遇到有意思、目标清楚的事，也很乐意一起做点什么。',
  ],
};
