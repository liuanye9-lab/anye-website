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
      '当单点 AI 工具越来越多，人的注意力反而被切碎。我正在搭建一套以个人认知资产为核心的人机协作底座——把目标、长期记忆与多 Agent 执行收束在同一秩序里，让人稳坐中枢，让智能奔向旷野。',
    status: '原型迭代',
    targetPage: 'works',
    detailId: 'personal-os',
  },
  {
    id: 'ai-org',
    index: '02',
    title: 'AI 时代的商业与组织',
    summary:
      '当智能变得廉价而丰沛，稀缺的是定义正确问题、组织人与智能体协同交付，并对真实商业结果负责的能力。',
    status: '持续研究',
    targetPage: 'articles',
    detailId: 'who-organizes-intelligence',
  },
  {
    id: 'anye-space',
    index: '03',
    title: '持续生长的安野空间',
    summary:
      '把作品、方法、实验与真实复盘沉淀在同一块数字自留地里——既有内在秩序，也向同频创造者敞开入口。',
    status: '长期经营',
    targetPage: 'about',
  },
];

export const VALUE_EXCHANGE = {
  visionHeadline: '发现值得解决的问题，组织人与 AI 将它变成现实。',
  visionBody: [
    '以终为始地构建独立判断、持续创造价值与自主生活的能力——这就是我理解的「安」与「野」。',
    '不被单一职业头衔框死，也不把判断力外包给工具。守得住内在锚点，也敢于走进真实商业与更广阔的世界。',
  ],
  offer: [
    'AI 原生产品、Personal Agent 与 Skills 工作流的共创与原型落地。',
    '从第一性原理出发的需求拆解、信息架构与 Apple / M3 级交互体验打磨。',
    '企业 AI 场景的实地流程诊断、业务规则梳理与小步快跑的试点方案。',
    '一线实践沉淀出的 AI 协作方法、评测 Harness 与坦诚反馈。',
  ],
  seek: [
    '来自一线创业者与经营者的真实行业规律与商业判断。',
    'Agent 工程架构、长期记忆可靠性与生产级交付方面的深度交流。',
    '真正节省注意力、经得起日常高频打磨的优秀工具与产品。',
    '愿意给出犀利反例的思考伙伴，以及面向真实目标的共创同行者。',
  ],
  note: '一切有价值的合作都始于一个具体而真实的问题。商业协作在明确目标、边界与验收标准后即可推进。',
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
  /** Editorial Case Study Chapters */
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
    subtitle: '个人认知资产与人机协作中枢',
    oneLiner: '把分散在十几个软件里的目标、记忆与执行，收束为一套由人掌舵的个人操作系统。',
    role: '发起人 · 系统架构',
    year: '2026 · 持续迭代',
    tags: ['Human OS', 'Agent OS', 'Harness'],
    status: '原型迭代中',
    kind: 'research',
    visualMotif: 'orbit',
    proposition:
      'AI 已经能高效完成无数单点任务，但个人的长期目标、上下文、判断标准与历史教训依然散落在对话窗口、笔记软件与碎片文档里。工具越多，认知带宽反而越碎片化。',
    judgment:
      '个人需要的不是第 10 个效率应用，而是一套清晰的「安 / 野」协作分层：由 Human OS 锚定方向、品味与授权边界，由 Agent OS 展开高并发调研与执行，再通过 Harness 将结果以证据和复盘写回长期认知资产。',
    architecture: [
      {
        label: '01 · ANCHOR',
        title: 'Human OS（判断与目标层）',
        detail: '统一维护长期目标、最小知识集、个人 Taste 准则与关键决策记录，确保所有 Agent 围绕同一北极星工作。',
      },
      {
        label: '02 · WILDERNESS',
        title: 'Agent OS（协同执行层）',
        detail: '将研究、写作、设计与工程任务拆解给专职智能体，通过统一上下文协议共享事实，避免重复解释背景。',
      },
      {
        label: '03 · VERIFY',
        title: 'Harness（验收与复盘闭环）',
        detail: '以可核查的证据、对比与真实反馈作为交付门槛，让每次行动沉淀为下一次可直接调用的复用资产。',
      },
    ],
    reality:
      '核心检验指标只有一个：这套系统能否在不增加日常维护税的前提下，让我把更多完整注意力留给真正重要的创造。目前正在本人真实日常工作流中高频迭代。',
    paragraphs: [
      'AI 已经能高效完成无数单点任务，但个人的长期目标、记忆、上下文与复盘依然散落在不同工具里。',
      '我正在构建由 Human OS、Agent OS 与 Harness 组成的三层协作架构：人掌握方向、判断与授权，Agent 围绕共同目标协同工作，每次执行通过证据与复盘沉淀为长期认知资产。',
      '核心验证命题很朴素：它能否在不增加日常管理负担的前提下，保护我的注意力，并让经验真正跨任务复利。',
    ],
    highlight: '人稳坐中枢守住判断，智能奔向旷野放大执行。',
  },
  {
    id: 'xiao-ye',
    index: '02',
    title: '小叶 · Xiao Ye',
    subtitle: '有长期记忆与主动洞察的个人 Agent',
    oneLiner: '不止于一问一答的对话框，而是一个能记住演进脉络、在恰当时刻提醒我的长期伙伴。',
    role: '产品构想 · 记忆实验',
    year: '2026 · 持续演进',
    tags: ['Personal Agent', 'Long-Term Memory', 'Proactive'],
    status: '深度实践中',
    kind: 'research',
    visualMotif: 'node',
    proposition:
      '绝大多数 AI 助手都是“金鱼记忆”的被动应答器——每次新开窗口都要重述背景，更无法察觉你正在偏离长期目标，或在关键阻塞出现前主动递上一张线索卡。',
    judgment:
      '真正好用的个人 Agent 必须克制而精准：记忆不是无差别堆积聊天记录，而是区分“恒定原则、阶段目标与瞬时上下文”；主动性也不该是高频打扰，而是低噪声、高信号的关键轻推。',
    architecture: [
      {
        label: '01 · MEMORY',
        title: '分层记忆模型',
        detail: '将长期偏好、阶段目标与项目事实分离存储，附带时间戳与可信度权重，避免过时信息污染当下判断。',
      },
      {
        label: '02 · CONTEXT',
        title: '按需上下文路由',
        detail: '根据当前任务场景动态裁剪注入最小必要上下文，而不是一股脑塞满窗口稀释模型注意力。',
      },
      {
        label: '03 · BOUNDARY',
        title: '克制的主动触达',
        detail: '只在发现目标漂移、重复踩坑或高价值机会交叉点时发起轻提醒，像桌角安静陪伴的「光核小灵」。',
      },
    ],
    reality:
      '正在重点验证两个工程难点：长期记忆的更新与遗忘机制（防幻觉与陈旧偏见），以及每次历史经验能否在下次真实决策中产生可感知的增益。',
    paragraphs: [
      '我希望 AI 不只是回答眼前的问题，还能理解不断变化的目标，记住哪些经验真正有价值，在恰当时刻主动带来一个机会、一项阻塞诊断或一个反例。',
      '围绕长期记忆可靠性、上下文精选与主动触达边界，我正在持续做个人日常环境的真实验证。',
    ],
    highlight: '好的伙伴不靠高频刷存在感，而是在关键拐点递出一束恰到好处的光。',
  },
  {
    id: 'form-lay28',
    index: '03',
    title: 'form.LAY28.top',
    subtitle: '独立设计与搭建的线上设计素材库',
    oneLiner: '把分散在各处的高质感设计参考、材质与结构样本，策展为随时可查的在线灵感库。',
    role: '独立策展 · 设计与全栈搭建',
    year: '2026 · 已上线运营',
    tags: ['Design Library', '独立站点', 'Visual Curation'],
    status: '已上线 · 持续更新',
    kind: 'experiment',
    visualMotif: 'library',
    url: 'https://form.lay28.top',
    proposition:
      '设计师和产品创造者的灵感常常沉睡在浏览器书签、散落文件夹和临时截图中——真正需要起手做方案时，却总要从零开始重新搜索与校准审美基准。',
    judgment:
      '审美积累不应该是一次性消费，而应该像私人博物馆一样可检索、可复用、可沉淀结构。自己动手搭一座纯粹克制的线上素材库，既服务自己的日常创造，也开放给同样在意细节的人。',
    architecture: [
      {
        label: '01 · CURATION',
        title: '高信噪比审美策展',
        detail: '摒弃海量堆砌，只收录经得起反复细看的版式结构、视觉体系、组件范式与高质量设计素材。',
      },
      {
        label: '02 · RETRIEVAL',
        title: '轻盈即取的检索体验',
        detail: '围绕真实设计起手路径组织分类与标签，缩短从“模糊感觉”到“清晰视觉基准”的路径。',
      },
      {
        label: '03 · SHIPPING',
        title: '独立部署持续生长',
        detail: '自有域名与云端独立部署，随个人审美迭代与项目实战持续扩充馆藏。',
      },
    ],
    reality:
      '站点已正式上线稳定运行，持续作为我日常界面设计、视觉探索与设计系统校准的常用底座。欢迎直接访问体验。',
    paragraphs: [
      '我独立搭建并持续维护的线上设计素材库，沉淀在视觉探索、界面构建与日常实践中精选出的高质感参考与可用素材。',
      '把散落各处的好设计与审美基准组织成随时可查、随手可取的私人数字馆藏，让每一次创造都更轻盈地起手。',
    ],
    highlight: '把转瞬即逝的灵感，策展成可长期复用的审美基础设施。',
  },
  {
    id: 'enterprise-ai',
    index: '04',
    title: '企业 AI 应用探索',
    subtitle: '从门店一线诊断到源码交付的商业实战',
    oneLiner: '走进本地生活连锁门店，在写下第一行 AI 代码之前，先帮企业厘清真正卡住生意的经营规则。',
    role: '需求诊断 · 产品方案 · 交付协同',
    year: '2026 H1 · 阶段交付',
    tags: ['Enterprise AI', '商业诊断', '真实客户'],
    status: '真实客户 · 阶段交付完成',
    kind: 'client',
    visualMotif: 'flow',
    proposition:
      '客户起初带着明确诉求而来：“想上线 AI 员工和智能客服，帮门店降本增效。”但真正走进一线门店走查后，我们发现更深层的瓶颈并非缺模型，而是经营规则、话术口径与客诉异常处理高度依赖店长个人经验。',
    judgment:
      '把模糊、冲突的业务规则直接喂给大模型，只会把原本的混乱以十倍速复制到更多客户面前。在引入 AI 之前，必须先把真实业务流程和例外边界定义清楚，再选定最小可验证场景切入。',
    architecture: [
      {
        label: '01 · FIELD',
        title: '一线门店走查与流程测绘',
        detail: '深入门店真实接待、预约、改期与客诉现场，对齐老板、店长与一线员工三方视角下的真实断点。',
      },
      {
        label: '02 · RULES',
        title: '经营规则与知识结构化',
        detail: '先将隐性经验沉淀为清晰的服务标准、客户档案字段与异常升级边界，为 AI 建立可靠护栏。',
      },
      {
        label: '03 · DELIVERY',
        title: '方案落地与云端交付',
        detail: '主导需求梳理、产品方案与交付协同，随团队完成正式签约、完整源码交付与客户云环境部署验收。',
      },
    ],
    reality:
      '团队已顺利完成签约、源码交付与客户云端部署的阶段性验收；同时我保持诚实标注——该方案在客户侧更长周期的留存与 ROI 仍在持续观察，尚未做过度归因。',
    paragraphs: [
      '深度参与一家本地生活连锁企业的 AI 落地探索。走进门店后发现，比接入模型更迫切的是统一原本依赖个人经验的经营规则与异常服务口径。',
      '负责客户沟通、一线走查、需求拆解、产品方案与交付协同，完成签约、源码交付与云端部署验收；也因此沉淀出对商业化落地最深刻的一课。',
    ],
    highlight: '在引入 AI 之前，先把真实问题与业务规则定义清楚。',
  },
  {
    id: 'ai-coding-skills',
    index: '05',
    title: 'AI Coding × Skills',
    subtitle: '把一次性经验沉淀为确定性工程流程',
    oneLiner: '不止追求 AI 写代码有多快，而是构建带验收门禁、可跨项目复用的 Skills 与 Harness 体系。',
    role: '方法论设计 · Skill 构建',
    year: '2026 · 持续实验',
    tags: ['AI Coding', 'Skills', 'Design Harness'],
    status: '实战迭代中',
    kind: 'experiment',
    visualMotif: 'harness',
    proposition:
      '和 AI 协作最消耗心力的不是“做不出来”，而是每次换个项目都要重复踩相同的审美、交互或工程坑——成果质量像抽盲盒一样剧烈波动。',
    judgment:
      '真正拉开差距的是把零散 Prompt 升级为带第一性原理和自动化门禁的「Skill + Harness」：让 AI 掌握判断逻辑而非死背参数，并用客观脚本体检 + 视觉盲审把交付质量稳定托举在高水准。',
    architecture: [
      {
        label: '01 · PRINCIPLES',
        title: '最小知识集与规范层',
        detail: '围绕设计、演示、调研与写作提炼核心第一性原理，打造如 Anye Design Skill 这类自带判断逻辑的技能包。',
      },
      {
        label: '02 · GATE',
        title: '自动化客观验收门禁',
        detail: '用真实浏览器 CDP 脚本自动检测对比度、触控热区、间距熵与零空转动效，拒绝靠肉眼凭感觉放行。',
      },
      {
        label: '03 · COMPOUND',
        title: '双向共创与 Know-How 进化',
        detail: '每次真实项目暴露的新问题都会反哺写回规范与检查规则，让整条 AI 工程流水线越用越稳。',
      },
    ],
    reality:
      '已沉淀出涵盖界面设计审计（Anye Design Skill）、演讲 PPT 生成、结构化研究与个人站全栈部署等多条可复用工作流——你此刻浏览的安野空间本身，就是这套 Harness 的活体实验场。',
    paragraphs: [
      '将需求拆解、架构权衡、规范约束、编码、客观测试、视觉验收与部署串联成可复用的 AI 工程流水线。',
      '已落地包括 Anye Design Skill、演讲 PPT Skill、结构化研究工作流与自动化验收门禁。我更在意稳定可信的交付质量，而不是生成速度本身。',
    ],
    highlight: '真正的工程杠杆，是把偶发的灵光变成可重复的确定性。',
  },
  {
    id: 'feishu-ai',
    index: '06',
    title: '企业 AI 场景与组织协作',
    subtitle: '飞书一线企业 AI 商业化与组织样本观察',
    oneLiner: '身处真实复杂组织一线，近距离观察 AI 工具如何穿越流程、角色博弈与习惯壁垒。',
    role: '一线实践与组织观察样本',
    year: '2026 H2 · 实践经历',
    tags: ['ToB', '组织协作', '飞书生态'],
    status: '一线实践经历',
    kind: 'experience',
    visualMotif: 'grid',
    proposition:
      '很多纸面上的 AI 产品方案在 Demo 里无懈可击，一旦放进成百上千人的真实企业组织，却因为权责错位、信息孤岛和学习成本迅速停摆。',
    judgment:
      '功能上线只是 20% 的起点，另外 80% 藏在组织关系里——不同岗位看重的利益、语言体系与信任门槛截然不同，能帮一线业务人员自然融入日常工作流的方案，才算真正穿过“最后一公里”。',
    architecture: [
      {
        label: '01 · WORKSHOP',
        title: '场景共创与客户赋能',
        detail: '参与企业 AI Workshop、客户培训与一线需求共创，直观体会业务方从怀疑到上手的真实心理曲线。',
      },
      {
        label: '02 · WORKFLOW',
        title: '知识库、多维表格与原型验证',
        detail: '结合企业知识库、自动化工作流与轻量原型，验证 AI 在具体业务节点上的提效边界。',
      },
      {
        label: '03 · INSIGHT',
        title: '复杂组织的协同密码',
        detail: '提炼出关于 AI 时代新型生产关系与跨角色协作的核心观察，持续反哺我的文章与产品判断。',
      },
    ],
    reality:
      '边界说明：本条目为我在飞书参与的真实一线业务实践与组织研究样本记录，而非个人独立商业产品。',
    paragraphs: [
      '在飞书一线接触企业 AI 场景、客户 Workshop、培训、知识库、工作流与原型验证，近距离观察复杂组织中多角色的协作机制。',
      '这段经历让我真切理解到：技术能力只是入场券，让业务方理解、信任并持续获益，才是产品进入现实世界的起点。',
    ],
    highlight: '技术能力决定上线速度，组织理解决定落地深度。',
  },
  {
    id: 'cognitive-vault',
    index: '07',
    title: '个人认知资产库',
    subtitle: '把流动信息锻造成可调用的思维复利',
    oneLiner: '拒绝“收藏即遗忘”，建立从输入、拆解、找反例到真实输出的结构化认知流水线。',
    role: '体系设计 · 长期建设',
    year: '2026 · 建设中',
    tags: ['Knowledge', 'Human OS', 'Know-How'],
    status: '长期建设中',
    kind: 'experiment',
    visualMotif: 'vault',
    proposition:
      '信息从未如此廉价，但囤积上千篇剪藏和 AI 摘要并不会自动长出判断力——未经过自己问题框架重组和现实反例检验的信息，很快就会退化成数字噪音。',
    judgment:
      '知识体系的衡量标准不是“存了多少字”，而是“面对新问题时能立刻调出多少经过验证的判断框架”。记录重点不该是原文复述，而是概念关系、边界条件、反例与自己的下一步实验。',
    architecture: [
      {
        label: '01 · INTAKE',
        title: '以问题为锚点精选输入',
        detail: '围绕文章、经典书籍、深度访谈与一线实战经历，只抓取与当下核心命题发生碰撞的高密度信号。',
      },
      {
        label: '02 · DISTILL',
        title: '四问真懂卡片沉淀',
        detail: '按「是什么 · 解什么痛点 · 底层原理 · 失效边界」提炼最小知识集，并用纯文本 Markdown 保持长期可迁移。',
      },
      {
        label: '03 · OUTPUT',
        title: '反哺文章与 Agent 上下文',
        detail: '既是写作原创思考的素材母矿，也可直接作为结构化上下文喂给 Personal OS 与小叶。',
      },
    ],
    reality:
      '采用飞书多维表格 + 本地 Markdown 双轨结构持续建设中，力求低摩擦维护、既方便人阅读也能被 Agent 精准检索。',
    paragraphs: [
      '围绕书籍、访谈、行业观察与真实实践，建立从收集、提炼、反例检验到公开输出的个人认知流水线。',
      '保留的不是冰冷摘要，而是问题、概念骨架、失效边界、独立判断与下一步真实实验。',
    ],
    highlight: '一个领域的共识是地基，经过实践检验的判断才是自己的房子。',
  },
  {
    id: 'opc-space',
    index: '08',
    title: '一人公司社群共享空间',
    subtitle: 'AI 时代独立创造者的物理栖息地与协作场域',
    oneLiner: '当越来越多「一人公司」独自驾驭智能体工作，现实空间如何重新编织深度专注与真实连接？',
    role: '空间研究 · 概念设计',
    year: '2026 · 课题深化',
    tags: ['空间设计', 'OPC 社群', '新型工作方式'],
    status: '设计研究深化中',
    kind: 'research',
    visualMotif: 'space',
    proposition:
      'AI 让一个人就能撑起一支小型团队，独立开发者与「一人公司（OPC）」正快速涌现。但传统写字楼太过冰冷僵化，居家办公又容易陷入孤独与灵感枯竭。',
    judgment:
      '我从设计视角切入这一新型生产关系：未来的独立者空间不该只是摆满工位的共享办公室，而应同时容纳「安（深度独处与心流专注）」与「野（自然偶遇、路演碰撞与社群共创）」两种节奏。',
    architecture: [
      {
        label: '01 · RESEARCH',
        title: '独立创造者行为图谱',
        detail: '调研一人公司、AI Builder 与自由职业者的日常工作节律，拆解独处创作与轻社交协作的切换痛点。',
      },
      {
        label: '02 · ZONING',
        title: '静谧锚点 × 开放旷野动线',
        detail: '通过光影、尺度与半通透界面柔和分隔高专注胶囊区、Demo 路演庭院与流动讨论长桌。',
      },
      {
        label: '03 · COMMUNITY',
        title: '低摩擦连接机制',
        detail: '让空间本身成为社群媒介——进门就能感知彼此正在创造的作品，让真实交流自然发生而非尴尬破冰。',
      },
    ],
    reality:
      '当前处于系统设计研究与空间方案深化阶段，是我将设计原点与 AI 时代组织变革思考交汇的一次实体化探索。',
    paragraphs: [
      '从设计视角观察 AI 时代「一人公司（OPC）」与独立创造者的崛起，探索物理共享空间如何重新承载深度专注与社群共创。',
      '将「安」的内在秩序与「野」的开放连接转译为空间尺度与动线，目前处于研究与方案深化阶段。',
    ],
    highlight: '数字世界让个体更独立，好空间让独立的人重新温暖相连。',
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
      '人学不过 Agent，也不需要背完一个领域的全部细节。但人必须掌握那个领域的「最小知识集」——最核心的概念名词、关键权衡与判断标尺，才能真正拥有对 Agent 的掌控力。',
    body: [
      '最近在打磨自己的 Design Skill 和人机协作流程时，我一直在反复思考一个问题：当 Agent 的知识广度和执行速度已经远超个体时，人到底应该学什么？',
      '一个很现实的前提是：人肯定学不过 Agent。你不可能记住所有框架的 API、所有视觉参数或者每个细分行业的长尾细节。但如果你因为“AI 都会”而放弃建立自己的理解，很快就会发现另一件事——你失去了对结果的掌控力。',
      '你隐约觉得它做出来的东西“哪里怪怪的”，却叫不出专业名词，不知道怎么指出病灶，也判断不了它给出的方案是不是最优解，最后只能陷入反复抽卡和碰运气。',
      '这让我越来越认同「最小知识集」这个概念：一个领域里最核心、最常用、必须掌握的那一组概念和方法，其他绝大多数知识都是建立在它们之上的。',
      '那最小知识集去哪儿找？最靠谱的办法，往往不是刷零散的爆款帖，而是找一本这个领域经典的入门教科书；如果没有现成的，就找这一行公认的入门书或者系统课程。从书的目录和骨架里先看清整个领域的知识结构，再从中挑出最核心的那几个概念和方法，这就是你的最小知识集。',
      '找到之后，下一步才是把里面的概念和方法真正弄明白。怎样才算真正弄明白？对我来说有四个标准：不光知道它是什么，还要知道它用来解决什么问题、为什么管用，以及换了条件还灵不灵。前两步帮你认清工具，第三步逼你触碰底层规律，而第四步——边界与失效条件——才是真正决定判断力的地方。',
      '举个很具体的例子。之前我想在网页里做一个有空间感的 3D 场景，一开始并不知道该怎么跟 AI 沟通。但用这套标准补齐最小知识集后，局面就完全不同了：我知道实现 3D 场景有轻重两条核心路径——Three.js 偏轻量化与实时交互，Blender 建模烘焙偏重型写实光影。我清楚它们分别解决什么问题、为什么管用，也知道换了条件（比如移动端性能受限，或者追求影视级反射）哪个会立刻失灵。我不需要亲手写完每一行着色器代码，但只要握住这些概念和失效边界，就能准确告诉 Agent 我要什么、不要什么。',
      '放到设计领域也是如此。目标从来不是让 AI 死记某个优秀作品的圆角和色值参数，而是让它掌握优秀设计师做判断的底层逻辑——比如构图重心、格式塔间距、同心几何、心智负荷、物理曲线与品牌一致性。而人自己，也必须在提升 Agent 能力的同时，同步提升自己的 Taste 和判断力。',
      '因此，真正好用的人机协作并不是“人写死一份静态指令，Agent 机械执行”，而是一个双向共创的闭环。人在掌控方向、品味和商业边界；Agent 则像一个 Coach，在人的认知之外想到更多底层原理、更好的技术路径和更精准的 Prompt，再反哺给人。当人验证某个技巧或概念确实极好，就把它收入自己的最小知识集，下次直接复用。',
      '在 AI 时代，学习的目标或许不再是追求装满整个仓库，而是精准提炼出能撬动一个领域的最小知识集——守住那 10% 的判断支点，让 Agent 替你展开剩下 90% 的创造空间。',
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
      '如果未来越来越多人都能调用强大的智能，那么更值得锻炼的，可能是发现正确的问题、选择值得投入的方向，并让人与 AI 一起交付真实结果的能力。',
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
      '人很难直接认识到自己认知以外的世界。一个语言和文化环境不只是我们使用的工具，也会塑造我们理解问题的方式。我开始主动接触那些与已有认知体系不同、但同样具备解释力的思想。',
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
        role: '思考与共创',
        usage: '日常思考、认知拓展、第一性原理拆解、研究与内容共创。',
        logoSrc: '/images/logos/chatgpt.svg',
        logoMono: true,
      },
      {
        name: 'Codex',
        role: '工程与原型',
        usage: '从需求走向代码、文档、工程验证以及产品原型的快速实现。',
        logoSrc: '/images/logos/codex-color.svg',
      },
      {
        name: 'Claude Code',
        role: 'Agent 工程',
        usage: '深度探索 AI 编码、长链路 Agent 工作流与工程化协作。',
        logoSrc: '/images/logos/claude.svg',
      },
      {
        name: 'Gemini',
        role: '多模型视角',
        usage: '多模态理解与跨模型交叉校验，补全盲区与拓展视野。',
        logoSrc: '/images/logos/gemini.svg',
      },
      {
        name: 'Muse',
        role: '个人 Agent',
        usage: '体验不同形态个人 Agent 的交互设计与能力边界。',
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
        role: '协作与信息入口',
        usage: '长期复用的个人协作、知识组织与日常工作流中枢。',
        logoSrc: '/images/logos/feishu.png',
      },
      {
        name: '飞书多维表格',
        role: '结构化资产',
        usage: '结构化沉淀项目资料、选题灵感与个人认知资产卡片。',
        logoSrc: '/images/logos/feishu-bitable.svg',
      },
      {
        name: 'GitHub',
        role: '代码与开源研究',
        usage: '托管个人站点、Skills 工具链，持续追踪前沿开源生态。',
        logoSrc: '/images/logos/github.svg',
        logoMono: true,
      },
      {
        name: 'Markdown',
        role: '可迁移通用文本',
        usage: '纯文本版本化写作，确保资产随时可迁移，同时被人与 Agent 无损阅读。',
        logoSrc: '/images/logos/markdown.svg',
        logoMono: true,
      },
    ],
  },
];

