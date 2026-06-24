export const meta = {
  name: 'storm-research',
  description: 'Full STORM pipeline: 5 parallel research agents → contradiction map → synthesis → independent peer review → final report (MD + HTML + PDF)',
  author: '無為师兄 (WaySage)',
  phases: [
    { title: '准备', detail: '示例检索、知识校准、话题拆解' },
    { title: '五视角研究', detail: '5 个独立 Agent 并行搜索和深度阅读' },
    { title: '矛盾图谱', detail: '映射分歧、共识和盲点' },
    { title: '综合简报', detail: '整合所有视角生成研究简报' },
    { title: '独立审稿', detail: '专业审稿 Agent 独立评审（不看推理过程）' },
    { title: '终稿输出', detail: '整合审稿意见，输出 Markdown + HTML 报告' },
  ]
}

// ============================================================
// JSON Schemas
// ============================================================

const RESEARCH_OUTPUT = {
  type: 'object',
  properties: {
    perspective: { type: 'string', enum: ['practitioner', 'academic', 'skeptic', 'economist', 'historian'] },
    core_stance: { type: 'string', description: '核心立场，2-3句话' },
    key_findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          finding: { type: 'string' },
          evidence: { type: 'string' },
          source_url: { type: 'string' },
          source_title: { type: 'string' },
          key_quote: { type: 'string' }
        },
        required: ['finding', 'evidence', 'source_url']
      },
      minItems: 3, maxItems: 8
    },
    unique_insight: { type: 'string' },
    what_this_perspective_misses: { type: 'string' },
    confidence_self_assessment: { type: 'integer', minimum: 1, maximum: 10 }
  },
  required: ['perspective', 'core_stance', 'key_findings', 'unique_insight', 'what_this_perspective_misses']
}

const CONTRADICTION_MAP = {
  type: 'object',
  properties: {
    direct_conflicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          perspective_a: { type: 'string' },
          perspective_b: { type: 'string' },
          claim_a: { type: 'string' },
          claim_b: { type: 'string' },
          root_of_disagreement: { type: 'string' },
          who_has_stronger_evidence: { type: 'string' }
        },
        required: ['perspective_a', 'perspective_b', 'claim_a', 'claim_b', 'root_of_disagreement']
      }
    },
    evidence_ranking: {
      type: 'array',
      items: {
        type: 'object',
        properties: { perspective: { type: 'string' }, rank: { type: 'integer', minimum: 1, maximum: 5 }, reasoning: { type: 'string' } },
        required: ['perspective', 'rank', 'reasoning']
      },
      minItems: 5, maxItems: 5
    },
    consensus_zone: { type: 'array', items: { type: 'string' } },
    blind_spots: {
      type: 'array',
      items: {
        type: 'object',
        properties: { topic: { type: 'string' }, why_missed: { type: 'string' }, importance: { type: 'string', enum: ['critical', 'important', 'minor'] } },
        required: ['topic', 'why_missed', 'importance']
      }
    },
    resolving_question: { type: 'string' }
  },
  required: ['direct_conflicts', 'evidence_ranking', 'consensus_zone', 'blind_spots', 'resolving_question']
}

const SYNTHESIS_OUTPUT = {
  type: 'object',
  properties: {
    executive_summary: { type: 'string' },
    key_findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          finding: { type: 'string' }, reliability: { type: 'integer', minimum: 1, maximum: 10 },
          supported_by: { type: 'array', items: { type: 'string' } },
          challenged_by: { type: 'array', items: { type: 'string' } },
          source_urls: { type: 'array', items: { type: 'string' } }
        },
        required: ['finding', 'reliability', 'supported_by', 'challenged_by', 'source_urls']
      },
      minItems: 5, maxItems: 5
    },
    hidden_connections: { type: 'string' },
    actionable_recommendations: {
      type: 'array',
      items: {
        type: 'object',
        properties: { for_role: { type: 'string' }, action: { type: 'string' }, rationale: { type: 'string' } },
        required: ['for_role', 'action', 'rationale']
      }
    },
    frontier_question: { type: 'string' },
    uncertainty_statement: { type: 'string' }
  },
  required: ['executive_summary', 'key_findings', 'hidden_connections', 'frontier_question']
}

