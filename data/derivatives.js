/* ==========================================================================
   04 · 衍生品交易独立数据模块 (data/derivatives.js)
   后续扩充场外奇异期权定价、ISDA/SAC 条款细则或 Greeks 限额表时，直接追加对象即可
   ========================================================================== */
window.FICC_DOMAIN_DERIVATIVES = {
  id: "derivatives",
  code: "04",
  name: "衍生品交易",
  enName: "Listed & OTC Derivatives",
  pageHref: "derivatives.html",
  accentColor: "#7c3aed",
  tagline: "2026.11 首部衍生品部门规章施行 · 5 亿净资本与禁绕道减持 · 统一交易报告库（TR）与高阶 Greeks 管控",
  metrics: [
    { label: "2026 标志性规章", badge: "2026.11 施行", tone: "violet", value: "衍生品交易监督管理办法", sub: "近 6 个月净资本 ≥ 5 亿元 · 统一交易报告库（TR）" },
    { label: "市场分层与主协议", badge: "交易商分级", tone: "blue", value: "一级(AA) / 二级(A/BBB)", sub: "NAFMII / SAC / ISDA 主协议与终止净额结算" },
    { label: "核心风控维度", badge: "Greeks + XVA", tone: "rose", value: "高阶希腊字母 · IPV · TR", sub: "严堵绕道减持 · 场内对冲端程序化交易监管" }
  ],
  pillars: {
    rules: [
      {
        id: "deriv-rule-1",
        title: "《衍生品交易监督管理办法（试行）》（2026）重塑场外法治框架",
        summary: "2026 年 5 月发布、11 月 16 日正式施行；确立 5 亿元净资本底线、全面封堵绕道减持、上线统一衍生品交易报告库（TR）。",
        tags: ["CSRC/SAC", "2025-2026新规", "硬控红线"],
        details: [
          "<strong>首部衍生品部门规章落地：</strong>作为《中华人民共和国期货和衍生品法》的核心配套，证监会《衍生品交易监督管理办法（试行）》（2026.05.15 发布、<strong>2026.11.16 施行</strong>）统一规范期货以外的互换、远期与非标准化期权，确立<strong>“鼓励套期保值、限制过度投机、服务实体经济”</strong>导向。",
          "<strong>净资本量化门槛：</strong>证券公司、期货公司开展衍生品业务须满足<strong>最近 6 个月净资本持续不低于人民币 5 亿元</strong>等量化准入条件，证监会可对非集中清算机构逆周期提高净资本要求；存量不达标业务不得新增、过渡期内到期了结。",
          "<strong>彻底封堵“绕道减持”：</strong>明文禁止衍生品经营机构与上市公司大股东、实际控制人、董监高等开展以该上市公司股票为标的的衍生品交易，严打利用收益互换/场外期权变相减持、操纵股价与利益输送。",
          "<strong>履约保证金与交易报告库（TR）：</strong>明确保证金涵盖现金及债券、股票、基金份额、标准仓单等高流动性有价证券（实行动态折扣率），支持质押与保证金权利转移；建立统一<strong>衍生品交易报告库（TR）</strong>集中收集分析全市场敞口，严格执行<strong>实名制账户，严禁出借或借用交易账户</strong>。"
        ],
        callout: {
          type: "red",
          title: "2026 年场外衍生品三大不可触碰红线",
          text: "① 禁止与上市公司大股东/实控人/董监高开展挂钩本公司股票的衍生品交易；② 严禁无资质或净资本不达标新增展业；③ 严禁出借/借用衍生品实名账户及漏报/瞒报交易报告库（TR）。"
        },
        sources: [
          { name: "中国证监会", url: "https://www.csrc.gov.cn/" },
          { name: "中国证券业协会", url: "https://www.sac.net.cn/" }
        ],
        updated: "2026-12"
      },
      {
        id: "deriv-rule-2",
        title: "交易商分层管理（SAC）、主协议与强制集中清算体系",
        summary: "券商执行一级（AA）/二级（A/BBB）分层对冲；NAFMII/SAC/ISDA 主协议与《期货和衍生品法》夯实终止净额结算。",
        tags: ["CSRC/SAC", "NAFMII", "CFETS"],
        details: [
          "<strong>券商交易商分层（SAC 办法）：</strong>《证券公司场外期权业务管理办法》《收益互换业务管理办法》统一实行分层准入——<strong>一级交易商</strong>（最近一年分类评级 A 类 AA 级以上，证监会认可，可直连沪深交易所开立个股对冲专户）；<strong>二级交易商</strong>（A/BBB 级以上，中证协备案，<strong>仅能通过一级交易商开展场内个股对冲</strong>，接受一级交易商监测评估）；无资质券商仅能以自营目的参与。",
          "<strong>主协议与终止净额结算：</strong>银行间签 <strong>NAFMII 主协议</strong>、证券期货签 <strong>SAC 主协议</strong>、跨境签 <strong>ISDA 主协议 + CSA</strong>。《期货和衍生品法》在法律层面确立了<strong>单一协议与终止净额结算（Close-out Netting）</strong>的破产隔离效力，防止违约破产时被挑拣履行（Cherry-Picking）。",
          "<strong>集中清算（CCP）与全生命周期事件：</strong>主流人民币 IRS 实行上清所强制 CCP 清算；场内国债/股指/商品期货期权实行当日无负债结算；OTC 需规范管理交易确认、每日盯市、敲入/敲出观察、行权指派、提前终止及标的除权除息/合并分拆调整（Corporate Actions）。"
        ],
        sources: [
          { name: "中国证券业协会", url: "https://www.sac.net.cn/" },
          { name: "交易商协会", url: "https://www.nafmii.org.cn/" }
        ]
      }
    ],
    strategy: [
      {
        id: "deriv-strat-1",
        title: "场外期权动态复制对冲（Dynamic Hedging）与波动率曲面交易",
        summary: "做市台通过标的期货/现货高频对冲 Delta，管理障碍临界点 Gamma 反转与 Pin/Gap 风险；捕捉 IV 与 RV 错配。",
        tags: ["CSRC/SAC"],
        details: [
          "<strong>OTC 做市与风险对冲：</strong>围绕代客套保期权与合规结构化产品（香草、障碍、鲨鱼鳍、亚式、雪球等），交易台在定价曲面预留合理对冲缓冲（Over-hedge），通过场内期货/现货动态对冲 Delta，重点管理敲入/敲出障碍位附近的 <strong>Gamma 剧烈反转、钉住风险（Pin Risk）与隔夜跳空风险（Gap Risk）</strong>。",
          "<strong>波动率与希腊字母相对价值：</strong>利用场内 ETF/股指/商品期权构建跨式（Straddle）、宽跨式（Strangle）、日历价差与偏度（Skew）/凸度（Smile）组合，分离方向性风险，收割波动率溢价。"
        ]
      },
      {
        id: "deriv-strat-2",
        title: "利率/信用衍生品协同与合规化机构风险管理转型",
        summary: "围绕国债期货 CTD/IRR、IRS 基差与 CRMW 展开策略；2026 新规下行业加速向实体套保与中长期资金保护转型。",
        tags: ["CFETS", "CSRC/SAC", "2025-2026新规"],
        details: [
          "<strong>固收与信用衍生品联动：</strong>开展中金所国债期货 CTD（最便宜可交割券）基差与 IRR（隐含回购利率）套利；利用 FR007 与 Shibor/LPR 互换进行基差互换；利用 CRMW/CDS 对冲信用债违约或实施“现券+信用保护”负基差套利。",
          "<strong>业务战略升级：</strong>在 2026 年衍生品新规出清通道与过度投机后，头部机构加速转向<strong>实体企业大宗商品/汇率定制套保、中长期资金（险资/理财/社保）尾部下行保护策略及跨境互联做市</strong>。"
        ]
      }
    ],
    risk: [
      {
        id: "deriv-risk-1",
        title: "全阶希腊字母限额、二维情景网格与模型风险（MRM / IPV）",
        summary: "分标的/分期限桶监控 Delta 至 Vanna/Volga；独立模型验证与每日 IPV / PnL Explain 防范估值操纵。",
        tags: ["CBA/金监", "CSRC/SAC", "公式与计量", "硬控红线"],
        details: [
          "<strong>希腊字母与情景矩阵：</strong>按标的与期限桶（Tenor Bucket）设置一阶（Delta/Vega/Rho）与二阶交叉（Gamma/Vanna/Volga）限额；对奇异期权叠加 <strong>Spot × Vol 二维压力网格（Scenario Matrix）</strong>与敲入/敲出临近度预警（Barrier Proximity Alert）。",
          "<strong>模型风险管理（MRM）与 IPV：</strong>Black-Scholes、SABR、Local Vol、Heston、Hull-White 等定价模型须经独立风控团队验证后方可上线，严禁交易员私调参数；中后台每日独立开展<strong>独立价格验证（IPV）</strong>与 <strong>PnL 归因（PnL Explain）</strong>，未解释残差超阈值立即核查。"
        ],
        formula: {
          label: "衍生品组合损益全阶希腊字母泰勒归因",
          html: 'ΔV ≈ Δ·δS + <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>Γ(δS)<sup>2</sup> + ν·δσ + Θ·δt + ρ·δr + Vanna·δS·δσ + <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span>Volga·(δσ)<sup>2</sup>'
        }
      },
      {
        id: "deriv-risk-2",
        title: "交易对手信用风险（CCR / XVA）、程序化对冲监管与 TR 报送",
        summary: "将 CVA/FVA/MVA 嵌入报价；严格执行场内对冲端程序化交易报告与衍生品交易报告库全量报送。",
        tags: ["CSRC/SAC", "沪深交易所", "2025-2026新规", "硬控红线"],
        details: [
          "<strong>CCR 与 XVA 估值调整：</strong>按 SA-CCR 或内模法计量预期敞口（EE/EEPE/PFE）占用授信，将 <strong>CVA（信用估值调整）、DVA、FVA（融资估值调整）、MVA（初始保证金估值调整）</strong>纳入交易定价与考核；严管非现金保证金折扣调整与追保违约处置。",
          "<strong>程序化对冲与合规硬控：</strong>衍生品场内对冲账户须全面落实证监会及沪深交易所<strong>程序化交易报告制度、差异化收费及高频异常申报/大额撤单重点监控</strong>；事前拦截上市公司关联人标的交易、适当性不符客户与单一标的集中度超限，事后准确对接<strong>衍生品交易报告库（TR）</strong>。"
        ]
      }
    ]
  }
};
