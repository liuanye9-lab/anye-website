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
}

export const DOING_NOW: DoingItem[] = [
  {
    id: 'personal-os',
    index: '01',
    title: 'Personal OS',
    summary:
      '尝试构建一个以个人认知资产为中心的人-Agent 协作系统。让 AI 不只是完成任务，而是与我共同积累经验、管理注意力、发现机会，并持续创造价值。',
    status: '原型迭代',
    targetPage: 'works',
  },
  {
    id: 'ai-org',
    index: '02',
    title: '研究 AI 时代的组织与商业',
    summary:
      '当智能越来越丰富，我想理解谁能够发现值得解决的问题，组织人与 AI 实现它，并最终对真实结果负责。',
    status: '持续研究',
    targetPage: 'articles',
  },
  {
    id: 'anye-space',
    index: '03',
    title: '经营安野空间',
    summary:
      '把我的思考、作品、实验和生活记录沉淀下来。让它成为一个不断生长的个人空间，也成为我与世界建立连接的入口。',
    status: '生长中',
    targetPage: 'about',
  },
];

export const VALUE_EXCHANGE = {
  visionHeadline: '发现值得解决的问题，组织人与 AI 将它变成现实。',
  visionBody: [
    '我希望通过持续学习、真实实践和长期积累，拥有独立判断、创造价值和自主生活的能力。',
    '不把自己限制在某个职业身份里，也不让工具代替自己的判断。既能认真做事，也能保有探索更大世界的自由。',
  ],
  offer: [
    'AI 产品、Agent 和工作流的共创与探索。',
    '从真实需求出发的产品梳理、交互原型与信息设计。',
    '企业 AI 应用场景的诊断、方案与小范围试点探索。',
    'AI 使用心得、可复用的方法和真实实践反馈。',
  ],
  seek: [
    '来自一线经营者的真实行业经验与商业认知。',
    'Agent 工程、Harness、长期记忆和可靠交付方面的专业帮助。',
    '能够节省注意力、解决实际问题并长期使用的工具或服务。',
    '能够挑战我现有判断的专业反馈，以及一起共创的伙伴。',
  ],
  note: '如果我们恰好在探索相似的问题，欢迎从一个真实问题开始交流。具体商业合作可以在明确目标、范围和交付标准后进一步讨论。',
};

export interface WorkItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tags: string[];
  status: string;
  kind: 'research' | 'client' | 'experience' | 'experiment';
  visualMotif: 'orbit' | 'node' | 'library' | 'flow' | 'grid' | 'harness' | 'vault' | 'space';
  url?: string;
  paragraphs: string[];
  highlight?: string;
}

