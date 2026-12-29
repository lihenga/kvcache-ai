# `kvcache-ai.com` 产品定位与视觉交互设计方案

> **站主**：张恒远（Zhang Hengyuan）— KV-cache Systems Engineer / Researcher  
> **个人主页与社交矩阵**：[lihenga.cv](https://lihenga.cv)（亦关联 `lihenga.com`）· [GitHub @lihenga](https://github.com/lihenga) · [X @yonghengbit](https://x.com/yonghengbit)  
> **部署形态**：纯静态单文件 / Cloudflare Pages 零构建极速发布

---

## 一、帮站主把“初步想法”完善成清晰的产品定位

用户的原始设想非常务实且有直觉：*“放我的 GitHub、X，同时放一些社区开源仓库资讯（Mooncake、LMCache、KTransformers 等）、业界成果、论文与前沿动态，做成前沿新闻的感觉。”*

如果直接做成普通的“链接导航站”或“静态博客”，很容易沦为平庸的书签页；反之如果做成重运营的媒体站，又会消耗过多本该投入工程与科研的精力。因此，我们将它完善为以下 **「个人策展型 · 领域前沿通讯社（Curated Frontier Dispatch）」** 定位：

### 1. 与 `lihenga.cv` 的双站分工
| 站点 | 角色定位 | 访客看完后的核心心智 |
| :--- | :--- | :--- |
| **`lihenga.cv`** | 个人极简名片 / 履历 | “张恒远是谁、做过哪些硬核系统项目” |
| **`kvcache-ai.com`** | **KV-Cache 领域前沿情报站** | “张恒远长期站在 KV-Cache 系统最前线，能一眼看穿哪篇论文、哪个开源 PR 真正值得关注” |

把 GitHub 与 X 自然嵌入“报头栏 + 头版策展人名片 + 尾注”，让每一个来查 Mooncake、LMCache、Strata 或最新 OSDI/FAST 论文的同行，都能在获取高密度信号的同时自然关注到站主本人——**这是比硬推简历更有说服力的技术影响力入口。**

### 2. 三大内容支柱（从零散素材收拢为完整编辑部结构）
1. **前沿简报流（Frontier Wire）**：按时间倒序的“通讯社电讯流”，涵盖业界架构里程碑、重要社区发布与顶会新成果，每条附带 **1 句工程视角的 Curator's Note（站主短评）**——这是站点不可替代的灵魂。
2. **开源项目雷达（Open-Source Radar）**：
   - **旗舰深焦区（Flagship Trio）**：专门放大 **Mooncake**、**LMCache**、**KTransformers** 三大最具代表性的社区仓库，讲透它们在推理栈里的协同关系。
   - **生态矩阵（Ecosystem Matrix）**：按层级收录 vLLM、SGLang (RadixAttention / HiCache)、NVIDIA Dynamo & NIXL、llm-d、FlashInfer、TensorRT-LLM。
3. **学术论文速递 + 架构栈地图（Paper Briefs & Stack Map）**：把 2023–2026 的关键论文按“分层卸载与稳定性 / 压缩与注意力 / 前缀与调度 / 淘汰与稀疏”分轨归档，并用一张可交互的 5 层 KV-Cache 系统栈图谱将论文与开源项目锚定在同一坐标系中。

### 3. 重要品牌边界提醒（主动避坑）
调研发现 `github.com/kvcache-ai` 已是清华大学 MADSys 实验室、Moonshot AI 等维护的知名开源组织（托管 Mooncake 与 KTransformers）。因此 `kvcache-ai.com` 应在底栏 Colophon 中清晰、体面地写明：**“由张恒远独立策展的 KV-Cache 社区前沿情报站，与 `github.com/kvcache-ai` 开源组织无官方隶属关系”**。这既规避了潜在的品牌混淆，又强化了独立技术观察者的公信力。

### 4. 低维护成本设计原则
无需数据库、无需后端、无需每日发稿：页面内容由结构化 JS 数据对象（未来可一键抽离为 `data/dispatch.json`）驱动。站主平时读完一篇论文或看完一个重要 PR，只需花 2 分钟新增一条 JSON 记录、`git push` 到 Cloudflare Pages 即可自动上线——**80 分运维成本，换取 95 分专业呈现。**

---

## 二、信息架构（Information Architecture）

页面采用经典的 **“前沿科技报刊头版 + 可筛选工程档案”** 纵向节奏，共 7 个清晰区块：

```text
[0] Top Masthead & Utility Bar（置顶报头）
    ├─ 品牌标识：KVCACHE.AI // DISPATCH + 刊期/状态灯
    ├─ 页内锚点：简报流 · 开源雷达 · 论文速递 · 系统栈
    └─ 快捷控制：中/EN 切换 · 纸白/终端暗色切换 · GitHub · X

[1] Signal Ticker（前沿快讯电讯带）
    └─ 横向循环滚动最新 7 条高价值动态（悬停自动暂停，点击直达对应条目）

[2] Front Page Hero（头版主视觉 · 12 列不对称报刊栅格）
    ├─ 左 8 列：本期头条深度简报（Lead Story）+ 3 张编辑精选导读卡（Editor's Picks）
    └─ 右 4 列：Curator Dispatch Card（张恒远策展人名片：身份、关注方向、GitHub / X / lihenga.cv 直达 + 站内核心计数）

[3] Section 01 · Frontier Wire（前沿动态与业界简报流）
    ├─ 分类筛选 Tab（全部 / 开源动态 / 业界架构 / 顶会论文）+ 实时搜索框（`/` 快捷键）
    └─ 时间线电讯列表：日期码 + 分类徽标 + 标题 + 一句话核心事实 + 站主工程短评 + 原文外链

[4] Section 02 · Open-Source Radar（社区开源项目雷达）
    ├─ 顶部 3 列旗舰深焦卡片：Mooncake · LMCache · KTransformers（带架构层级、关键亮点、论文/Repo 双直达）
    └─ 下方 3×2 生态雷达网格：vLLM · SGLang (HiCache) · NVIDIA Dynamo & NIXL · llm-d · FlashInfer · TensorRT-LLM

[5] Section 03 · Interactive KV-Cache Stack Map（5 层系统栈交互图谱）
    └─ Attention & Compression → Engine Page/Radix → Offload & Transfer → Cluster KV Routing → Storage Index & Stability
       （点击任意层级，即时展开该层的核心代表项目、代表论文与核心瓶颈）

[6] Section 04 · Paper Briefs（学术论文速递档案）
    ├─ 研究赛道过滤器（全部 / 分层卸载与稳定性 / 压缩与注意力 / 前缀与调度 / 淘汰与稀疏）
    └─ 高密度编辑表格/卡片：时间与顶会标签 + 论文标题 + arXiv 直链 + 一句话 Takeaway + 可展开“工程视角拆解”

[7] Footer & Colophon（作者信息、社交矩阵与独立策展声明）
    └─ Zhang Hengyuan（lihenga.cv / lihenga.com）· GitHub @lihenga · X @yonghengbit · 独立声明与更新机制说明
```

---

## 三、视觉方向与设计决策说明

### 1. 美学定位：**Swiss Editorial Broadsheet × Systems Telemetry（瑞士编排报刊 × 系统遥测电讯）**
- **为什么放弃“暗黑霓虹赛博风”？** AI 领域站点已经充斥着黑底蓝紫渐变与发光粒子，既缺乏“新闻通讯社”的可信度，也不适合长时间阅读论文摘要与系统架构解析，更与站主 `lihenga.cv` 一贯偏爱的**克制、留白、精致秩序感**相悖。
- **报刊 × 遥测的化学反应**：
  - 借鉴 *Financial Times / Stripe Press / Monocle / Hacker News* 的**清晰细线分割（1px Hairline Rules）、严格网格、强标题层级与大片呼吸感留白**；
  - 融合系统工程师熟悉的 **Telemetry 元数据语言**（等宽字体 `tabular-nums` 呈现日期 `2026.12`、arXiv 编号 `2612.38927`、顶会标号 `OSDI '26`、微小脉冲状态点），瞬间拉满“前沿系统情报电讯”的独特气质。

### 2. 色彩系统（支持一键切换 Light Broadsheet / Dark Terminal）

| 语义角色 | Light Broadsheet（默认 · 宣纸报刊） | Dark Terminal（切换 · 深夜终端） | 设计考量 |
| :--- | :--- | :--- | :--- |
| 页面画布 `--bg` | `#F6F5F0`（温润 archival newsprint） | `#0D1014`（沉静深石板黑） | 避开刺眼纯白 `#FFF` 与生硬纯黑 `#000`，降低长时间阅读视觉疲劳 |
| 卡片表面 `--surface` | `#FCFBF8` | `#141920` | 极细微层级对比，靠 1px 细线而非厚重阴影建立层次 |
| 主墨色 `--ink` | `#111317` | `#E8ECEF` | 高对比度清晰文字，满足 WCAG AAA 级可读性 |
| 次级文本 `--muted` | `#565D68` | `#8F99A8` | 用于摘要、元数据、副标题 |
| 边框细线 `--rule` | `#DEDBD2` / 强调 `#181B20` | `#232A34` / 强调 `#3B4554` | 模仿经典铅字报刊的栏线与双线报头 |
| 信号主色 `--accent` | `#C23B22`（朱红 / 落日余晖红） | `#E85D42`（亮朱红） | 兼具报刊“头版快讯/Breaking”视觉锚点与站主个人审美中的一抹落日意象 |
| 工程辅色 `--cobalt` | `#1B4FD8`（精密蓝图钴蓝） | `#60A5FA`（清晰电蓝） | 用于开源仓库链接、技术栈高亮与交互焦点态 |
| 信号绿 `--emerald` | `#166534` | `#34D399` | 用于实时状态灯与“已开源 / Best Paper”正向标签 |

### 3. 零 CDN 字体排印体系
为严格满足**零外部 CDN、Cloudflare Pages 瞬开、离线可用**：
- **报头与主标题（Editorial Display）**：`"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, "Songti SC", "Noto Serif SC", "STSong", serif` — 赋予中英文标题 unmistakable 的前沿刊物/通讯社辨识度。
- **正文与界面（Crisp UI Sans）**：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif` — 保证中文与英文混排的极致锐利与现代感。
- **工程元数据（Telemetry Mono）**：`ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace` + `font-variant-numeric: tabular-nums` — 让所有日期、arXiv ID、会议标签、版本号严格对齐。

### 4. 关键交互与细节打磨
- **中英双语即时切换（ZH / EN）**：所有导航、标题、简报、开源卡片、论文速递、系统栈与作者介绍均内置完整中英双语文本，无刷新瞬切并持久化到 `localStorage`。
- **明暗双主题（Paper / Terminal）**：顶部一键切换，尊重用户系统偏好同时支持手动覆盖。
- **快讯电讯带**：CSS 无缝平滑滚动，鼠标悬停即刻暂停；点击任意一条快讯可平滑滚动到对应内容并短暂闪烁高亮定位。
- **零刷新筛选 + 实时检索**：简报流支持分类 Tab + 实时关键词过滤（按 `/` 键直达搜索框）；论文速递支持按 4 大研究赛道一键筛选，并可逐篇展开“站主工程笔记（Engineering Breakdown）”。
- **系统栈交互地图**：5 层架构以横向硬件/软件栈排布，点击任意一层即时切换右侧详情面板，直观呈现“这一层解决什么瓶颈、有哪些开源项目、必读哪几篇论文”。
- **完整响应式适配**：桌面端 12 列报刊栅格 → 平板端双列卡片 → 移动端优雅单列折叠导航，确保在 X / 微信 / 手机浏览器点开分享链接同样精致。

---

## 四、内容数据模型（Content Model）

在 `index.html` 中所有业务内容均结构化存放在顶部 `<script>` 的 4 个纯数据对象中，后续只需将其拆成 `data/*.json` 即可接入 GitHub Actions 自动同步 arXiv / GitHub Releases：

```json
// 1. 前沿简报流条目 (WIRE_ITEMS)
{
  "id": "rampmeter-2026",
  "date": "2026-12",
  "category": "paper",          // "opensource" | "industry" | "paper"
  "badge": "arXiv:2612.38927",
  "title": { "zh": "...", "en": "..." },
  "summary": { "zh": "...", "en": "..." },
  "curatorNote": { "zh": "站主工程短评...", "en": "Curator's take..." },
  "tags": ["Agentic", "Metastability", "Admission Control"],
  "url": "https://arxiv.org/abs/2612.38927",
  "sourceLabel": "arXiv"
}

// 2. 开源项目雷达 (FLAGSHIP_REPOS & ECOSYSTEM_REPOS)
{
  "id": "mooncake",
  "name": "Mooncake",
  "repo": "kvcache-ai/Mooncake",
  "layer": "Offload & Transfer",
  "milestone": "FAST '25 Best Paper",
  "tagline": { "zh": "...", "en": "..." },
  "highlights": { "zh": ["..."], "en": ["..."] },
  "takeaway": { "zh": "...", "en": "..." },
  "githubUrl": "https://github.com/kvcache-ai/Mooncake",
  "paperUrl": "https://arxiv.org/abs/2407.00079",
  "paperLabel": "arXiv:2407.00079"
}

// 3. 论文速递档案 (PAPERS)
{
  "id": "strata",
  "year": "2026",
  "venue": "OSDI '26",
  "track": "offload",           // "offload" | "compression" | "serving" | "eviction"
  "name": "Strata",
  "arxiv": "2508.18572",
  "url": "https://arxiv.org/abs/2508.18572",
  "problem": { "zh": "...", "en": "..." },
  "takeaway": { "zh": "...", "en": "..." },
  "deepNote": { "zh": "...", "en": "..." }
}
```

---

## 五、后续演进路线建议（V1 → V2）

1. **V1（当前静态草稿）**：直接部署 `index.html` 至 Cloudflare Pages，绑定 `kvcache-ai.com`，即可立即上线完整前沿情报站与个人社交入口。
2. **V1.5（极简自动化）**：增加一个 GitHub Action，每周定时拉取 `Mooncake` / `LMCache` / `KTransformers` / `vLLM` / `SGLang` / `Dynamo` 的最新 GitHub Release 与 arXiv `cs.DC`/`cs.LG` KV-Cache 新论文，自动提一个 Draft PR 供站主挑 2–3 条写短评合并。
3. **V2（RSS & 深度专栏）**：自动生成 `/rss.xml` 供同行订阅；在 `kvcache-ai.com/notes/` 下偶尔挂载站主自己的实测评测与系统源码剖析长文，与 `lihenga.cv` 形成互链闭环。