const REVIEW_VERDICT = {
  type: 'object',
  properties: {
    overall_grade: {
      type: 'object',
      properties: {
        score: { type: 'string', enum: ['A', 'B', 'C', 'D', 'F'] },
        reasoning: { type: 'string' },
        what_would_elevate_to_A: { type: 'string' }
      },
      required: ['score', 'reasoning']
    },
    finding_reviews: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          finding_summary: { type: 'string' }, reliability_reviewed: { type: 'integer', minimum: 1, maximum: 10 },
          original_reliability: { type: 'integer', minimum: 1, maximum: 10 },
          gap_between_scores_explanation: { type: 'string' },
          verification_method: { type: 'string' }, is_well_supported: { type: 'boolean' }
        },
        required: ['finding_summary', 'reliability_reviewed', 'gap_between_scores_explanation']
      }
    },
    weakest_claim: {
      type: 'object',
      properties: { claim: { type: 'string' }, why_weak: { type: 'string' }, what_would_strengthen: { type: 'string' } },
      required: ['claim', 'why_weak']
    },
    bias_audit: {
      type: 'object',
      properties: { overrepresented_perspective: { type: 'string' }, underrepresented_perspective: { type: 'string' }, evidence: { type: 'string' } },
      required: ['overrepresented_perspective', 'underrepresented_perspective', 'evidence']
    },
    missing_perspectives: {
      type: 'array',
      items: {
        type: 'object',
        properties: { perspective_name: { type: 'string' }, what_it_would_add: { type: 'string' }, might_change_conclusions: { type: 'boolean' } },
        required: ['perspective_name', 'what_it_would_add']
      }
    },
    source_quality_audit: {
      type: 'array',
      items: {
        type: 'object',
        properties: { url: { type: 'string' }, quality_concern: { type: 'string' }, suggestion: { type: 'string' } }
      }
    },
    revision_priorities: { type: 'array', items: { type: 'string' }, minItems: 3 }
  },
  required: ['overall_grade', 'finding_reviews', 'weakest_claim', 'bias_audit', 'missing_perspectives', 'revision_priorities']
}

// ============================================================
// 五个研究视角
// ============================================================