export const WORKS: WorkItem[] = [
  {
    id: 'personal-os',
    index: '01',
    title: 'Personal OS',
    subtitle: '个人认知资产与智能协作系统',
    tags: ['Agent', '产品探索', 'Human-AI Collaboration'],
    status: '研究 / 原型迭代',
    kind: 'research',
    visualMotif: 'orbit',
    paragraphs: [
      'AI 已经能够解决很多单点任务，但个人的目标、记忆、数据和经验仍然散落在不同的工具里。',
      '我希望建立一个由 Human OS、Agent OS 与 Harness 共同组成的系统：人在其中掌握方向、判断与授权，Agent 围绕目标协同工作，执行结果通过证据、反馈与复盘回到长期认知资产中。',
      '真正想验证的是：它能不能在不增加日常管理负担的情况下，让我更专注于重要的事，并不断积累可复用的经验。',
    ],
  },
  {
    id: 'xiao-ye',
    index: '02',
    title: '小叶 · Xiao Ye',
    subtitle: '一个长期理解我的个人 Agent',
    tags: ['Personal Agent', 'Memory', 'Context'],
    status: '持续实践与研究',
    kind: 'research',
    visualMotif: 'node',
    paragraphs: [
      '我希望 AI 不只是回答眼前的问题，还能够理解不断变化的目标，记住哪些经验真正有价值，在合适的时间主动带来一个机会、一项阻塞诊断或者一个值得重新思考的问题。',
      '我关心的是长期记忆的可靠性、上下文选择、主动性的边界，以及经验能否在下一次行动中发挥作用。',
    ],
  },
  {
    id: 'form-lay28',
    index: '03',
    title: 'form.LAY28.top',
    subtitle: '个人打造的设计素材库',
    tags: ['设计素材库', '独立站点', 'Design'],
    status: '已上线 · 持续更新',
    kind: 'experiment',
    visualMotif: 'library',
    url: 'https://form.lay28.top',
    paragraphs: [
      '我自己搭建并持续维护的设计素材库站点，沉淀在视觉探索、界面构建与日常设计实践中收集整理的高质量参考与可用素材。',
      '希望把分散在各处的好设计与审美灵感组织成随时可查、随手可取的线上素材库，让每一次创造都能更轻盈地起手。',
    ],
  },
  {
    id: 'enterprise-ai',
    index: '04',
    title: '企业 AI 应用探索',
    subtitle: '从业务诊断到阶段性交付',
    tags: ['Enterprise AI', '业务流程', '实践'],
    status: '真实客户项目 · 阶段交付已完成',
    kind: 'client',
    visualMotif: 'flow',
    paragraphs: [
      '曾参与一家本地生活连锁企业的 AI 应用探索。客户最初提出 AI 员工与客服的需求，但走进门店后，我们发现经营规则、服务流程和员工对异常情况的处理方式尚未形成统一标准。',
      '我参与客户沟通、现场走查、需求梳理、产品方案与交付协调。团队完成签约、源码交付和客户云部署的阶段验收；长期使用效果尚未得到完整验证。',
    ],
    highlight: '在引入 AI 之前，先把真实问题定义清楚。',
  },
  {
    id: 'feishu-ai',
    index: '05',
    title: '企业 AI 场景与组织协作',
    subtitle: '飞书企业 AI 实践记录',
    tags: ['ToB', 'AI 应用', '组织协作'],
    status: '实践经历',
    kind: 'experience',
    visualMotif: 'grid',
    paragraphs: [
      '我在飞书接触过企业 AI 场景、Workshop、客户培训、知识库、工作流和产品原型等工作，也观察了复杂组织中不同角色的协作方式。',
      '逐渐理解到，产品功能只是起点。如何让业务人员理解、使用并持续从中获益，才是技术进入真实组织的一部分。',
      '这是一段实践经历，不是本人独立开发的商业产品。',
    ],
  },
  {
    id: 'ai-coding-skills',
    index: '06',
    title: 'AI Coding × Skills',
    subtitle: '把一次性的经验沉淀为可复用的方法',
    tags: ['AI Coding', 'Harness', 'Workflow'],
    status: '持续实验',
    kind: 'experiment',
    visualMotif: 'harness',
    paragraphs: [
      '我在尝试把需求拆解、原型设计、技术选型、规范编写、开发、测试、验收与部署组成一条可复用的 AI 工程流程。',
      '正在积累的具体实验包括演讲 PPT Skill、信息研究工作流、结构化写作以及 Agent 的任务和验收规范。我更关注交付质量，而不是 AI 生成得有多快。',
    ],
  },
  {
    id: 'cognitive-vault',
    index: '07',
    title: '个人认知资产库',
    subtitle: '把信息变成能够被理解和使用的知识',
    tags: ['Knowledge', 'Human OS', 'Learning'],
    status: '建设中',
    kind: 'experiment',
    visualMotif: 'vault',
    paragraphs: [
      '围绕文章、访谈、书籍与真实经历，建立从收集、理解、反思、验证到输出的流程。希望保留的不只是信息摘要，更包括问题、概念关系、反例、自己的判断与下一步实践。',
    ],
  },
  {
    id: 'opc-space',
    index: '08',
    title: '一人公司社群共享空间设计',
    subtitle: '从空间设计观察新型工作与协作关系',
    tags: ['空间设计', '共享社区', 'OPC'],
    status: '毕业设计研究中',
    kind: 'research',
    visualMotif: 'space',
    paragraphs: [
      '从共享空间和社群协作出发，探索独立工作者、一人公司及其协作关系如何在现实空间中发生。当前是设计研究与方案深化阶段。',
    ],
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
    readTime: '3 min',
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
      '人很难直接认识到自己认知以外的世界。一个语言和文化环境不只是我们使用的工具，也会塑造我们理解问题的方式。我开始想主动接触那些与已有认知体系不同、但又有解释力的思想。',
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
        usage: '日常思考、认知拓展、第一性原理拆解、研究与内容共创',
        logoSrc: '/images/logos/chatgpt.svg',
        logoMono: true,
      },
      {
        name: 'Codex',
        role: '工程与原型',
        usage: '从需求走向代码、文档、工程验证以及产品原型的实现',
        logoSrc: '/images/logos/codex-color.svg',
      },
      {
        name: 'Claude Code',
        role: 'Agent 工程',
        usage: '探索 AI 编码、Agent 工作流和不同的工程协作方式',
        logoSrc: '/images/logos/claude.svg',
      },
      {
        name: 'Gemini',
        role: '多模型视角',
        usage: '从不同模型获得补充视角，辅助理解和研究',
        logoSrc: '/images/logos/gemini.svg',
      },
      {
        name: 'Muse',
        role: '个人 Agent',
        usage: '探索不同个人 Agent 的使用体验和能力边界',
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
        usage: '我希望长期复用的个人协作、知识与信息入口',
        logoSrc: '/images/logos/feishu.png',
      },
      {
        name: '飞书多维表格',
        role: '结构化资产',
        usage: '收集信息、组织结构化数据、探索任务与认知资产的沉淀',
        logoSrc: '/images/logos/feishu-bitable.svg',
      },
      {
        name: 'GitHub',
        role: '代码与开源研究',
        usage: '研究开源项目、管理代码与技术资料',
        logoSrc: '/images/logos/github.svg',
        logoMono: true,
      },
      {
        name: 'Markdown',
        role: '可迁移通用文本',
        usage: '让内容可以迁移、版本化，也能够被人与 Agent 共同阅读',
        logoSrc: '/images/logos/markdown.svg',
        logoMono: true,
      },
    ],
  },
];

