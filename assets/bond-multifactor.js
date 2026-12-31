/* ==========================================================================
   债券多因子投资专页交互引擎 (assets/bond-multifactor.js)
   驱动 bond-multifactor.html：
     - 414 项债券标准因子全景字典（多维筛选、全文检索、分页/全量、19字段展开、CSV导出）
     - 实盘 SQLite 67,023 条落库审计、前滚 MAD 清洗与 32 因子单因子检验 + IC 热力矩阵
     - 四大算法预测模型与 AKQuant 0.4.31 回测对比、费率敏感性、2025-08-08 税改拆解
     - 四大常用 Benchmark 切换、Jensen's Alpha / Newey-West 显著性检验与华泰排雷审计
   ========================================================================== */
(function () {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pct(v, digits) {
    if (v == null || !isFinite(v)) return "-";
    const d = digits == null ? 2 : digits;
    return (v * 100).toFixed(d) + "%";
  }

  function signedPct(v, digits) {
    if (v == null || !isFinite(v)) return "-";
    const d = digits == null ? 2 : digits;
    const n = v * 100;
    return (n >= 0 ? "+" : "") + n.toFixed(d) + "%";
  }

  function num(v, digits) {
    if (v == null || !isFinite(v)) return "-";
    return Number(v).toFixed(digits == null ? 2 : digits);
  }

  function dimTone(dim) {
    if (!dim) return "muted";
    if (dim.includes("基本面")) return "blue";
    if (dim.includes("资金面")) return "teal";
    if (dim.includes("供需")) return "amber";
    if (dim.includes("估值")) return "violet";
    if (dim.includes("情绪")) return "rose";
    return "muted";
  }

  function gradeTone(g) {
    if (!g) return "muted";
    if (g.startsWith("A")) return "teal";
    if (g.startsWith("B")) return "blue";
    if (g.startsWith("C")) return "amber";
    return "rose";
  }

  window.initBondMultifactorPage = function () {
    const D = window.BOND_MULTIFACTOR_DATA;
    if (!D) return;

    // 1. 初始化共享顶部导航栏 & 页脚（由 assets/app.js 提供）
    if (window.FICC_APP && window.FICC_APP.initCustomPage) {
      window.FICC_APP.initCustomPage("bond-multifactor", "检索 414 项债券因子名称、ID、定义或 MCP 接口...");
    }

    const factors = D.excel.factors || [];
    const stats = D.excel.stats || {};
    const dbInv = D.dbInventory || {};
    const research = D.research || {};
    const bt = D.backtest || {};
    const charts = D.charts || {};
    const latest = bt.latest_signals || {};

    // ========================================================================
    // 顶部 4 列核心 KPI 指标条
    // ========================================================================
    const kpiStrip = document.getElementById("bmfMetricStrip");
    if (kpiStrip) {
      kpiStrip.innerHTML = `
        <div class="tw-strip-cell">
          <div class="tw-strip-label"><span>标准债券因子全景库</span><span class="tw-badge violet">v2.0 重构</span></div>
          <div class="tw-strip-value tabular">${stats.total || 414} 项指标</div>
          <div class="tw-strip-sub">5 大维度 · ${(stats.bySubcat || []).length} 二级分类 · 19 字段全量口径</div>
        </div>
        <div class="tw-strip-cell">
          <div class="tw-strip-label"><span>实盘 SQLite PIT 落库</span><span class="tw-badge teal">零未来函数</span></div>
          <div class="tw-strip-value teal tabular">${(dbInv.totalObs || 0).toLocaleString()} 条实测</div>
          <div class="tw-strip-sub">${dbInv.syncedSeries}/${dbInv.registeredSeries} 序列 · ${dbInv.dbSizeMb} MB · 2018–2026</div>
        </div>
        <div class="tw-strip-cell">
          <div class="tw-strip-label"><span>光大五维单因子筛选</span><span class="tw-badge blue">Huber RLM</span></div>
          <div class="tw-strip-value tabular">${research.passed_eb_score_ge3 || 15} 达标 → ${research.final_selected_count || 11} 无共线</div>
          <div class="tw-strip-sub">DR001 / T期货动量 / 贷款增速 满分 5 分</div>
        </div>
        <div class="tw-strip-cell">
          <div class="tw-strip-label"><span>AKQuant 0.4.31 实证</span><span class="tw-badge amber">0 笔拒单</span></div>
          <div class="tw-strip-value emerald tabular">回撤 -5.96% · 年化 6.45%</div>
          <div class="tw-strip-sub">最新聚合信号：<strong>${esc(latest.recommended_leg || "长久期")}</strong> (${esc(latest.date || "")})</div>
        </div>
      `;
    }

    // ========================================================================
    // Section 1: 414 项债券多因子全景字典（交互式查询器）
    // ========================================================================
    const fState = {
      dim: "ALL",
      subcat: "ALL",
      grade: "ALL",
      route: "ALL",
      query: "",
      pageSize: 25,
      page: 1,
      expandedIds: new Set()
    };

    const dimPillsEl = document.getElementById("bmfDimPills");
    const subcatSel = document.getElementById("bmfSubcatSelect");
    const gradeSel = document.getElementById("bmfGradeSelect");
    const routeSel = document.getElementById("bmfRouteSelect");
    const pageSizeSel = document.getElementById("bmfPageSizeSelect");
    const searchInput = document.getElementById("bmfFactorSearch");
    const countLabel = document.getElementById("bmfFilterCount");
    const tableBody = document.getElementById("bmfFactorTbody");
    const pagerEl = document.getElementById("bmfFactorPager");

    function populateDropdowns() {
      if (gradeSel) {
        gradeSel.innerHTML = `<option value="ALL">全部覆盖分级 (A/B/C/D)</option>` +
          (stats.byGrade || []).map(x => `<option value="${esc(x.label)}">${esc(x.label)} (${x.count})</option>`).join("");
      }
      if (routeSel) {
        routeSel.innerHTML = `<option value="ALL">全部推荐 MCP 路由</option>` +
          (stats.byRoute || []).map(x => `<option value="${esc(x.label)}">${esc(x.label)} (${x.count})</option>`).join("");
      }
      refreshSubcatDropdown();
    }

    function refreshSubcatDropdown() {
      if (!subcatSel) return;
      const pool = fState.dim === "ALL" ? factors : factors.filter(f => f.dim === fState.dim);
      const map = new Map();
      pool.forEach(f => map.set(f.subcat, (map.get(f.subcat) || 0) + 1));
      const entries = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
      subcatSel.innerHTML = `<option value="ALL">全部二级分类 (${entries.length}类)</option>` +
        entries.map(([k, v]) => `<option value="${esc(k)}">${esc(k)} (${v})</option>`).join("");
      if (fState.subcat !== "ALL" && !map.has(fState.subcat)) fState.subcat = "ALL";
      subcatSel.value = fState.subcat;
    }

    function renderDimPills() {
      if (!dimPillsEl) return;
      const allBtn = `<button class="tw-topic-pill ${fState.dim === "ALL" ? "active" : ""}" data-dim="ALL"><span>全部维度</span><span class="tw-topic-count tabular">${factors.length}</span></button>`;
      const dimBtns = (stats.byDim || []).map(x =>
        `<button class="tw-topic-pill ${fState.dim === x.label ? "active" : ""}" data-dim="${esc(x.label)}"><span>${esc(x.label)}</span><span class="tw-topic-count tabular">${x.count}</span></button>`
      ).join("");
      dimPillsEl.innerHTML = `<span class="tw-pill-strip-label">🧭 五碗面维度</span>` + allBtn + dimBtns;
      dimPillsEl.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", () => {
          fState.dim = btn.getAttribute("data-dim");
          fState.subcat = "ALL";
          fState.page = 1;
          renderDimPills();
          refreshSubcatDropdown();
          renderFactorTable();
        });
      });
    }

    function getFilteredFactors() {
      const q = fState.query.trim().toLowerCase();
      return factors.filter(f => {
        if (fState.dim !== "ALL" && f.dim !== fState.dim) return false;
        if (fState.subcat !== "ALL" && f.subcat !== fState.subcat) return false;
        if (fState.grade !== "ALL" && f.grade !== fState.grade) return false;
        if (fState.route !== "ALL" && f.primaryRoute !== fState.route) return false;
        if (q) {
          const blob = [
            f.id, f.origId, f.dim, f.logic, f.subcat, f.name, f.definition,
            f.type, f.unit, f.freq, f.pitRule, f.sourceReport,
            f.primaryRoute, f.dmLogic, f.akLogic, f.tsLogic, f.calcLogic, f.grade, f.auditNote
          ].join(" ").toLowerCase();
          if (!blob.includes(q)) return false;
        }
        return true;
      });
    }

    function renderFactorDetailRow(f) {
      return `
        <tr class="bmf-detail-row">
          <td colspan="7" style="background:var(--bg-subtle);padding:14px 16px;">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;">
              <div class="bmf-detail-box">
                <div class="bmf-detail-k">① 基础标识与一级逻辑</div>
                <div class="bmf-detail-v">
                  <strong>标准ID：</strong><code>${esc(f.id)}</code> &nbsp; <strong>原Excel ID：</strong><code>${esc(f.origId || "新增补齐")}</code><br/>
                  <strong>一级逻辑：</strong>${esc(f.logic)}<br/>
                  <strong>因子类型：</strong>${esc(f.type)} &nbsp;|&nbsp; <strong>计量单位：</strong>${esc(f.unit)} &nbsp;|&nbsp; <strong>频率：</strong>${esc(f.freq)}
                </div>
              </div>
              <div class="bmf-detail-box">
                <div class="bmf-detail-k">② 业务解释 / 统计口径与研报出处</div>
                <div class="bmf-detail-v">
                  ${esc(f.definition)}<br/>
                  <span style="color:var(--text-muted);font-size:12px;"><strong>研报出处：</strong>${esc(f.sourceReport)}</span>
                </div>
              </div>
              <div class="bmf-detail-box">
                <div class="bmf-detail-k">③ 点时可用日规则 (PIT 防未来函数)</div>
                <div class="bmf-detail-v">${esc(f.pitRule)}</div>
              </div>
              <div class="bmf-detail-box">
                <div class="bmf-detail-k">④ 计算 / 合成 / 加工逻辑</div>
                <div class="bmf-detail-v">${esc(f.calcLogic)}</div>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-top:10px;">
              <div class="bmf-mcp-card">
                <div class="bmf-detail-k" style="color:var(--teal-text);">DM MCP 接口与取数逻辑</div>
                <div class="bmf-detail-v" style="font-size:12px;">${esc(f.dmLogic)}</div>
              </div>
              <div class="bmf-mcp-card">
                <div class="bmf-detail-k" style="color:var(--blue);">AKTools (AKShare 1.20.82) 接口逻辑</div>
                <div class="bmf-detail-v" style="font-size:12px;">${esc(f.akLogic)}</div>
              </div>
              <div class="bmf-mcp-card">
                <div class="bmf-detail-k" style="color:var(--violet);">Tushare MCP 接口与权限状态</div>
                <div class="bmf-detail-v" style="font-size:12px;">${esc(f.tsLogic)}</div>
              </div>
            </div>
            ${f.auditNote ? `<div style="margin-top:9px;font-size:12px;color:var(--text-muted);border-top:1px dashed var(--border);padding-top:7px;"><strong>审计修订说明：</strong>${esc(f.auditNote)}</div>` : ""}
          </td>
        </tr>
      `;
    }

    function renderFactorTable() {
      const list = getFilteredFactors();
      const total = list.length;
      const pageSize = fState.pageSize === 9999 ? Math.max(total, 1) : fState.pageSize;
      const totalPages = Math.max(1, Math.ceil(total / pageSize));
      if (fState.page > totalPages) fState.page = totalPages;

      const start = (fState.page - 1) * pageSize;
      const slice = list.slice(start, start + pageSize);

      if (countLabel) {
        countLabel.innerHTML = `当前筛选命中 <strong class="tabular" style="color:var(--teal-text);">${total}</strong> / ${factors.length} 项标准因子（显示第 ${total ? start + 1 : 0}–${start + slice.length} 条；点击任意行展开全部 19 项口径与三源 MCP 接口）`;
      }

      if (!tableBody) return;
      if (!slice.length) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--text-muted);">未匹配到符合条件的债券因子，请放宽维度/分级或关键词筛选。</td></tr>`;
      } else {
        tableBody.innerHTML = slice.map(f => {
          const isOpen = fState.expandedIds.has(f.id);
          const shortDef = f.definition.length > 78 ? f.definition.slice(0, 78) + "…" : f.definition;
          const shortRoute = f.primaryRoute.length > 22 ? f.primaryRoute.slice(0, 22) + "…" : f.primaryRoute;
          return `
            <tr class="bmf-factor-row ${isOpen ? "expanded" : ""}" data-fid="${esc(f.id)}" style="cursor:pointer;">
              <td style="white-space:nowrap;">
                <code style="font-weight:700;">${esc(f.id)}</code>
                <div style="font-size:10.5px;color:var(--text-faint);margin-top:2px;">${esc(f.origId || "新增")}</div>
              </td>
              <td style="min-width:128px;">
                <span class="tw-badge ${dimTone(f.dim)}">${esc(f.dim)}</span>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">${esc(f.subcat)}</div>
              </td>
              <td style="min-width:170px;">
                <div style="font-weight:700;color:var(--text-primary);">${esc(f.name)}</div>
                <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${esc(f.type)} · ${esc(f.freq)} · ${esc(f.unit)}</div>
              </td>
              <td style="min-width:220px;font-size:12.2px;line-height:1.5;">${esc(shortDef)}</td>
              <td style="min-width:135px;font-size:11.8px;">
                <div style="font-weight:600;color:var(--text-primary);" title="${esc(f.primaryRoute)}">${esc(shortRoute)}</div>
                <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${esc(f.sourceReport.slice(0, 26))}</div>
              </td>
              <td style="white-space:nowrap;">
                <span class="tw-badge ${gradeTone(f.grade)}">${esc(f.grade.split("-")[0])}</span>
                <div style="font-size:10.5px;color:var(--text-muted);margin-top:2px;">${esc(f.grade.split("-").slice(1).join("-"))}</div>
              </td>
              <td style="text-align:center;white-space:nowrap;">
                <span class="tw-badge muted">${isOpen ? "收起 ▴" : "19项详情 ▾"}</span>
              </td>
            </tr>
            ${isOpen ? renderFactorDetailRow(f) : ""}
          `;
        }).join("");

        tableBody.querySelectorAll(".bmf-factor-row").forEach(tr => {
          tr.addEventListener("click", () => {
            const fid = tr.getAttribute("data-fid");
            if (fState.expandedIds.has(fid)) fState.expandedIds.delete(fid);
            else fState.expandedIds.add(fid);
            renderFactorTable();
          });
        });
      }

      if (pagerEl) {
        pagerEl.innerHTML = `
          <div style="font-size:12px;color:var(--text-muted);" class="tabular">第 ${fState.page} / ${totalPages} 页（共 ${total} 项）</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="tw-pill-btn" style="height:28px;font-size:12px;" id="bmfPrevPage" ${fState.page <= 1 ? "disabled" : ""}>← 上一页</button>
            <button class="tw-pill-btn" style="height:28px;font-size:12px;" id="bmfNextPage" ${fState.page >= totalPages ? "disabled" : ""}>下一页 →</button>
            <button class="tw-pill-btn" style="height:28px;font-size:12px;" id="bmfExpandAllPage">展开本页全部</button>
            <button class="tw-pill-btn" style="height:28px;font-size:12px;" id="bmfExportCsv">导出筛选 CSV</button>
          </div>
        `;
        const prevBtn = document.getElementById("bmfPrevPage");
        const nextBtn = document.getElementById("bmfNextPage");
        const expBtn = document.getElementById("bmfExpandAllPage");
        const csvBtn = document.getElementById("bmfExportCsv");
        if (prevBtn) prevBtn.onclick = () => { if (fState.page > 1) { fState.page--; renderFactorTable(); } };
        if (nextBtn) nextBtn.onclick = () => { if (fState.page < totalPages) { fState.page++; renderFactorTable(); } };
        if (expBtn) expBtn.onclick = () => {
          const allOpen = slice.every(x => fState.expandedIds.has(x.id));
          slice.forEach(x => allOpen ? fState.expandedIds.delete(x.id) : fState.expandedIds.add(x.id));
          renderFactorTable();
        };
        if (csvBtn) csvBtn.onclick = () => {
          const cols = ["id","origId","dim","logic","subcat","name","definition","type","unit","freq","pitRule","sourceReport","primaryRoute","dmLogic","akLogic","tsLogic","calcLogic","grade","auditNote"];
          const hdr = (D.excel.headers || cols).map(h => `"${String(h).replace(/"/g, '""')}"`).join(",");
          const lines = list.map(row => cols.map(c => `"${String(row[c] || "").replace(/"/g, '""')}"`).join(","));
          const blob = new Blob(["\uFEFF" + hdr + "\n" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `bond_factors_filtered_${list.length}.csv`;
          a.click();
        };
      }
    }

    populateDropdowns();
    renderDimPills();
    renderFactorTable();

    if (subcatSel) subcatSel.onchange = () => { fState.subcat = subcatSel.value; fState.page = 1; renderFactorTable(); };
    if (gradeSel) gradeSel.onchange = () => { fState.grade = gradeSel.value; fState.page = 1; renderFactorTable(); };
    if (routeSel) routeSel.onchange = () => { fState.route = routeSel.value; fState.page = 1; renderFactorTable(); };
    if (pageSizeSel) pageSizeSel.onchange = () => { fState.pageSize = Number(pageSizeSel.value); fState.page = 1; renderFactorTable(); };
    if (searchInput) searchInput.oninput = () => { fState.query = searchInput.value; fState.page = 1; renderFactorTable(); };

    // 同步顶部全局导航搜索框到 414 因子检索器
    const navSearch = document.getElementById("twSearchInput");
    if (navSearch) {
      navSearch.addEventListener("input", () => {
        fState.query = navSearch.value;
        if (searchInput) searchInput.value = navSearch.value;
        fState.page = 1;
        renderFactorTable();
      });
    }

    // 渲染覆盖分级概览条
    const gradeSummaryEl = document.getElementById("bmfGradeSummary");
    if (gradeSummaryEl) {
      gradeSummaryEl.innerHTML = (stats.byGrade || []).map(g => {
        const share = ((g.count / Math.max(stats.total, 1)) * 100).toFixed(1);
        return `
          <div class="tw-card" style="padding:11px 14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span class="tw-badge ${gradeTone(g.label)}">${esc(g.label)}</span>
              <span class="tabular" style="font-size:17px;font-weight:800;">${g.count}</span>
            </div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">占 414 因子库 <strong class="tabular">${share}%</strong></div>
          </div>
        `;
      }).join("");
    }

    // Sheet 5 & Sheet 6 折叠参考表
    const mcpRefEl = document.getElementById("bmfMcpMatrixWrap");
    if (mcpRefEl && D.excel.mcpMatrix && D.excel.mcpMatrix.headers.length) {
      const m = D.excel.mcpMatrix;
      mcpRefEl.innerHTML = `<table><thead><tr>${m.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${m.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    }

    // ========================================================================
    // Section 3: 实盘落库 SQLite 55 序列清单与 MAD 清洗审计
    // ========================================================================
    const dbBody = document.getElementById("bmfDbInventoryTbody");
    if (dbBody && dbInv.series) {
      dbBody.innerHTML = dbInv.series.map(s => `
        <tr>
          <td><code>${esc(s.code)}</code></td>
          <td><code>${esc(s.stdId)}</code></td>
          <td style="font-weight:600;color:var(--text-primary);">${esc(s.name)}</td>
          <td><span class="tw-badge ${dimTone(s.dim)}">${esc(s.dim)}</span></td>
          <td class="tabular">${esc(s.freq)} / +${s.pitLag}d</td>
          <td><code>${esc(s.source)}</code></td>
          <td class="tabular" style="font-weight:700;color:${s.rows > 0 ? "var(--emerald)" : "var(--rose)"};">${s.rows.toLocaleString()}</td>
          <td class="tabular" style="font-size:11.8px;">${esc(s.minDate)} ~ ${esc(s.maxDate)}</td>
        </tr>
      `).join("");
    }

    // ========================================================================
    // Section 4: 单因子统计检验（光大框架 OLS vs Huber RLM + 5维评分）& IC 矩阵
    // ========================================================================
    const sfAll = research.single_factor_tests || [];
    let sfFilter = "ALL";
    const sfBody = document.getElementById("bmfSingleFactorTbody");
    const sfFilterBar = document.getElementById("bmfSfFilterBar");

    function renderSfTable() {
      const list = sfFilter === "SELECTED" ? sfAll.filter(x => x.selected_final)
        : sfFilter === "PASS3" ? sfAll.filter(x => x.selected_stage1)
        : sfAll;
      if (!sfBody) return;
      sfBody.innerHTML = list.map(r => {
        const scTone = r.eb_score >= 5 ? "teal" : r.eb_score >= 3 ? "blue" : "muted";
        const noteTone = r.selected_final ? "teal" : r.selected_stage1 ? "amber" : "muted";
        return `
          <tr>
            <td style="white-space:nowrap;"><code>${esc(r.factor_code)}</code><div style="font-size:10.5px;color:var(--text-faint);">${esc(r.std_id)}</div></td>
            <td><div style="font-weight:600;color:var(--text-primary);">${esc(r.name)}</div><span class="tw-badge ${dimTone(r.dimension)}">${esc(r.dimension)}</span></td>
            <td class="tabular" style="color:${(r.rlm_ret_ann || 0) > 0 ? "var(--emerald)" : "var(--rose)"};font-weight:700;">${signedPct(r.rlm_ret_ann, 2)}</td>
            <td class="tabular"><strong>${num(r.rlm_t_nw, 2)}</strong> <span style="color:var(--text-faint);font-size:11px;">/ ${num(r.ols_t_nw, 2)}</span></td>
            <td class="tabular">${num(r.ic_mean, 3)} <span style="color:var(--text-faint);font-size:11px;">(${pct(r.ic_pos_pct, 0)})</span></td>
            <td class="tabular" style="font-weight:700;color:${(r.ir || 0) >= 0.2 ? "var(--teal-text)" : "var(--text-muted)"};">${num(r.ir, 2)}</td>
            <td class="tabular">${signedPct(r.q5_q1_spread, 2)} <span style="color:var(--text-faint);font-size:11px;">(ρ=${num(r.mono_corr, 2)})</span></td>
            <td class="tabular" style="text-align:center;"><span class="tw-badge ${scTone}">${r.eb_score} / 5</span></td>
            <td><span class="tw-badge ${noteTone}">${esc(r.prune_note || "")}</span></td>
          </tr>
        `;
      }).join("");
    }

    if (sfFilterBar) {
      sfFilterBar.innerHTML = `
        <button class="tw-seg-btn active" data-sf="ALL">全部 32 候选因子</button>
        <button class="tw-seg-btn" data-sf="PASS3">一阶段达标 ≥3分 (${sfAll.filter(x => x.selected_stage1).length})</button>
        <button class="tw-seg-btn" data-sf="SELECTED">二阶段无共线核心池 (${sfAll.filter(x => x.selected_final).length})</button>
      `;
      sfFilterBar.querySelectorAll("button").forEach(b => {
        b.onclick = () => {
          sfFilter = b.getAttribute("data-sf");
          sfFilterBar.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === b));
          renderSfTable();
        };
      });
    }
    renderSfTable();

    // IC 相关性热力矩阵 (Top-10 因子)
    const icHeatEl = document.getElementById("bmfIcHeatmap");
    const icMat = research.ic_corr_top10 || {};
    const icKeys = Object.keys(icMat);
    if (icHeatEl && icKeys.length) {
      icHeatEl.innerHTML = `
        <table>
          <thead><tr><th>因子代码</th>${icKeys.map(k => `<th style="font-size:10.5px;">${esc(k.replace("F_", ""))}</th>`).join("")}</tr></thead>
          <tbody>
            ${icKeys.map(r => `
              <tr>
                <td style="font-weight:700;font-size:11px;white-space:nowrap;"><code>${esc(r)}</code></td>
                ${icKeys.map(c => {
                  const v = icMat[r] ? icMat[r][c] : null;
                  if (v == null) return `<td>-</td>`;
                  const av = Math.abs(v);
                  const bg = r === c ? "var(--bg-muted)"
                    : av > 0.65 ? "rgba(225, 29, 72, 0.22)"
                    : v > 0.30 ? "rgba(0, 149, 136, 0.16)"
                    : v < -0.30 ? "rgba(37, 99, 235, 0.14)" : "transparent";
                  return `<td class="tabular" style="background:${bg};text-align:center;font-size:11px;font-weight:${av > 0.65 && r !== c ? "800" : "500"};color:${av > 0.65 && r !== c ? "var(--rose)" : "var(--text-primary)"};">${v.toFixed(2)}</td>`;
                }).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    }

    // ========================================================================
    // Section 5: 四大预测模型与 AKQuant 回测（切换 Tab + 内嵌 SVG 图表）
    // ========================================================================
    const svgNav = document.getElementById("bmfSvgNav");
    const svgAnn = document.getElementById("bmfSvgAnnual");
    const svgRlm = document.getElementById("bmfSvgRlmAlpha");
    if (svgNav && charts.navDrawdown) svgNav.innerHTML = charts.navDrawdown;
    if (svgAnn && charts.annualFactorIr) svgAnn.innerHTML = charts.annualFactorIr;
    if (svgRlm && charts.rlmAlpha) svgRlm.innerHTML = charts.rlmAlpha;

    const btTabBar = document.getElementById("bmfBtTabBar");
    const btPanel = document.getElementById("bmfBtTabPanel");
    let btTab = "summary";

    function renderBtPanel() {
      if (!btPanel) return;
      if (btTab === "summary") {
        const rows = bt.summary || [];
        btPanel.innerHTML = `
          <div class="tw-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>策略 / 基准名称</th><th>类别</th><th>年化收益</th><th>最大回撤</th>
                  <th>年化波动</th><th>Sharpe</th><th>Calmar</th><th>Sortino</th><th>切换次数</th><th>拒单</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => {
                  const gBadge = r.group === "model" ? "teal" : r.group === "benchmark" ? "violet" : r.group === "fee" ? "amber" : "blue";
                  const gTxt = r.group === "model" ? "多因子模型" : r.group === "benchmark" ? "常用基准" : r.group === "fee" ? "费率敏感" : "单维消融";
                  return `
                    <tr style="${r.strategy === "Dynamic_MaxIR_10bpRT" || r.strategy === "3D_Confirm3d_10bpRT" ? "background:var(--teal-soft);" : ""}">
                      <td><strong>${esc(r.description)}</strong><div style="font-size:11px;color:var(--text-faint);"><code>${esc(r.strategy)}</code></div></td>
                      <td><span class="tw-badge ${gBadge}">${gTxt}</span></td>
                      <td class="tabular" style="font-weight:700;color:var(--emerald);">${pct(r.ann_return, 2)}</td>
                      <td class="tabular" style="color:var(--rose);font-weight:600;">-${pct(r.max_drawdown, 2)}</td>
                      <td class="tabular">${pct(r.ann_vol, 2)}</td>
                      <td class="tabular" style="font-weight:700;">${num(r.sharpe, 2)}</td>
                      <td class="tabular">${num(r.calmar, 2)}</td>
                      <td class="tabular">${num(r.sortino, 2)}</td>
                      <td class="tabular">${r.switches} (${num(r.ann_switches, 1)}/年)</td>
                      <td class="tabular" style="color:var(--emerald);font-weight:700;">${r.rejected_orders}</td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `;
      } else if (btTab === "annual") {
        const rows = bt.annual || [];
        btPanel.innerHTML = `
          <div class="tw-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>年份</th><th>交易日</th><th>三维3日防抖</th><th>光大动态Max-IR</th><th>稳健Huber RLM</th>
                  <th>非线性ML集成</th><th>中债新综合基准</th><th>7-10Y国债基准</th><th>50/50等权</th><th>10Y+国债基准</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <td style="font-weight:700;" class="tabular">${esc(r.period)}</td>
                    <td class="tabular">${r.trading_days}</td>
                    <td class="tabular" style="font-weight:700;color:${r["3D_Confirm3d_10bpRT_ret"] >= 0 ? "var(--emerald)" : "var(--rose)"};">${signedPct(r["3D_Confirm3d_10bpRT_ret"], 2)}</td>
                    <td class="tabular" style="font-weight:700;color:${r["Dynamic_MaxIR_10bpRT_ret"] >= 0 ? "var(--teal-text)" : "var(--rose)"};">${signedPct(r["Dynamic_MaxIR_10bpRT_ret"], 2)}</td>
                    <td class="tabular">${signedPct(r["WalkForward_RLM_10bpRT_ret"], 2)}</td>
                    <td class="tabular">${signedPct(r["WalkForward_ML_10bpRT_ret"], 2)}</td>
                    <td class="tabular" style="color:var(--text-muted);">${signedPct(r["BuyHold_NewComp_ret"], 2)}</td>
                    <td class="tabular" style="color:var(--text-muted);">${signedPct(r["BuyHold_7_10Y_ret"], 2)}</td>
                    <td class="tabular" style="color:var(--text-muted);">${signedPct(r["EqualWeight_50_50_ret"], 2)}</td>
                    <td class="tabular" style="color:var(--text-muted);">${signedPct(r["BuyHold_10Y_Plus_ret"], 2)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      } else if (btTab === "regime") {
        const rows = bt.regime || [];
        btPanel.innerHTML = `
          <div class="tw-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>区间划分</th><th>交易日</th><th>三维3日防抖(年化/回撤)</th><th>光大动态Max-IR(年化/回撤)</th>
                  <th>宏观单维(年化/回撤)</th><th>中债新综合(年化/回撤)</th><th>10Y+基准(年化/回撤)</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <td style="font-weight:700;">${esc(r.period)}</td>
                    <td class="tabular">${r.trading_days}</td>
                    <td class="tabular"><strong>${signedPct(r["3D_Confirm3d_10bpRT_ann"], 2)}</strong> / -${pct(r["3D_Confirm3d_10bpRT_mdd"], 2)}</td>
                    <td class="tabular"><strong>${signedPct(r["Dynamic_MaxIR_10bpRT_ann"], 2)}</strong> / -${pct(r["Dynamic_MaxIR_10bpRT_mdd"], 2)}</td>
                    <td class="tabular"><strong>${signedPct(r["Macro_Only_ann"], 2)}</strong> / -${pct(r["Macro_Only_mdd"], 2)}</td>
                    <td class="tabular">${signedPct(r["BuyHold_NewComp_ann"], 2)} / -${pct(r["BuyHold_NewComp_mdd"], 2)}</td>
                    <td class="tabular">${signedPct(r["BuyHold_10Y_Plus_ann"], 2)} / -${pct(r["BuyHold_10Y_Plus_mdd"], 2)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      } else if (btTab === "weights") {
        const mw = (research.model_meta && research.model_meta.latest_maxir_weights) || {};
        const diag = (research.model_meta && research.model_meta.oos_diagnostics) || {};
        const sortedW = Object.entries(mw).sort((a, b) => b[1] - a[1]);
        btPanel.innerHTML = `
          <div class="tw-grid-2">
            <div class="tw-card">
              <h4 style="margin:0 0 10px;font-size:13.5px;">最新一期动态 Max-IR 因子权重 (${esc(latest.date || "")})</h4>
              <div class="tw-table-wrap">
                <table style="min-width:100%;">
                  <thead><tr><th>外生核心池因子</th><th>最新动态权重</th><th>权重条</th></tr></thead>
                  <tbody>
                    ${sortedW.map(([k, v]) => `
                      <tr>
                        <td><code>${esc(k)}</code></td>
                        <td class="tabular" style="font-weight:700;">${(v * 100).toFixed(1)}%</td>
                        <td style="width:45%;"><div style="height:8px;border-radius:99px;background:var(--bg-muted);overflow:hidden;"><div style="height:100%;width:${Math.min(100, v * 350)}%;background:var(--teal);"></div></div></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="tw-card">
              <h4 style="margin:0 0 10px;font-size:13.5px;">五大模型零前视样本外预测诊断</h4>
              <div class="tw-table-wrap">
                <table style="min-width:100%;">
                  <thead><tr><th>模型</th><th>样本外 Rank IC</th><th>20日胜率</th><th>长久期占比</th><th>最新信号</th></tr></thead>
                  <tbody>
                    ${Object.entries(diag).map(([k, v]) => `
                      <tr>
                        <td><code>${esc(k)}</code></td>
                        <td class="tabular" style="font-weight:700;color:${v.oos_rank_ic > 0 ? "var(--emerald)" : "var(--rose)"};">${num(v.oos_rank_ic, 4)}</td>
                        <td class="tabular">${pct(v.oos_20d_hit_rate, 1)}</td>
                        <td class="tabular">${pct(v.long_duration_pct, 1)}</td>
                        <td><span class="tw-badge ${v.latest_signal > 0 ? "teal" : "amber"}">${v.latest_signal > 0 ? "长久期 +1" : "短久期 -1"}</span></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      }
    }

    if (btTabBar) {
      btTabBar.querySelectorAll("button").forEach(btn => {
        btn.onclick = () => {
          btTab = btn.getAttribute("data-bttab");
          btTabBar.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === btn));
          renderBtPanel();
        };
      });
    }
    renderBtPanel();

    // ========================================================================
    // Section 6: 四大常用 Benchmark 对比 & Jensen's Alpha 显著性交互表
    // ========================================================================
    const alphaAll = bt.benchmark_alpha || [];
    const benchTabBar = document.getElementById("bmfBenchTabBar");
    const alphaTbody = document.getElementById("bmfAlphaTbody");
    const benchDescEl = document.getElementById("bmfBenchDesc");
    let activeBench = "BuyHold_NewComp";

    const BENCH_META = {
      BuyHold_NewComp: {
        name: "中债-新综合财富(总值)指数",
        desc: "中国全市场债券宽基基准（类比股票沪深300/中证全指，覆盖利率债+信用债，年化 +4.06%，波动 1.07%，Sharpe 3.79）。多因子久期轮动相对该基准取得 +1.82%~+3.83%/年显著超额，但因久期 Beta 高达 2.9~5.1 倍，CAPM Jensen's Alpha 为负。"
      },
      BuyHold_7_10Y: {
        name: "中债-国债总财富(7-10年)指数",
        desc: "公募/银行自营主动利率债最常用考核基准（年化 +4.46%，最大回撤 -4.35%，Sharpe 2.25）。所有核心多因子模型均录得正 Active Return（+1.42%~+3.43%/年）与正 Jensen's Alpha（+0.65%~+1.10%/年），年度胜率 5/7~6/7。"
      },
      EqualWeight_50_50: {
        name: "长短债 50/50 月度再平衡组合",
        desc: "久期中性静态轮动基准（平均久期最贴近动态轮动策略，年化 +5.12%，最大回撤 -4.95%）。最能剥离静态久期 Beta、纯粹检验择时能力：动态 Max-IR 录得 +0.42%/年正 Jensen's Alpha，上行捕获 106.4% vs 下行捕获 92.7%。"
      },
      BuyHold_10Y_Plus: {
        name: "中债-国债总财富(10年以上)指数",
        desc: "超长久期静态多头 Beta 基准（2020–2024 超级债牛下年化 +7.70%，最大回撤 -9.06%，Calmar 0.85）。择时策略在单边牛市中主动让渡部分绝对收益，但动态 Max-IR 将最大回撤大降 34.3%（至 -5.96%），Calmar 跃升至 0.99，上行/下行捕获比达 1.39x！"
      }
    };

    function renderAlphaTable() {
      const sub = alphaAll.filter(r => r.benchmark === activeBench);
      if (benchDescEl && BENCH_META[activeBench]) {
        benchDescEl.innerHTML = `<strong>当前基准：${esc(BENCH_META[activeBench].name)}</strong> — ${esc(BENCH_META[activeBench].desc)}`;
      }
      if (!alphaTbody) return;
      alphaTbody.innerHTML = sub.map(r => {
        const sigAct = r.active_p < 0.05 ? "teal" : r.active_p < 0.10 ? "blue" : "muted";
        const jTone = r.jensen_alpha_ann > 0 ? "var(--emerald)" : "var(--rose)";
        return `
          <tr>
            <td><strong><code>${esc(r.strategy)}</code></strong></td>
            <td class="tabular" style="font-weight:700;color:${r.active_cagr_diff >= 0 ? "var(--emerald)" : "var(--rose)"};">${signedPct(r.active_cagr_diff, 2)}</td>
            <td class="tabular">${pct(r.tracking_error, 2)}</td>
            <td class="tabular" style="font-weight:700;">${num(r.information_ratio, 2)}</td>
            <td class="tabular"><span class="tw-badge ${sigAct}">t=${num(r.active_t_nw, 2)} (p=${num(r.active_p, 3)})</span></td>
            <td class="tabular" style="font-weight:800;color:${jTone};">${signedPct(r.jensen_alpha_ann, 2)}</td>
            <td class="tabular">${num(r.beta, 2)}</td>
            <td class="tabular" style="font-size:11.8px;">t=${num(r.jensen_t_nw, 2)} (p=${num(r.jensen_p, 3)})</td>
            <td class="tabular" style="font-size:12px;">${pct(r.upside_capture, 1)} / ${pct(r.downside_capture, 1)}</td>
            <td class="tabular" style="font-weight:700;">${esc(r.annual_wins_str)}</td>
          </tr>
        `;
      }).join("");
    }

    if (benchTabBar) {
      benchTabBar.querySelectorAll("button").forEach(btn => {
        btn.onclick = () => {
          activeBench = btn.getAttribute("data-bench");
          benchTabBar.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === btn));
          renderAlphaTable();
        };
      });
    }
    renderAlphaTable();

    // 华泰“伪量化”排雷：Leave-One-Year-Out 稳健性表
    const loyoTbody = document.getElementById("bmfLoyoTbody");
    const loyoList = (bt.huatai_audit && bt.huatai_audit.leave_one_year_out) || [];
    if (loyoTbody && loyoList.length) {
      loyoTbody.innerHTML = loyoList.map(r => `
        <tr>
          <td><code>${esc(r.strategy)}</code></td>
          <td class="tabular">${pct(r.loyo_min_ann, 2)} ~ ${pct(r.loyo_max_ann, 2)}</td>
          <td class="tabular" style="font-weight:700;">${num(r.loyo_min_sharpe, 2)} ~ ${num(r.loyo_max_sharpe, 2)}</td>
          <td class="tabular">${esc(r.most_contributory_year)}年</td>
          <td class="tabular">${pct(r.ann_2020_2022, 2)} (Sharpe ${num(r.sharpe_2020_2022, 2)})</td>
          <td class="tabular">${pct(r.ann_2023_2026, 2)} (Sharpe ${num(r.sharpe_2023_2026, 2)})</td>
          <td><span class="tw-badge ${r.pass_concentration_check ? "teal" : "amber"}">${r.pass_concentration_check ? "通过单年集中度排雷" : "注意单年/低波特征"}</span></td>
        </tr>
      `).join("");
    }
  };
})();
