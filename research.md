# KV-Cache 领域前沿调研图谱（2023–2026）

> **调研目标**：为 `kvcache-ai.com` 提供可核验、结构化的内容底座，覆盖 **社区核心开源项目**、**业界推理架构演进** 与 **学术代表性论文**。  
> **核验基准**：所有 arXiv 编号、ACM DOI、顶会发表记录与 GitHub 仓库地址均经公开检索核实（截至 2026 年 12 月）。

---

## 一、领域全景脉络（2023 → 2026）

在大模型推理服务（LLM Serving）的演进中，KV-Cache 已经从最初的“单机显存缓存数据结构”，演变为决定集群吞吐、首字延迟（TTFT）、显存利用率乃至 Agentic 多轮服务稳定性的**一等公民基础设施**：

1. **2023：单机显存分页与基础淘汰** — `vLLM / PagedAttention` 解决了显存碎片问题；`H2O`、`StreamingLLM` 揭示了 Heavy-Hitter 与 Attention Sink 现象。
2. **2024：前缀共享、架构压缩与 PD 分离成型** — `SGLang RadixAttention` 将前缀复用推向标配；`DeepSeek-V2 MLA` 从模型架构层将 KV 体积压缩一个量级；`DistServe`、`CachedAttention`、`CacheGen`、`KIVI`、`KVQuant` 分别攻克分离调度、分层缓存、网络流式传输与极低比特量化。
3. **2025：跨机房 KV 池化、异构推理与云原生编排落地** — `Mooncake`（FAST '25 Best Paper）确立以 KV-Cache 为中心的 PD 分离与池化范式；`LMCache` 成为跨引擎企业级 KV 缓存层；`KTransformers`（SOSP '25）打通万亿/百亿级 MoE 模型的 CPU/GPU 异构推理；`NVIDIA Dynamo / NIXL` 与 `llm-d` 推动 KV-aware 路由进入数据中心与 Kubernetes 标准栈；`CacheBlend`（EuroSys '25 Best Paper）与 `ShadowKV`（ICML '25 Spotlight）分别突破非前缀 RAG 复用与低秩 KV 卸载；`DeepSeek NSA`（ACL '25）将稀疏注意力原生带入预训练。
4. **2026：超长上下文 I/O 零拷贝、SSD 持久索引与 Agentic 稳定性** — 随着 Coding Agent、Deep Research 等多轮长上下文负载爆发，焦点转向消除分页卸载带来的 I/O 碎片（`Strata`, OSDI '26）、百亿级块索引的 SSD 持久化与秒级恢复（`SARP`, 2026.10），以及突发流量下 KV 容量耗尽触发的**亚稳态雪崩**防治（`RampMeter`, 2026.12）。

---

## 二、重点聚焦：三大社区旗舰开源项目

> 应站主规划，将 **Mooncake**、**LMCache**、**KTransformers** 单列作为 `kvcache-ai.com` 开源项目雷达的核心标杆。

