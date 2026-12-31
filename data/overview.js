/* ==========================================================================
   主页总体数据模块 (data/overview.js)
   用于 index.html：热点新政、10家监管映射、政策简报、横向对比矩阵、风控闭环、目录导航
   ========================================================================== */
window.FICC_OVERVIEW = {
  hotPolicies: [
    { label: "债券多因子 414 项指标 & AKQuant 回测", badge: "QUANT", href: "bond-multifactor.html" },
    { label: "买断式逆回购 & 国债买卖", badge: "PBOC", href: "bonds.html#bonds-rule-1" },
    { label: "银行间外汇管理规定 13号令", badge: "2026.02", href: "fx.html#fx-rule-1" },
    { label: "衍生品监督管理办法(试行)", badge: "2026.11", href: "derivatives.html#deriv-rule-1" },
    { label: "商业银行市场风险 金规15号", badge: "2025.06", href: "bonds.html#bonds-risk-1" },
    { label: "互换通日限额提至 450亿", badge: "2025.10", href: "crossborder.html#cb-rule-1" },
    { label: "债券通项下离岸回购", badge: "2025", href: "crossborder.html#cb-rule-1" },
    { label: "全国本外币一体化资金池", badge: "银发251号", href: "crossborder.html#cb-rule-2" },
    { label: "险资投资黄金试点 1%红线", badge: "2025.02", href: "metals.html#metals-rule-1" },
    { label: "上交所协议回购新规 56号", badge: "2026", href: "bonds.html#bonds-rule-2" }
  ],

  policyBrief: [
    {
      cat: "货币与债市",
      text: "央行工具箱进入“7天逆回购主锚 + 买断式逆回购常态化 + 公开市场国债买卖”新阶段；商业银行全面对标金规〔2025〕15号文剥离银行账簿利率风险（IRRBB）并强化每日独立估值；上交所 2026 年协议回购新规严禁以关联信用债自融质押。",
      href: "bonds.html"
    },
    {
      cat: "外汇与跨境",
      text: "《银行间外汇市场管理规定》（人行令〔2025〕第13号）于 2026 年 2 月正式施行，配合外管局银行外汇展业改革“1+6”及尽职免责机制重塑代客合规；跨境端互换通每日净限额跃升至 450 亿元、债券通离岸回购落地、本外币一体化资金池全国推开。",
      href: "crossborder.html"
    },
    {
      cat: "衍生品与贵金属",
      text: "证监会首部衍生品部门规章《衍生品交易监督管理办法（试行）》于 2026 年 11 月 16 日施行，设定 5 亿元净资本底线、封堵大股东绕道减持并建设统一交易报告库（TR）；2025 年启动的 10 家大型险企黄金投资试点为上金所引入中长期机构配置资金。",
      href: "derivatives.html"
    }
  ],

  regulators: [
    {
      abbr: "PBOC",
      shortName: "中国人民银行",
      name: "中国人民银行",
      pulseNote: "买断式逆回购 · 13号令 · 银发251号",
      tone: "",
      role: "货币政策、银行间市场监管、跨境人民币与支付基础设施统筹",
      url: "https://www.pbc.gov.cn/",
      highlights: "2024.10 创设常态化公开市场买断式逆回购并重启国债买卖；发布《银行间外汇市场管理规定》（人行令〔2025〕第13号，2026.02 施行）；联合印发《跨国公司本外币一体化资金池通知》（银发〔2025〕251号）；推进 CIPS、债券通离岸回购与互换通升级。"
    },
    {
      abbr: "SAFE",
      shortName: "国家外汇管理局",
      name: "国家外汇管理局",
      pulseNote: "外汇展业改革 · 一体化资金池 · QFI",
      tone: "",
      role: "跨境资金流动、外汇市场监督执法、QFI/QDII 与外债宏观审慎",
      url: "https://www.safe.gov.cn/safe/index.html",
      highlights: "落地银行外汇展业改革“1+6”体系与《尽职免责规定（试行）》；2025–2026 年全国推广本外币一体化资金池及一般跨国公司跨境资金集中运营；打通 QFI 与 CIBM 资金境内双向划转；定期批复 QDII 额度并依法查处银行间外汇违规。"
    },
    {
      abbr: "CFETS",
      shortName: "中国货币网",
      name: "全国银行间同业拆借中心（中国货币网）",
      pulseNote: "互换通450亿 · 夜盘3:00 · 2025准则",
      tone: "tone-blue",
      role: "银行间本币、外汇、利率衍生品、黄金询价交易与定价基准平台",
      url: "https://www.chinamoney.com.cn/chinese/",
      highlights: "银行间外汇夜盘延至次日 3:00 常态化；2026.02 公告《中国外汇市场准则（2025年修订版）》；2025.10.13 起“互换通”每日净限额提至 450 亿元；联合推出债券通离岸回购、修订通用回购规程与标准折算率细则；按月发布中欧共同分类目录绿色债清单。"
    },
    {
      abbr: "CCDC",
      shortName: "中债登",
      name: "中央结算公司（中国债券信息网）",
      pulseNote: "中债估值 · 离岸回购 · 违约处置",
      tone: "tone-blue",
      role: "银行间债券一级托管结算、中债估值中心、中债担保品管理",
      url: "https://www.chinabond.com.cn/",
      highlights: "承担国债/地方债/政金债/企业债一级托管与 DVP 结算；联合香港 CMU 落地债券通项下离岸债券回购；中债估值全价作为回购折算率、担保品盯市及《担保品违约处置业务指引（试行）》的核心公允价值基准。"
    },
    {
      abbr: "NAFMII",
      shortName: "交易商协会",
      name: "中国银行间市场交易商协会",
      pulseNote: "严打代持/出借账户 · 终止净额结算",
      tone: "tone-rose",
      role: "银行间债务融资工具与银行间场外衍生品自律管理",
      url: "https://www.nafmii.org.cn/",
      highlights: "常态化发布《典型违规情形专项提示》与年度自律处分通报，高压严打隐性代持、抽屉协议、出借债券账户、一二级合谋与利益输送；完善 NAFMII 衍生品主协议与变动保证金（VM）文本，衔接《期货和衍生品法》夯实终止净额结算效力。"
    },
    {
      abbr: "CBA",
      shortName: "银行业协会",
      name: "中国银行业协会（协同金融监管总局）",
      pulseNote: "新资本办法 · 金规15号 · 险资黄金",
      tone: "tone-amber",
      role: "银行业自律与实务规范、商业银行金融市场风控与险资试点协同",
      url: "https://www.china-cba.net/",
      highlights: "配合《商业银行资本管理办法》（2024.01 实施，FRTB/SA-CCR/CVA）及《商业银行市场风险管理办法》（金规〔2025〕15号）落地；在 2025–2026 年金价高波动期频发贵金属/积存金风控提示；商业银行协同 2025 年险资投资黄金试点代理清算。"
    },
    {
      abbr: "CSRC",
      shortName: "中国证监会",
      name: "中国证券监督管理委员会",
      pulseNote: "2026衍生品新规 · TR · 程序化监管",
      tone: "tone-violet",
      role: "证券期货与场外衍生品监管、交易所市场统筹",
      url: "https://www.csrc.gov.cn/",
      highlights: "2026.05 发布、2026.11.16 施行首部衍生品部门规章《衍生品交易监督管理办法（试行）》，明确 5 亿元净资本底线、封堵大股东/董监高绕道减持、建设统一衍生品交易报告库（TR）；全面落地证券期货程序化交易报告与高频监控。"
    },
    {
      abbr: "SAC",
      shortName: "证券业协会",
      name: "中国证券业协会",
      pulseNote: "一/二级交易商分层 · SAC 主协议",
      tone: "tone-violet",
      role: "证券公司场外期权、收益互换、债券承销与做市自律管理",
      url: "https://www.sac.net.cn/",
      highlights: "依据《证券公司场外期权业务管理办法》《收益互换业务管理办法》统一实行一级/二级交易商分层管理，强化二级交易商通过一级交易商转接对冲与集中度穿透监控，全面衔接 2026 年证监会衍生品新规。"
    },
    {
      abbr: "SSE",
      shortName: "上海证券交易所",
      name: "上海证券交易所",
      pulseNote: "基准做市 · 协议回购上证发56号",
      tone: "tone-amber",
      role: "交易所债券、股票、基金与期权交易平台",
      url: "https://www.sse.com.cn/?c=index",
      highlights: "按 1000 元面额计量及五大债券交易方式运行；推进主做市商基准做市（至少 5 只利率债 + 10 只公司债）；完善通用质押式回购、三方回购及 2026 年协议回购风控新规（上证发〔2026〕56号，禁止关联债自融质押）。"
    },
    {
      abbr: "SZSE",
      shortName: "深圳证券交易所",
      name: "深圳证券交易所",
      pulseNote: "通用回购 · 信用债做市 · 债券借贷",
      tone: "tone-amber",
      role: "交易所债券、信用债做市、股票与期权交易平台",
      url: "https://www.szse.cn/index/index.html",
      highlights: "强化通用质押式回购准入与评级折算率信息披露；持续扩容债券做市商与债券借贷配套机制以提升信用债二级流动性；严格执行股债程序化交易报告、高频异常申报与大额撤单实时监控。"
    }
  ],

  comparisonMatrix: {
    headers: ["交易场景", "中国核心场所", "主流品种", "计价与核心惯例", "清算结算机制", "核心风险与监管焦点"],
    rows: [
      {
        name: "债券交易",
        href: "bonds.html",
        color: "#2563eb",
        cells: [
          "银行间（CFETS + CCDC/SHCH）、沪深交易所（+ CSDC）",
          "现券、通用/三方/协议/买断式回购、债券借贷、标准远期",
          "净价交易、全价结算；交易所统一按 1000 元面额计量",
          "DVP 券款对付（CCDC/SHCH）、中登净额与三方担保品篮子",
          "利率（DV01/KRD）、信用违约、违规代持/估值偏离、RWA 资本与账簿边界"
        ]
      },
      {
        name: "债券多因子投资",
        href: "bond-multifactor.html",
        color: "#7c3aed",
        cells: [
          "DM MCP + AKTools (AKShare 1.20.82) + Tushare + AKQuant 0.4.31",
          "414 项债券标准因子（五碗面）、中债 10Y+ / 1-3Y 久期轮动、国债期货",
          "PIT 发布日零前视对齐、前滚 MAD 去极值、Huber RLM 与动态 Max-IR",
          "NextClose() T+1 收盘调仓、双边千一费率敏感性与 0 拒单校验",
          "防隐性未来函数、剥离单边债牛久期 Beta（Jensen's Alpha）、2025 税改断点"
        ]
      },
      {
        name: "外汇交易",
        href: "fx.html",
        color: "#009588",
        cells: [
          "在岸 CFETS（9:30–次日3:00）；离岸 CNH/EBS/多银行平台",
          "即期、远期、FX Swap、CCS、NDF、外汇期权",
          "央行中间价+波幅管理、点值（Pip）、掉期点、联合假日滚动",
          "上清所外汇 CCP、PVP 同步交收、CLS、双边全额",
          "汇率净敞口（NOP）、赫斯塔特结算风险、错向风险、外汇展业合规"
        ]
      },
      {
        name: "贵金属交易",
        href: "metals.html",
        color: "#d97706",
        cells: [
          "上金所 SGE（主板/国际板）、上期所 SHFE、CFETS；国际 LBMA/COMEX",
          "现货实盘、延期交收（T+D）、上海金、期货、询价掉期、黄金租借",
          "人民币/克 vs 美元/金衡盎司；T+D 递延费；SGE 增值税政策差异",
          "SGE/SHFE 中央清算、金库实物交割、LBMA 分配/未分配账户",
          "金价+汇率复合敞口、租赁利率突变、长假跳空与 EFP 逼仓、险资 1% 红线"
        ]
      },
      {
        name: "衍生品交易",
        href: "derivatives.html",
        color: "#7c3aed",
        cells: [
          "场内（中金所、商品所、沪深所）；OTC（银行间 NAFMII、券商/期货 SAC）",
          "国债/股指/商品期货与期权、IRS、CDS/CRMW、场外期权、收益互换",
          "隐含波动率/基差报价；净资本 ≥ 5 亿元门槛与 RWA 约束",
          "上清所/场内 CCP 或双边 NAFMII/SAC/ISDA + 保证金/履约保障",
          "高阶 Greeks、模型风险/IPV、CCR/XVA、绕道减持红线与交易报告库 TR"
        ]
      },
      {
        name: "跨境交易",
        href: "crossborder.html",
        color: "#0284c7",
        cells: [
          "债券通（含离岸回购）、互换通（450亿/日）、沪深港通、QFI/QDII、FT 账户",
          "北/南向债券、跨境 IRS、离岸点心债/中资美元债、国际化期货特定品种",
          "多法域日历重叠、预提税与免税窗口、汇兑锁汇与掉期隐含利差",
          "多级托管（CMU/代理行）、SHCH–OTC Clear 互联、CIPS + SWIFT ISO 20022",
          "资本闭环与额度、AML/国际制裁、跨时区截汇、CNH 离岸流动性挤兑"
        ]
      }
    ]
  },

  riskLifecycle: [
    {
      badge: "Pre-trade",
      badgeTone: "rose",
      borderColor: "#e11d48",
      title: "事前硬控（拦截关口）",
      goal: "防违规 · 防越权 · 防错单 · 防超限 · 控资本",
      items: [
        "<strong>准入与协议校验：</strong>账户实名制、交易员权限（黄金持证/衍生品资质）、白名单及 NAFMII/SAC/ISDA 协议状态。",
        "<strong>额度与资本试算：</strong>DV01/KRD/NOP/Greeks 敞口限额、RWA 与净资本底线（衍生品 ≥ 5亿 / 险资黄金 ≤ 1%）、跨境额度毫秒级硬拦截。",
        "<strong>价格与合规红线：</strong>中债/中证估值偏离拦截、上市公司大股东绕道减持禁入、防自成交/关联债自融质押、AML/国际制裁实时阻断。"
      ]
    },
    {
      badge: "Intra-day",
      badgeTone: "amber",
      borderColor: "#d97706",
      title: "事中监控（动态止血）",
      goal: "控敞口 · 防穿仓 · 保流动性 · 抑高频异常",
      items: [
        "<strong>跨资产实时聚合：</strong>实时计算跨币种 MTM PnL、DV01、FX Delta、贵金属复合敞口及高阶 Greeks（Gamma/Vanna/Volga）情景网格。",
        "<strong>止损与一键熔断：</strong>日内/月度/年度回撤预警与平仓线；程序化交易报撤单速率监测；行情断流与极端波动 Kill Switch。",
        "<strong>资金与保证金追踪：</strong>DVP 日间备付金、CIPS/SWIFT 截汇倒计时；场内外 Margin Call 及回购质押券动态盯市补仓。"
      ]
    },
    {
      badge: "Post-trade",
      badgeTone: "teal",
      borderColor: "#009588",
      title: "事后核算（独立验证）",
      goal: "验公允 · 析归因 · 压测极限 · 全报送留痕",
      items: [
        "<strong>独立估值与归因：</strong>严格落实金规〔2025〕15 号文，由独立中后台完成交易账簿每日市值重估（IPV）、定价因子独立校验与 PnL Explain。",
        "<strong>资本计量与压力测试：</strong>FRTB 市场风险/SA-CCR/CVA 计量、VaR/ES 回溯检验，及“长假跳空 + CNH 骤紧 + 利率汇率冲击”复合压测。",
        "<strong>三方对账与全量报送：</strong>T+0/T+1 交易确认与担保品对账；自动对接衍生品交易报告库（TR）、PBOC/SAFE（展业风险报告）、CSRC/交易所。"
      ]
    }
  ],

  directoryLinks: [
    { title: "债券 · 业务规则与一级招标", desc: "200万亿债市、买断式逆回购、混合/荷兰式招标与协议回购 56 号新规", href: "bonds.html#rules" },
    { title: "债券多因子 · 414 项因子全景字典", desc: "五碗面 414 项指标定义、PIT 规则与 DM/AKTools/Tushare MCP 路由查询", href: "bond-multifactor.html#bmf-sec-dictionary" },
    { title: "债券多因子 · AKQuant 回测与 Alpha 结论", desc: "光大 Alpha 1.0 动态 Max-IR、四大算法模型与常用 Benchmark 显著性检验", href: "bond-multifactor.html#bmf-sec-alpha" },
    { title: "债券 · 四大类 14 项策略与信号矩阵", desc: "方向型(1)/单品种利差(4)/跨品种利差(6)/跨资产联动(3)逐项定义、场景与阈值信号", href: "bonds.html#strategy" },
    { title: "外汇 · 人行 13 号令与展业改革", desc: "2026 新规、夜盘至 3:00、2025 准则与外管局分类分级尽职免责", href: "fx.html#rules" },
    { title: "外汇 · 电子做市与赫斯塔特风控", desc: "e-FX 报价倾斜、掉期曲线套利、CLS/PVP 结算限额与错向风险", href: "fx.html#risk" },
    { title: "贵金属 · 险资试点与内外盘平价", desc: "2025 险资 10 家试点、SGE/SHFE/LBMA 机制与 T+D 递延费规则", href: "metals.html#rules" },
    { title: "贵金属 · 复合敞口与六大硬约束", desc: "金价×汇率 Quanto 敞口、EFP 逼仓、长假提保降仓与 1% 红线", href: "metals.html#risk" },
    { title: "衍生品 · 2026 部门规章与 TR", desc: "5 亿净资本底线、封堵绕道减持、一二级交易商分层与终止净额结算", href: "derivatives.html#rules" },
    { title: "衍生品 · 高阶 Greeks 与 XVA", desc: "动态复制对冲、Spot×Vol 矩阵、IPV 模型验证与程序化对冲监管", href: "derivatives.html#risk" },
    { title: "跨境 · 债券通离岸回购与互换通", desc: "互换通 450 亿日限额、离岸买断式回购、QFI 与 CIBM 双向划转", href: "crossborder.html#rules" },
    { title: "跨境 · 一体化资金池与制裁红线", desc: "银发 251 号全国推广、CIPS/SWIFT 截汇、AML 拦截与 CNH 流动性压测", href: "crossborder.html#risk" },
    { title: "全生命周期统一风控架构", desc: "事前毫秒硬拦截、事中实时聚合与熔断、事后独立估值与压测", href: "index.html#risk-lifecycle" },
    { title: "10 家权威监管官网索引", desc: "PBOC、SAFE、CFETS、CCDC、NAFMII、CBA、CSRC、SAC、沪深交易所", href: "index.html#references" }
  ]
};