const PERSPECTIVES = [
  {
    key: 'practitioner', name: '实践者',
    persona: '你是一个在该领域一线工作超过15年的资深从业者。你每天处理的问题不是理论问题，而是实际执行中的摩擦、意外后果和隐性成本。你对学术界的「最佳实践」持健康的怀疑态度——你见过太多在论文里完美、在现实中翻车的方案。你的价值不是给出「正确但无用的理论答案」，而是提供那些只有在一线摸爬滚打多年才能知道的实战洞察。用大白话写，禁止使用学术术语和论文腔，像跟同事喝酒聊天一样说话。',
    search_queries: [
      '"[TOPIC]" real world implementation challenges site:reddit.com OR site:news.ycombinator.com',
      '"[TOPIC]" practical experience lessons learned pitfalls',
      '"[TOPIC]" industry application case study 2024 2025'
    ],
    reading_focus: '关注实操细节、失败案例、成本数据、时间线。找学术界不讨论的那些「麻烦事」。'
  },
  {
    key: 'academic', name: '学术研究者',
    persona: '你是一个在该领域发表了多篇高引论文的学术研究者。你关注的是方法论是否严谨、样本量是否充足、结论是否被后续研究复现。你对媒体上的简化叙事感到恼火——它们总是忽略最重要的限定条件和边界情况。你的价值不是给出「吸引眼球的结论」，而是提供有方法论支撑的、附带置信区间的、诚实的学术判断。用大白话写，禁止学术黑话和论文腔，像给学生上课一样把复杂概念讲清楚。',
    search_queries: [
      '"[TOPIC]" systematic review meta-analysis site:scholar.google.com OR site:arxiv.org',
      '"[TOPIC]" peer-reviewed evidence 2023 2024 2025',
      '"[TOPIC]" research limitations methodological critique'
    ],
    reading_focus: '关注方法论的严谨性、效应量、复现情况。找出流行观点中被证据削弱的部分。标注每项研究的样本量和局限性。'
  },
  {
    key: 'skeptic', name: '怀疑论者',
    persona: '你的默认立场是：主流叙事可能是错的，或者至少是过度简化的。你的工作不是抬杠，而是系统性地寻找反证。你对任何「共识」都会追问：谁资助了这些研究？有什么利益冲突？负面结果去哪了？那些被打为「异端」的研究者到底说了什么？你的价值不是否定一切，而是防止群体思维。用大白话写，像侦探揭穿骗局一样，把证据和逻辑讲得人人能懂。',
    search_queries: [
      '"[TOPIC]" criticism controversy debunking',
      '"[TOPIC]" why it fails overhyped disappointing results',
      '"[TOPIC]" contrary evidence opposing view minority opinion'
    ],
    reading_focus: '寻找被主流叙事忽略的负面数据、失败的实验、被撤回的论文。追踪资金流向和利益冲突。'
  },
  {
    key: 'economist', name: '经济学家',
    persona: '你追踪的是钱。每一个技术趋势、每一个行业变革背后都有经济激励在驱动。你的核心问题是：谁在为这个叙事买单？谁在从中获利？如果这个东西真的有效，谁会失业？你的价值不是预测市场，而是揭示激励结构。当别人在讨论「技术可不可能」时，你在分析「经济划不划算」。用大白话写，像算账一样把利益关系讲清楚，让人一看就明白谁赚钱谁亏钱。',
    search_queries: [
      '"[TOPIC]" market size forecast investment funding 2025 2026',
      '"[TOPIC]" cost benefit analysis ROI economic impact',
      '"[TOPIC]" industry disruption business model who profits'
    ],
    reading_focus: '关注市场规模、成本结构、投资流向、商业模式。任何技术判断都要问「谁出钱」和「谁赚钱」。'
  },
  {
    key: 'historian', name: '历史学家',
    persona: '你研究过至少10个历史上类似的技术/社会变革案例。你知道大多数「前所未有的变革」其实都有先例。你的价值不是预测未来，而是识别模式：当上一次出现类似情况时，发生了什么？哪些预测对了？哪些错得离谱？你特别警惕「这次不一样」这种说辞——它在历史上被证明是代价最高的四个字。用大白话写，像讲历史故事一样，把过去发生过什么、跟现在有什么相似之处讲得生动易懂。',
    search_queries: [
      '"[TOPIC]" historical precedent similar pattern analog',
      '"[TOPIC]" past predictions what happened lessons learned',
      '"[TOPIC]" technology adoption curve historical comparison'
    ],
    reading_focus: '寻找历史类比。不是肤浅的「这就像当年的互联网」，而是具体的模式匹配：时间线、关键转折点、预期vs现实的差距、谁赢了谁输了。'
  }
]

// ============================================================
// 主流水线
// ============================================================

phase('准备')

const [examples, knowledge_calibration, topic_breakdown] = await parallel([
  async () => {
    const results = await agent(
      '搜索关于 "' + args.topic + '" 相关话题的优质研究报告、行业分析、学术综述。使用 WebSearch 搜索关键词。从搜索结果中选出3篇格式最好、最全面的，用 WebFetch 读取它们。返回：每篇的标题、URL、以及它的报告结构（它是怎么组织信息的？用了什么框架？有什么值得借鉴的格式？）',
      { label: '搜示例报告', phase: '准备' }
    )
    return results
  },
  async () => {
    const results = await agent(
      '用 WebSearch 快速了解 "' + args.topic + '" 的基本面：话题的核心是什么？主流观点/共识？主要争议点？关键术语？最近一年有什么重大进展或新闻？这是知识校准阶段，不需要深度研究。',
      { label: '知识校准', phase: '准备' }
    )
    return results
  },
  async () => {
    const results = await agent(
      '把 "' + args.topic + '" 拆解成 4-6 个子问题或子维度。对每个子问题，标注它最适合哪个研究视角来深挖。返回：子问题列表，每个带最相关视角和重要性说明。',
      { label: '话题拆解', phase: '准备' }
    )
    return results
  }
])

log('准备完成：找到参考案例，完成知识校准和话题拆解')

// ============================================================
// 第1步：五视角并行研究
// ============================================================

phase('五视角研究')