export const WORK_PRINCIPLES = [
  { name: '第一性原理', desc: '先回到问题本身拆清本质，再决定工具与实现路径。' },
  { name: 'Harness 门禁', desc: '为 Agent 明确定义上下文、权限与客观验收标准，用机制托底质量。' },
  { name: 'Skills 复利', desc: '把实战中验证有效的方法沉淀为可复用技能包，不再从零抽卡。' },
  { name: 'MCP / 开放接口', desc: '保持个人认知数据与执行工具解耦，资产永远属于自己。' },
  { name: '真实验证', desc: '用现实反馈、视觉实测与商业结果检验判断，而非停留在生成幻觉里。' },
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
    '相比单向关注，我更期待与认真思考、持续创造的同行者建立真实连接。你可以先通过 Bonjour 数字名片认识我，也可以在下方任一平台带着一个问题随时打招呼。',
  bonjour: {
    name: 'Bonjour!',
    badge: 'DIGITAL CARD · 数字名片',
    headline: '在 Bonjour 上认识更立体的安野',
    description:
      'Bonjour 是面向 AI 创客与数字手艺人的赛博数字名片社区。在这里你可以看到我的动态「个人说明书」——正在推进的 Side Project、关注的问题与热爱的物件，也可以一键交换名片、加我好友。',
    url: 'https://bonjour.bio',
    cta: '访问 Bonjour 名片 · 加好友',
    logoSrc: '/images/logos/bonjour-icon.png',
    highlights: ['动态个人说明书', 'AI Builder 社区', '一键交换好友名片'],
  },
  socials: [
    {
      id: 'github',
      name: 'GitHub',
      tagline: '开源与原型实验',
      description: 'Agent 工作流、Skills 与个人空间源码沉淀。',
      url: 'https://github.com/liuanye9-lab',
      cta: '前往主页',
      logoSrc: '/images/logos/github.svg',
      logoMono: true,
    },
    {
      id: 'jike',
      name: '即刻',
      tagline: '日常碎片与 AI 讨论',
      description: '和独立开发者、产品人交流正在发生的想法。',
      url: 'https://web.okjike.com',
      cta: '去即刻看我',
      logoSrc: '/images/logos/jike-app.jpg',
      logoRounded: true,
    },
    {
      id: 'xiaohongshu',
      name: '小红书',
      tagline: '生活方式与设计记录',
      description: '记录视觉审美、数码物件、运动与创造日常。',
      url: 'https://www.xiaohongshu.com',
      cta: '关注动态',
      logoSrc: '/images/logos/xiaohongshu.svg',
    },
    {
      id: 'x',
      name: 'X (Twitter)',
      tagline: '国际视野与前沿观察',
      description: '追踪全球 AI 生态、独立产品与跨文化思考。',
      url: 'https://x.com',
      cta: 'Follow on X',
      logoSrc: '/images/logos/x.svg',
      logoMono: true,
    },
  ] as SocialPlatformItem[],
  lookingFor: [
    'AI 原生产品、Agent 与开源工程实践',
    '设计体系、交互美学与数字手艺',
    '商业模式、一线经营与组织协作',
    '独立思考、跨文化视野与长期主义',
  ],
  closing:
    '如果你也在经营自己的独立站点，分享原创思考、真实项目或长期实验，欢迎随时交换链接。不必观点一致——高质量的不同视角，往往是最珍贵的启发。',
};

