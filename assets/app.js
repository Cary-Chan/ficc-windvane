/* ==========================================================================
   FICC & Cross-Border Knowledge Hub — 共享渲染与交互引擎 (assets/app.js)
   支持: 主页(index.html) + 五大业务独立子页(bonds/fx/metals/derivatives/crossborder.html)
   特点: 零外部依赖 · file:// 直开无 CORS · localStorage 深浅色主题跨页同步 · 易扩展
   ========================================================================== */
(function () {
  window.FICC_APP = {};

  const NAV_ITEMS = [
    { id: "overview", label: "总览主页", href: "index.html" },
    { id: "bonds", label: "债券交易", href: "bonds.html" },
    { id: "bond-multifactor", label: "债券多因子投资", href: "bond-multifactor.html" },
    { id: "fx", label: "外汇交易", href: "fx.html" },
    { id: "metals", label: "贵金属", href: "metals.html" },
    { id: "derivatives", label: "衍生品", href: "derivatives.html" },
    { id: "crossborder", label: "跨境交易", href: "crossborder.html" }
  ];

  // -------------------- 工具函数 --------------------
  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightHtml(htmlStr, query) {
    if (!query || !query.trim()) return htmlStr;
    const re = new RegExp("(" + escapeRegExp(query.trim()) + ")", "gi");
    return String(htmlStr).replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) =>
      tag ? tag : text.replace(re, '<mark class="hl">$1</mark>')
    );
  }

  function badgeClass(tag) {
    if (tag.includes("红线")) return "rose";
    if (tag.includes("新规") || tag.includes("实务")) return "amber";
    if (tag.includes("公式") || tag.includes("数据科学") || tag.includes("总纲")) return "violet";
    if (tag.includes("跨境") || tag.includes("SAFE") || tag.includes("利差") || tag.includes("跨资产")) return "teal";
    if (["PBOC", "CFETS", "CCDC", "CSRC/SAC", "沪深交易所", "方向型", "配置型"].includes(tag)) return "blue";
    return "muted";
  }

  // -------------------- 主题持久化 (跨 6 个页面同步) --------------------
  function initTheme() {
    const saved = localStorage.getItem("ficc_hub_theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    } else if (saved === "light") {
      document.documentElement.classList.remove("dark");
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("ficc_hub_theme", isDark ? "dark" : "light");
    const btn = document.getElementById("twThemeBtn");
    if (btn) btn.textContent = isDark ? "☀️" : "🌙";
  }

  // -------------------- 品牌 Wave SVG (Tickwind 风格双波纹) --------------------
  function brandSvg() {
    return `
      <svg class="tw-brand-svg" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M3 18.5C6.5 18.5 7.5 12 11 12C14.5 12 15.5 20 19 20C21.5 20 23 16 25 14" stroke="var(--brand-wave-dark)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M3 13.5C6.5 13.5 8 7.5 11.5 7.5C15 7.5 16 15.5 19.5 15.5C22 15.5 23.2 11.2 25 9.2" stroke="#00C08B" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="24.8" cy="9.2" r="2.3" fill="#00C08B"/>
      </svg>`;
  }

  // -------------------- 渲染共享顶部导航栏 --------------------
  function renderNavbar(activeId, searchPlaceholder) {
    const isDark = document.documentElement.classList.contains("dark");
    const navHtml = `
      <header class="tw-nav">
        <div class="container tw-nav-inner">
          <div class="tw-nav-left">
            <a class="tw-brand" href="index.html">
              ${brandSvg()}
              <span>FICC风向台</span>
            </a>
            <div class="tw-search-wrap">
              <span class="tw-search-icon">🔍</span>
              <input id="twSearchInput" class="tw-search-input" type="text" placeholder="${searchPlaceholder}" autocomplete="off" />
              <span class="tw-search-kbd" id="twSearchKbd">/</span>
              <div class="tw-search-dropdown" id="twSearchDropdown"></div>
            </div>
            <nav class="tw-nav-links" aria-label="主导航">
              ${NAV_ITEMS.map(item =>
                `<a class="tw-nav-link ${item.id === activeId ? "active" : ""}" href="${item.href}">${item.label}</a>`
              ).join("")}
            </nav>
          </div>
          <div class="tw-nav-right">
            <button class="tw-icon-btn" id="twThemeBtn" title="切换深色 / 浅色模式" aria-label="切换主题">${isDark ? "☀️" : "🌙"}</button>
            <button class="tw-pill-btn" id="twExtGuideBtn" title="查看数据扩展规范">＋ <span class="hide-sm">扩展指南</span></button>
            <button class="tw-pill-btn primary" onclick="window.print()" title="打印或导出 PDF">导出 PDF</button>
          </div>
        </div>
      </header>
    `;
    const slot = document.getElementById("navSlot");
    if (slot) slot.innerHTML = navHtml;

    const themeBtn = document.getElementById("twThemeBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    // 挂载扩展指南弹窗
    mountExtModal();
    const extBtn = document.getElementById("twExtGuideBtn");
    if (extBtn) {
      extBtn.addEventListener("click", () => {
        document.getElementById("twExtModal").classList.add("open");
      });
    }

    // 快捷键 / 聚焦搜索，Esc 关闭
    const searchInput = document.getElementById("twSearchInput");
    document.addEventListener("keydown", e => {
      if (e.key === "/" && searchInput && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === "Escape") {
        const modal = document.getElementById("twExtModal");
        if (modal) modal.classList.remove("open");
        const dd = document.getElementById("twSearchDropdown");
        if (dd) dd.classList.remove("open");
        if (searchInput && document.activeElement === searchInput) searchInput.blur();
      }
    });
  }

  // -------------------- 渲染共享页脚 (Tickwind 3-Col 风格) --------------------
  function renderFooter() {
    const footerHtml = `
      <footer class="tw-footer">
        <div class="container">
          <div class="tw-footer-grid">
            <div class="tw-footer-col">
              <a class="tw-brand" href="index.html" style="margin-bottom:8px;">
                ${brandSvg()}
                <span>FICC风向台</span>
              </a>
              <p style="margin:6px 0 12px;font-size:12.5px;color:var(--text-muted);max-width:340px;">
                读懂规则边界，厘清策略逻辑，守住风控红线。面向中国金融市场（债券、外汇、贵金属、衍生品及跨境交易）的模块化多页知识库。
              </p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <a class="tw-pill-btn" style="height:28px;font-size:11.5px;" href="index.html#regulators">10 家权威官网</a>
                <a class="tw-pill-btn" style="height:28px;font-size:11.5px;" href="index.html#risk-lifecycle">三阶段风控闭环</a>
              </div>
            </div>
            <div class="tw-footer-col">
              <h4>六大业务与量化专页</h4>
              <div class="tw-footer-links">
                <a href="bonds.html">01 · 债券交易（银行间 / 交易所）</a>
                <a href="bond-multifactor.html">02 · 债券多因子投资（414因子 / AKQuant）</a>
                <a href="fx.html">03 · 外汇交易（CNY / CNH / 展业）</a>
                <a href="metals.html">04 · 贵金属交易（SGE / SHFE / 险资）</a>
                <a href="derivatives.html">05 · 衍生品交易（场内 / OTC 新规）</a>
                <a href="crossborder.html">06 · 跨境交易（债券通 / 互换通 / 资金池）</a>
              </div>
            </div>
            <div class="tw-footer-col">
              <h4>总览与扩展架构</h4>
              <div class="tw-footer-links">
                <a href="index.html#overview">全景架构与横向对比矩阵</a>
                <a href="index.html#regulators">中国监管与基础设施脉搏</a>
                <a href="index.html#risk-lifecycle">事前 / 事中 / 事后风控闭环</a>
                <a href="index.html#references">2024–2026 核心法规索引</a>
                <a href="javascript:void(0)" onclick="document.getElementById('twExtModal').classList.add('open')">数据模块扩展指南 ↗</a>
              </div>
            </div>
          </div>
          <div class="tw-footer-bottom">
            <span>© 2026 FICC风向台 · 仅供金融业务研究与系统风控参考，不构成投资建议。</span>
            <span>模块化多页架构 · 独立 <code>data/*.js</code> 驱动</span>
          </div>
        </div>
      </footer>
    `;
    const slot = document.getElementById("footerSlot");
    if (slot) slot.innerHTML = footerHtml;
  }

  // -------------------- 扩展指南弹窗 --------------------
  function mountExtModal() {
    if (document.getElementById("twExtModal")) return;
    const div = document.createElement("div");
    div.id = "twExtModal";
    div.className = "tw-modal-backdrop";
    div.innerHTML = `
      <div class="tw-modal" role="dialog" aria-modal="true" aria-labelledby="twExtModalTitle">
        <div class="tw-modal-head">
          <h3 id="twExtModalTitle">多页面模块化扩展指南（如何大幅增加业务细节）</h3>
          <button class="tw-pill-btn" style="height:28px;" onclick="document.getElementById('twExtModal').classList.remove('open')">关闭 ✕</button>
        </div>
        <div class="tw-modal-body">
          <p style="margin-top:0;">
            本站采用<strong>“单域独立数据文件 + 共享渲染引擎”</strong>的多页架构，全部 HTML 页面通过 <code>file://</code> 本地直开零依赖，后续扩充至数百条业务细则、SOP、风控阈值表与实务案例时互不干扰：
          </p>
          <pre class="tw-code">├── index.html             # 主页（总体框架、对比矩阵、10家监管映射、全站检索）
├── bonds.html             # 债券交易专页  ── 读取 data/bonds.js
├── fx.html                # 外汇交易专页  ── 读取 data/fx.js
├── metals.html            # 贵金属专页    ── 读取 data/metals.js
├── derivatives.html       # 衍生品专页    ── 读取 data/derivatives.js
├── crossborder.html       # 跨境交易专页  ── 读取 data/crossborder.js
├── assets/style.css       # Tickwind 风格全局样式（浅色/深色）
└── assets/app.js          # 共享导航、搜索、Tab、折叠与目录引擎</pre>
          <h4 style="margin:14px 0 6px;color:var(--text-primary);">向任意场景大幅追加细节（只需编辑对应的 <code>data/*.js</code>）</h4>
          <pre class="tw-code">// 例如在 data/bonds.js 的 pillars.rules / pillars.strategy / pillars.risk 中追加对象：
{
  id: "bonds-rule-custom-01",
  title: "新增业务细则 / 风控指标 / 策略 SOP 标题",
  summary: "一句话摘要，折叠状态下依然一目了然。",
  tags: ["2025-2026新规", "CFETS", "硬控红线"],
  details: [
    "&lt;strong&gt;规则口径：&lt;/strong&gt;支持无限条明细与富文本强调。",
    "&lt;strong&gt;系统字段：&lt;/strong&gt;可列出字段名、阈值与拦截动作。"
  ],
  formula: { label: "可选公式", html: "DV01 = ..." },
  subTable: {
    headers: ["指标", "阈值", "控制级别"],
    rows: [["估值偏离度", "利率债 ±15BP / 信用债 ±2%", "事前硬拦截"]]
  },
  callout: { type: "red", title: "合规红线", text: "关键禁止条款提示。" },
  sources: [{ name: "中国货币网", url: "https://www.chinamoney.com.cn/chinese/" }],
  updated: "2026-12"
}</pre>
          <p style="margin-bottom:0;color:var(--text-muted);">
            新增的条目会自动同步到该专页的<strong>右侧目录、支柱数量统计、标签筛选、全文检索</strong>以及<strong>主页跨页全局搜索</strong>中，无需修改任何 HTML 代码。
          </p>
        </div>
      </div>
    `;
    div.addEventListener("click", e => {
      if (e.target === div) div.classList.remove("open");
    });
    document.body.appendChild(div);
  }

  // -------------------- 单张知识卡片 HTML 模板 --------------------
  function renderKbCard(item, query, isOpen) {
    const tagsHtml = (item.tags || [])
      .map(t => `<span class="tw-badge ${badgeClass(t)}">${t}</span>`)
      .join("");

    const specGridHtml = item.specGrid && item.specGrid.length
      ? `<div class="tw-spec-grid">
           ${item.specGrid.map(sp => `
             <div class="tw-spec-cell">
               <div class="tw-spec-label">${sp.label}</div>
               <div class="tw-spec-val">${highlightHtml(sp.value, query)}</div>
             </div>
           `).join("")}
         </div>`
      : "";

    const detailsHtml = item.details && item.details.length
      ? `<ul class="tw-detail-list">${item.details.map(d => `<li>${highlightHtml(d, query)}</li>`).join("")}</ul>`
      : "";

    const formulaHtml = item.formula
      ? `<div class="tw-formula-box">
           <div class="tw-formula-label">${item.formula.label}</div>
           <div class="tw-formula-math">${item.formula.html}</div>
         </div>`
      : "";

    const subTableHtml = item.subTable
      ? `<div class="tw-table-wrap" style="margin-top:12px;">
           <table>
             <thead><tr>${item.subTable.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
             <tbody>${item.subTable.rows.map(r => `<tr>${r.map(c => `<td>${highlightHtml(c, query)}</td>`).join("")}</tr>`).join("")}</tbody>
           </table>
         </div>`
      : "";

    const extraTablesHtml = item.extraTables && item.extraTables.length
      ? item.extraTables.map(tb => `
          <div style="margin-top:14px;">
            ${tb.title ? `<div style="font-size:12.5px;font-weight:700;color:var(--text-primary);margin-bottom:6px;">${tb.title}</div>` : ""}
            <div class="tw-table-wrap">
              <table>
                <thead><tr>${tb.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
                <tbody>${tb.rows.map(r => `<tr>${r.map(c => `<td>${highlightHtml(c, query)}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            </div>
          </div>
        `).join("")
      : "";

    const calloutHtml = item.callout
      ? `<div class="tw-callout ${item.callout.type || "teal"}">
           <div class="tw-callout-title">${item.callout.title}</div>
           <div>${highlightHtml(item.callout.text, query)}</div>
         </div>`
      : "";

    const sourcesHtml = (item.sources || [])
      .map(s => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name} ↗</a>`)
      .join(" · ");

    const metaHtml = (sourcesHtml || item.updated)
      ? `<div class="tw-kb-meta">
           <span>${sourcesHtml ? "权威参考：" + sourcesHtml : ""}</span>
           <span class="tabular">${item.updated ? "规则校准：" + item.updated : ""}</span>
         </div>`
      : "";

    return `
      <article class="tw-kb-card ${isOpen ? "open" : ""}" id="${item.id}">
        <div class="tw-kb-head" onclick="this.parentElement.classList.toggle('open')">
          <div style="flex:1;min-width:0;">
            <div class="tw-kb-title-row">
              <span class="tw-kb-title">${highlightHtml(item.title, query)}</span>
              ${tagsHtml}
            </div>
            <div class="tw-kb-summary">${highlightHtml(item.summary, query)}</div>
          </div>
          <span class="tw-kb-chevron" aria-hidden="true">▾</span>
        </div>
        <div class="tw-kb-body">
          ${specGridHtml}
          ${detailsHtml}
          ${formulaHtml}
          ${subTableHtml}
          ${extraTablesHtml}
          ${calloutHtml}
          ${metaHtml}
        </div>
      </article>
    `;
  }

  // -------------------- 生成每个场景专属的小折线图 SVG (Tickwind Sparkline 视觉呼应) --------------------
  function domainSparklineSvg(domainId, strokeColor) {
    const paths = {
      bonds: "M2 28 C16 26, 26 20, 40 16 C54 12, 66 9, 82 6",
      "bond-multifactor": "M2 30 C12 24, 24 25, 36 18 C48 11, 58 14, 70 8 C76 5, 79 4, 82 4",
      fx: "M2 18 C14 10, 22 25, 34 15 C46 5, 58 24, 70 14 C75 10, 79 12, 82 11",
      metals: "M2 30 C16 27, 24 22, 36 24 C48 26, 56 13, 68 10 C74 8, 78 6, 82 4",
      derivatives: "M2 8 C18 28, 34 31, 42 31 C50 31, 66 28, 82 8",
      crossborder: "M2 24 C16 22, 26 12, 42 18 C56 23, 66 10, 82 7"
    };
    const d = paths[domainId] || paths.bonds;
    const gid = "grad-" + domainId;
    return `
      <svg width="84" height="36" viewBox="0 0 84 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${d} L82 35 L2 35 Z" fill="url(#${gid})"/>
        <path d="${d}" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" fill="none"/>
      </svg>`;
  }

  // ==========================================================================
  // A. 主页渲染入口 (index.html)
  // ==========================================================================
  window.FICC_APP.initHome = function () {
    initTheme();
    renderNavbar("overview", "全站检索：债券 / 互换通 / 金规15号 / 绕道减持...");
    renderFooter();

    const OV = window.FICC_OVERVIEW;
    const DOMAIN_LIST = [
      window.FICC_DOMAIN_BONDS,
      window.FICC_DOMAIN_BOND_MULTIFACTOR,
      window.FICC_DOMAIN_FX,
      window.FICC_DOMAIN_METALS,
      window.FICC_DOMAIN_DERIVATIVES,
      window.FICC_DOMAIN_CROSSBORDER
    ].filter(Boolean);

    // 1. 渲染顶部 3 列核心指标连通条
    const stripEl = document.getElementById("homeMetricStrip");
    if (stripEl) {
      let totalCards = 0;
      DOMAIN_LIST.forEach(d => {
        totalCards += d.pillars.rules.length + d.pillars.strategy.length + d.pillars.risk.length;
      });
      stripEl.innerHTML = `
        <div class="tw-strip-cell">
          <div class="tw-strip-label"><span>六大业务与量化专页</span><span class="tw-badge teal">独立架构</span></div>
          <div class="tw-strip-value emerald tabular">6 个专页 · ${totalCards} 核心模块 · 414 因子</div>
          <div class="tw-strip-sub">债券 · 债券多因子投资 · 外汇 · 贵金属 · 衍生品 · 跨境</div>
        </div>
        <div class="tw-strip-cell">
          <div class="tw-strip-label"><span>权威监管与基础设施</span><span class="tw-badge blue">中国市场</span></div>
          <div class="tw-strip-value teal tabular">10 家核心官网 + 4 家配套清算</div>
          <div class="tw-strip-sub">PBOC · SAFE · CFETS · CCDC · NAFMII · CSRC · 沪深所</div>
        </div>
        <div class="tw-strip-cell">
          <div class="tw-strip-label"><span>现行规则校准基准</span><span class="tw-badge amber">2024–2026</span></div>
          <div class="tw-strip-value tabular">人行13号令 · 金规15号 · 2026衍生品新规</div>
          <div class="tw-strip-sub">事前硬拦截 · 事中实时聚合 · 事后独立估值与报送</div>
        </div>
      `;
    }

    // 2. 渲染热点政策标签条
    const hotStrip = document.getElementById("hotPolicyStrip");
    if (hotStrip) {
      hotStrip.innerHTML = `
        <span class="tw-pill-strip-label">🔥 2025–2026 关键新政</span>
        ${OV.hotPolicies.map(p =>
          `<a class="tw-topic-pill" href="${p.href}"><span>${p.label}</span><span class="tw-topic-count tabular">${p.badge}</span></a>`
        ).join("")}
      `;
    }

    // 3. 渲染 10 家权威监管与基础设施脉搏条 (Tickwind Sector Pulse 风格)
    const regPulse = document.getElementById("regulatorPulseGrid");
    if (regPulse) {
      regPulse.innerHTML = OV.regulators.map(r => `
        <a class="tw-pulse-tile ${r.tone || ""}" href="${r.url}" target="_blank" rel="noopener noreferrer" title="${r.name}：${r.highlights}">
          <div class="tw-pulse-name">
            <span>${r.shortName}</span>
            <span class="tw-pulse-abbr">${r.abbr} ↗</span>
          </div>
          <div class="tw-pulse-sub">${r.pulseNote}</div>
        </a>
      `).join("");
    }

    // 4. 渲染五大业务专页入口卡片 (Tickwind Stock Card 风格)
    const domainCardsEl = document.getElementById("domainCardsGrid");
    if (domainCardsEl) {
      domainCardsEl.innerHTML = DOMAIN_LIST.map(d => {
        const rCnt = d.pillars.rules.length;
        const sCnt = d.pillars.strategy.length;
        const kCnt = d.pillars.risk.length;
        return `
          <a class="tw-card-interactive" href="${d.pageHref}">
            <div class="tw-domain-card-top">
              <div>
                <div class="tw-domain-name">${d.name}</div>
                <div class="tw-domain-en">${d.enName}</div>
              </div>
              <span class="tw-badge muted tabular">${d.code}</span>
            </div>
            <div class="tw-domain-stat-row">
              <div>
                <div class="tw-domain-kpi tabular">${rCnt + sCnt + kCnt}<span style="font-size:12px;font-weight:500;color:var(--text-muted);margin-left:3px;">模块</span></div>
                <div class="tw-domain-kpi-sub tabular">规则 ${rCnt} · 策略 ${sCnt} · 风控 ${kCnt}</div>
              </div>
              ${domainSparklineSvg(d.id, d.accentColor || "#009588")}
            </div>
            <div class="tw-domain-desc">${d.tagline}</div>
            <div class="tw-domain-foot">
              <span>进入独立专页</span>
              <span>→</span>
            </div>
          </a>
        `;
      }).join("");
    }

    // 5. 渲染 2026 市场与政策雷达简报 (Tickwind 盘前晨报风格)
    const briefEl = document.getElementById("policyBriefBody");
    if (briefEl) {
      briefEl.innerHTML = OV.policyBrief.map(b =>
        `<div class="tw-brief-item"><span class="tw-brief-tag">【${b.cat}】</span>${b.text} <a href="${b.href}" style="font-weight:600;white-space:nowrap;">查看详述 →</a></div>`
      ).join("");
    }

    // 6. 渲染五大场景横向对比矩阵
    const matrixEl = document.getElementById("homeMatrixTable");
    if (matrixEl) {
      const m = OV.comparisonMatrix;
      matrixEl.innerHTML = `
        <table>
          <thead><tr>${m.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>
            ${m.rows.map(r => `
              <tr>
                <td style="white-space:nowrap;">
                  <a href="${r.href}" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                    <span class="tw-pillar-dot" style="background:${r.color}"></span>${r.name}
                  </a>
                </td>
                ${r.cells.map(c => `<td>${c}</td>`).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    }

    // 7. 渲染 3 列全生命周期风控闭环 (Tickwind 3-Col Bento 风格)
    const lcEl = document.getElementById("homeLifecycleGrid");
    if (lcEl) {
      lcEl.innerHTML = OV.riskLifecycle.map(col => `
        <div class="tw-card" style="border-top:3px solid ${col.borderColor};">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:15px;font-weight:750;">${col.title}</span>
            <span class="tw-badge ${col.badgeTone}">${col.badge}</span>
          </div>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:10px;">${col.goal}</div>
          <ul class="tw-detail-list" style="margin-top:0;">
            ${col.items.map(i => `<li style="font-size:12.8px;">${i}</li>`).join("")}
          </ul>
        </div>
      `).join("");
    }

    // 8. 渲染 10 家权威官网详表
    const refEl = document.getElementById("homeReferencesTable");
    if (refEl) {
      refEl.innerHTML = `
        <table>
          <thead><tr><th style="width:210px;">监管机构 / 基础设施</th><th style="width:225px;">官方网站</th><th>2024–2026 核心制度与市场规则抓手</th></tr></thead>
          <tbody>
            ${OV.regulators.map(r => `
              <tr>
                <td style="font-weight:700;color:var(--text-primary);">${r.name} <span class="tw-badge muted" style="margin-left:4px;">${r.abbr}</span></td>
                <td><a href="${r.url}" target="_blank" rel="noopener noreferrer" style="font-family:var(--font-mono);font-size:11.8px;word-break:break-all;">${r.url} ↗</a></td>
                <td>${r.highlights}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    }

    // 9. 渲染底部 4 列快速直达目录 (Tickwind Directory Grid)
    const dirEl = document.getElementById("homeDirectoryGrid");
    if (dirEl) {
      dirEl.innerHTML = OV.directoryLinks.map(item => `
        <a class="tw-dir-card" href="${item.href}">
          <div class="tw-dir-title">${item.title}</div>
          <div class="tw-dir-desc">${item.desc}</div>
        </a>
      `).join("");
    }

    // 10. 绑定主页全站跨页搜索 (索引 5 大业务全部卡片 + 10 家监管机构)
    const searchInput = document.getElementById("twSearchInput");
    const dropdown = document.getElementById("twSearchDropdown");
    const searchIndex = [];

    DOMAIN_LIST.forEach(d => {
      ["rules", "strategy", "risk"].forEach(pKey => {
        const pName = pKey === "rules" ? "业务规则" : pKey === "strategy" ? "策略逻辑" : "风控要求";
        d.pillars[pKey].forEach(item => {
          const blob = [
            d.name, pName, item.title, item.summary,
            (item.tags || []).join(" "),
            (item.specGrid || []).map(s => s.label + " " + s.value).join(" "),
            (item.details || []).join(" "),
            item.callout ? item.callout.text : "",
            item.subTable ? item.subTable.rows.flat().join(" ") : "",
            (item.extraTables || []).map(t => (t.title || "") + " " + t.rows.flat().join(" ")).join(" ")
          ].join(" ").replace(/<[^>]+>/g, " ").toLowerCase();
          searchIndex.push({
            title: item.title,
            summary: item.summary,
            badge: `${d.name} · ${pName}`,
            href: `${d.pageHref}#${item.id}`,
            blob
          });
        });
      });
    });

    OV.regulators.forEach(r => {
      searchIndex.push({
        title: `${r.name}（${r.abbr}）`,
        summary: r.highlights,
        badge: "权威监管官网",
        href: "index.html#references",
        blob: `${r.name} ${r.abbr} ${r.role} ${r.highlights}`.toLowerCase()
      });
    });

    if (window.BOND_MULTIFACTOR_DATA && window.BOND_MULTIFACTOR_DATA.excel && window.BOND_MULTIFACTOR_DATA.excel.factors) {
      window.BOND_MULTIFACTOR_DATA.excel.factors.forEach(f => {
        searchIndex.push({
          title: `[${f.id}] ${f.name}`,
          summary: `${f.dim} · ${f.subcat}｜${f.definition}`,
          badge: `债券多因子 · ${f.grade.split("-")[0]}`,
          href: "bond-multifactor.html#bmf-sec-dictionary",
          blob: `${f.id} ${f.origId} ${f.name} ${f.dim} ${f.subcat} ${f.definition} ${f.primaryRoute} ${f.dmLogic} ${f.akLogic}`.toLowerCase()
        });
      });
    }

    if (searchInput && dropdown) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) {
          dropdown.classList.remove("open");
          return;
        }
        const hits = searchIndex.filter(x => x.blob.includes(q)).slice(0, 14);
        if (!hits.length) {
          dropdown.innerHTML = `<div style="padding:14px;text-align:center;color:var(--text-muted);font-size:12.5px;">未找到与“${searchInput.value}”匹配的跨页条目</div>`;
        } else {
          dropdown.innerHTML =
            `<div style="padding:4px 10px 6px;font-size:11px;font-weight:700;color:var(--text-muted);">全站命中 ${hits.length} 条（点击直达对应专页）</div>` +
            hits.map(h => `
              <a class="tw-search-item" href="${h.href}">
                <div class="tw-search-item-head">
                  <span>${highlightHtml(h.title, searchInput.value)}</span>
                  <span class="tw-badge teal">${h.badge}</span>
                </div>
                <div class="tw-search-item-sub">${highlightHtml(h.summary, searchInput.value)}</div>
              </a>
            `).join("");
        }
        dropdown.classList.add("open");
      });

      document.addEventListener("click", e => {
        if (!e.target.closest(".tw-search-wrap")) dropdown.classList.remove("open");
      });
    }
  };

  // ==========================================================================
  // B. 独立领域专页渲染入口 (bonds / fx / metals / derivatives / crossborder)
  // ==========================================================================
  window.FICC_APP.initDomainPage = function (domainData) {
    initTheme();
    renderNavbar(domainData.id, `在「${domainData.name}」中检索规则、策略或风控...`);
    renderFooter();

    const state = {
      tab: "all",       // all | rules | strategy | risk
      query: "",
      activeTag: null,
      allOpen: true
    };

    // 检查 URL hash 是否指向某个 tab 或具体卡片
    const hash = (location.hash || "").replace("#", "");
    if (["rules", "strategy", "risk"].includes(hash)) {
      state.tab = hash;
    }

    // 收集本页全部标签
    const tagSet = new Set();
    ["rules", "strategy", "risk"].forEach(k => {
      domainData.pillars[k].forEach(item => (item.tags || []).forEach(t => tagSet.add(t)));
    });
    const pageTags = Array.from(tagSet);

    // 1. 渲染页头、面包屑与 3 列核心特征条
    document.getElementById("domainBreadcrumbName").textContent = domainData.name;
    document.getElementById("domainH1").textContent = `${domainData.code} · ${domainData.name}`;
    document.getElementById("domainEnName").textContent = domainData.enName;
    document.getElementById("domainTagline").textContent = domainData.tagline;

    const stripEl = document.getElementById("domainMetricStrip");
    if (stripEl && domainData.metrics) {
      stripEl.innerHTML = domainData.metrics.map(m => `
        <div class="tw-strip-cell">
          <div class="tw-strip-label"><span>${m.label}</span><span class="tw-badge ${m.tone || "teal"}">${m.badge}</span></div>
          <div class="tw-strip-value tabular">${m.value}</div>
          <div class="tw-strip-sub">${m.sub}</div>
        </div>
      `).join("");
    }

    // 2. 渲染标签筛选条
    function renderTagStrip() {
      const el = document.getElementById("domainTagStrip");
      if (!el) return;
      el.innerHTML = `
        <span class="tw-pill-strip-label">🏷️ 快捷筛选</span>
        <button class="tw-topic-pill ${!state.activeTag ? "active" : ""}" data-tag="">全部</button>
        ${pageTags.map(t =>
          `<button class="tw-topic-pill ${state.activeTag === t ? "active" : ""}" data-tag="${t}">${t}</button>`
        ).join("")}
      `;
      el.querySelectorAll(".tw-topic-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          const t = btn.getAttribute("data-tag");
          state.activeTag = t || null;
          renderTagStrip();
          renderBody();
        });
      });
    }

    function matches(item) {
      if (state.activeTag && !(item.tags || []).includes(state.activeTag)) return false;
      const q = state.query.trim().toLowerCase();
      if (!q) return true;
      const blob = [
        item.title, item.summary,
        (item.tags || []).join(" "),
        (item.specGrid || []).map(s => s.label + " " + s.value).join(" "),
        (item.details || []).join(" "),
        item.formula ? item.formula.label : "",
        item.callout ? item.callout.title + " " + item.callout.text : "",
        item.subTable ? item.subTable.rows.flat().join(" ") : "",
        (item.extraTables || []).map(t => (t.title || "") + " " + t.rows.flat().join(" ")).join(" ")
      ].join(" ").replace(/<[^>]+>/g, " ").toLowerCase();
      return blob.includes(q);
    }

    const pillarMeta = [
      { key: "rules", title: "一、交易业务规则与中国市场现状", dot: "#2563eb" },
      { key: "strategy", title: "二、核心策略逻辑", dot: "#009588" },
      { key: "risk", title: "三、风控与合规要求", dot: "#e11d48" }
    ];

    // 3. 渲染主体卡片与右侧 TOC
    function renderBody() {
      const filtered = {};
      let total = 0;
      pillarMeta.forEach(p => {
        filtered[p.key] = domainData.pillars[p.key].filter(matches);
        total += filtered[p.key].length;
      });

      // 工具栏 Tab
      const toolbarEl = document.getElementById("domainToolbar");
      toolbarEl.innerHTML = `
        <div class="tw-segmented" role="tablist">
          <button class="tw-seg-btn ${state.tab === "all" ? "active" : ""}" data-tab="all">全部视图 (${total})</button>
          <button class="tw-seg-btn ${state.tab === "rules" ? "active" : ""}" data-tab="rules">业务规则 (${filtered.rules.length})</button>
          <button class="tw-seg-btn ${state.tab === "strategy" ? "active" : ""}" data-tab="strategy">策略逻辑 (${filtered.strategy.length})</button>
          <button class="tw-seg-btn ${state.tab === "risk" ? "active" : ""}" data-tab="risk">风控要求 (${filtered.risk.length})</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button class="tw-pill-btn" style="height:30px;font-size:12px;" id="toggleDomainCardsBtn">${state.allOpen ? "全部折叠" : "全部展开"}</button>
        </div>
      `;

      toolbarEl.querySelectorAll(".tw-seg-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          state.tab = btn.getAttribute("data-tab");
          renderBody();
        });
      });

      document.getElementById("toggleDomainCardsBtn").addEventListener("click", () => {
        state.allOpen = !state.allOpen;
        document.querySelectorAll(".tw-kb-card").forEach(c => c.classList.toggle("open", state.allOpen));
        document.getElementById("toggleDomainCardsBtn").textContent = state.allOpen ? "全部折叠" : "全部展开";
      });

      // 主体内容
      const bodyEl = document.getElementById("domainPillarsBody");
      const tocItems = [];
      let html = "";

      pillarMeta.forEach(p => {
        if (state.tab !== "all" && state.tab !== p.key) return;
        const list = filtered[p.key];
        if (!list.length) return;
        tocItems.push({ id: p.key, label: p.title, level: 0 });

        const hasGroups = list.some(item => item.group);
        let cardsBlockHtml = "";

        if (hasGroups) {
          const groupOrder = [];
          const groupMap = {};
          list.forEach(item => {
            const gKey = item.group || "其他";
            if (!groupMap[gKey]) {
              groupMap[gKey] = { name: gKey, desc: item.groupDesc || "", items: [] };
              groupOrder.push(gKey);
            }
            groupMap[gKey].items.push(item);
          });

          cardsBlockHtml = groupOrder.map((gKey, idx) => {
            const grp = groupMap[gKey];
            const grpId = `${p.key}-grp-${idx}`;
            tocItems.push({ id: grpId, label: grp.name, level: 1 });
            return `
              <div id="${grpId}">
                <div class="tw-subgroup-head">
                  <span class="tw-subgroup-title">
                    <span>${grp.name}</span>
                    <span class="tw-badge teal tabular">${grp.items.length} 项</span>
                  </span>
                  ${grp.desc ? `<span class="tw-subgroup-desc">${grp.desc}</span>` : ""}
                </div>
                <div class="stack-3">
                  ${grp.items.map(item => {
                    tocItems.push({ id: item.id, label: item.shortTitle || item.title, level: 2 });
                    return renderKbCard(item, state.query, state.allOpen || Boolean(state.query || state.activeTag));
                  }).join("")}
                </div>
              </div>
            `;
          }).join("");
        } else {
          cardsBlockHtml = `
            <div class="stack-3">
              ${list.map(item => {
                tocItems.push({ id: item.id, label: item.shortTitle || item.title, level: 1 });
                return renderKbCard(item, state.query, state.allOpen || Boolean(state.query || state.activeTag));
              }).join("")}
            </div>
          `;
        }

        html += `
          <section id="${p.key}">
            <h2 class="tw-pillar-title">
              <span class="tw-pillar-dot" style="background:${p.dot}"></span>
              <span>${p.title}</span>
              <span class="tw-badge muted tabular">${list.length}</span>
            </h2>
            ${cardsBlockHtml}
          </section>
        `;
      });

      if (!html) {
        html = `
          <div class="tw-card" style="text-align:center;padding:36px 20px;color:var(--text-muted);">
            <div style="font-size:24px;margin-bottom:6px;">🔎</div>
            <div style="font-weight:700;color:var(--text-primary);margin-bottom:4px;">当前筛选条件下暂无匹配条目</div>
            <div style="font-size:12.5px;">请清除搜索词或点击上方“全部”标签重置筛选。</div>
          </div>
        `;
      }
      bodyEl.innerHTML = html;

      // 右侧粘性 TOC
      const tocEl = document.getElementById("domainTocList");
      if (tocEl) {
        tocEl.innerHTML = tocItems.map(t => {
          const st = t.level === 0
            ? "font-weight:750;color:var(--text-primary);margin-top:8px;"
            : t.level === 1
              ? "font-weight:650;color:var(--teal-text);padding-left:14px;margin-top:5px;"
              : "padding-left:22px;font-size:11.6px;";
          return `<li><a class="tw-toc-link" href="#${t.id}" style="${st}">${t.label}</a></li>`;
        }).join("");
      }
    }

    // 4. 渲染底部上一页 / 下一页跨页跳转
    const pagerEl = document.getElementById("domainPager");
    if (pagerEl) {
      const idx = NAV_ITEMS.findIndex(x => x.id === domainData.id);
      const prev = idx > 0 ? NAV_ITEMS[idx - 1] : NAV_ITEMS[0];
      const next = idx < NAV_ITEMS.length - 1 ? NAV_ITEMS[idx + 1] : NAV_ITEMS[0];
      pagerEl.innerHTML = `
        <a class="tw-pager-card" href="${prev.href}">
          <span class="tw-pager-label">← 上一页</span>
          <span class="tw-pager-title">${prev.label}</span>
        </a>
        <a class="tw-pager-card next" href="${next.href}">
          <span class="tw-pager-label">下一页 →</span>
          <span class="tw-pager-title">${next.label}</span>
        </a>
      `;
    }

    // 5. 绑定页内即时搜索
    const searchInput = document.getElementById("twSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        renderBody();
      });
    }

    renderTagStrip();
    renderBody();

    // 若携带具体卡片 hash，平滑滚动并确保展开
    if (hash && !["rules", "strategy", "risk"].includes(hash)) {
      const target = document.getElementById(hash);
      if (target) {
        target.classList.add("open");
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
      }
    }
  };

  // ==========================================================================
  // C. 自定义交互专页共享壳入口 (例如 bond-multifactor.html)
  // ==========================================================================
  window.FICC_APP.initCustomPage = function (activeId, searchPlaceholder) {
    initTheme();
    renderNavbar(activeId, searchPlaceholder || "检索本页内容...");
    renderFooter();
    const pagerEl = document.getElementById("domainPager");
    if (pagerEl) {
      const idx = NAV_ITEMS.findIndex(x => x.id === activeId);
      const prev = idx > 0 ? NAV_ITEMS[idx - 1] : NAV_ITEMS[0];
      const next = idx < NAV_ITEMS.length - 1 ? NAV_ITEMS[idx + 1] : NAV_ITEMS[0];
      pagerEl.innerHTML = `
        <a class="tw-pager-card" href="${prev.href}">
          <span class="tw-pager-label">← 上一页</span>
          <span class="tw-pager-title">${prev.label}</span>
        </a>
        <a class="tw-pager-card next" href="${next.href}">
          <span class="tw-pager-label">下一页 →</span>
          <span class="tw-pager-title">${next.label}</span>
        </a>
      `;
    }
  };
})();