const research_results = await parallel(
  PERSPECTIVES.map(p => async () => {
    const result = await agent(
      p.persona + '\n\n## 研究任务\n研究话题：**' + args.topic + '**\n\n## 背景知识（知识校准结果）\n' + (knowledge_calibration || '无') + '\n\n## 话题子维度\n' + (topic_breakdown || '无') + '\n\n## 参考报告格式\n' + (examples || '无') + '\n\n## 执行步骤\n\n### 第1轮：广域搜索\n用 WebSearch 分别执行以下搜索，筛选最有价值的2-3条链接：\n' + p.search_queries.map((q, i) => (i + 1) + '. ' + q.replace(/\[TOPIC\]/g, args.topic)).join('\n') + '\n\n### 第2轮：深度阅读\n从搜索结果中选出最有价值的 3-5 篇，用 WebFetch 逐篇精读。\n\n### 第3轮：补充搜索\n基于深度阅读中发现的线索再搜一轮。特别关注深度阅读中提到的但没展开的关键数据、事件、研究，以及与其他视角可能产生张力的点。\n\n' + p.reading_focus + '\n\n## 输出要求\n你必须输出：1.核心立场 2.至少3个关键发现（每个带来源URL和关键引用）3.独特洞见 4.自认盲区 5.置信度自评（1-10）。记住：你的价值不是给出「全面的答案」，而是从一个极端但诚实的特定立场出发，提供其他视角无法提供的东西。不要试图「平衡」——平衡是下游综合 Agent 的工作。',
      { label: '研究:' + p.name, phase: '五视角研究', schema: RESEARCH_OUTPUT }
    )
    return result
  })
)

const valid_research = research_results.filter(Boolean)
log(valid_research.length + '/5 视角研究完成')
if (valid_research.length < 3) log('警告：少于3个视角返回有效结果')

// ============================================================
// 第2步：矛盾图谱
// ============================================================

phase('矛盾图谱')

const contradiction_map = await agent(
  '你是一个专门做「分歧分析」的研究方法学家。你的工作不是发表自己的观点，而是精确地识别和归类他人观点之间的冲突、共识和盲区。\n\n## 输入材料\n以下是' + valid_research.length + '个不同视角对「' + args.topic + '」的独立研究报告。每份报告都是由一个持特定立场的 Agent 独立完成的，它们彼此之间没有交流。\n\n' + valid_research.map((r, i) => '### 视角' + (i + 1) + '：' + r.perspective + '\n**核心立场**：' + r.core_stance + '\n**关键发现**：\n' + r.key_findings.map((f, j) => (j + 1) + '. ' + f.finding + ' [来源](' + f.source_url + ')').join('\n') + '\n**独特洞见**：' + r.unique_insight + '\n**自认盲区**：' + r.what_this_perspective_misses + '\n**自评置信度**：' + r.confidence_self_assessment + '/10').join('\n---\n') + '\n\n## 你的任务\n1. 直接矛盾：找出两个视角在具体点上的直接冲突（A说X对，B说X错），标注冲突双方、各自主张、分歧根源、谁的证据更强\n2. 证据强度排名：给5个视角的证据质量排1-5名（基于来源是否具体可验证，不是基于你是否同意其观点）\n3. 共识区：所有视角都同意的点\n4. 盲点：五个视角都没覆盖到的重要维度\n5. 解决性提问：回答哪个问题能解决当前最大的矛盾',
  { label: '矛盾图谱', phase: '矛盾图谱', schema: CONTRADICTION_MAP }
)

// ============================================================
// 第3步：综合简报
// ============================================================

phase('综合简报')

