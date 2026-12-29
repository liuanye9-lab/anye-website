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
      'AI 工具越来越多，但个人的目标、笔记和经验依然散落在不同软件里。我在试着搭一套围绕个人记忆与工作流的协作系统，希望 AI 真正帮我省下注意力，而不是多一套需要每天维护的工具。',
    status: '原型迭代中',
    targetPage: 'works',
    detailId: 'personal-os',
  },
  {
    id: 'ai-org',
    index: '02',
    title: 'AI 时代的商业与组织',
    summary:
      '当智能本身越来越便宜，我更好奇的是：谁能发现真正值得解决的问题，把人与 AI 组织起来做出实际结果，并且把商业跑通。',
    status: '持续研究',
    targetPage: 'articles',
    detailId: 'who-organizes-intelligence',
  },
  {
    id: 'anye-space',
    index: '03',
    title: '安野空间',
    summary:
      '把平时做的项目、写下的想法、踩过的坑和在用的工具放在同一个地方，持续更新，也作为认识同频朋友的入口。',
    status: '持续更新',
    targetPage: 'about',
  },
];

export const VALUE_EXCHANGE = {
  visionHeadline: '发现值得解决的问题，组织人与 AI 将它变成现实。',
  visionBody: [
    '希望通过持续学习、动手实践和长期积累，拥有独立判断、创造价值和自主生活的能力。',
    '不把自己限制在某一个职业身份里，也不把判断力交给工具；认真做事的同时，保有探索更大世界的自由。',
  ],
  offer: [
    'AI 产品、个人 Agent 与工作流方向的共创与原型探索。',
    '从真实需求出发的产品梳理、信息结构与界面交互设计。',
    '企业 AI 应用场景的流程诊断、方案梳理与小范围试点。',
    '平时使用 AI 总结的方法、踩坑记录和坦诚的实践反馈。',
  ],
  seek: [
    '来自一线创业者与经营者的真实行业经验和商业判断。',
    'Agent 工程、长期记忆和稳定交付方面的专业交流与帮助。',
    '真正节省注意力、解决实际问题、值得长期使用的好工具。',
    '愿意给出具体反例的思考伙伴，以及目标清晰、可以一起共创的同行者。',
  ],
  note: '如果你也在关注类似的问题，欢迎从一个具体问题聊起。商业合作在明确目标、范围和交付标准后就可以推进。',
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
    oneLiner: '把分散在多个软件里的目标、资料和任务理顺，尝试搭一套由人掌控方向的个人协作系统。',
    role: '发起人 · 产品与架构',
    year: '2026 · 持续迭代',
    tags: ['Human OS', 'Agent OS', 'Harness'],
    status: '原型迭代中',
    kind: 'research',
    visualMotif: 'orbit',
    proposition:
      'AI 已经能高效处理许多单点任务，但个人的长期目标、资料、上下文与复盘依然散落在聊天窗口、笔记软件和各类文档里。工具装得越多，切换成本反而越高。',
    judgment:
      '我不想再多装一个笔记应用，而是想把人机分工理顺：由人掌管目标、判断与授权（Human OS），具体的调研、整理与执行交给 Agent（Agent OS），每次交付再通过核查把靠谱经验留下来（Harness）。',
    architecture: [
      {
        label: '01 · 目标与判断',
        title: 'Human OS（人的主导层）',
        detail: '集中维护阶段目标、常用参考、审美标准和关键决定，让不同 Agent 协作前能对齐同一份上下文。',
      },
      {
        label: '02 · 分工执行',
        title: 'Agent OS（协同执行层）',
        detail: '把调研、初稿、编码等具体任务拆给不同 Agent，共享同一套资料，避免每次从头交代背景。',
      },
      {
        label: '03 · 验收复用',
        title: 'Harness（检查与复盘）',
        detail: '用清晰的验收标准把关结果，验证有效的方法顺手记下来，方便下一次直接复用。',
      },
    ],
    reality:
      '检验这套系统成不成的标准很朴素：在不增加日常管理负担的前提下，它能不能真正帮我把注意力留给重要的事。目前仍在我的日常工作流里边用边改。',
    paragraphs: [
      'AI 已经能处理很多单点任务，但个人的长期目标、记忆和经验依然散落在不同工具里。',
      '我正在尝试搭建由 Human OS、Agent OS 与 Harness 组成的协作架构：人掌握方向和判断，Agent 负责并行执行，结果再通过复盘留下来。',
      '核心想验证的是：它能不能在不增加日常维护负担的情况下，帮我把精力留给真正重要的事。',
    ],
    highlight: '人守住方向和判断，AI 负责把执行放大。',
  },
  {
    id: 'xiao-ye',
    index: '02',
    title: '小叶 · Xiao Ye',
    subtitle: '能长期记住上下文的个人 Agent',
    oneLiner: '不止是一问一答的对话框，而是一个能记住上下文、在恰当时刻轻声提醒我的个人 Agent 实验。',
    role: '产品构想 · 记忆实验',
    year: '2026 · 持续实验',
    tags: ['Personal Agent', '长期记忆', '上下文'],
    status: '持续实践中',
    kind: 'research',
    visualMotif: 'node',
    proposition:
      '绝大多数 AI 助手都是“聊完即忘”的被动应答器——每次新开对话都要重新交代背景，更无法在目标跑偏或出现阻塞时主动给出提醒。',
    judgment:
      '真正好用的个人 Agent 关键在于克制。记忆不是无差别堆积所有聊天记录，而是分清长期原则、阶段目标与临时上下文；主动提醒也应当少而准，平时安安静静不打扰。',
    architecture: [
      {
        label: '01 · 记忆分层',
        title: '区分长期与临时信息',
        detail: '将个人偏好、阶段目标与项目事实分开存放并附带时间标记，防止过时信息干扰当下判断。',
      },
      {
        label: '02 · 按需取用',
        title: '只带当下需要的上下文',
        detail: '根据当前任务动态挑选相关背景，而不是把整个资料库一次性塞进对话框里。',
      },
      {
        label: '03 · 克制提醒',
        title: '低打扰，关键时刻再出声',
        detail: '只在发现重复踩坑、方向偏离或明确机会时轻推一下，平时像桌角的光核小灵一样安静陪伴。',
      },
    ],
    reality:
      '目前重点在验证两个难点：过时记忆如何可靠更新与遗忘，以及留存的历史经验能否在下一次真实决策中带来可感知的帮助。',
    paragraphs: [
      '我希望 AI 不只是回答眼前的问题，还能理解不断变化的目标，记住真正有价值的经验，在合适的时间带来提醒或反例。',
      '围绕长期记忆的可靠性、上下文选择和主动提醒的边界，我正在个人日常环境里持续测试。',
    ],
    highlight: '好的伙伴不靠高频刷存在感，而是在关键时候正好帮上一把。',
  },
  {
    id: 'form-lay28',
    index: '03',
    title: 'form.LAY28.top',
    subtitle: '我自己搭建和维护的线上设计素材库',
    oneLiner: '我自己搭建和维护的线上设计素材库，收着平时精选的视觉参考、版式与实用素材，随时可查。',
    role: '策划 · 设计与搭建',
    year: '2026 · 已上线',
    tags: ['设计素材库', '独立站点', '视觉参考'],
    status: '已上线 · 持续更新',
    kind: 'experiment',
    visualMotif: 'library',
    url: 'https://form.lay28.top',
    proposition:
      '平时刷到的好设计随手一存，不是沉在浏览器书签深处，就是散在各个截图文件夹里。真要动手做设计找参考时，往往又得从头翻找。',
    judgment:
      '与其四处零散收藏，不如自己搭一座干净、好查的小站点。只收录真正耐看、用得上的视觉参考和素材，平时方便自己顺手用，也开放给同样在意设计细节的朋友。',
    architecture: [
      {
        label: '01 · 筛选',
        title: '只收真正耐看的参考',
        detail: '不堆数量，只挑选在版式、色彩、组件细节或交互上真正经得起细看的案例与素材。',
      },
      {
        label: '02 · 分类',
        title: '按实际做图的习惯检索',
        detail: '顺着日常寻找视觉方向的路径做分类和标签，想查某类风格或结构时几秒就能找到。',
      },
      {
        label: '03 · 维护',
        title: '独立部署，持续补充',
        detail: '自有域名与独立云端部署，平时在项目里遇到好参考就顺手收进去，慢慢丰富馆藏。',
      },
    ],
    reality:
      '站点已经正式上线并稳定运行，我平时做界面和视觉前经常会打开翻看，也会持续往里补充新内容，欢迎直接访问体验。',
    paragraphs: [
      '这是我独立搭建并持续维护的线上设计素材库，收录平时精选出的高质量界面、配色与版式参考。',
      '把散落各处的好设计整理到一个随手可查的地方，每次开工找方向都轻盈不少。',
    ],
    highlight: '好参考不在多，够好、随时找得到就够了。',
  },
  {
    id: 'enterprise-ai',
    index: '04',
    title: '企业 AI 应用探索',
    subtitle: '从门店调研到源码交付的真实客户项目',
    oneLiner: '走进本地生活连锁门店做 AI 落地，在动手开发之前，先帮团队把原本模糊的经营规则和异常处理理清。',
    role: '需求梳理 · 产品方案 · 交付协同',
    year: '2026 上半年 · 阶段交付',
    tags: ['企业 AI', '业务流程', '真实客户'],
    status: '真实客户 · 阶段交付完成',
    kind: 'client',
    visualMotif: 'flow',
    proposition:
      '客户最初的诉求很直接：“想上线 AI 员工和智能客服，帮门店降低人工负担。”但真正走进一线门店后才发现，很多接待口径、改期退款与客诉处理仍高度依赖老板和店长的个人经验，尚未形成统一标准。',
    judgment:
      '如果业务规则本身还不清晰，直接把 AI 接上去只会把原本的不一致放大到更多客户面前。在动手开发之前，必须先把真实门店流程与例外边界定义清楚，再选定合适的小场景率先试点。',
    architecture: [
      {
        label: '01 · 现场走查',
        title: '去门店看真实业务流转',
        detail: '实地跟进预约、接待、改期和售后环节，把老板、店长与一线员工视角下的卡点对齐。',
      },
      {
        label: '02 · 规则梳理',
        title: '先把服务标准和话术理顺',
        detail: '将原本依赖个人经验的话术、客户档案字段和异常升级边界整理成清晰规则，为 AI 打好基础。',
      },
      {
        label: '03 · 交付验收',
        title: '方案推进与云端部署',
        detail: '参与客户沟通、需求梳理、产品方案与交付协调，随团队完成签约、源码交付和客户云部署的阶段验收。',
      },
    ],
    reality:
      '团队已完成签约、源码交付与客户云环境部署的阶段性验收。同时如实说明：该方案在客户侧更长周期的实际使用效果尚未做过完整回访，因此不做过度归因。',
    paragraphs: [
      '参与过一家本地生活连锁企业的 AI 应用探索。走进门店现场后发现，比急着接模型更迫切的是先统一原本依赖个人经验的经营规则。',
      '我参与了客户沟通、现场走查、需求梳理、产品方案与交付协调，随团队完成签约、源码交付与云部署验收，也结结实实上了一课。',
    ],
    highlight: '在引入 AI 之前，先把真实问题与业务规则定义清楚。',
  },
  {
    id: 'ai-coding-skills',
    index: '05',
    title: 'AI Coding × Skills',
    subtitle: '把验证过的方法整理成可复用的工作流',
    oneLiner: '不止关注 AI 生成有多快，而是把验证过靠谱的方法和检查标准做成 Skills，让不同项目的交付更稳定。',
    role: '方法整理 · Skill 编写',
    year: '2026 · 持续实验',
    tags: ['AI Coding', 'Skills', '工作流'],
    status: '持续实验中',
    kind: 'experiment',
    visualMotif: 'harness',
    proposition:
      '跟 AI 配合写代码、做设计时，最消耗心力的不是“做不出来”，而是换一个项目就要重新提醒同样的细节，交付质量像抽盲盒一样起伏不定。',
    judgment:
      '与其每次临时写冗长提示词，不如把实战中验证过有效的原则和自动检查脚本整理成固定的 Skill 与验收流程。有清晰标准和客观校验兜底，交付质量才会稳定下来。',
    architecture: [
      {
        label: '01 · 规则整理',
        title: '把有效经验写成 Skill',
        detail: '把做设计、演讲 PPT、信息研究和编码里反复用到的判断逻辑整理成技能包，比如一直在维护的 Anye Design Skill。',
      },
      {
        label: '02 · 自动核查',
        title: '用客观脚本补足肉眼盲区',
        detail: '借助浏览器脚本自动检查对比度、间距、移动端点击热区和动效流畅度，把基础毛病提前拦住。',
      },
      {
        label: '03 · 持续迭代',
        title: '踩过的新坑及时写回规范',
        detail: '每次实际项目里发现体验或视觉问题，修完顺手补进规则和检查项里，让整条流程越用越稳。',
      },
    ],
    reality:
      '目前已整理出设计审计、演讲 PPT、结构化研究和个人站全栈部署等多条常用工作流。你正在浏览的安野空间本身，就是用这套流程一点点打磨出来的。',
    paragraphs: [
      '我一直在尝试把需求拆解、规范编写、开发、测试、视觉验收与部署串成一条可复用的 AI 工程流程。',
      '目前积累了设计检查 Skill、PPT Skill 和研究写作流程。比起生成速度有多快，我更在意最后交付的质量是否稳定可靠。',
    ],
    highlight: '比起偶尔抽出一张好卡，我更想要每次都稳定的交付质量。',
  },
  {
    id: 'feishu-ai',
    index: '06',
    title: '企业 AI 场景与组织协作',
    subtitle: '在飞书一线接触的企业 AI 实践与观察',
    oneLiner: '在飞书一线接触企业 AI 场景、Workshop 与组织协作，近距离观察技术怎样真正进入复杂团队。',
    role: '一线实践经历',
    year: '2026 下半年 · 实践经历',
    tags: ['ToB', '组织协作', '飞书'],
    status: '实践经历',
    kind: 'experience',
    visualMotif: 'grid',
    proposition:
      '很多 AI 方案做 Demo 时看起来很顺畅，可一旦放进几百上千人的真实企业，就容易因为角色诉求不同、工作习惯和权责边界对不上而推进缓慢。',
    judgment:
      '产品功能上线只是起点。如何让一线业务人员真正听得懂、愿意用，并持续从中受益，往往不只取决于模型能力，更取决于对组织和人之间协作关系的理解。',
    architecture: [
      {
        label: '01 · 一线交流',
        title: 'Workshop 与客户培训',
        detail: '参与企业 AI Workshop、客户培训与需求沟通，近距离观察业务团队从观望到真正上手的过程。',
      },
      {
        label: '02 · 场景验证',
        title: '知识库、多维表格与原型',
        detail: '结合企业知识库、多维表格与轻量产品原型，验证 AI 在具体业务环节中的提效边界。',
      },
      {
        label: '03 · 观察复盘',
        title: '理解复杂团队的协作阻力',
        detail: '这段一线经历让我更深入地关注 AI 时代的组织关系，也成为后续文章与产品判断的重要来源。',
      },
    ],
    reality:
      '边界说明：这是一段我在飞书参与过的一线实践经历，不是本人独立开发的商业产品。',
    paragraphs: [
      '我在飞书接触过企业 AI 场景、Workshop、客户培训、知识库、工作流和产品原型，也近距离观察了复杂组织中不同角色的协作方式。',
      '慢慢体会到：产品功能只是起点，如何让业务人员理解、使用并持续从中获益，才是技术真正进入现实组织的一部分。',
    ],
    highlight: '技术决定能做多快，理解人与组织才决定能不能真正用起来。',
  },
  {
    id: 'cognitive-vault',
    index: '07',
    title: '个人认知资产库',
    subtitle: '把看过的东西变成自己真的能用的知识',
    oneLiner: '不再只是“收藏吃灰”，尝试把读过的书、访谈与真实经历整理成随时可调用的笔记与判断卡片。',
    role: '自己设计 · 长期维护',
    year: '2026 · 建设中',
    tags: ['知识管理', 'Human OS', 'Know-how'],
    status: '建设中',
    kind: 'experiment',
    visualMotif: 'vault',
    proposition:
      '现在获取文章和让 AI 做摘要太容易了，收藏夹越攒越厚，但真遇到新问题时脑子里依然空白。没经过自己理解和现实检验的信息，存再多也只是囤积。',
    judgment:
      '知识库好不好用，不看存了多少字，而看面对新问题时能不能马上派上用场。所以我记笔记不再堆砌原文摘要，而是重点写清：解决什么问题、为什么有效、什么时候会失效，以及我自己的判断。',
    architecture: [
      {
        label: '01 · 带着问题读',
        title: '围绕真实命题精选输入',
        detail: '围绕正在思考的问题去读书、看访谈和复盘经历，只留下与当下思考真正产生碰撞的内容。',
      },
      {
        label: '02 · 自己写透',
        title: '用自己的话整理成卡片',
        detail: '按“是什么、解决什么、为什么有效、边界在哪”四个问题写下理解，用纯文本 Markdown 留存，随时可迁移。',
      },
      {
        label: '03 · 持续复用',
        title: '写文章和给 Agent 用都顺手',
        detail: '既是写长文思考的素材底稿，也能直接作为结构化上下文交给 Personal OS 与小叶使用。',
      },
    ],
    reality:
      '目前用飞书多维表格配合本地 Markdown 持续维护中，尽量保持轻量低摩擦，既方便自己翻阅，也方便 Agent 直接检索。',
    paragraphs: [
      '围绕书籍、访谈、文章与真实实践经历，建立从收集、消化、找反例到输出的个人笔记习惯。',
      '希望保留的不只是信息摘要，更是问题本身、概念关系、反例、独立判断与下一步实践。',
    ],
    highlight: '一个领域的共识是地基，自己在实践里验证出来的理解才是自己的房子。',
  },
  {
    id: 'opc-space',
    index: '08',
    title: '一人公司社群共享空间',
    subtitle: '从设计视角构想独立创作者的线下空间',
    oneLiner: '从设计视角观察 AI 时代独立工作者与一人公司的日常，构想兼顾深度专注与自然交流的线下空间。',
    role: '空间研究 · 概念设计',
    year: '2026 · 课题深化中',
    tags: ['空间设计', 'OPC 社群', '工作方式'],
    status: '设计研究深化中',
    kind: 'research',
    visualMotif: 'space',
    proposition:
      'AI 让一个人就能撑起过去一个小团队的工作，独立开发者和“一人公司”正在快速变多。但传统写字楼太过拘束，长期居家办公又容易孤独、缺少真实碰撞。',
    judgment:
      '我从自己熟悉的设计出发去琢磨这件事：适合独立创作者的空间不该只是排满工位的办公室，而应一边让人能安静进入专注状态，一边又能自然看见别人在做什么、随时聊上几句。',
    architecture: [
      {
        label: '01 · 观察需求',
        title: '看清独立创作者的日常节奏',
        detail: '调研独立开发者、AI 创作者与自由职业者的工作习惯，梳理独处创作和轻度交流的切换场景。',
      },
      {
        label: '02 · 空间分区',
        title: '安静专注区与开放交流区',
        detail: '通过光线、尺度与半通透界面，柔和分隔深度专注角落、作品展示区和自由讨论长桌。',
      },
      {
        label: '03 · 自然连接',
        title: '不刻意的社群氛围',
        detail: '让空间本身成为媒介——进门就能看到大家正在做的作品，让真实交流自然发生而非尴尬破冰。',
      },
    ],
    reality:
      '当前处于设计研究与方案深化阶段，是我把设计起点与 AI 时代工作方式观察结合起来的一次探索。',
    paragraphs: [
      '从设计视角观察 AI 时代独立工作者与“一人公司”的工作方式，探索现实共享空间如何兼顾深度专注与社群连接。',
      '尝试将安静独处与开放交流放进同一套空间动线里，目前正处于研究与方案深化阶段。',
    ],
    highlight: '工具让一个人能走得更远，好的空间让独立的人重新温暖相连。',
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
      '人学不过 Agent，也没必要背完一个领域的全部细节。但人必须把最核心的那一小块「最小知识集」弄明白，才能真正掌控方向，而不是靠抽卡碰运气。',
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
        usage: '日常思考、拆解问题、资料调研和内容共创时用得最多。',
        logoSrc: '/images/logos/chatgpt.svg',
        logoMono: true,
      },
      {
        name: 'Codex',
        role: '工程与原型',
        usage: '把想法快速落地成代码、文档和可交互的产品原型。',
        logoSrc: '/images/logos/codex-color.svg',
      },
      {
        name: 'Claude Code',
        role: 'Agent 工程',
        usage: '主要用来实践 AI 编码、多步骤 Agent 工作流与自动化协作。',
        logoSrc: '/images/logos/claude.svg',
      },
      {
        name: 'Gemini',
        role: '多模型对照',
        usage: '用于多模态理解与长资料阅读，也会用不同模型交叉校验思路。',
        logoSrc: '/images/logos/gemini.svg',
      },
      {
        name: 'Muse',
        role: '个人 Agent',
        usage: '体验不同形态的个人 Agent，观察它在日常使用中的能力边界。',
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
        usage: '长期复用的个人文档、协作与日常信息整理入口。',
        logoSrc: '/images/logos/feishu.png',
      },
      {
        name: '飞书多维表格',
        role: '结构化整理',
        usage: '用来整理项目资料、选题想法与对比清单，查找很直观。',
        logoSrc: '/images/logos/feishu-bitable.svg',
      },
      {
        name: 'GitHub',
        role: '代码与开源',
        usage: '存放个人网站和 Skills 源码，也经常关注优质的开源项目。',
        logoSrc: '/images/logos/github.svg',
        logoMono: true,
      },
      {
        name: 'Markdown',
        role: '纯文本写作',
        usage: '写作与记笔记首选纯文本，方便迁移，人读和给 Agent 读都顺手。',
        logoSrc: '/images/logos/markdown.svg',
        logoMono: true,
      },
    ],
  },
];

