/* ==========================================================================
   02 · 外汇交易独立数据模块 (data/fx.js)
   后续扩充外汇做市算法、结售汇展业 SOP 或币种清算明细时，直接追加对象即可
   ========================================================================== */
window.FICC_DOMAIN_FX = {
  id: "fx",
  code: "02",
  name: "外汇交易",
  enName: "Foreign Exchange / FX",
  pageHref: "fx.html",
  accentColor: "#009588",
  tagline: "人行 13 号令全面升级法制 · 夜盘延至凌晨 3:00 · 银行外汇展业改革“分类分级+尽职免责”",
  metrics: [
    { label: "交易时段与场所", badge: "夜盘常态化", tone: "teal", value: "09:30 – 次日 03:00", sub: "在岸 CFETS（深度覆盖欧美盘）+ 离岸 CNH/EBS/多银行平台" },
    { label: "2025–2026 关键法规", badge: "13号令生效", tone: "amber", value: "银行间外汇管理规定", sub: "2026.02 施行 · 2025 修订版准则 · 外汇展业“1+6”改革" },
    { label: "核心风控抓手", badge: "同步交收", tone: "rose", value: "NOP / 综合头寸 / CLS", sub: "防范赫斯塔特结算风险与特定错向风险（WWR）" }
  ],
  pillars: {
    rules: [
      {
        id: "fx-rule-1",
        title: "《银行间外汇市场管理规定》（人行令〔2025〕13 号）与 2025 版准则",
        summary: "2026 年 2 月 1 日起取代 1996 年旧规，实现业务监管全覆盖；同步发布 2025 修订版外汇市场准则对接全球标准。",
        tags: ["PBOC", "SAFE", "CFETS", "2025-2026新规", "硬控红线"],
        details: [
          "<strong>顶层行政规章升级：</strong>中国人民银行令〔2025〕第 13 号（2025.12 公布、<strong>2026.02.01 正式施行</strong>）从交易场所、资质条件、报价规范、清算规则、信息与数据服务、自律管理全维度统一规范银行间外汇市场。",
          "<strong>机构职责与准入：</strong>厘清 <strong>CFETS（组织交易）</strong>与<strong>上海清算所（提供集中清算或双边清算）</strong>职责；境内金融机构原则上以法人身份参与且须具备结售汇资格，强制建立<strong>前中后台分离风控机制</strong>；违规者由外管局依据《外汇管理条例》实施没收违法所得、罚款乃至暂停业务等处罚。",
          "<strong>《中国外汇市场准则（2025 年修订版）》：</strong>全国外汇市场自律机制于 2026 年 2 月公告，全面衔接最新《全球外汇市场准则（FX Global Code）》，细化询价、报价、保密、利益冲突及电子交易（Last Look）行为标准。"
        ],
        sources: [
          { name: "中国人民银行", url: "https://www.pbc.gov.cn/" },
          { name: "国家外汇管理局", url: "https://www.safe.gov.cn/safe/index.html" },
          { name: "中国货币网", url: "https://www.chinamoney.com.cn/chinese/" }
        ],
        updated: "2026-12"
      },
      {
        id: "fx-rule-2",
        title: "夜盘常态化、品种定价惯例与同步交收机制",
        summary: "银行间外汇交易延至次日凌晨 3:00 深度覆盖欧美盘；远期/掉期服从抛补利率平价与多币种联合假日表。",
        tags: ["CFETS", "公式与计量"],
        details: [
          "<strong>在岸与离岸双轨时段：</strong>在岸 CFETS 交易时间常态化运行为<strong>北京时间 9:30 至次日凌晨 3:00</strong>，执行央行中间价及即期日内波幅管理（USD/CNY 上下 2%）；离岸市场（CNH 与 G10）24 小时连续运行，经 EBS、Refinitiv、Bloomberg FXGO 与电子 LP 接入。",
          "<strong>产品与起息惯例：</strong>即期（Spot 多为 <code>T+2</code>，USD/CAD 等部分直盘 <code>T+1</code>）、远期（Outright）、外汇掉期（FX Swap，近远端本金反向交换）、货币掉期（CCS，本金与利息双交换）及离岸 NDF（净额美元交割）。须严格执行 CFETS 年度交易币种节假日表及修正下一营业日（Modified Following）滚动规则。",
          "<strong>清算架构：</strong>优先采用<strong>上清所外汇中央对手（CCP）清算</strong>、境内 PVP 同步交收及国际 <strong>CLS（持续连接结算）</strong>。"
        ],
        formula: {
          label: "抛补利率平价（CIP）与远期汇率定价",
          html: 'F = S × <span class="frac"><span class="frac-num">1 + r<sub>quote</sub> · (t / B<sub>quote</sub>)</span><span class="frac-den">1 + r<sub>base</sub> · (t / B<sub>base</sub>)</span></span> , &nbsp;&nbsp; Swap Points = (F − S) × 10<sup>4</sup>'
        }
      },
      {
        id: "fx-rule-3",
        title: "银行外汇展业改革与宏观审慎调节框架",
        summary: "从“事前逐笔审核单证”转向“客户分类分级 + 事后风险监测 + 尽职免责”，叠加结售汇综合头寸与准备金约束。",
        tags: ["SAFE", "2025-2026新规"],
        details: [
          "<strong>展业改革“1+6”制度与尽职免责：</strong>外管局发布《银行外汇业务尽职免责规定（试行）》及风险交易报告制度，推动银行基于客户合规信用实施分类分级管理——对一类优质企业凭指令高效办理，同时强化事后全量异常交易监测与向 SAFE 报送。",
          "<strong>宏观审慎政策工具：</strong>银行层面严格受控于外管局核定的<strong>结售汇综合头寸限额</strong>、远期售汇外汇风险准备金率、外汇存款准备金率及跨境融资宏观审慎调节参数。"
        ],
        sources: [{ name: "国家外汇管理局", url: "https://www.safe.gov.cn/safe/index.html" }]
      }
    ],
    strategy: [
      {
        id: "fx-strat-1",
        title: "电子做市（e-FX）与智能流动性路由策略",
        summary: "聚合多层 LP 与银行间报价，利用库存偏斜（Skew）与 A/B-Book 协同在夜盘捕获点差收益。",
        tags: ["CFETS"],
        details: [
          "<strong>报价倾斜与库存消化：</strong>聚合多通道深度构建内部订单簿，根据实时净敞口对买卖价差施加非对称偏移（Inventory Skew），在延长至凌晨 3:00 的夜盘持续服务境内外客户并动态对冲风险。",
          "<strong>毒性流识别：</strong>区分自然实需订单（内部 B-Book 撮合消化降低对冲成本）与高频套利订单（A-Book 直通外部对冲），避免逆向选择亏损。"
        ]
      },
      {
        id: "fx-strat-2",
        title: "掉期曲线套利、在岸-离岸基差与企业“汇率风险中性”组合",
        summary: "捕捉中美利差下的掉期点与 CNY-CNH 偏离；为实体企业提供低成本结构化套保替代单边押注。",
        tags: ["PBOC", "SAFE"],
        details: [
          "<strong>掉期曲线与 Carry Trade：</strong>比较外汇掉期隐含利率与境内外货币市场拆借利率（SOFR/HIBOR/Shibor/存单）偏差，捕捉基差套利或借低息货币投高息货币的息差收益。",
          "<strong>CNY vs CNH 跨市场基差：</strong>跟踪央行中间价信号、离岸央票发行与香港 CNH 流动性波动，在合规跨境渠道下布局即期价差与掉期点收敛策略。",
          "<strong>企业风险中性代客方案：</strong>围绕进出口及出海企业真实外币收付，设计“远期锁汇 + 风险逆转期权（Risk Reversal）/ 领口期权（Collar）+ 掉期展期”组合，锁定经营毛利。"
        ]
      }
    ],
    risk: [
      {
        id: "fx-risk-1",
        title: "净敞口限额、综合头寸与赫斯塔特结算风险（Herstatt Risk）",
        summary: "严控分币种 NOP 与结售汇综合头寸；强制优先 CLS/PVP 消除跨时区“已付未收”本金损失。",
        tags: ["SAFE", "CBA/金监", "硬控红线"],
        details: [
          "<strong>敞口与利率复合监控：</strong>分币种设定净敞口限额（NOP）及折合本币总限额，日终严守外管局结售汇综合头寸上下限；对 FX Swap/CCS 同步计量本外币利率 DV01 与交叉货币基差风险。",
          "<strong>赫斯塔特结算风险硬控：</strong>因跨时区支付系统营业时间错配，存在全额本金交收违约风险。必须优先接入 <strong>CLS 或上清所外汇 CCP / PVP</strong>；对必须双边全额交割的对手方，按起息日全量聚合管控<strong>单日结算限额（Daily Settlement Limit）</strong>。"
        ]
      },
      {
        id: "fx-risk-2",
        title: "特定错向风险（WWR）、前中后台隔离与电子熔断",
        summary: "严防汇率剧烈贬值与本地对手违约同步发生；落实人行 13 号令分离机制与行情异常 Kill Switch。",
        tags: ["PBOC", "CFETS", "硬控红线"],
        details: [
          "<strong>信用与特定错向风险：</strong>计量远期/CCS/期权的潜在未来敞口（PFE）与 SA-CCR 资本占用；高度警惕外债高企企业在本币大幅贬值时违约概率飙升的特定错向风险，足额收取保证金或扣减授信。",
          "<strong>电子执行与行为风控：</strong>交易引擎内置陈旧报价过滤（Stale Quote Check）、最大价差保护、合规 Last Look 审计日志及极端行情一键撤单熔断（Kill Switch）；严格执行展业改革下的事后异常外汇交易监测与报告。"
        ]
      }
    ]
  }
};