### 1. Mooncake — 以 KV-Cache 为中心的 PD 分离与分布式存储平台
- **定位**：月之暗面（Moonshot AI）与清华大学 MADSys 实验室开源的大规模推理 KV-Cache 基础设施，最初支撑 Kimi 生产级长上下文流量。
- **时间与荣誉**：arXiv 发布于 2024 年 7 月；论文获 **USENIX FAST 2025 Erik Riedel Best Paper Award**；仓库持续高频迭代至 2026 年。
- **核验链接**：
  - GitHub：[https://github.com/kvcache-ai/Mooncake](https://github.com/kvcache-ai/Mooncake)
  - 论文：[arXiv:2407.00079](https://arxiv.org/abs/2407.00079)（*Mooncake: Trading More Storage for Less Computation — A KVCache-centric Architecture for Serving LLM Chatbot*）
- **核心架构**：
  - **Mooncake Transfer Engine**：支持 RDMA（InfiniBand / RoCE）、TCP 及 AWS EFA 等高速网络的高吞吐零拷贝 KV 传输引擎，已原生对接 vLLM、SGLang、TensorRT-LLM。
  - **Mooncake Store**：聚合集群中闲置的 CPU DRAM、SSD 与网卡资源，构建全局分布式 KV-Cache 池。
  - **KVCache-centric Conductor / 早期拒绝调度**：基于负载预测在过载时提前拒绝请求，保障长上下文场景下的 TTFT / TBT SLO。
- **为何重要**：首次在超大规模真实线上服务中证明“以更多分布式存储换取更少重复计算”的工程可行性，直接定义了 2025–2026 年 PD 分离 + 分布式 KV 池的行业参考架构。
- **一句话 Takeaway**：把 GPU 集群里沉睡的 CPU 内存与 SSD 编织成统一 KV 池，用存储与 RDMA 带宽正面击穿长上下文算力墙。

---

### 2. LMCache — 跨引擎、企业级多级 KV-Cache 管理与共享层
- **定位**：由芝加哥大学团队主导开源、面向生产环境的独立 KV-Cache 缓存与编排层，以插件/Connector 形态无缝嵌入 vLLM 与 SGLang 等主流推理引擎。
- **时间与里程碑**：2024 年开源起步，2025–2026 年成为 vLLM 生态最主流的外部 KV Offloading 与跨实例共享方案之一；架构论文于 2025 年 10 月发表。
- **核验链接**：
  - GitHub：[https://github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)
  - 论文：[arXiv:2510.09665](https://arxiv.org/abs/2510.09665)（*LMCache: An Efficient KV Cache Layer for Enterprise-Scale LLM Inference*）
- **核心架构**：
  - **多级存储抽象**：统一管理 GPU HBM、Host CPU DRAM、本地 NVMe SSD 及远端存储（如 Mooncake Store、Redis、NIXL 传输后端）。
  - **非前缀与跨实例复用**：集成 CacheBlend 等思路支持 RAG 非前缀块融合，并支持多副本间的 KV 共享与 PD 分离传输。
  - **解耦的控制平面 API**：提供 pin、lookup、move、compress 等原语，使缓存层不与推理引擎快速迭代的内部实现强耦合。
- **为何重要**：解决“各家推理引擎各自重复造 KV 存储轮子”的痛点，为企业落地跨节点前缀复用、多级卸载和 NIXL/Mooncake 异构对接提供了事实上的中间件层。
- **一句话 Takeaway**：推理引擎之上的标准 KV 缓存中间件，让任意文本块的 KV 状态能在 GPU、CPU、磁盘与多机之间自由流动。

---

### 3. KTransformers — 面向超大规模 MoE 模型的 CPU/GPU 异构推理框架
- **定位**：清华大学 MADSys 实验室、Approaching.AI 及 `kvcache-ai` 社区打造的灵活 CPU/GPU 异构推理与微调框架，以“单卡消费级 GPU + 大内存运行 671B DeepSeek-V3/R1”闻名业界。
- **时间与荣誉**：2024–2026 持续演进；系统架构论文发表于 **ACM SOSP 2025**。
- **核验链接**：
  - GitHub：[https://github.com/kvcache-ai/ktransformers](https://github.com/kvcache-ai/ktransformers)
  - 论文：[ACM DOI: 10.1145/3731569.3764843](https://doi.org/10.1145/3731569.3764843)（*KTransformers: Unleashing the Full Potential of CPU/GPU Hybrid Inference for MoE Models*, SOSP '25）
- **核心架构**：
  - **MoE 稀疏性异构切分**：将高计算密度的 Attention、KV-Cache 热点与 Shared Experts 驻留 GPU HBM，将稀疏激活的 Routed Experts 卸载至大容量 CPU DRAM。
  - **AMX / AVX-512 极致 CPU 算子**：针对 Intel Xeon AMX 指令集优化内存排布（Tiling-aware Layout），在 Prefill（AMX）与 Decode（AVX-512）间动态切换。
  - **异步调度与 Expert Deferral**：通过流水线化重叠 CPU 与 GPU 执行，大幅降低同步等待，将 CPU 利用率逼近硬件上限。
- **为何重要**：与 Mooncake 共同构成 `kvcache-ai` 开源社区的“双引擎”——Mooncake 解决数据中心级 KV 池化，KTransformers 解决显存受限下的异构权重/注意力协同推理，极大降低了前沿 MoE 模型的部署门槛。
- **一句话 Takeaway**：通过硬件感知的 AMX 内核与异构延迟调度，让显存不再是运行数百 B 参数 MoE 与长上下文模型的硬天花板。

---

## 三、开源生态雷达：推理引擎、路由与底层 Kernel

| 项目 | 定位与层级 | 关键时间 / 会议 | 官方链接 | 为何重要 | 一句话 Takeaway |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **vLLM (PagedAttention & V1 Engine)** | 主流 LLM 推理引擎 / 显存分页层 | 2023.09（SOSP '23）；V1 持续演进至 2026 | [GitHub](https://github.com/vllm-project/vllm) · [arXiv:2309.06180](https://arxiv.org/abs/2309.06180) | 引入操作系统分页思想将 KV 显存碎片率降至近零，V1 架构全面支持自动前缀缓存、MLA/NSA 稀疏后端与可插拔 KV Connector（LMCache/NIXL）。 | 现代大模型推理的“虚拟内存”基石，定义了 Paged KV-Cache 的行业事实标准。 |
| **SGLang (RadixAttention & HiCache)** | 高性能结构化推理运行时 / 分层前缀缓存 | 2023.12（NeurIPS '24）；HiCache 2025–2026 | [GitHub](https://github.com/sgl-project/sglang) · [arXiv:2312.07104](https://arxiv.org/abs/2312.07104) | 用基数树（Radix Tree）+ LRU 自动实现跨请求前缀共享；原生演进出 **HiCache**，实现 GPU→CPU→外存多级分层缓存与选择性写回策略。 | 用 Radix Tree 把多轮对话与 Agent 的重复 Prefill 变成零成本缓存命中。 |
| **NVIDIA Dynamo & NIXL** | 数据中心级分布式推理编排 / 跨层传输库 | 2025.03（NVIDIA GTC 2025） | [Dynamo](https://github.com/ai-dynamo/dynamo) · [NIXL](https://github.com/ai-dynamo/nixl) | Dynamo 提供跨节点 KV-Aware 路由（KVCR）、PD 分离与 SLA 弹性伸缩；NIXL 抽象 RDMA/NVLink/存储插件，提供统一异步点对点 KV 搬运平面。 | 英伟达官方给出的集群级 KV 编排与异构传输“总控台”。 |
| **llm-d & llm-d-kv-cache** | Kubernetes 原生分布式推理与全局 KV 索引 | 2025.05 发布（CNCF Sandbox） | [llm-d](https://github.com/llm-d/llm-d) · [kv-cache](https://github.com/llm-d/llm-d-kv-cache) | 由 Red Hat、Google Cloud、IBM、NVIDIA 等共建；通过订阅引擎 KV-Events 维护全局块位置索引，支持精准路由与 P2P CPU-to-CPU 拉取。 | 把 KV-Aware 调度与 PD 分离正式纳入云原生 Kubernetes 标准范式。 |
| **FlashInfer** | 可定制注意力与 KV 布局 CUDA Kernel 引擎 | 2025.01 发布论文，持续适配 Hopper/Blackwell | [GitHub](https://github.com/flashinfer-ai/flashinfer) · [arXiv:2501.01005](https://arxiv.org/abs/2501.01005) | 为 vLLM、SGLang、TensorRT-LLM 提供统一的高性能 Paged/Ragged KV 注意力内核，率先支持 DeepSeek 稀疏 MLA 与 FP4/FP8 压缩 KV 解码。 | 所有上层 KV-Cache 算法能否兑现端到端加速的底层算子胜负手。 |
| **TensorRT-LLM** | NVIDIA GPU 极致编译与执行后端 | 持续演进（SM90 Hopper / SM100 Blackwell） | [GitHub](https://github.com/NVIDIA/TensorRT-LLM) | 深度结合 NIXL 与硬件特性，分离稀疏 Token 选择与硬件执行内核，在 Hopper/Blackwell 上榨干 MLA 与 FP8/FP4 KV 带宽。 | 面向 NVIDIA 旗舰硬件的极限吞吐执行底座。 |

---

## 四、学术前沿成果分类图谱

### Track A：PD 分离、非前缀复用与集群调度

1. **DistServe**（OSDI 2024）
   - **是什么**：提出 Prefill 与 Decode 分离部署架构，独立配置两阶段并行度。
   - **时间与链接**：2024.01 · [arXiv:2401.09670](https://arxiv.org/abs/2401.09670)
   - **为何重要**：系统性剖析了计算密集型 Prefill 与访存密集型 Decode 同卡混布的干扰问题，奠定了后续 Mooncake、Dynamo、llm-d 的 PD 分离理论基础。
   - **一句话 Takeaway**：把“读长文”和“吐字”拆到不同 GPU 池，彻底解除 TTFT 与 TPOT 的互相绑架。

2. **CacheBlend**（EuroSys 2025 **Best Paper Award**）
   - **是什么**：面向 RAG 场景的非前缀 KV-Cache 复用与选择性重算融合框架。
   - **时间与链接**：2024.05（EuroSys '25）· [arXiv:2405.16444](https://arxiv.org/abs/2405.16444)
   - **为何重要**：突破了传统 Prefix Caching 必须严格前缀匹配的限制；仅重算极少比例对交叉注意力敏感的 Token，并与慢速存储读取流水线重叠，大幅压低 RAG 首字延迟。
   - **一句话 Takeaway**：只重算最关键的一小撮 Token，就能把乱序拼接的 RAG 文档块 KV 安全“焊”在一起。

3. **Preble**（ICLR 2025）
   - **是什么**：面向多 GPU 集群的分布式前缀感知调度平台。
   - **时间与链接**：2024.07（ICLR '25）· [arXiv:2407.00023](https://arxiv.org/abs/2407.00023)
   - **为何重要**：解决“前缀命中最大化”与“集群负载均衡”之间的内在冲突，通过分层调度在多机环境下联合优化缓存复用与尾延迟。
   - **一句话 Takeaway**：单机前缀缓存容易，多机既要高命中又不把热点卡打爆才是真功夫。

---

### Track B：分层卸载、持久化索引与 Agentic 稳定性（2024–2026 最前沿热点）

4. **CachedAttention**（USENIX ATC 2024）
   - **是什么**：面向多轮对话的分层 KV 缓存系统（HBM / DRAM / SSD）与层级预取机制。
   - **时间与链接**：2024.03（ATC '24）· [arXiv:2403.19708](https://arxiv.org/abs/2403.19708)
   - **为何重要**：提出逐层预加载（Layer-wise Pre-loading）、异步落盘以及与位置编码解耦的截断方案，多轮对话 TTFT 最高降低 87%。
   - **一句话 Takeaway**：把多轮历史 KV 存入廉价内存/SSD，并借逐层计算掩盖回迁延迟。

5. **InfiniGen**（OSDI 2024）
   - **是什么**：结合轻量预演（Rehearsal）的动态 KV 卸载与稀疏预取系统。
   - **时间与链接**：2024.06（OSDI '24）· [arXiv:2406.19707](https://arxiv.org/abs/2406.19707)
   - **为何重要**：解决全量 KV 跨 PCIe 搬运的带宽瓶颈——在计算当前层时预测下一层真正重要的 KV 条目并精准预取，兼顾精度与 PCIe 效率。
   - **一句话 Takeaway**：不等 PCIe 堵死，提前算一眼“下一层真正用哪几条 KV”再按需搬运。

6. **ShadowKV**（ICML 2025 **Spotlight**）
   - **是什么**：GPU 存低秩压缩 Key、CPU 存完整 Value 的“影子 KV”高吞吐长上下文推理框架。
   - **时间与链接**：2024.10（ICML '25）· [arXiv:2410.21465](https://arxiv.org/abs/2410.21465)
   - **为何重要**：精准利用 Key 矩阵的低秩特性在 GPU 端做轻量地标检索，按需从 CPU 重建稀疏 KV 对，在不掉 RULER/LongBench 精度的前提下将 Batch Size 提升最高 6 倍。
   - **一句话 Takeaway**：把“轻地图（低秩 Key）”留显存、把“重货物（Value）”放内存，无损放大长上下文并发。

7. **Strata**（OSDI 2026）
   - **是什么**：针对超长上下文服务的 GPU 辅助 I/O 与缓存感知调度分层框架（Stanford / SJTU / CMU / NVIDIA 等，原生实现于 SGLang）。
   - **时间与链接**：2025.08（Accepted at **OSDI '26**）· [arXiv:2508.18572](https://arxiv.org/abs/2508.18572)
   - **为何重要**：直指 PagedAttention 导致的小块碎片化 I/O 与加载阻塞（Delay Hits）两大顽疾；用定制 GPU 内核替代零散 `cudaMemcpy` 并让调度器感知加载时间，长上下文 TTFT 较 vLLM+LMCache 最高降 5×，较 TensorRT-LLM 快 3.75×。
   - **一句话 Takeaway**：解耦 GPU 与 Host 内存布局，用 GPU 并行 I/O 彻底打通分页卸载的最后一公里。

8. **SARP**（arXiv 2026.10）
   - **是什么**：面向分布式 KV-Cache 的持久化 On-SSD 前缀索引（*Sparse Adaptive Routing and Packing*）。
   - **时间与链接**：2026.10 · [arXiv:2610.26849](https://arxiv.org/abs/2610.26849)
   - **为何重要**：解决分布式全局 KV 索引在节点重启后重建缓慢、而纯 SSD 索引查询又太慢的两难；用稀疏内存路由目录 + SSD 多块段打包，实现 8×–77.5× 更快故障恢复与最高 66.6× 更高吞吐。
   - **一句话 Takeaway**：让海量磁盘 KV 缓存重启不断电、不失忆，还能保持内存级前缀匹配速度。

9. **Agentic KV Metastability & RampMeter**（arXiv 2026.12）
   - **是什么**：首次系统揭示 Agentic 多轮服务中的“KV 容量驱动亚稳态（Metastability）”雪崩现象并提出准入控制器 RampMeter。
   - **时间与链接**：2026.12 · [arXiv:2612.38927](https://arxiv.org/abs/2612.38927)
   - **为何重要**：指出短暂突发流量一旦打满 KV 容量，会触发“前缀被驱逐 → Agent 下一轮被迫重算 Prefill → 占用更久 → 更多驱逐”的正反馈死循环，即使流量回落系统也无法自愈；RampMeter 通过预测活跃会话 KV 需求进行准入控制来阻断雪崩。
   - **一句话 Takeaway**：Agent 时代最危险的隐形故障不是瞬时 OOM，而是 KV 被驱逐后停不下来的重算雪崩。

---

### Track C：模型架构压缩、量化与网络传输编码

10. **DeepSeek-V2 MLA（Multi-Head Latent Attention）**
    - **是什么**：从模型结构层将 Key/Value 联合低秩投影到紧凑潜向量，并借助矩阵吸收（Weight Absorption）在解码期免显式解压计算注意力。
    - **时间与链接**：2024.05 · [arXiv:2405.04434](https://arxiv.org/abs/2405.04434)
    - **为何重要**：相较标准 MHA 减少约 93% KV-Cache 显存占用且精度不降反升，直接改写了 2025–2026 年主流大模型与推理框架（vLLM / SGLang / FlashInfer）的 KV 存储格式。
    - **一句话 Takeaway**：把 KV 压缩写进模型基因里，靠矩阵吸收实现“存得极小、算得不慢”。

11. **DeepSeek NSA（Native Sparse Attention）**（ACL 2025）
    - **是什么**：硬件对齐、原生可训练的动态分层稀疏注意力机制（粗粒度块压缩 + 细粒度关键块选择 + 滑动窗口）。
    - **时间与链接**：2025.02（ACL '25）· [arXiv:2502.11089](https://arxiv.org/abs/2502.11089)
    - **为何重要**：告别“推理期硬加启发式稀疏掩码掉精度”的旧思路，在预训练阶段就与硬件分块读取对齐，显著压缩 64K–1M 长上下文解码期有效 KV 访存量。
    - **一句话 Takeaway**：让模型从训练第一天就学会按硬件友好的块粒度“跳读”长上下文。

12. **KIVI**（ICML 2024）
    - **是什么**：免微调的非对称 2-bit KV-Cache 量化算法（Key 按通道、Value 按 Token）。
    - **时间与链接**：2024.02（ICML '24）· [arXiv:2402.02750](https://arxiv.org/abs/2402.02750)
    - **为何重要**：精准抓住 Key 存在跨 Token 固定离群通道、而 Value 离群点按 Token 分布的物理特性，实现几乎无损的 2-bit 压缩。
    - **一句话 Takeaway**：看穿 K 和 V 截然不同的数值分布，免训练把 KV 压到 2-bit。

13. **KVQuant**（NeurIPS 2024）
    - **是什么**：面向千万级上下文的亚 4-bit（2/3-bit）非均匀 KV 量化框架。
    - **时间与链接**：2024.01（NeurIPS '24）· [arXiv:2401.18079](https://arxiv.org/abs/2401.18079)
    - **为何重要**：引入 Pre-RoPE Key 量化、Dense-and-Sparse 离群值隔离与非均匀量化表，显著推进单卡可承载的上下文上限。
    - **一句话 Takeaway**：在 RoPE 旋转之前先量化 Key，并用稀疏格式单独护住离群值。

14. **CacheGen**（ACM SIGCOMM 2024）
    - **是什么**：面向跨节点长上下文共享的 KV 比特流编码与自适应网络传输模块。
    - **时间与链接**：2023.10（SIGCOMM '24）· [arXiv:2310.07240](https://arxiv.org/abs/2310.07240)
    - **为何重要**：将 KV 张量视作可利用层间/Token 间局部相关性的媒体流编码，体积缩小 3.5×–4.3×，并根据实时带宽自适应调整压缩级别（核心思路后被 LMCache 生态吸收）。
    - **一句话 Takeaway**：像视频流自适应码率一样跨网络传输 KV-Cache。

---

### Track D：Attention Sinks、动态淘汰与注意力头分化

15. **H2O（Heavy-Hitter Oracle）**（NeurIPS 2023）
    - **是什么**：基于累积注意力分数动态保留少数“重击手（Heavy Hitters）”与最近 Token 的淘汰策略。
    - **时间与链接**：2023.06（NeurIPS '23）· [arXiv:2306.14048](https://arxiv.org/abs/2306.14048)
    - **为何重要**：确立了“注意力服从幂律分布、极少数 Token 贡献绝大部分权重”的核心直觉，开启 KV 动态淘汰研究浪潮。
    - **一句话 Takeaway**：把有限显存留给真正被反复关注的少数核心 Token。

16. **StreamingLLM**（ICLR 2024）
    - **是什么**：发现 Attention Sink 现象，通过保留起始锚点 Token + 滑动窗口实现无限流式生成。
    - **时间与链接**：2023.09（ICLR '24）· [arXiv:2309.17453](https://arxiv.org/abs/2309.17453)
    - **为何重要**：解释了为何普通滑窗一踢掉开头 Token 困惑度就瞬间爆炸，极简且免训练，至今仍是所有流式/混合头方案的基础组件。
    - **一句话 Takeaway**：留住开头的几个“注意力排水口”，大模型就能稳定无限流式吐字。

17. **SnapKV**（NeurIPS 2024）
    - **是什么**：在 Prompt 尾部观测窗口内为每个注意力头独立聚类并筛选关键 KV 的一次性压缩法。
    - **时间与链接**：2024.04（NeurIPS '24）· [arXiv:2404.14469](https://arxiv.org/abs/2404.14469)
    - **为何重要**：证明不同注意力头在生成前就已锁定各自关注的上下文区域，按头精准保留大幅降低长文本精度损耗。
    - **一句话 Takeaway**：每个注意力头看重的东西不一样，Prefill 末尾拍张“快照”按头留人。

18. **Quest**（ICML 2024）
    - **是什么**：查询感知（Query-Aware）、按页（Page-Level）筛选关键 KV 块的稀疏注意力加速方案。
    - **时间与链接**：2024.06（ICML '24）· [arXiv:2406.10774](https://arxiv.org/abs/2406.10774)
    - **为何重要**：直面“淘汰不可逆、一旦扔错重要 Token 无法找回”的难题，保留全量 KV 但用页级极值包络快速跳过无关块，实现硬件友好的低开销稀疏解码。
    - **一句话 Takeaway**：不永久丢弃记忆，而是按当前问题动态翻页、只读命中的 KV 页。

19. **DuoAttention**（ICLR 2025）
    - **是什么**：将注意力头区分为 Retrieval Heads（保留全量 KV）与 Streaming Heads（仅留 Sink + 局部滑窗）。
    - **时间与链接**：2024.10（ICLR '25）· [arXiv:2410.10819](https://arxiv.org/abs/2410.10819)
    - **为何重要**：揭示模型中仅一小部分头负责跨长距离检索，其余头只需局部上下文；从而在大海捞针无损的前提下砍掉大部分解码显存与访存。
    - **一句话 Takeaway**：只给“负责回忆的头”配完整记忆，其余头全切轻量化滑窗。

---

## 五、信息源核验汇总表

| 类别 | 名称 | 验证链接 |
| :--- | :--- | :--- |
| 旗舰开源 | Mooncake | https://github.com/kvcache-ai/Mooncake · https://arxiv.org/abs/2407.00079 |
| 旗舰开源 | LMCache | https://github.com/LMCache/LMCache · https://arxiv.org/abs/2510.09665 |
| 旗舰开源 | KTransformers | https://github.com/kvcache-ai/ktransformers · https://doi.org/10.1145/3731569.3764843 |
| 开源生态 | vLLM / PagedAttention | https://github.com/vllm-project/vllm · https://arxiv.org/abs/2309.06180 |
| 开源生态 | SGLang / RadixAttention / HiCache | https://github.com/sgl-project/sglang · https://arxiv.org/abs/2312.07104 |
| 开源生态 | NVIDIA Dynamo & NIXL | https://github.com/ai-dynamo/dynamo · https://github.com/ai-dynamo/nixl |
| 开源生态 | llm-d & llm-d-kv-cache | https://github.com/llm-d/llm-d · https://github.com/llm-d/llm-d-kv-cache |
| 开源生态 | FlashInfer | https://github.com/flashinfer-ai/flashinfer · https://arxiv.org/abs/2501.01005 |
| 开源生态 | TensorRT-LLM | https://github.com/NVIDIA/TensorRT-LLM |
| 前沿论文 | RampMeter (Agentic KV Metastability) | https://arxiv.org/abs/2612.38927 |
| 前沿论文 | SARP (On-SSD KVCache Index) | https://arxiv.org/abs/2610.26849 |
| 前沿论文 | Strata (OSDI '26) | https://arxiv.org/abs/2508.18572 |
| 前沿论文 | DeepSeek NSA (ACL '25) | https://arxiv.org/abs/2502.11089 |
| 前沿论文 | ShadowKV (ICML '25 Spotlight) | https://arxiv.org/abs/2410.21465 |
| 前沿论文 | DuoAttention (ICLR '25) | https://arxiv.org/abs/2410.10819 |
| 前沿论文 | Preble (ICLR '25) | https://arxiv.org/abs/2407.00023 |
| 前沿论文 | InfiniGen (OSDI '24) | https://arxiv.org/abs/2406.19707 |
| 前沿论文 | Quest (ICML '24) | https://arxiv.org/abs/2406.10774 |
| 前沿论文 | CacheBlend (EuroSys '25 Best Paper) | https://arxiv.org/abs/2405.16444 |
| 前沿论文 | DeepSeek-V2 MLA | https://arxiv.org/abs/2405.04434 |
| 前沿论文 | SnapKV (NeurIPS '24) | https://arxiv.org/abs/2404.14469 |
| 前沿论文 | CachedAttention (ATC '24) | https://arxiv.org/abs/2403.19708 |
| 前沿论文 | KIVI (ICML '24) | https://arxiv.org/abs/2402.02750 |
| 前沿论文 | KVQuant (NeurIPS '24) | https://arxiv.org/abs/2401.18079 |
| 前沿论文 | DistServe (OSDI '24) | https://arxiv.org/abs/2401.09670 |
| 前沿论文 | CacheGen (SIGCOMM '24) | https://arxiv.org/abs/2310.07240 |
| 前沿论文 | StreamingLLM (ICLR '24) | https://arxiv.org/abs/2309.17453 |
| 前沿论文 | H2O (NeurIPS '23) | https://arxiv.org/abs/2306.14048 |
