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
      heroLead: "Research notes tracking disaggregated serving, tiered KV offloading, sparse attention, durable indexing, and agentic stability—high signal, zero hype.",
      curatedPrefix: "Curated by",
      curatorName: "Zhang Hengyuan",
      dispatchTitle: "Frontier Dispatch",
      dispatchSub: "Curated milestones with verified primary links and brief engineering notes.",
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
      autoFeedUpdated: (dateStr, count) => `${count} unreviewed · synced ${dateStr}`,
      autoFeedNote: "Automatically fetched weekly from arXiv (cs.DC / cs.LG / cs.CL / cs.AI). Unreviewed automated signals—separate from curated dispatch above.",
      reposTitle: "Open-Source Radar",
      reposSub: "Core repositories across disaggregation, middleware, engines, routing, and kernels.",
      stackTitle: "Five-Layer Systems Stack",
      stackSub: "One coordinate system mapping bottlenecks, open-source code, and essential papers.",
      stackReposLabel: "Open-Source Projects",
      stackPapersLabel: "Essential Papers",
      papersTitle: "Paper Archive",
      papersSub: "Verified 2023–2026 taxonomy across OSDI, SOSP, FAST, EuroSys, SIGCOMM, ICML, NeurIPS, ICLR, and ACL.",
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
      heroLead: "追踪 PD 分离、多级 KV 卸载、稀疏注意力、持久化索引与 Agentic 稳定性——只留高信号与可核验链接。",
      curatedPrefix: "策展人",
      curatorName: "张恒远",
      dispatchTitle: "前沿动态",
      dispatchSub: "按时间倒序记录关键里程碑，附带可核验原链与简短工程评注。",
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
      autoFeedUpdated: (dateStr, count) => `${count} 篇未人工筛选 · 同步于 ${dateStr}`,
      autoFeedNote: "每周由 GitHub Actions 自动从 arXiv（cs.DC / cs.LG / cs.CL / cs.AI）抓取，尚未经人工审阅，与上方精选动态分开展示。",
      reposTitle: "开源仓库雷达",
      reposSub: "覆盖 PD 分离、缓存中间件、推理引擎、集群路由与底层算子。",
      stackTitle: "五层系统栈",
      stackSub: "用同一套坐标系串联瓶颈、开源实现与代表论文。",
      stackReposLabel: "代表开源项目",
      stackPapersLabel: "必读论文",
      papersTitle: "论文档案",
      papersSub: "2023–2026 已核验技术谱系，涵盖 OSDI / SOSP / FAST / EuroSys / SIGCOMM / ICML / NeurIPS / ICLR / ACL。",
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
    autoFeed: null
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
    $("wireSearch").placeholder = dict.searchPlaceholder;
    $("wireSearch").setAttribute("aria-label", dict.searchAria);
    $("wireSearch").value = state.wireQuery;
    $("wireSearchBox").classList.toggle("has-value", state.wireQuery.length > 0);
    $("wireSearchClear").setAttribute("aria-label", dict.clearSearchAria);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") el.textContent = dict[key];
    });

    if (state.content?.meta?.edition) {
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
          <span class="wire-cat">${esc(dict.catLabel[w.category] || w.category)}</span>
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

    const cur = layers[state.activeLayer];
    const linkedRepos = (cur.repoIds || []).map((id) => repoMap.get(id)).filter(Boolean);
    const linkedPapers = (cur.paperRefs || []).map((ref) => paperMap.get(ref)).filter(Boolean);

    $("stackPanel").setAttribute("aria-labelledby", `stack-tab-${state.activeLayer}`);
    $("stackPanel").innerHTML = `
      <div class="stack-panel-eyebrow mono">${esc(cur.code)} · ${esc(cur.sub[state.lang])}</div>
      <h3>${esc(cur.name[state.lang])}</h3>
      <p>${esc(cur.desc[state.lang])}</p>
      <div class="stack-cols">
        <div class="stack-col">
          <h4>${esc(dict.stackReposLabel)}</h4>
          <div class="stack-links">
            ${linkedRepos.map((r) => `
              <a class="stack-link" href="${safeUrl(r.githubUrl)}" target="_blank" rel="noopener noreferrer">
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
              <a class="stack-link" href="${safeUrl(p.url)}" target="_blank" rel="noopener noreferrer">
                <span>${esc(p.name)}</span>
                <span class="mono">${esc(p.venue)} ↗</span>
              </a>
            `).join("")}
          </div>
        </div>
      </div>
    `;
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
  }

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
  });

  $("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    writeStorage("kvai_lang", state.lang);
    syncUrl();
    renderAll();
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
    } catch (err) {
      console.error(err);
      $("wireList").innerHTML = `<div class="empty-state">${esc(I18N[state.lang].loadError)}</div>`;
    } finally {
      requestAnimationFrame(() => document.documentElement.classList.add("ready"));
    }
  }

  init();
})();