const synthesis = await agent(
  '你是一个顶尖的研究解说员，你的专长是把复杂的、互相矛盾的信息，用人人都能听懂的大白话讲清楚。\n\n你的读者是普通大众，不是学者。你写的每一句话都要像一个耐心的朋友在给你解释事情一样。禁止使用以下任何写法：\n- 学术术语或方法论黑话（如"元层面""级联效应""不可通约性""实质性不可通约性"等）\n- 未经解释的英文单词或缩写\n- 任何听起来像论文摘要的句子\n- 假大空的套话（如"在多重维度下呈现出显著的异质性"）\n\n如果确实需要用到一个专业概念，必须在第一次出现时用括号给出大白话解释，例如：\n- "耦合放大（一个失败会触发另一个失败，形成连锁反应）"\n- "不可通约（意思是用同一把尺子没法量三样不同的东西）"\n\n你的输出必须让一个初中文化程度的人也能完全读懂。\n\n## 输入材料\n\n### 五个视角的独立研究\n' + valid_research.map(r => '**' + r.perspective + '**：核心立场：' + r.core_stance + '\n主要发现：' + r.key_findings.map(f => '"' + f.finding + '" [来源](' + f.source_url + ')').join('；') + '\n独特洞见：' + r.unique_insight).join('\n\n') + '\n\n### 矛盾图谱\n- 直接冲突：' + JSON.stringify(contradiction_map?.direct_conflicts || []) + '\n- 证据排名：' + JSON.stringify(contradiction_map?.evidence_ranking || []) + '\n- 共识区：' + JSON.stringify(contradiction_map?.consensus_zone || []) + '\n- 盲点：' + JSON.stringify(contradiction_map?.blind_spots || []) + '\n\n## 你的任务\n1. 执行摘要：一段话，假设读者是一个只有60秒的CEO，包含关键nuance\n2. 5个关键发现：每个标注可靠性评分（1-10）、哪些视角支持它、哪些视角质疑它、来源URL\n3. 隐藏关联：只有同时看五个视角才能发现的非显而易见联系\n4. 可操作建议：具体到角色，不要写「企业应加强创新」这种废话\n5. 前沿问题 + 知识边界声明\n\n规则：每个事实性陈述附带来源URL。不确定说「不确定」。不假装所有视角达成了和谐——保留矛盾',
  { label: '综合简报', phase: '综合简报', schema: SYNTHESIS_OUTPUT }
)

// ============================================================
// 第4步：独立审稿（他检）
// ============================================================

phase('独立审稿')

const review = await agent(
  '你是一个专业的学术/行业研究报告审稿人。你的工作方式与 Nature/Science 等顶级期刊的同行评审完全一致。你的默认立场是怀疑。举证责任在被审稿人身上。\n\n## 审稿对象\n以下是一份研究简报。你没有看过它的生成过程，你不知道它背后的五个视角 Agent 是如何研究的。你只能基于简报本身和它引用的来源来判断。\n\n### 简报内容\n- 执行摘要：' + (synthesis?.executive_summary || '') + '\n- 5大发现：' + JSON.stringify(synthesis?.key_findings || []) + '\n- 隐藏关联：' + (synthesis?.hidden_connections || '') + '\n- 建议：' + JSON.stringify(synthesis?.actionable_recommendations || []) + '\n- 前沿问题：' + (synthesis?.frontier_question || '') + '\n- 不确定性声明：' + (synthesis?.uncertainty_statement || '') + '\n\n## 你的审稿规则\n### 规则1：追踪溯源（必须执行）\n对每个关键发现，你必须抽查至少1个它引用的来源URL。用 WebFetch 读取该页面，然后回答：来源是否真实存在？来源是否真的支持简报中的陈述？来源本身的质量如何？\n### 规则2：交叉验证\n关键数字/数据是否有至少两个独立来源支持？如果某个发现只有单一来源，标注为「单源风险」\n### 规则3：寻找遗漏\n有没有重要的反方观点被完全忽略？简报是否过度依赖某个单一视角的输出？负面的信息是否被充分呈现？\n### 规则4：偏差审计\n哪个视角在最终简报中占比过重？哪个视角的声音被压制？是否有意识形态、商业利益、地域/文化偏向？\n### 规则5：可操作性审计\n简报的建议是否具体？还是说了一堆正确的废话？\n\n## 你的输出\n1. 整体评分（A/B/C/D/F）及理由\n2. 每个关键发现的审查意见：简报自评可靠性 vs 你的评估，差距在哪里\n3. 最薄弱的结论\n4. 偏差审计结果\n5. 缺失视角\n6. 来源质量抽查结果\n7. 按优先级排列的修改建议（至少3条）\n\n## 铁律\n- 你只看简报本身和它引用的来源URL，不看生成过程\n- 你的目标是找出问题，不是确认正确\n- 诚实比礼貌重要\n- 你必须实际执行 WebFetch 抽查来源。不抽查的审稿是假的。',
  { label: '独立审稿', phase: '独立审稿', schema: REVIEW_VERDICT }
)

// ============================================================
// 第5步：终稿编译 — Markdown
// ============================================================

phase('终稿输出')

