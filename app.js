(() => {
  "use strict";

  const I18N = {
    en: {
      pageTitle: "KVCACHE.AI — KV-Cache Research Notes & Frontier Dispatch",
      metaDesc: "Independent research notes, open-source radar (Mooncake, LMCache, KTransformers, vLLM, SGLang, Dynamo, llm-d), and verified paper archive for KV-cache systems — curated by Zhang Hengyuan.",
      navDispatch: "Dispatch",
      navRepos: "Repositories",
      navStack: "Stack",
      navPapers: "Papers",
      heroTitle: "KV-Cache systems, distilled.",
      heroLead: "Notes on memory, routing, and throughput in LLM serving.",
      curatedPrefix: "Curated by",
      curatorName: "Zhang Hengyuan",
      dispatchTitle: "Frontier Dispatch",
      searchPlaceholder: "Filter dispatches...",
      searchAria: "Filter dispatches",
      clearSearchAria: "Clear search",
      loadingText: "Loading notes…",
      loadError: "Failed to load data/content.json. Please refresh or check local server.",
      emptyWire: "No matching dispatches. Try another filter or clear the search query.",
      noteLabel: "Note —",
      autoFeedTitle: "Recent arXiv signals",
      autoFeedShow: "Show",
      autoFeedHide: "Hide",
      autoFeedUpdated: (dateStr, count) => `${count} signals · synced ${dateStr}`,
      autoFeedNote: "Automatically fetched daily from arXiv (cs.DC / cs.LG / cs.CL / cs.AI). Unreviewed automated signals.",
      reposTitle: "Open-Source Radar",
      stackTitle: "Five-Layer Systems Stack",
      stackReposLabel: "Open-Source Projects",
      stackPapersLabel: "Essential Papers",
      papersTitle: "Paper Archive",
      paperCount: (n) => `${n} papers`,
      expandLabel: "Notes +",
      collapseLabel: "Hide −",
      footerDisclaimer: "Independent research index maintained by Zhang Hengyuan. Not officially affiliated with the github.com/kvcache-ai open-source organization. All linked projects and papers belong to their respective authors.",
      hintSearch: "Search",
      hintTheme: "Theme",
      hintLang: "EN / 中文",
      langToggleText: "中文",
      langToggleAria: "切换为中文",
      themeToggleAria: "Toggle color theme",
      signIn: "Sign in",
      signOut: "Sign out",
      starLabel: "Star",
      starredLabel: "Starred",
      starAria: "Star lihenga/kvcache-ai on GitHub",
      starredAria: "Unstar lihenga/kvcache-ai on GitHub",
      starThanks: "Thanks for the Star!",
      starFailed: "Couldn't update star—please try again.",
      quotaText: (u, l) => `Today: ${u} / ${l} Q&A`,
      chatQuotaLeft: (rem, l) => `${rem}/${l} left today`,
      chatPlaceholder: "Ask about KV-cache…",
      chatLoginPrompt: "Sign in with GitHub to ask",
      chatThinking: "Thinking…",
      chatClear: "Clear history",
      chatReadyHint: "Reply ready below.",
      chatYoungAccount: "GitHub account must be 7+ days old to ask.",
      chatError: "Request failed—please try again.",
      mascotLatest: "Latest update",
      mascotRandom: "Random paper",
      mascotSearch: (kw) => `Find ${kw}`,
      mascotTop: "Back to top",
      mascotHideAria: "Hide assistant",
      mascotShowAria: "Show Whale-chan assistant",
      mascotGreet: (d, n) => `Synced ${d}. ${n} verified papers ready—need a quick jump?`,
      mascotGreetMorning: (d) => `Morning! Fresh KV notes synced (${d}).`,
      mascotGreetAfternoon: (n) => `Afternoon—${n} verified papers ready for a break read.`,
      mascotGreetEvening: "Evening—calm hour for one good OSDI paper.",
      mascotGreetNight: "Late-night systems reading? Rest soon.",
      mascotDark: "Dark mode feels cozy… poke me if you want a paper.",
      mascotWake: "Morning again—back on watch.",
      mascotReading: "Checking notes… click any paper row to expand its breakdown.",
      mascotDozed: "Got quiet, so I drifted off… tap to wake me.",
      mascotFooter: "Made it to the bottom! RSS stays updated daily.",
      mascotOverpat: [
        "Eep—stop poking my fin, I'm not a fat whale!",
        "Hey! Keep patting and I'll evict your KV blocks!"
      ],
      mascotDropped: [
        "Whoa—gentle landing, please!",
        "Okay, I'll stay right here.",
        "Eep, a little dizzy… put me down gently next time!"
      ],
      mascotHopLines: [
        "No token burn—100% local static guide.",
        "Daily briefings sync at 02:00 UTC.",
        "Tip: Pre-RoPE K quantization preserves per-channel consistency.",
        "Tip: Fragmented paged I/O—not raw PCIe—often bottlenecks offload.",
        "Tip: Uncontrolled agentic bursts can trigger KV re-prefill collapse.",
        "Press / to search, T for theme, L for EN/中文."
      ],
      wireTabs: [
        { id: "all", label: "All" },
        { id: "opensource", label: "Open Source" },
        { id: "industry", label: "Industry" },
        { id: "paper", label: "Papers" }
      ],
      paperTabs: [
        { id: "all", label: "All" },
        { id: "offload", label: "Offload & Stability" },
        { id: "compression", label: "Compression" },
        { id: "serving", label: "Prefix & Serving" },
        { id: "eviction", label: "Eviction & Sparsity" }
      ],
      catLabel: { opensource: "Open Source", industry: "Industry", paper: "Paper" },
      latestLabel: "Latest"
    },
    zh: {
      pageTitle: "KVCACHE.AI — KV-Cache 系统前沿札记与开源雷达",
      metaDesc: "由张恒远独立策展的 KV-Cache 系统研究札记：追踪 Mooncake、LMCache、KTransformers、vLLM、SGLang、Dynamo、llm-d 与已核验顶会论文档案。",
      navDispatch: "前沿动态",
      navRepos: "开源雷达",
      navStack: "系统栈",
      navPapers: "论文档案",
      heroTitle: "KV-Cache 系统前沿札记",
      heroLead: "关于大模型推理显存、路由与吞吐的持续笔记。",
      curatedPrefix: "策展人",
      curatorName: "张恒远",
      dispatchTitle: "前沿动态",
      searchPlaceholder: "搜索动态…",
      searchAria: "搜索前沿动态",
      clearSearchAria: "清空搜索",
      loadingText: "正在加载数据…",
      loadError: "无法加载 data/content.json，请刷新页面或使用本地 HTTP 服务预览。",
      emptyWire: "没有匹配的动态条目，可以切换分类或清空搜索词。",
      noteLabel: "短评 —",
      autoFeedTitle: "arXiv 最新自动信号",
      autoFeedShow: "展开",
      autoFeedHide: "收起",
      autoFeedUpdated: (dateStr, count) => `${count} 条 · 同步于 ${dateStr}`,
      autoFeedNote: "每日由 GitHub Actions 自动从 arXiv（cs.DC / cs.LG / cs.CL / cs.AI）抓取，未人工筛选。",
      reposTitle: "开源仓库雷达",
      stackTitle: "五层系统栈",
      stackReposLabel: "代表开源项目",
      stackPapersLabel: "必读论文",
      papersTitle: "论文档案",
      paperCount: (n) => `${n} 篇`,
      expandLabel: "展开 +",
      collapseLabel: "收起 −",
      footerDisclaimer: "由张恒远独立维护的研究索引站，与 GitHub 开源组织 github.com/kvcache-ai 无官方隶属关系。所有引述项目与论文版权归原作者所有。",
      hintSearch: "搜索",
      hintTheme: "主题",
      hintLang: "EN / 中文",
      langToggleText: "EN",
      langToggleAria: "Switch language to English",
      themeToggleAria: "切换明暗主题",
      signIn: "登录",
      signOut: "退出登录",
      starLabel: "Star",
      starredLabel: "已 Star",
      starAria: "在 GitHub 上给 lihenga/kvcache-ai 点 Star",
      starredAria: "取消 lihenga/kvcache-ai 的 Star",
      starThanks: "谢谢你的 Star！",
      starFailed: "操作 Star 失败，请稍后重试。",
      quotaText: (u, l) => `今日问答：${u} / ${l}`,
      chatQuotaLeft: (rem, l) => `今日剩余 ${rem}/${l}`,
      chatPlaceholder: "问小鲸鱼 KV-Cache 问题…",
      chatLoginPrompt: "GitHub 登录后可提问",
      chatThinking: "思考中…",
      chatClear: "清空记录",
      chatReadyHint: "回答好啦～",
      chatYoungAccount: "GitHub 账号需注册满 7 天才能使用问答。",
      chatError: "请求失败，请稍后再试。",
      mascotLatest: "今日更新",
      mascotRandom: "随机翻论文",
      mascotSearch: (kw) => `查 ${kw}`,
      mascotTop: "回顶部",
      mascotHideAria: "收起小鲸鱼",
      mascotShowAria: "展开小鲸鱼助手",
      mascotGreet: (d, n) => `今日已同步（${d}），已收录 ${n} 篇论文，要去哪逛逛？`,
      mascotGreetMorning: (d) => `早安～今日份 KV 情报已同步（${d}）。`,
      mascotGreetAfternoon: (n) => `下午好，已整理 ${n} 篇论文，喝口水慢读吧。`,
      mascotGreetEvening: "晚上好，适合安静翻一篇 OSDI / FAST。",
      mascotGreetNight: "这么晚还在看推理系统？记得早点休息。",
      mascotDark: "深色模式好舒服，要我帮你翻篇论文吗？",
      mascotWake: "早呀，我继续帮你盯着新论文～",
      mascotReading: "认真翻笔记中…点任意论文行可展开拆解。",
      mascotDozed: "好安静，我先打个盹…点我就能叫醒。",
      mascotFooter: "翻到底啦～RSS 每天都会自动更新。",
      mascotOverpat: [
        "呜——别戳鱼鳍啦，我才不是大肥鱼！",
        "再连续摸下去，就要把你的 KV 块全部驱逐咯！"
      ],
      mascotDropped: [
        "呜哇，轻点放呀！",
        "好哒，我就乖乖蹲这儿～",
        "有点晕乎乎的，下次温柔点拎嘛！"
      ],
      mascotHopLines: [
        "不用担心额度，我是零成本纯本地版～",
        "每日北京时间 10:00 自动抓新论文与 Release。",
        "小记：RoPE 前量化 Key 才能保住通道一致性。",
        "小记：分页卸载跑不满带宽，往往卡在小块 I/O 碎片化。",
        "小记：多轮 Agent 突发流量容易引发 KV 重算雪崩。",
        "快捷键：/ 搜索 · T 主题 · L 切中英文。"
      ],
      wireTabs: [
        { id: "all", label: "全部" },
        { id: "opensource", label: "开源" },
        { id: "industry", label: "业界" },
        { id: "paper", label: "论文" }
      ],
      paperTabs: [
        { id: "all", label: "全部" },
        { id: "offload", label: "卸载与稳定性" },
        { id: "compression", label: "压缩与架构" },
        { id: "serving", label: "前缀与调度" },
        { id: "eviction", label: "淘汰与稀疏" }
      ],
      catLabel: { opensource: "开源", industry: "业界", paper: "论文" },
      latestLabel: "最新"
    }
  };

  function readStorage(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeStorage(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }
  function esc(val) {
    return String(val ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }
  function safeUrl(url) {
    const s = String(url ?? "").trim();
    if (s.startsWith("#") || s.startsWith("/")) return esc(s);
    try {
      const parsed = new URL(s);
      return (parsed.protocol === "https:" || parsed.protocol === "http:") ? esc(parsed.href) : "#";
    } catch (e) {
      return "#";
    }
  }
  function formatStars(n) {
    if (typeof n !== "number" || !Number.isFinite(n)) return "";
    if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k ★`;
    return `${n} ★`;
  }
  function shortDate(iso) {
    if (!iso) return "";
    return String(iso).slice(0, 10);
  }

  const $ = (id) => document.getElementById(id);
  const urlParams = new URLSearchParams(window.location.search);
  const paramLang = urlParams.get("lang");
  const storedLang = readStorage("kvai_lang");
  const paramCat = urlParams.get("cat");
  const paramTrack = urlParams.get("track");
  const paramQuery = urlParams.get("q");
  const paramLayer = Number(urlParams.get("layer"));
  const storedTheme = readStorage("kvai_theme");

  const state = {
    lang: (paramLang === "zh" || paramLang === "en") ? paramLang : ((storedLang === "zh" || storedLang === "en") ? storedLang : "en"),
    theme: (storedTheme === "dark" || storedTheme === "light")
      ? storedTheme
      : ((window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light"),
    wireCat: ["all", "opensource", "industry", "paper"].includes(paramCat) ? paramCat : "all",
    wireQuery: paramQuery ? paramQuery.slice(0, 100) : "",
    paperTrack: ["all", "offload", "compression", "serving", "eviction"].includes(paramTrack) ? paramTrack : "all",
    activeLayer: (Number.isInteger(paramLayer) && paramLayer >= 1 && paramLayer <= 5) ? paramLayer - 1 : 0,
    openPapers: new Set(),
    autoFeedOpen: false,
    content: null,
    autoFeed: null,
    auth: { loaded: false, oauthEnabled: false, chatEnabled: false, authenticated: false, user: null, quota: null },
    star: { loaded: false, count: null, starred: false, canStar: false, needsReauth: false, busy: false },
    chatBusy: false
  };

  function syncUrl() {
    try {
      const url = new URL(window.location.href);
      if (state.lang !== "en") url.searchParams.set("lang", state.lang); else url.searchParams.delete("lang");
      if (state.wireCat !== "all") url.searchParams.set("cat", state.wireCat); else url.searchParams.delete("cat");
      if (state.wireQuery.trim()) url.searchParams.set("q", state.wireQuery.trim()); else url.searchParams.delete("q");
      if (state.paperTrack !== "all") url.searchParams.set("track", state.paperTrack); else url.searchParams.delete("track");
      if (state.activeLayer !== 0) url.searchParams.set("layer", String(state.activeLayer + 1)); else url.searchParams.delete("layer");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  function applyTheme() {
    const dict = I18N[state.lang];
    document.documentElement.setAttribute("data-theme", state.theme);
    writeStorage("kvai_theme", state.theme);
    const meta = $("themeColorMeta");
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#0F1012" : "#FAF9F6");
    const toggle = $("themeToggle");
    toggle.setAttribute("aria-pressed", String(state.theme === "dark"));
    toggle.setAttribute("aria-label", dict.themeToggleAria);
    const icon = $("themeIcon");
    if (state.theme === "dark") {
      icon.innerHTML = '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
    } else {
      icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
  }

  function applyStaticI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    $("langToggle").textContent = dict.langToggleText;
    $("langToggle").setAttribute("aria-label", dict.langToggleAria);
    $("themeToggle").setAttribute("aria-label", dict.themeToggleAria);
    syncStarUI();
    $("wireSearch").placeholder = dict.searchPlaceholder;
    $("wireSearch").setAttribute("aria-label", dict.searchAria);
    $("wireSearch").value = state.wireQuery;
    $("wireSearchBox").classList.toggle("has-value", state.wireQuery.length > 0);
    $("wireSearchClear").setAttribute("aria-label", dict.clearSearchAria);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") el.textContent = dict[key];
    });

    if (state.autoFeed?.updatedAt) {
      const prefix = state.lang === "zh" ? "更新于 " : "Updated ";
      $("editionLine").textContent = `kvcache-ai.com · ${prefix}${shortDate(state.autoFeed.updatedAt)}`;
    } else if (state.content?.meta?.edition) {
      $("editionLine").textContent = `kvcache-ai.com · ${state.content.meta.edition[state.lang]}`;
    }
  }

  function renderWireTabs() {
    const dict = I18N[state.lang];
    $("wireTabs").innerHTML = dict.wireTabs.map((t) => `
      <button type="button" role="tab" aria-selected="${state.wireCat === t.id}" aria-controls="wireList" class="tab-btn ${state.wireCat === t.id ? "active" : ""}" data-wire-cat="${esc(t.id)}">${esc(t.label)}</button>
    `).join("");
  }

  function renderWire() {
    if (!state.content) return;
    const dict = I18N[state.lang];
    const q = state.wireQuery.trim().toLowerCase();
    const list = state.content.wire.filter((item) => {
      if (state.wireCat !== "all" && item.category !== state.wireCat) return false;
      if (!q) return true;
      const hay = [
        item.title.zh, item.title.en,
        item.summary.zh, item.summary.en,
        item.curatorNote.zh, item.curatorNote.en,
        item.badge, ...(item.tags || [])
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (!list.length) {
      $("wireList").innerHTML = `<div class="empty-state">${esc(dict.emptyWire)}</div>`;
      return;
    }

    $("wireList").innerHTML = list.map((w) => `
      <article class="wire-item" id="wire-${esc(w.id)}">
        <div class="wire-meta">
          <span class="wire-date mono">${esc(w.date)}</span>
          <span class="wire-cat">${esc(dict.catLabel[w.category] || w.category)}${w.source === "auto" ? (state.lang === "zh" ? " · 每日简报" : " · Daily") : ""}</span>
        </div>
        <div>
          <h3 class="wire-title">
            <a href="${safeUrl(w.url)}" target="_blank" rel="noopener noreferrer">${esc(w.title[state.lang])}</a>
          </h3>
          <p class="wire-summary">${esc(w.summary[state.lang])}</p>
          <p class="wire-note"><strong>${esc(dict.noteLabel)}</strong>${esc(w.curatorNote[state.lang])}</p>
        </div>
        <a class="wire-link mono" href="${safeUrl(w.url)}" target="_blank" rel="noopener noreferrer">${esc(w.sourceLabel)}</a>
      </article>
    `).join("");
  }

  function renderAutoFeed() {
    const dict = I18N[state.lang];
    const wrap = $("autoFeedWrap");
    const items = state.autoFeed?.arxiv || [];
    if (!items.length) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    $("autoFeedMeta").textContent = dict.autoFeedUpdated(shortDate(state.autoFeed.updatedAt), items.length);
    $("autoFeedAction").textContent = state.autoFeedOpen ? dict.autoFeedHide : dict.autoFeedShow;
    $("autoFeedToggle").setAttribute("aria-expanded", String(state.autoFeedOpen));
    $("autoFeedPanel").hidden = !state.autoFeedOpen;
    $("autoFeedPanel").innerHTML = `
      <p class="auto-feed-note">${esc(dict.autoFeedNote)}</p>
      ${items.map((p) => `
        <div class="auto-item">
          <span class="auto-item-date mono">${esc(shortDate(p.publishedAt))}</span>
          <div>
            <a class="auto-item-title" href="${safeUrl(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a>
            <span class="auto-item-meta">${esc((p.authors || []).join(", "))}${p.categories?.length ? " · " + esc(p.categories.join(", ")) : ""}</span>
          </div>
          <a class="auto-item-ref mono" href="${safeUrl(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.id)} ↗</a>
        </div>
      `).join("")}
    `;
  }

  function renderTelemetry(slug) {
    const dict = I18N[state.lang];
    const info = state.autoFeed?.repos?.[slug];
    if (!info) return "";
    const parts = [];
    if (info.latestRelease?.tag) {
      parts.push(`<a href="${safeUrl(info.latestRelease.url)}" target="_blank" rel="noopener noreferrer">${esc(dict.latestLabel)} ${esc(info.latestRelease.tag)}</a>`);
    }
    const stars = formatStars(info.stars);
    if (stars) parts.push(`<span>${esc(stars)}</span>`);
    return parts.join('<span aria-hidden="true">·</span>');
  }

  function renderRepos() {
    if (!state.content) return;
    const flagships = state.content.repos.filter((r) => r.tier === "flagship");
    const eco = state.content.repos.filter((r) => r.tier === "ecosystem");

    $("flagshipGrid").innerHTML = flagships.map((r) => {
      const tel = renderTelemetry(r.slug);
      return `
        <article class="repo-card">
          <div>
            <div class="repo-card-top">
              <h3 class="repo-name">${esc(r.name)}</h3>
              <span class="repo-milestone mono">${esc(r.milestone)}</span>
            </div>
            <span class="repo-slug mono">${esc(r.slug)}</span>
          </div>
          <p class="repo-tagline">${esc(r.tagline[state.lang])}</p>
          ${tel ? `<div class="repo-telemetry mono">${tel}</div>` : ""}
          <div class="repo-foot mono">
            <a href="${safeUrl(r.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="${safeUrl(r.paperUrl)}" target="_blank" rel="noopener noreferrer">${esc(r.paperLabel)} ↗</a>
          </div>
        </article>
      `;
    }).join("");

    $("ecoList").innerHTML = eco.map((r) => {
      const tel = renderTelemetry(r.slug);
      return `
        <div class="eco-row">
          <div>
            <div class="eco-row-name">${esc(r.name)}</div>
            <span class="eco-row-role mono">${esc(r.layer)}</span>
          </div>
          <p class="eco-row-desc">${esc(r.tagline[state.lang])}</p>
          <div class="eco-row-meta mono">
            <a href="${safeUrl(r.githubUrl)}" target="_blank" rel="noopener noreferrer">${esc(r.slug.split("/")[1])} ↗</a>
            ${tel ? `<span class="eco-row-tel">${tel}</span>` : `<a href="${safeUrl(r.paperUrl)}" target="_blank" rel="noopener noreferrer">${esc(r.paperLabel)} ↗</a>`}
          </div>
        </div>
      `;
    }).join("");
  }

  function renderStack() {
    if (!state.content) return;
    const dict = I18N[state.lang];
    const repoMap = new Map(state.content.repos.map((r) => [r.id, r]));
    const paperMap = new Map(state.content.papers.map((p) => [p.ref, p]));
    const layers = state.content.stack;
    if (state.activeLayer >= layers.length) state.activeLayer = 0;

    $("stackTabs").innerHTML = layers.map((l, idx) => `
      <button type="button" role="tab" aria-selected="${state.activeLayer === idx}" aria-controls="stackPanel" id="stack-tab-${idx}" class="stack-btn ${state.activeLayer === idx ? "active" : ""}" data-layer="${idx}">
        <span class="stack-code mono">${esc(l.code)}</span>
        <span>${esc(l.name[state.lang])}</span>
      </button>
    `).join("");

    $("stackPanel").setAttribute("aria-labelledby", `stack-tab-${state.activeLayer}`);
    $("stackPanel").innerHTML = layers.map((l, idx) => {
      const active = state.activeLayer === idx;
      const linkedRepos = (l.repoIds || []).map((id) => repoMap.get(id)).filter(Boolean);
      const linkedPapers = (l.paperRefs || []).map((ref) => paperMap.get(ref)).filter(Boolean);
      const tabAttr = active ? "" : ' tabindex="-1"';
      return `
        <div class="stack-pane ${active ? "active" : ""}"${active ? "" : ' aria-hidden="true"'}>
          <div class="stack-panel-eyebrow"><span class="mono">${esc(l.code)}</span> · ${esc(l.sub[state.lang])}</div>
          <h3>${esc(l.name[state.lang])}</h3>
          <p>${esc(l.desc[state.lang])}</p>
          <div class="stack-cols">
            <div class="stack-col">
              <h4>${esc(dict.stackReposLabel)}</h4>
              <div class="stack-links">
                ${linkedRepos.map((r) => `
                  <a class="stack-link" href="${safeUrl(r.githubUrl)}" target="_blank" rel="noopener noreferrer"${tabAttr}>
                    <span>${esc(r.name)}</span>
                    <span class="mono">${esc(r.slug.split("/")[0])} ↗</span>
                  </a>
                `).join("")}
              </div>
            </div>
            <div class="stack-col">
              <h4>${esc(dict.stackPapersLabel)}</h4>
              <div class="stack-links">
                ${linkedPapers.map((p) => `
                  <a class="stack-link" href="${safeUrl(p.url)}" target="_blank" rel="noopener noreferrer"${tabAttr}>
                    <span>${esc(p.name)}</span>
                    <span class="mono">${esc(p.venue)} ↗</span>
                  </a>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderPaperTabs() {
    const dict = I18N[state.lang];
    $("paperTabs").innerHTML = dict.paperTabs.map((t) => `
      <button type="button" role="tab" aria-selected="${state.paperTrack === t.id}" aria-controls="paperList" class="tab-btn ${state.paperTrack === t.id ? "active" : ""}" data-paper-track="${esc(t.id)}">${esc(t.label)}</button>
    `).join("");
  }

  function renderPapers() {
    if (!state.content) return;
    const dict = I18N[state.lang];
    const list = state.content.papers.filter((p) => state.paperTrack === "all" || p.track === state.paperTrack);
    $("paperCount").textContent = dict.paperCount(list.length);

    $("paperList").innerHTML = list.map((p) => {
      const isOpen = state.openPapers.has(p.ref);
      const drawerId = "paper-drawer-" + p.ref.replace(/[^a-zA-Z0-9_-]/g, "-");
      return `
        <article class="paper-row ${isOpen ? "open" : ""}">
          <button type="button" class="paper-head" aria-expanded="${isOpen}" aria-controls="${drawerId}" data-toggle-paper="${esc(p.ref)}">
            <span class="paper-venue mono">
              ${esc(p.venue)}
              <span class="paper-year">${esc(p.year)}</span>
            </span>
            <span class="paper-name">${esc(p.name)}</span>
            <span class="paper-takeaway">${esc(p.takeaway[state.lang])}</span>
            <span class="paper-toggle mono">${esc(isOpen ? dict.collapseLabel : dict.expandLabel)}</span>
          </button>
          <div class="paper-drawer" id="${drawerId}">
            <p>${esc(p.detail[state.lang])}</p>
            <a class="paper-ext mono" href="${safeUrl(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.ref)} ↗</a>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderAll() {
    applyStaticI18n();
    renderWireTabs();
    renderWire();
    renderAutoFeed();
    renderRepos();
    renderStack();
    renderPaperTabs();
    renderPapers();
    syncMascotUI();
  }

  /* ============ MASCOT COMPANION (V1 LOCAL, ZERO API COST) ============ */
  const MASCOT_POSES = {
    idle: "./assets/mascot-idle.png",
    happy: "./assets/mascot-happy.png",
    reading: "./assets/mascot-reading.png",
    sleepy: "./assets/mascot-sleepy.png",
    lifted: "./assets/mascot-lifted.png?v=waist"
  };
  const SEARCH_PICKS = ["Mooncake", "LMCache", "KTransformers", "Strata", "Dynamo"];
  let savedPos = null;
  try {
    const raw = readStorage("kvai_mascot_pos");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed?.left === "number" && typeof parsed?.top === "number") savedPos = parsed;
    }
  } catch (e) {}
  let savedChat = [];
  try {
    const rawChat = readStorage("kvai_chat_history");
    if (rawChat) {
      const arr = JSON.parse(rawChat);
      if (Array.isArray(arr)) savedChat = arr.slice(-20);
    }
  } catch (e) {}

  const mascotState = {
    open: false,
    hidden: readStorage("kvai_mascot_hidden") === "1",
    pose: "idle",
    searchIdx: 0,
    hopIdx: 0,
    patTimes: [],
    overpatIdx: 0,
    dropIdx: 0,
    inPapers: false,
    seenFooter: false,
    dozing: false,
    dragging: false,
    suppressClick: false,
    pos: savedPos,
    chatHistory: savedChat,
    unreadReply: false,
    idleTimer: null,
    revertTimer: null,
    sayText: ""
  };

  function persistChat() {
    try {
      writeStorage("kvai_chat_history", JSON.stringify(mascotState.chatHistory.slice(-20)));
    } catch (e) {}
  }

  function renderChatThread() {
    const thread = $("mascotThread");
    const clearBtn = $("mascotChatClear");
    if (!thread) return;
    const hasHistory = mascotState.chatHistory.length > 0 || state.chatBusy;
    thread.hidden = !hasHistory;
    if (clearBtn) {
      clearBtn.hidden = !mascotState.chatHistory.length || state.chatBusy;
      clearBtn.textContent = I18N[state.lang].chatClear;
    }
    if (!hasHistory) {
      thread.innerHTML = "";
      return;
    }
    const items = mascotState.chatHistory.map((m) => {
      const cls = m.role === "user"
        ? "chat-msg chat-msg-user"
        : (m.error ? "chat-msg chat-msg-error" : "chat-msg chat-msg-assistant");
      return `<div class="${cls}">${esc(m.content)}</div>`;
    });
    if (state.chatBusy) {
      items.push(`<div class="chat-msg chat-msg-pending">${esc(I18N[state.lang].chatThinking)}</div>`);
    }
    thread.innerHTML = items.join("");
    thread.scrollTop = thread.scrollHeight;
  }

  function syncMascotBadge() {
    const badges = [$("mascotBadge"), $("mascotRestoreBadge")].filter(Boolean);
    const pending = state.chatBusy;
    const unread = !pending && mascotState.unreadReply && !mascotState.open;
    for (const badge of badges) {
      if (pending) {
        badge.hidden = false;
        badge.classList.add("is-pending");
      } else if (unread) {
        badge.hidden = false;
        badge.classList.remove("is-pending");
      } else {
        badge.hidden = true;
        badge.classList.remove("is-pending");
      }
    }
  }

  function timeGreeting() {
    const dict = I18N[state.lang];
    const d = shortDate(state.autoFeed?.updatedAt) || "2026-12";
    const n = state.content?.papers?.length || 0;
    if (state.theme === "dark") return dict.mascotDark;
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return dict.mascotGreetMorning(d);
    if (h >= 12 && h < 18) return dict.mascotGreetAfternoon(n);
    if (h >= 18 && h < 23) return dict.mascotGreetEvening;
    return dict.mascotGreetNight;
  }

  function defaultMascotPose() {
    if (state.chatBusy) return "reading";
    if (mascotState.dozing) return "sleepy";
    if (document.activeElement === $("wireSearch") || state.autoFeedOpen || state.openPapers.size > 0 || mascotState.inPapers) return "reading";
    return state.theme === "dark" ? "sleepy" : "idle";
  }

  function spawnMascotFx(symbol) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = $("mascot").querySelector(".mascot-stage");
    const el = document.createElement("span");
    el.className = "mascot-fx mono";
    el.textContent = symbol;
    el.style.setProperty("--fx-x", `${Math.round((Math.random() - 0.5) * 38)}px`);
    stage.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }

  function animateMascot(cls) {
    const btn = $("mascotBtn");
    btn.classList.remove("hop", "land", "shake", "stretch");
    void btn.offsetWidth;
    btn.classList.add(cls);
  }

  function applyMascotPos(left, top) {
    const root = $("mascot");
    const btn = $("mascotBtn");
    const bw = btn.offsetWidth || 136;
    const bh = btn.offsetHeight || 136;
    const pad = 10;
    const maxL = Math.max(pad, window.innerWidth - bw - pad);
    const maxT = Math.max(pad, window.innerHeight - bh - pad);
    const cl = Math.min(maxL, Math.max(pad, Math.round(left)));
    const ct = Math.min(maxT, Math.max(pad, Math.round(top)));
    mascotState.pos = { left: cl, top: ct };
    root.style.right = "auto";
    root.style.bottom = "auto";
    root.style.left = `${cl}px`;
    root.style.top = `${ct}px`;
    updateBubbleAnchor();
  }

  function updateBubbleAnchor() {
    const root = $("mascot");
    const r = $("mascotBtn").getBoundingClientRect();
    const cx = r.left + r.width / 2;
    root.classList.toggle("is-left", cx < window.innerWidth / 2);
    root.classList.toggle("is-below", r.top < 220);
  }

  function resetIdleTimer() {
    clearTimeout(mascotState.idleTimer);
    if (mascotState.dozing) {
      mascotState.dozing = false;
      setMascotPose(defaultMascotPose(), 0);
    }
    if (mascotState.hidden || state.theme === "dark") return;
    mascotState.idleTimer = setTimeout(() => {
      if (!mascotState.open && !mascotState.hidden) {
        mascotState.dozing = true;
        mascotState.sayText = I18N[state.lang].mascotDozed;
        setMascotPose("sleepy", 0);
      }
    }, 45000);
  }

  function setMascotPose(pose, tempMs) {
    clearTimeout(mascotState.revertTimer);
    mascotState.pose = pose;
    const img = $("mascotImg");
    const targetSrc = MASCOT_POSES[pose] || MASCOT_POSES.idle;
    if (img && img.getAttribute("src") !== targetSrc) img.setAttribute("src", targetSrc);
    $("mascot").classList.toggle("is-sleepy", pose === "sleepy");
    if (tempMs) {
      mascotState.revertTimer = setTimeout(() => {
        setMascotPose(defaultMascotPose(), 0);
      }, tempMs);
    }
  }

  function triggerMascotHop() {
    animateMascot("hop");
  }

  function syncMascotUI() {
    const dict = I18N[state.lang];
    const root = $("mascot");
    root.classList.toggle("is-hidden", mascotState.hidden);
    $("mascotRestore").hidden = !mascotState.hidden;
    $("mascotBubble").hidden = !mascotState.open || mascotState.hidden;
    $("mascotBtn").setAttribute("aria-expanded", String(mascotState.open));
    $("mascotHide").setAttribute("aria-label", dict.mascotHideAria);
    $("mascotRestore").setAttribute("aria-label", dict.mascotShowAria);
    $("mascotActLatest").textContent = dict.mascotLatest;
    $("mascotActRandom").textContent = dict.mascotRandom;
    $("mascotActSearch").textContent = dict.mascotSearch(SEARCH_PICKS[mascotState.searchIdx % SEARCH_PICKS.length]);
    $("mascotActTop").textContent = dict.mascotTop;

    if (!mascotState.sayText) {
      mascotState.sayText = timeGreeting();
    }
    $("mascotSay").textContent = mascotState.sayText;
    // Note: when hidden, keep mascot-restore pinned bottom-right (CSS fixed), do NOT move root.style
    if (mascotState.hidden) {
      root.style.left = "";
      root.style.top = "";
      root.style.right = "";
      root.style.bottom = "";
    } else if (mascotState.pos) {
      applyMascotPos(mascotState.pos.left, mascotState.pos.top);
    } else {
      updateBubbleAnchor();
    }
    setMascotPose(defaultMascotPose(), 0);
    renderChatThread();
    syncMascotBadge();
    syncAuthAndChatUI();
  }

  function syncAuthAndChatUI() {
    const dict = I18N[state.lang];
    const auth = state.auth;
    const loginBtn = $("loginBtn");
    const userBtn = $("userBtn");
    const userMenu = $("userMenu");

    if (!auth.oauthEnabled) {
      loginBtn.hidden = true;
      userBtn.hidden = true;
      userMenu.hidden = true;
    } else if (auth.authenticated && auth.user) {
      loginBtn.hidden = true;
      userBtn.hidden = false;
      $("userLogin").textContent = `@${auth.user.login}`;
      const avatar = $("userAvatar");
      if (auth.user.avatarUrl) {
        avatar.src = auth.user.avatarUrl;
        avatar.hidden = false;
      } else {
        avatar.hidden = true;
      }
      if (auth.quota) {
        $("userQuota").textContent = dict.quotaText(auth.quota.used, auth.quota.limit);
      } else {
        $("userQuota").textContent = `@${auth.user.login}`;
      }
    } else {
      loginBtn.hidden = false;
      loginBtn.textContent = dict.signIn;
      userBtn.hidden = true;
      userMenu.hidden = true;
    }

    const chatWrap = $("mascotChat");
    const loginLink = $("mascotLoginLink");
    const chatForm = $("mascotChatForm");
    const chatQuota = $("mascotChatQuota");
    if (!auth.oauthEnabled) {
      chatWrap.hidden = true;
      return;
    }
    chatWrap.hidden = false;
    if (!auth.authenticated) {
      loginLink.hidden = false;
      loginLink.textContent = dict.chatLoginPrompt;
      chatForm.hidden = true;
      chatQuota.hidden = true;
    } else if (!auth.user?.chatAllowed) {
      loginLink.hidden = true;
      chatForm.hidden = true;
      chatQuota.hidden = false;
      chatQuota.textContent = dict.chatYoungAccount;
    } else if (auth.chatEnabled) {
      loginLink.hidden = true;
      chatForm.hidden = false;
      $("mascotChatInput").placeholder = dict.chatPlaceholder;
      $("mascotChatInput").disabled = state.chatBusy;
      $("mascotChatSend").disabled = state.chatBusy;
      if (auth.quota) {
        const rem = Math.max(0, auth.quota.limit - auth.quota.used);
        chatQuota.hidden = false;
        chatQuota.textContent = dict.chatQuotaLeft(rem, auth.quota.limit);
      } else {
        chatQuota.hidden = true;
      }
    } else {
      loginLink.hidden = true;
      chatForm.hidden = true;
      chatQuota.hidden = true;
    }
  }

  function syncStarUI() {
    const dict = I18N[state.lang];
    const btn = $("repoStarBtn");
    const label = $("repoStarLabel");
    const countEl = $("repoStarCount");
    if (!btn) return;
    btn.classList.toggle("is-starred", Boolean(state.star.starred));
    btn.classList.toggle("is-busy", Boolean(state.star.busy));
    btn.setAttribute("aria-pressed", String(Boolean(state.star.starred)));
    btn.setAttribute("aria-label", state.star.starred ? dict.starredAria : dict.starAria);
    if (label) label.textContent = state.star.starred ? dict.starredLabel : dict.starLabel;
    const rawCount = typeof state.star.count === "number"
      ? state.star.count
      : (typeof state.autoFeed?.siteRepoStars === "number" ? state.autoFeed.siteRepoStars : null);
    if (countEl) {
      if (typeof rawCount === "number" && rawCount >= 0) {
        countEl.textContent = rawCount >= 1000
          ? (rawCount / 1000).toFixed(1).replace(/\.0$/, "") + "k"
          : String(rawCount);
        countEl.hidden = false;
      } else {
        countEl.hidden = true;
      }
    }
  }

  async function loadStarState() {
    try {
      const res = await fetch("/api/star", { credentials: "same-origin", cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      state.star = {
        ...state.star,
        loaded: true,
        count: typeof data.count === "number" ? data.count : state.star.count,
        starred: Boolean(data.starred),
        canStar: Boolean(data.canStar),
        needsReauth: Boolean(data.needsReauth)
      };
      syncStarUI();
    } catch (e) {}
  }

  function popStarBtn() {
    const btn = $("repoStarBtn");
    if (!btn) return;
    btn.classList.remove("is-pop");
    void btn.offsetWidth;
    btn.classList.add("is-pop");
  }

  async function loadAuthState() {
    try {
      const res = await fetch("/api/me", { credentials: "same-origin", cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      state.auth = { loaded: true, ...data };
      syncAuthAndChatUI();
    } catch (e) {}
  }

  function mascotSay(text, pose, revertMs) {
    updateBubbleAnchor();
    mascotState.sayText = text;
    mascotState.open = true;
    mascotState.unreadReply = false;
    $("mascotSay").textContent = text;
    $("mascotBubble").hidden = false;
    $("mascotBtn").setAttribute("aria-expanded", "true");
    renderChatThread();
    syncMascotBadge();
    if (pose) setMascotPose(pose, revertMs || 0);
  }

  // Dragging with exact waist-lift anchor (cursor pins right at her apron waistband: 44.8%, 61.4%)
  const WAIST_X = 0.448;
  const WAIST_Y = 0.614;
  let dragStart = null;
  let lastX = 0;
  let sway = 0;
  let swayRaf = 0;

  function settleSway() {
    if (!mascotState.dragging) {
      sway = 0;
      $("mascotBtn").style.setProperty("--sway", "0deg");
      swayRaf = 0;
      return;
    }
    sway *= 0.84;
    $("mascotBtn").style.setProperty("--sway", `${sway.toFixed(1)}deg`);
    swayRaf = requestAnimationFrame(settleSway);
  }

  $("mascotBtn").addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const btn = $("mascotBtn");
    dragStart = {
      pointerId: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      ox: (btn.offsetWidth || 136) * WAIST_X,
      oy: (btn.offsetHeight || 136) * WAIST_Y,
      moved: false
    };
    lastX = e.clientX;
    btn.setPointerCapture(e.pointerId);
  });

  $("mascotBtn").addEventListener("pointermove", (e) => {
    if (!dragStart || e.pointerId !== dragStart.pointerId) return;
    const dist = Math.hypot(e.clientX - dragStart.sx, e.clientY - dragStart.sy);
    if (!dragStart.moved && dist >= 6) {
      dragStart.moved = true;
      mascotState.dragging = true;
      mascotState.dozing = false;
      mascotState.open = false;
      $("mascotBubble").hidden = true;
      $("mascotBtn").setAttribute("aria-expanded", "false");
      $("mascot").classList.add("is-dragging");
      setMascotPose("lifted", 0);
      spawnMascotFx("!");
      if (!swayRaf) swayRaf = requestAnimationFrame(settleSway);
    }
    if (!dragStart.moved) return;
    const vx = e.clientX - lastX;
    lastX = e.clientX;
    sway = Math.max(-22, Math.min(22, sway - vx * 0.9));
    $("mascotBtn").style.setProperty("--sway", `${sway.toFixed(1)}deg`);
    applyMascotPos(e.clientX - dragStart.ox, e.clientY - dragStart.oy);
  });

  function finishDrag(e) {
    if (!dragStart || (e && e.pointerId !== dragStart.pointerId)) return;
    const wasMoved = dragStart.moved;
    const pid = dragStart.pointerId;
    dragStart = null;
    try { $("mascotBtn").releasePointerCapture(pid); } catch (err) {}
    if (!wasMoved) return;

    mascotState.dragging = false;
    mascotState.suppressClick = true;
    $("mascot").classList.remove("is-dragging");
    $("mascotBtn").style.setProperty("--sway", "0deg");
    if (mascotState.pos) writeStorage("kvai_mascot_pos", JSON.stringify(mascotState.pos));
    animateMascot("land");
    spawnMascotFx("~");
    const lines = I18N[state.lang].mascotDropped;
    const line = lines[mascotState.dropIdx % lines.length];
    mascotState.dropIdx += 1;
    mascotSay(line, "happy", 1800);
    resetIdleTimer();
  }

  $("mascotBtn").addEventListener("pointerup", finishDrag);
  $("mascotBtn").addEventListener("pointercancel", finishDrag);

  window.addEventListener("resize", () => {
    if (mascotState.pos && !mascotState.hidden) {
      applyMascotPos(mascotState.pos.left, mascotState.pos.top);
    } else {
      updateBubbleAnchor();
    }
  });

  $("mascotBtn").addEventListener("click", () => {
    if (mascotState.suppressClick) {
      mascotState.suppressClick = false;
      return;
    }
    const dict = I18N[state.lang];
    const now = Date.now();
    mascotState.dozing = false;
    mascotState.patTimes = mascotState.patTimes.filter((t) => now - t < 2600);
    mascotState.patTimes.push(now);
    resetIdleTimer();

    // 5-pat headpat overload easter egg
    if (mascotState.patTimes.length >= 5) {
      mascotState.patTimes = [];
      animateMascot("shake");
      spawnMascotFx("!");
      const line = dict.mascotOverpat[mascotState.overpatIdx % dict.mascotOverpat.length];
      mascotState.overpatIdx += 1;
      mascotSay(line, "happy", 2200);
      return;
    }

    triggerMascotHop();
    spawnMascotFx(state.theme === "dark" ? "♪" : "✦");

    if (mascotState.open) {
      mascotState.open = false;
      $("mascotBubble").hidden = true;
      $("mascotBtn").setAttribute("aria-expanded", "false");
      syncMascotBadge();
      setMascotPose(defaultMascotPose(), 0);
    } else {
      const wasUnread = mascotState.unreadReply;
      mascotState.unreadReply = false;
      syncMascotBadge();
      const line = wasUnread
        ? dict.chatReadyHint
        : (mascotState.hopIdx === 0
            ? timeGreeting()
            : dict.mascotHopLines[(mascotState.hopIdx - 1) % dict.mascotHopLines.length]);
      if (!wasUnread) mascotState.hopIdx += 1;
      mascotSay(line, "happy", 2200);
    }
  });

  $("mascotHide").addEventListener("click", (e) => {
    e.stopPropagation();
    mascotState.hidden = true;
    mascotState.open = false;
    writeStorage("kvai_mascot_hidden", "1");
    syncMascotUI();
  });

  $("mascotRestore").addEventListener("click", () => {
    const shouldOpen = mascotState.unreadReply || state.chatBusy;
    mascotState.hidden = false;
    writeStorage("kvai_mascot_hidden", "0");
    mascotState.sayText = shouldOpen && !state.chatBusy ? I18N[state.lang].chatReadyHint : "";
    if (shouldOpen) {
      mascotState.open = true;
      mascotState.unreadReply = false;
    }
    syncMascotUI();
    triggerMascotHop();
  });

  $("mascot").addEventListener("click", (e) => {
    const actBtn = e.target.closest("[data-mascot-act]");
    if (!actBtn || !state.content) return;
    const act = actBtn.getAttribute("data-mascot-act");
    const dict = I18N[state.lang];
    triggerMascotHop();

    if (act === "latest") {
      state.wireCat = "all";
      state.wireQuery = "";
      $("wireSearch").value = "";
      $("wireSearchBox").classList.remove("has-value");
      syncUrl();
      renderWireTabs();
      renderWire();
      const first = state.content.wire[0];
      if (first) {
        const el = document.getElementById("wire-" + first.id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList.remove("flash");
          void el.offsetWidth;
          el.classList.add("flash");
        }
        mascotSay(first.title[state.lang], "happy", 2600);
      }
    } else if (act === "random") {
      const papers = state.content.papers;
      if (!papers.length) return;
      const pick = papers[Math.floor(Math.random() * papers.length)];
      state.paperTrack = "all";
      state.openPapers.clear();
      state.openPapers.add(pick.ref);
      syncUrl();
      renderPaperTabs();
      renderPapers();
      const drawerId = "paper-drawer-" + pick.ref.replace(/[^a-zA-Z0-9_-]/g, "-");
      const row = document.getElementById(drawerId)?.closest(".paper-row");
      if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
      mascotSay(`${pick.name}: ${pick.takeaway[state.lang]}`, "reading", 0);
    } else if (act === "search") {
      const kw = SEARCH_PICKS[mascotState.searchIdx % SEARCH_PICKS.length];
      mascotState.searchIdx += 1;
      $("mascotActSearch").textContent = dict.mascotSearch(SEARCH_PICKS[mascotState.searchIdx % SEARCH_PICKS.length]);
      state.wireCat = "all";
      state.wireQuery = kw;
      $("wireSearch").value = kw;
      $("wireSearchBox").classList.add("has-value");
      syncUrl();
      renderWireTabs();
      renderWire();
      $("dispatch").scrollIntoView({ behavior: "smooth", block: "start" });
      mascotSay(dict.mascotReading, "reading", 0);
    } else if (act === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setMascotPose("happy", 1600);
    }
  });

  $("wireSearch").addEventListener("focus", () => {
    if (!mascotState.hidden) setMascotPose("reading", 0);
  });
  $("wireSearch").addEventListener("blur", () => {
    if (!mascotState.hidden) setMascotPose(defaultMascotPose(), 0);
  });

  function preloadMascotPoses() {
    Object.values(MASCOT_POSES).forEach((src) => {
      const im = new Image();
      im.src = src;
    });
  }

  // Close speech bubble / user menu when clicking outside
  document.addEventListener("click", (e) => {
    if (mascotState.open && !$("mascot").contains(e.target)) {
      mascotState.open = false;
      $("mascotBubble").hidden = true;
      $("mascotBtn").setAttribute("aria-expanded", "false");
      syncMascotBadge();
      setMascotPose(defaultMascotPose(), 0);
    }
    if (!$("authArea").contains(e.target)) {
      $("userMenu").hidden = true;
      $("userBtn").setAttribute("aria-expanded", "false");
    }
  });

  $("repoStarBtn").addEventListener("click", async () => {
    if (state.star.busy) return;
    const dict = I18N[state.lang];
    // If signed out or signed in with an older read:user-only session, run OAuth with star intent
    if (!state.auth.authenticated || state.star.needsReauth || !state.star.canStar) {
      window.location.href = "/api/auth/login?intent=star";
      return;
    }
    state.star.busy = true;
    syncStarUI();
    try {
      const res = await fetch("/api/star", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: state.star.starred ? "unstar" : "star" })
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401 || (res.status === 403 && data.error === "reauth_required")) {
        window.location.href = data.loginUrl || "/api/auth/login?intent=star";
        return;
      }
      if (!res.ok) {
        mascotSay(dict.starFailed, "idle", 2200);
        return;
      }
      state.star.starred = Boolean(data.starred);
      if (typeof data.count === "number") state.star.count = data.count;
      popStarBtn();
      if (state.star.starred && !mascotState.hidden) {
        spawnMascotFx("✦");
        triggerMascotHop();
        mascotSay(dict.starThanks, "happy", 2200);
      }
    } catch (e) {
      mascotSay(dict.starFailed, "idle", 2200);
    } finally {
      state.star.busy = false;
      syncStarUI();
    }
  });

  $("userBtn").addEventListener("click", () => {
    const open = $("userMenu").hidden;
    $("userMenu").hidden = !open;
    $("userBtn").setAttribute("aria-expanded", String(open));
  });

  $("logoutBtn").addEventListener("click", async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    } catch (e) {}
    state.auth = { ...state.auth, authenticated: false, user: null, quota: null };
    state.star = { ...state.star, starred: false, canStar: false, needsReauth: false };
    $("userMenu").hidden = true;
    $("userBtn").setAttribute("aria-expanded", "false");
    syncAuthAndChatUI();
    syncStarUI();
  });

  $("mascotBubble").addEventListener("wheel", (e) => {
    if (e.ctrlKey) return;
    const thread = $("mascotThread");
    const say = $("mascotSay");
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : (e.deltaMode === 2 ? e.deltaY * 220 : e.deltaY);
    const overSay = say && say.contains(e.target) && say.scrollHeight > say.clientHeight;
    const overThread = thread && !thread.hidden && thread.contains(e.target);

    if (overSay) {
      const atTop = say.scrollTop <= 0 && dy < 0;
      const atBottom = say.scrollTop + say.clientHeight >= say.scrollHeight - 1 && dy > 0;
      if (atTop || atBottom) e.preventDefault();
      return;
    }
    if (overThread) {
      if (thread.scrollHeight <= thread.clientHeight) {
        e.preventDefault();
        return;
      }
      const atTop = thread.scrollTop <= 0 && dy < 0;
      const atBottom = thread.scrollTop + thread.clientHeight >= thread.scrollHeight - 1 && dy > 0;
      if (atTop || atBottom) e.preventDefault();
      return;
    }
    e.preventDefault();
    if (thread && !thread.hidden && thread.scrollHeight > thread.clientHeight) {
      thread.scrollTop += dy;
    }
  }, { passive: false });

  $("mascotChatClear").addEventListener("click", () => {
    mascotState.chatHistory = [];
    mascotState.unreadReply = false;
    persistChat();
    renderChatThread();
    syncMascotBadge();
  });

  $("mascotChatForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (state.chatBusy) return;
    const input = $("mascotChatInput");
    const msg = input.value.trim();
    if (!msg) return;
    const dict = I18N[state.lang];
    const priorHistory = mascotState.chatHistory
      .filter((m) => !m.error && (m.role === "user" || m.role === "assistant"))
      .slice(-4)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 300) }));

    input.value = "";
    mascotState.chatHistory.push({ role: "user", content: msg });
    mascotState.chatHistory = mascotState.chatHistory.slice(-20);
    persistChat();
    state.chatBusy = true;
    mascotState.unreadReply = false;
    syncAuthAndChatUI();
    renderChatThread();
    syncMascotBadge();
    setMascotPose("reading", 0);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, lang: state.lang, history: priorHistory })
      });
      const data = await res.json().catch(() => ({}));
      if (data.quota) state.auth.quota = data.quota;
      if (!res.ok) {
        mascotState.chatHistory.push({ role: "assistant", content: data.error || dict.chatError, error: true });
      } else {
        mascotState.chatHistory.push({ role: "assistant", content: data.reply });
        spawnMascotFx("✦");
      }
      persistChat();
      if (!mascotState.open || mascotState.hidden) {
        mascotState.unreadReply = true;
      } else {
        setMascotPose("happy", 2200);
      }
    } catch (err) {
      mascotState.chatHistory.push({ role: "assistant", content: dict.chatError, error: true });
      persistChat();
      if (!mascotState.open || mascotState.hidden) mascotState.unreadReply = true;
    } finally {
      state.chatBusy = false;
      renderChatThread();
      syncMascotBadge();
      syncAuthAndChatUI();
      if (!mascotState.open && !mascotState.hidden) {
        setMascotPose(defaultMascotPose(), 0);
      }
    }
  });

  // React to scrolling into Papers / Footer
  if ("IntersectionObserver" in window) {
    const paperObs = new IntersectionObserver((entries) => {
      mascotState.inPapers = entries[0].isIntersecting;
      if (!mascotState.hidden && mascotState.pose !== "happy") {
        setMascotPose(defaultMascotPose(), 0);
      }
    }, { threshold: 0.15 });
    const papersEl = $("papers");
    if (papersEl) paperObs.observe(papersEl);

    const footObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !mascotState.seenFooter && !mascotState.hidden) {
        mascotState.seenFooter = true;
        spawnMascotFx("♡");
        animateMascot("stretch");
        mascotSay(I18N[state.lang].mascotFooter, "happy", 2200);
      }
    }, { threshold: 0.6 });
    const footerEl = document.querySelector(".footer");
    if (footerEl) footObs.observe(footerEl);
  }

  // Subtle idle doze detector
  ["pointermove", "scroll", "keydown"].forEach((evt) => {
    window.addEventListener(evt, resetIdleTimer, { passive: true });
  });
  resetIdleTimer();

  function jumpToHashWire() {
    if (!window.location.hash.startsWith("#wire-")) return;
    const id = window.location.hash.slice("#wire-".length);
    state.wireCat = "all";
    state.wireQuery = "";
    $("wireSearch").value = "";
    $("wireSearchBox").classList.remove("has-value");
    renderWireTabs();
    renderWire();
    const target = document.getElementById("wire-" + id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.remove("flash");
      void target.offsetWidth;
      target.classList.add("flash");
    }
  }

  /* ============ EVENTS ============ */
  $("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    mascotState.dozing = false;
    mascotState.sayText = state.theme === "dark" ? I18N[state.lang].mascotDark : I18N[state.lang].mascotWake;
    animateMascot("stretch");
    if (state.theme === "light") spawnMascotFx("☀");
    syncMascotUI();
    resetIdleTimer();
  });

  $("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    writeStorage("kvai_lang", state.lang);
    mascotState.sayText = "";
    syncUrl();
    renderAll();
    if (!mascotState.hidden) {
      triggerMascotHop();
      spawnMascotFx("♪");
    }
  });

  $("wireTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wire-cat]");
    if (!btn) return;
    state.wireCat = btn.getAttribute("data-wire-cat");
    syncUrl();
    renderWireTabs();
    renderWire();
  });

  $("wireSearch").addEventListener("input", (e) => {
    state.wireQuery = e.target.value;
    $("wireSearchBox").classList.toggle("has-value", state.wireQuery.length > 0);
    syncUrl();
    renderWire();
  });

  $("wireSearchClear").addEventListener("click", () => {
    state.wireQuery = "";
    $("wireSearch").value = "";
    $("wireSearchBox").classList.remove("has-value");
    syncUrl();
    renderWire();
    $("wireSearch").focus();
  });

  $("autoFeedToggle").addEventListener("click", () => {
    state.autoFeedOpen = !state.autoFeedOpen;
    renderAutoFeed();
    setMascotPose(defaultMascotPose(), 0);
  });

  $("stackTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-layer]");
    if (!btn) return;
    state.activeLayer = Number(btn.getAttribute("data-layer"));
    syncUrl();
    renderStack();
  });

  $("paperTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-paper-track]");
    if (!btn) return;
    state.paperTrack = btn.getAttribute("data-paper-track");
    syncUrl();
    renderPaperTabs();
    renderPapers();
  });

  $("paperList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle-paper]");
    if (!btn) return;
    const ref = btn.getAttribute("data-toggle-paper");
    if (state.openPapers.has(ref)) state.openPapers.delete(ref);
    else state.openPapers.add(ref);
    renderPapers();
  });

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    const typing = tag === "INPUT" || tag === "TEXTAREA";
    if (e.key === "/" && !typing) {
      e.preventDefault();
      $("wireSearch").focus();
    } else if (e.key === "Escape" && typing) {
      if (state.wireQuery) {
        state.wireQuery = "";
        $("wireSearch").value = "";
        $("wireSearchBox").classList.remove("has-value");
        syncUrl();
        renderWire();
      } else {
        document.activeElement.blur();
      }
    } else if (!typing && (e.key === "t" || e.key === "T")) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      mascotState.sayText = "";
      syncMascotUI();
    } else if (!typing && (e.key === "l" || e.key === "L")) {
      state.lang = state.lang === "en" ? "zh" : "en";
      writeStorage("kvai_lang", state.lang);
      syncUrl();
      renderAll();
    }
  });

  async function init() {
    applyTheme();
    applyStaticI18n();
    try {
      const [contentRes, autoRes] = await Promise.all([
        fetch("./data/content.json", { cache: "no-cache" }),
        fetch("./data/auto-feed.json", { cache: "no-cache" }).catch(() => null)
      ]);
      if (!contentRes.ok) throw new Error("HTTP " + contentRes.status);
      state.content = await contentRes.json();
      if (autoRes && autoRes.ok) {
        state.autoFeed = await autoRes.json();
      }
      renderAll();
      requestAnimationFrame(jumpToHashWire);
      loadAuthState();
      loadStarState();
      // Handle post-OAuth ?starred=1 feedback cleanly
      const initParams = new URLSearchParams(window.location.search);
      if (initParams.get("starred") === "1") {
        popStarBtn();
        if (!mascotState.hidden) {
          spawnMascotFx("✦");
          triggerMascotHop();
          mascotSay(I18N[state.lang].starThanks, "happy", 2600);
        }
      }
      if (initParams.has("auth") || initParams.has("starred")) {
        try {
          const cleanUrl = new URL(window.location.href);
          cleanUrl.searchParams.delete("auth");
          cleanUrl.searchParams.delete("starred");
          history.replaceState(null, "", cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
        } catch (e) {}
      }
      setTimeout(preloadMascotPoses, 600);
    } catch (err) {
      console.error(err);
      $("wireList").innerHTML = `<div class="empty-state">${esc(I18N[state.lang].loadError)}</div>`;
    } finally {
      requestAnimationFrame(() => document.documentElement.classList.add("ready"));
    }
  }

  init();
})();
