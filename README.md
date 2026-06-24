# STORM Research Pipeline

基于斯坦福 STORM 方法论的多 Agent 研究流水线，在 Claude Code 中一键运行。

**作者**：無為师兄 (WaySage)

## 功能

- 5 个独立视角 Agent 并行研究（实践者、学术、怀疑论、经济、历史）
- 矛盾图谱分析：找出视角间的冲突、共识、盲点
- 独立审稿（他检，非自检）：审稿 Agent 不参与前面的研究过程
- 大白话报告输出：像朋友聊天一样易读
- 三格式输出：Markdown + 精美 HTML + PDF

## 用法

在 Claude Code 中：

```
/storm-research <研究话题>
```

示例：

```
/storm-research 量子计算对RSA加密的实际威胁有多大？
/storm-research 四天工作制的实际效果
```

## 输出

```
research-output/<topic-slug>-v2/
├── report.md    # Markdown 报告
├── report.html  # 精美网页版
└── report.pdf   # 打印版 PDF
```

## 项目结构

```
.claude/
├── skills/storm-research/
│   ├── SKILL.md              # Skill 入口
│   └── references/
│       └── sample-topics.md  # 参考话题库
└── workflows/
    └── storm-research.js     # 核心工作流引擎
```

## 依赖

- Claude Code
- Microsoft Edge（用于 PDF 生成）
- Python 3（用于文件提取）