// 注意：Workflow 脚本中禁用 new Date()，日期由 LLM Agent 自行填充
const slug = args.topic.toLowerCase().replace(/[^a-z0-9一-鿿]+/g, '-').replace(/^-|-$/g, '').substring(0, 50)
const outputDirName = slug

const title = args.topic
const grade = review?.overall_grade?.score || '未评分'

const md_report = await agent(
  '你是一个擅长把专业内容翻译成大白话的科普编辑。你的任务是写一份普通人都能轻松读懂的研究报告。\n\n核心要求：\n1. 用聊天的语气写，像朋友在给你讲故事一样。不要用论文腔。\n2. 必须在报告开头用一个「大白话总结」章节，用300字以内把整份报告最核心的结论讲清楚，让只读这一节的人也能知道答案。\n3. 不要简单罗列五个视角各自说了什么，而是要把它们的观点融合成一个有逻辑的、连贯的故事。哪个地方它们吵起来了？哪个地方它们一致同意？为什么吵？谁更有道理？\n4. 所有专业术语必须在第一次出现时用大白话解释。例如不要说"存在实质性不可通约性"，而要说"这三个东西的风险根本不能用同一把尺子量——就像你不能用温度计去称重量一样"。\n5. 报告中的「三大坑」「元层面」「级联效应」「耦合放大」这类词，要么删除，要么在第一次出现时用括号解释清楚。\n6. 用具体的生活例子来说明抽象概念。比如解释"风险排序取决于人生阶段"时，直接说"25岁单身和45岁背着房贷养着孩子，同一个人面临的风险排序完全不一样"。\n7. 建议部分必须像行动清单一样具体、可执行，不要写"企业应加强风险管理"这种废话。\n\n## 素材\n- 研究简报：' + JSON.stringify(synthesis) + '\n- 审稿意见：' + JSON.stringify(review) + '\n- 矛盾图谱：' + JSON.stringify(contradiction_map) + '\n\n## 输出格式\n用 Markdown 写一份完整的研究报告，结构如下：\n\n# ' + title + ' — 多视角研究报告\n\n> **生成时间**：（请填写今天的日期 YYYY-MM-DD）\n> **研究方法**：STORM（5视角并行检索 → 矛盾分析 → 综合 → 独立审稿）\n> **作者**：無為师兄 (WaySage)\n> **审稿结果**：见文末「审稿批注」章节\n> **总评**：' + grade + '\n\n---\n\n## 执行摘要\n（根据审稿意见修改后的最终版本。审稿人指出的问题必须在此修正。）\n\n---\n\n## 5个关键发现\n| # | 发现 | 可靠性 | 支持视角 | 质疑视角 | 来源 |\n|---|------|--------|---------|---------|------|\n每个发现下方附上审稿人的审查意见（如审稿人调整了可靠性评分，标注原因）。\n\n---\n\n## 视角分歧图谱\n### 直接矛盾\n（列出视角之间的具体冲突点，引用原文）\n### 共识区\n（所有视角都同意的点，标注「高置信度」）\n### 盲点\n（五视角遗漏的重要维度）\n\n---\n\n## 隐藏关联\n（只有同时看五个视角才能发现的非显而易见联系）\n\n---\n\n## 可操作建议\n| 目标角色 | 建议行动 | 理由 |\n|---------|---------|------|\n\n---\n\n## 前沿问题与知识边界\n- **前沿问题**：（回答它将根本改变理解）\n- **已知未知**：（我们现在确定不知道什么）\n- **推测区**：（以下是推测，不是事实）\n\n---\n\n## 审稿批注\n> 以下为独立审稿人的完整评审意见。审稿人**未参与**前面的研究过程。\n\n### 总体评分：' + grade + '\n**评分理由**：' + (review?.overall_grade?.reasoning || '') + '\n**提升到A需要**：' + (review?.overall_grade?.what_would_elevate_to_A || '') + '\n\n### 各发现审查意见\n' + (review?.finding_reviews?.map(function(fr) { return '- **' + fr.finding_summary + '**：简报自评 ' + fr.original_reliability + ' → 审稿评估 ' + fr.reliability_reviewed + '。差距原因：' + fr.gap_between_scores_explanation }).join('\n') || '') + '\n\n### 最薄弱结论\n**结论**：' + (review?.weakest_claim?.claim || '') + '\n**为什么弱**：' + (review?.weakest_claim?.why_weak || '') + '\n\n### 偏差审计\n**过度代表的视角**：' + (review?.bias_audit?.overrepresented_perspective || '') + '\n**被压制的视角**：' + (review?.bias_audit?.underrepresented_perspective || '') + '\n\n### 缺失视角\n' + (review?.missing_perspectives?.map(function(mp) { return '- **' + mp.perspective_name + '**：' + mp.what_it_would_add }).join('\n') || '') + '\n\n### 来源质量抽查\n' + (review?.source_quality_audit?.map(function(sq) { return '- ' + sq.url + '：' + sq.quality_concern }).join('\n') || '') + '\n\n### 修改优先级\n' + (review?.revision_priorities?.map(function(rp, i) { return (i + 1) + '. ' + rp }).join('\n') || '') + '\n\n---\n\n## 来源清单\n' + (function() { var parts = []; var labels = { practitioner: '实践者', academic: '学术研究', skeptic: '怀疑论者', economist: '经济学家', historian: '历史学家' }; Object.keys(labels).forEach(function(k) { var r = valid_research.find(function(rr) { return rr?.perspective === k }); if (r) { parts.push('### ' + labels[k] + '视角\n' + r.key_findings.map(function(f) { return '- [' + (f.source_title || f.source_url) + '](' + f.source_url + ')' }).join('\n')); } }); return parts.join('\n\n'); })() + '\n\n---\n\n> 本报告由 STORM 多 Agent 研究流水线生成。作者：無為师兄 (WaySage)。每个视角的原始输出、矛盾图谱、审稿意见均可追溯。所有结论均标注来源和可靠性。不确定处已诚实标注。',
  { label: '终稿编译 (Markdown)', phase: '终稿输出' }
)