export const ABOUT_DATA = {
  intro: [
    '我是安野（Anye），也可以叫我 Lay。',
    '我从湖南一路北上来到哈尔滨，以设计为起点认识世界，并辅修计算机科学与技术；后来逐渐走向 AI、商业与组织，探索技术如何重塑个体创造价值的方式。',
    '我参与过行业研究，在真实客户现场做过企业 AI 创业落地，也在飞书一线近距离观察过复杂组织的 AI 协作与商业化。',
    '这些经历让我不断重写自己的核心问题：从“一个东西能不能做出来”，到“它为什么值得做”，再到“如何让它在真实世界里站得住、长得久”。',
    '如今，我最着迷的是 AI 时代的个人操作系统、新型组织关系与国际化视野下的自由创造——用内在秩序托住向外奔跑的野心。',
  ],
  nameStory: [
    {
      char: '安',
      title: '内在有根 · 以终为始',
      desc: '名字里最初寄托着“安居乐业”的期许，但我留下的是定力与秩序：不随波逐流，拥有独立的判断锚点与审美基准。',
    },
    {
      char: '野',
      title: '向外无界 · 旷野奔跑',
      desc: '不让专业、标签或既有文化框架替人生划线。怀抱干劲、野心与国际化视野，去无边旷野里野蛮生长、闯出自己的天地。',
    },
  ],
  journey: [
    { year: '2023', text: '从设计出发，建立对空间、结构、视觉与人的感知直觉。' },
    { year: '大学期间', text: '辅修计算机科学与技术，系统接触 AIGC、大模型应用与工程原型。' },
    { year: '2025', text: '切入行业研究与商业分析，学会从商业规律而非纯技术视角看产品。' },
    { year: '2026 H1', text: '投入真实客户企业 AI 创业探索，完成门店诊断、产品方案到云端源码交付。' },
    { year: '2026 H2', text: '在飞书一线接触企业 AI 商业化实践与大型复杂组织协作。' },
    { year: 'NOW', text: '专注打磨 Personal OS、个人 Agent、设计素材库与安野空间。' },
  ],
  beliefs: [
    { title: '独立判断', desc: '不为标新立异而反对，只为看清本质后能为自己的选择负责。' },
    { title: '实践求真', desc: '好想法必须回到真实世界接受检验，证据永远重于口号。' },
    { title: '破界好奇', desc: '主动跳出单一语言与认知惯性，在更开阔的视野里吸收解释力。' },
    { title: '长期复利', desc: '把每次行动沉淀为可复用的资产、技能与信用，拒绝原地重复。' },
    { title: '真实连接', desc: '不追逐泛泛人脉，只期待与真诚、锋利、持续创造的人同行。' },
  ],
  beyondWork: [
    '工作之外，我也热爱钢琴、画板速写、公路骑行、健身、数码工业设计、英语学习与商业投资观察——这些真实的生活切面，同样构成我看待产品与人的品味底座。',
    '认真工作、全力创造的同时，也要牢牢握住属于自己的生活节奏。人生不止是变得更强，更在于拥有自主选择生活方式的自由。',
  ],
  contact: [
    '如果你也在探索 AI、设计体系、独立产品、商业化或新型组织关系，欢迎带着你最近真正在琢磨的一个问题来聊。',
    '同样欢迎带着具体反例挑战我的任何观点。遇到目标清晰、彼此欣赏的真实课题，我很乐意一起把它做成。',
  ],
};