export const WORK_PRINCIPLES = [
  { name: '先看清问题本身', desc: '先搞清楚真正要解决什么，再选工具和做法，不为了用工具而用工具。' },
  { name: '给 AI 定好验收标准', desc: '把上下文、权限与验收门槛提前定清楚，靠机制稳住质量，不靠碰运气。' },
  { name: '把有效方法做成 Skill', desc: '实践里验证靠谱的做法顺手整理成可复用的技能，下次直接接着用。' },
  { name: '数据握在自己手里', desc: '尽量使用开放格式与通用接口，换工具不丢积累，资料始终属于自己。' },
  { name: '回到现实里检验', desc: '做出来的东西好不好，拿去真用、给真人看、用真实反馈检验。' },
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
    '比起单向关注，我更期待认识认真思考、持续做东西的朋友。可以点开我的 Bonjour 名片，或直接加微信 Lay--28 带着一个问题打声招呼。',
  bonjour: {
    name: 'Bonjour!',
    badge: 'DIGITAL CARD · 数字名片',
    headline: 'Lay - 社区 Builder | Bonjour! 数字名片',
    description:
      '这里放着我实时更新的个人名片，记录着最近在做的项目、参与的社区和关注的话题，欢迎直接加好友、交换名片。',
    url: 'https://bonjour.bio/s57w0q',
    cta: '访问 Bonjour 名片',
    logoSrc: '/images/logos/bonjour-icon.png',
    highlights: ['Lay · 社区 Builder', '个人近况名片', '直接加好友'],
  },
  socials: [
    {
      id: 'github',
      name: 'GitHub',
      tagline: '开源代码与个人项目',
      description: '存放这个网站的源码、AI Coding Skills 和平时写的一些小实验。',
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
    '如果你也在经营自己的独立网站，分享真实想法或者在做的项目，欢迎随时来交换友链。不必观点完全一致，不同视角往往能带来更有价值的交流。',
};

export const ABOUT_DATA = {
  intro: [
    '你好，我是安野（Anye），平时也可以叫我 Lay。',
    '我学设计出身，大学期间辅修了计算机。设计让我学会观察和理解人，后来我逐渐对 AI、商业与组织产生浓厚兴趣，想知道技术变化之下，个体和团队究竟如何创造真正的价值。',
    '之前我参与过行业研究，在真实客户现场做过企业 AI 创业落地，也在飞书一线近距离接触过企业 AI 的实际使用与组织协作。',
    '这些经历让我关心的问题一直在变：最早只关心一个东西能不能做出来，后来开始追问它为什么值得做，现在更在意怎么让它在真实世界里站得住、用得久。',
    '现阶段我主要在做 Personal OS 和个人 Agent 的实验，同时持续观察 AI 时代的商业化与组织关系。',
  ],
  nameStory: [
    {
      char: '安',
      title: '心里有定力与主见',
      desc: '本名里原本带着“安居乐业”的祝愿，但我并不是安于保守的性格。我留下的是「安」里稳重的那一面：遇事不慌、知道自己想要什么，做事以终为始。',
    },
    {
      char: '野',
      title: '怀抱干劲，向外去闯',
      desc: '我有很多想法和干劲，也有自己的野心——想创业，想做自己真正认准的事，闯出属于自己的一片天地。不想被专业、标签或既有观念框住，希望用更开阔的视野去自由生长。',
    },
  ],
  journey: [
    { year: '2023', text: '从设计起步，慢慢建立起对视觉、空间与人的体验直觉。' },
    { year: '大学期间', text: '辅修计算机，开始接触大模型、工作流，动手搭建自己的产品原型。' },
    { year: '2025', text: '接触行业研究与商业分析，学会从商业规律而不是纯技术角度看产品。' },
    { year: '2026 上半年', text: '尝试企业 AI 创业，跑门店、理业务、写方案，把真实项目一路做到云端交付。' },
    { year: '2026 下半年', text: '在飞书一线接触企业 AI 商业化，近距离观察复杂团队的协作方式。' },
    { year: '现在', text: '持续迭代 Personal OS、个人 Agent 和设计素材库，同时长期维护这个网站。' },
  ],
  beliefs: [
    { title: '独立判断', desc: '不是为了唱反调，而是想明白再做选择，选了就自己承担结果。' },
    { title: '实践求真', desc: '想法最终要放回现实里检验，真实结果比漂亮口号靠谱得多。' },
    { title: '保持好奇', desc: '主动了解尚不熟悉的行业、文化和思想，不把自己关在惯性里。' },
    { title: '长期积累', desc: '尽量让每次行动都能留下下次用得上的经验、能力、作品或信任。' },
    { title: '真实连接', desc: '不追逐泛泛人脉，更期待和真诚、有主见、持续做东西的人互相启发。' },
  ],
  beyondWork: [
    '工作之外，我平时喜欢弹钢琴、画画、骑公路车、健身，也挺爱研究数码产品，顺便学英语、看商业和投资。',
    '认真做事的同时，我也想过好自己的生活——人生不只是变得更强，还包括有能力选择怎样生活。',
  ],
  contact: [
    '如果你也在关注 AI、设计、独立产品、商业化或组织协作，欢迎带着你最近在想的一个问题来聊。',
    '对我网站里的任何观点有不同意见，也很欢迎带着具体例子来交流；遇到目标清晰、彼此认可的事，我很乐意一起做点什么。',
  ],
};