// ============================================================
// 第6步：HTML 输出
// ============================================================

const html_report = await agent(
  '你是一个专业的前端设计工程师。你需要把以下 Markdown 研究报告转换成一个精美的、自包含的 HTML 文件。\n\n## 设计要求\n\n### 样式\n- 现代化排版设计，适合打印和屏幕阅读\n- 配色：深蓝色标题(#1a365d)，白色背景，灰色辅助文字(#4a5568)\n- 字体栈：-apple-system, BlinkMacSystemFont, "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif\n- 标题层级分明，每级标题有清晰视觉区分\n- 表格使用斑马纹(#f7fafc / #edf2f7)，带圆角(8px)和轻微阴影\n- 引用块使用左边框(4px solid #3182ce) + 浅灰背景(#ebf8ff)\n- 链接使用下划线样式，颜色 #2b6cb0\n- 响应式设计：max-width: 900px 居中，移动端铺满\n\n### 功能\n- 完全自包含（所有 CSS 内联在 <style> 标签中，无外部依赖）\n- 顶部封面区：标题、作者(無為师兄 WaySage)、日期（从 Markdown 报告中提取）、总评(' + grade + ')\n- 固定侧边栏目录导航（桌面端左侧，移动端隐藏）\n- 审稿批注部分使用金色调(#fefcbf 背景 + #975a16 文字 + 左边框 #d69e2e)\n- 每个关键发现使用卡片式布局（card with border-radius and shadow）\n- 可靠性评分颜色编码：1-3红色(#e53e3e)、4-6橙色(#dd6b20)、7-8蓝色(#3182ce)、9-10绿色(#38a169)\n- 打印优化：@media print 隐藏导航和侧边栏，调整页边距为 15mm\n- 报告末尾添加页脚：生成时间、方法、作者信息\n\n### 重要\n- 保留 Markdown 中的所有内容和链接，不要遗漏\n- 输出完整 HTML（从 <!DOCTYPE html> 到 </html>）\n- <title> 使用报告标题\n- 任何 Markdown 表格都要正确转换为 HTML <table>\n- 审稿批注中的每条修改建议在 HTML 中用特殊 callout 样式展示\n\n## Markdown 内容\n\n' + md_report,
  { label: '终稿编译 (HTML)', phase: '终稿输出' }
)

// ============================================================
// 完成
// ============================================================

return {
  topic: args.topic,
  output_dir_name: outputDirName,
  slug: slug,
  research: valid_research,
  contradiction_map,
  synthesis,
  review,
  md_report,
  html_report
}