export const WORK_PRINCIPLES = [
  { name: '第一性原理', desc: '先理解问题本身，再考虑工具和方法。' },
  { name: 'Harness', desc: '为 Agent 定义任务、上下文、权限、质量与验收约束。' },
  { name: 'Skills', desc: '将重复实践中有效的方法沉淀为可复用流程。' },
  { name: 'MCP / API', desc: '保持个人数据与执行工具之间的接口可迁移。' },
  { name: '真实验证', desc: '尽量使用结果、证据和反馈判断价值，而不是只看生成内容。' },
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
    '相比单向关注，我更期待与认真思考、持续创造的伙伴建立长期而真实的连接。你可以先通过数字名片认识我，也可以通过下面的社交平台随时打个招呼。',
  bonjour: {
    name: 'Bonjour!',
    badge: 'DIGITAL CARD · 数字名片',
    headline: '在 Bonjour 上认识更立体的安野',
    description:
      'Bonjour 是面向 AI 创客与数字手艺人的赛博数字名片社区。在这里你可以看到我的动态「个人说明书」——正在推进的 Side Project、关注的问题、喜欢的产品，也可以一键加我好友、交换名片。',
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
      description: 'Agent 工作流、Skills 与 Personal OS 原型沉淀。',
      url: 'https://github.com',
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
      description: '记录视觉审美、数码物件、健身与创造日常。',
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
    'AI 原生产品、Agent 和开源技术',
    '设计、交互与数字创造',
    '商业、企业经营与组织协作',
    '独立思考、认知成长与长期实践',
  ],
  closing:
    '如果你也在经营自己的个人网站，愿意分享原创思考、真实项目或长期探索，欢迎和我交换链接。不必拥有相同的观点。很多时候，不同的经验和理解反而能带来更有价值的交流。',
};

export const ABOUT_DATA = {
  intro: [
    '我是安野（Anye），也可以叫我 Lay。',
    '我从湖南来到哈尔滨，学习设计，并辅修计算机科学与技术。设计是我认识世界的起点，后来逐渐开始探索 AI、商业和组织如何改变人创造价值的方式。',
    '我参与过行业研究，也尝试过面向真实客户的 AI 创业探索，在飞书接触企业 AI 的实际使用与组织协作。',
    '这些经历让我不断改变自己的问题：从一个东西能不能做出来，到它为什么值得做，再到如何让它在真实世界中产生价值。',
    '目前，我最感兴趣的是 AI 时代的商业化、组织关系和生产关系。我希望理解不同的人与智能体如何形成协作，以及如何通过持续实践获得独立判断与更大的创造能力。',
  ],
  nameStory: [
    {
      char: '安',
      title: '内在有根 · 随遇而安',
      desc: '拥有自己的判断、生活秩序和价值基准。不是保守本分，而是无论身处何处都能稳住基本盘、以终为始。',
    },
    {
      char: '野',
      title: '向外探索 · 野蛮生长',
      desc: '不让专业、职业或者现有认知划定人生的全部可能。保有想法、干劲与野心，在国际化视野里闯出自己的一片天地。',
    },
  ],
  journey: [
    { year: '2023', text: '从设计出发，学习人与空间、视觉与体验的关系。' },
    { year: '大学期间', text: '辅修计算机科学与技术，接触 AIGC、大模型应用、工作流与产品原型。' },
    { year: '2025', text: '开始接触行业研究和商业分析，思考技术与价值之间的关系。' },
    { year: '2026 上半年', text: '尝试企业 AI 创业，在真实客户场景中理解业务规则、需求与交付。' },
    { year: '2026 下半年', text: '在飞书接触企业 AI 商业化实践与复杂组织协作。' },
    { year: '现在', text: '探索 Personal OS、Agent 协作、个人认知资产和 AI 时代的组织问题。' },
  ],
  beliefs: [
    { title: '独立判断', desc: '不是为了反对别人，而是能够理解自己的选择并承担责任。' },
    { title: '实践求真', desc: '知识和观点应当回到真实世界接受检验。' },
    { title: '保持好奇', desc: '主动去理解自己尚不熟悉的文化、行业、思想与技术。' },
    { title: '长期积累', desc: '让每次行动留下可以在未来再次使用的经验、能力和信任。' },
    { title: '真实连接', desc: '不追求认识更多人，而希望与有趣、真诚的人互相启发，一起创造有价值的东西。' },
  ],
  beyondWork: [
    '我也喜欢健身、设计、科技产品、英语学习、商业与投资研究，以及从中国传统思想中理解生活和人的行为。',
    '我希望自己认真工作、持续学习的同时，也能拥有属于自己的生活节奏。人生不只是变得更强，还包括有能力选择怎样生活。',
  ],
  contact: [
    '如果你在探索 AI、开源、设计、商业或组织协作，欢迎带着你最近在思考的一个问题来交流。',
    '也欢迎对我的观点提出具体的反例。如果有机会，我很愿意和有真实问题、明确目标的伙伴一起做一些有意思的事。',
  ],
};
