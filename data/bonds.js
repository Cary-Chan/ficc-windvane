/* ==========================================================================
   01 · 债券交易独立数据模块 (data/bonds.js)
   严格按照债券交易型策略四大类别 × 14 项核心策略一比一独立建卡：
   - 总纲：策略体系全景导航 + 「宏观–资金–分位–汇率」五象限决策路由矩阵
   - 一、方向型策略（1 项）：01 单边波段
   - 二、单品种利差策略（4 项）：02 期限策略 / 03 新老券利差 / 04 流动性溢价 / 05 蝶式策略
   - 三、跨品种利差策略（6 项）：06 隐含税率 / 07 跨品种期限利差 / 08 bond-swap / 09 地方债-国债 / 10 商金债-政金债 / 11 信用利差
   - 四、跨资产相关性交易策略（3 项）：12 人民币债券-美元掉期 / 13 美元利率-汇率联动 / 14 中美利差
   - 五、实盘落地、回测与风控准入纪律（1 项）
   ========================================================================== */
window.FICC_DOMAIN_BONDS = {
  id: "bonds",
  code: "01",
  name: "债券交易",
  enName: "Fixed Income / Bonds",
  pageHref: "bonds.html",
  accentColor: "#2563eb",
  tagline: "200万亿全球第二大债市 · 严格对标四大类 14 项债券交易策略与量化阈值信号体系 · 账簿隔离与估值偏离硬控",
  metrics: [
    { label: "市场规模与场所", badge: "全球第二", tone: "blue", value: "200 万亿元托管余额", sub: "银行间占 86.7%（CFETS+CCDC/SHCH）· 交易所 13.2% · 柜台 0.04%" },
    { label: "成体系策略框架", badge: "信号驱动", tone: "teal", value: "4 大类 · 14 项独立策略", sub: "方向型(1) · 单品种利差(4) · 跨品种利差(6) · 跨资产相关性(3)" },
    { label: "核心风控与合规", badge: "金规15号", tone: "rose", value: "DV01 / KRD / 估值偏离", sub: "交易与银行账簿硬隔离 · 严打代持与关联自融 · 0.3–0.7BP 摩擦校验" }
  ],
  pillars: {
    /* ========================================================================
       一、交易业务规则与中国市场现状
       ======================================================================== */
    rules: [
      {
        id: "bonds-rule-1",
        shortTitle: "双市场架构与央行货币政策新工具",
        title: "双市场分层架构、市场体量与央行货币政策新传导机制",
        summary: "截至 2026 年 3 月中国债市托管余额达 200 万亿元（银行间占 86.73%）；央行买断式逆回购与公开市场国债买卖重塑利率锚。",
        tags: ["PBOC", "CFETS", "沪深交易所", "2025-2026新规"],
        details: [
          "<strong>三层有组织市场格局：</strong>截至 2026 年 3 月末，中国债市托管余额达 <strong>200 万亿元</strong>（稳居全球第二，先后纳入彭博巴克莱、摩根大通、富时罗素三大国际指数）。其中<strong>银行间市场约占 86.73%</strong>（CFETS 交易，中债登 CCDC 托管国债/地方债/政金债/企业债，上清所 SHCH 托管同业存单/短融/中票）；<strong>交易所市场约占 13.23%</strong>（沪深交易所 + 中登 CSDC）；<strong>柜台市场占 0.04%</strong>（商业银行柜面/网银双边报价）。",
          "<strong>央行货币政策工具箱转型（2024–2026）：</strong>7 天期逆回购确立为核心政策利率锚；<strong>2024 年 10 月创设公开市场买断式逆回购</strong>（期限 1 年以内，固定数量、利率招标、多重价位中标，常态化投放中短期流动性）；<strong>2024 年下半年重启并常态化开展公开市场国债买卖</strong>（与财政部联合工作机制，采取买短卖长等操作调控基础货币与收益率曲线形态）。",
          "<strong>交易所市场规则升级：</strong>统一以<strong>“1000 元面额”</strong>为申报单位，支持<strong>匹配成交、点击成交、询价成交、竞买成交、协商成交</strong>五大方式；实行<strong>主做市商基准做市制度</strong>（如上交所要求主做市商至少选 5 只利率债基准品种、10 只公司债基准品种持续双边报价），并配套债券借贷与费用减免。"
        ],
        sources: [
          { name: "中国人民银行", url: "https://www.pbc.gov.cn/" },
          { name: "上海证券交易所", url: "https://www.sse.com.cn/?c=index" },
          { name: "深圳证券交易所", url: "https://www.szse.cn/index/index.html" }
        ],
        updated: "2026-12"
      },
      {
        id: "bonds-rule-2",
        shortTitle: "现券计价、一级招标与多层次回购",
        title: "现券计价、一级招标发行（混合式 / 荷兰式）与多层次回购制度",
        summary: "现券净价交易全价结算；国债 ≤10Y 混合式招标、>10Y 及政金债/地方债荷兰式招标；上交所 2026 年协议回购强化风控。",
        tags: ["CFETS", "沪深交易所", "2025-2026新规", "公式与计量"],
        details: [
          "<strong>现券计价与交易行话：</strong>执行净价交易、全价结算，双方以到期收益率（YTM）磋商；常用询价工具包括 Wind、QB（Qeubee）、DM、企业 QQ（受风控监控）与 CFETS iDeal；成交术语包含 <code>Bid</code>（买盘）、<code>Ofr</code>（卖盘）、<code>TKN</code>（买方按卖价成交）、<code>GVN</code>（卖方按买价成交）与 <code>TRD</code>（中间价撮合成交）。",
          "<strong>一级招标与 iDeal 电子分销：</strong>记账式国债 <code>≤10Y</code> 采用<strong>混合式招标</strong>（低于/等于加权票面利率按面值承销，高于则按各自标位折算价格承销），<code>>10Y</code> 超长国债、所有政策性金融债及地方债采用<strong>荷兰式单一中标招标</strong>（最高中标/边际利率统一获配）；新发为利率招标、续发为价格招标；CFETS iDeal 支持承分销全流程电子确认单。",
          "<strong>银行间与交易所回购体系：</strong>银行间修订《通用回购业务操作规程》与《标准折算率细则》并向境外开放离岸/在岸回购；交易所形成<strong>通用质押式回购 + 三方回购（担保品篮子）+ 协议回购</strong>三层体系，上交所 <strong>上证发〔2026〕56 号</strong> 统一协议回购 1–365 天标准期限、最高折算率 ≤ 100%、严控单券质押集中度并<strong>严禁以自身或关联方信用债自融质押</strong>。"
        ],
        formula: {
          label: "现券全价、应计利息与招标倍数公式",
          html: 'P<sub>dirty</sub> = P<sub>clean</sub> + C × <span class="frac"><span class="frac-num">d<sub>accrued</sub></span><span class="frac-den">d<sub>period</sub></span></span> , &nbsp;&nbsp; 全场倍数 = <span class="frac"><span class="frac-num">全场投标量</span><span class="frac-den">全场中标量</span></span> , &nbsp;&nbsp; 边际倍数 = <span class="frac"><span class="frac-num">边际投标量</span><span class="frac-den">边际中标量</span></span>'
        },
        sources: [
          { name: "中国货币网", url: "https://www.chinamoney.com.cn/chinese/" },
          { name: "上海证券交易所", url: "https://www.sse.com.cn/?c=index" }
        ],
        updated: "2026-12"
      },
      {
        id: "bonds-rule-3",
        shortTitle: "DVP 清算、12 类机构画像与自律红线",
        title: "DVP 清算、12 类机构行为画像与 NAFMII 穿透自律红线",
        summary: "商业银行（免税/利率债主力）、广义基金（免所得税/信用与 140% 杠杆）、险资（超长久期）偏好迥异；NAFMII 严打代持与出借账户。",
        tags: ["CCDC", "NAFMII", "CFETS", "硬控红线"],
        details: [
          "<strong>DVP 结算与违约处置基准：</strong>银行间坚持 <strong>DVP（券款对付）</strong>，支持 <code>T+0</code>/<code>T+1</code> 清算；违约处置依据中债登《担保品违约处置业务指引（试行）》，以<strong>前一交易日中债估值全价</strong>为法定/约定公允价值基准，衔接匿名拍卖与多方过户。",
          "<strong>核心机构客群行为差异（微观定价基础）：</strong>① <strong>商业银行自营</strong>：流动性要求高、偏好免税国债/地方债，四大行与国开行是货币市场核心融出方；② <strong>广义基金（公募/理财/私募/社保）</strong>：免企业所得税、注重绝对收益，偏好信用债/二永债与波段，公募法定杠杆上限 <code>140%</code>；③ <strong>保险公司</strong>：负债端久期长、成本稳定，是 30Y/50Y 超长国债核心配置盘；④ <strong>券商自营</strong>：中短期高杠杆、交易博弈敏感；⑤ <strong>境外机构/QFI</strong>：风险偏好低、利率债为主并受锁汇收益驱动。",
          "<strong>NAFMII 穿透式自律红线：</strong>交易商协会常态化发布《典型违规情形专项提示》，严打<strong>隐性代持、抽屉协议、出借债券账户、一二级合谋返费及偏离估值利益输送</strong>。"
        ],
        callout: {
          type: "red",
          title: "合规禁区（NAFMII & CFETS）",
          text: "严禁线下抽屉协议代持、严禁出借或借用债券交易账户提供违规通道、严禁明显偏离中债/中证估值进行利益输送或调节利润。"
        },
        sources: [
          { name: "中国债券信息网", url: "https://www.chinabond.com.cn/" },
          { name: "交易商协会", url: "https://www.nafmii.org.cn/" }
        ],
        updated: "2026-12"
      }
    ],

    /* ========================================================================
       二、核心策略逻辑
       按「总控路由 + 四大类 14 项独立策略 + 回测执行纪律」形成完整方法论体系
       ======================================================================== */
    strategy: [
      /* ==================== 总控体系与决策路由 ==================== */
      {
        id: "bonds-strat-framework",
        group: "总控体系与决策路由",
        groupDesc: "先判定市场象限 → 再路由四大类 14 项策略 → 按指标阈值触发信号",
        shortTitle: "总纲：四大类 14 项图谱与路由矩阵",
        title: "总纲：四大类 14 项债券策略图谱与「宏观–资金–分位–汇率」路由方法论",
        summary: "建立“环境象限判定 → 策略族群路由 → 量化指标阈值触发 → 摩擦校验与风控退出”的四步成体系决策方法，完整覆盖四大类 14 项交易型策略。",
        tags: ["策略总纲", "AI/数据科学", "PBOC", "CFETS"],
        specGrid: [
          { label: "体系顶层逻辑（配置 × 交易）", value: "<strong>配置型策略</strong>（骑乘/久期/杠杆/票息）占用资金与风险资源多、纯多头、低利率下承压；本体系重点构建<strong>四大类 14 项交易型策略</strong>（方向型 + 多空利差 + 跨资产联动），具备资金占用少、市场风险可控、调仓迅速特征。" },
          { label: "四步决策闭环", value: "<strong>Step 1 环境定性：</strong>用宏观、资金、利差分位与汇率判定当前象限；<strong>Step 2 策略路由：</strong>激活适配的策略族群并禁用逆周期策略；<strong>Step 3 阈值触发：</strong>进入对应子策略按具体指标阈值发出多空/止盈信号；<strong>Step 4 成本与风控：</strong>扣除 0.3–0.7BP 摩擦与 DV01 中性校验后执行。" },
          { label: "统一信号强度分层", value: "<span class=\"sig sig-long\">强开仓</span> 核心指标突破极端分位（≥80% / ≤20% 或 |Z|≥1.5）+ 宏观/流动性门控通过；<span class=\"sig sig-warn\">预警减仓</span> 资金或拥挤度触碰警戒线；<span class=\"sig sig-short\">止损/反向</span> 触发硬止损或基本面结构破坏；<span class=\"sig sig-flat\">止盈平仓</span> 回归均值中枢（45%–55% 分位或 |Z|≤0.3）。" },
          { label: "五层数据科学底座", value: "融合行情、中债估值、CFETS 12 类机构净买卖、宏观、资金面、政策文本与外资数据，在各子策略中针对性部署 BiGRU/TFT、XGBoost、NS/HJM、GNN、VMD、DML 与 LLM。" }
        ],
        subTable: {
          headers: ["策略大类", "包含子策略（点击直达独立策略卡）", "核心收益来源", "对利率方向敏感度"],
          rows: [
            [
              "<strong>一、方向型策略（1 项）</strong>",
              "<a href=\"#bonds-strat-01\">01 单边波段</a>",
              "基准收益率曲线整体平移的资本利得",
              "高（纯方向性 DV01 敞口）"
            ],
            [
              "<strong>二、单品种利差策略（4 项）</strong>",
              "<a href=\"#bonds-strat-02\">02 期限策略</a> · <a href=\"#bonds-strat-03\">03 新老券利差策略</a> · <a href=\"#bonds-strat-04\">04 流动性溢价策略</a> · <a href=\"#bonds-strat-05\">05 蝶式策略</a>",
              "同一券种内部期限斜率、曲度及流动性生命周期错配",
              "低（DV01 中性对冲）"
            ],
            [
              "<strong>三、跨品种利差策略（6 项）</strong>",
              "<a href=\"#bonds-strat-06\">06 隐含税率策略</a> · <a href=\"#bonds-strat-07\">07 跨品种期限利差策略</a> · <a href=\"#bonds-strat-08\">08 bond-swap策略</a> · <a href=\"#bonds-strat-09\">09 地方债-国债利差策略</a> · <a href=\"#bonds-strat-10\">10 商金债-政金债利差策略</a> · <a href=\"#bonds-strat-11\">11 信用利差策略</a>",
              "税收制度、资本权重（RWA）、衍生品基差及信用风险溢价均值回归",
              "低（利率端以国债/期货/IRS 对冲）"
            ],
            [
              "<strong>四、跨资产相关性交易策略（3 项）</strong>",
              "<a href=\"#bonds-strat-12\">12 人民币债券-美元掉期策略</a> · <a href=\"#bonds-strat-13\">13 美元利率-汇率联动策略</a> · <a href=\"#bonds-strat-14\">14 中美利差策略</a>",
              "跨币种掉期锁汇 Pick-up、美联储-汇率因果传导与中美双曲线相对价值",
              "中–低（需联合管理 FX Delta 与跨境基差）"
            ]
          ]
        },
        extraTables: [
          {
            title: "总控路由矩阵：根据「宏观–资金–利差分位–汇率」阈值选择启动策略",
            headers: ["市场状态象限", "核心观测指标与判定阈值", "优先激活策略（主攻）", "禁用 / 严控策略"],
            rows: [
              [
                "<strong>象限 1：宽货币 + 弱复苏（债牛主升）</strong>",
                "PMI < 50 且社融走弱；<code>DR007 − 7D OMO ≤ +10BP</code>；10Y 国债分位 > 40%",
                "<span class=\"sig sig-long\">激活</span> 01 单边波段做多、02 期限牛平、09 地方债-国债、11 信用/二永利差压缩",
                "<span class=\"sig sig-short\">规避</span> 裸空利率债、过早做多隐含税率"
              ],
              [
                "<strong>象限 2：紧资金 / 政策稳汇率（熊平压制）</strong>",
                "<code>DR007 − 7D OMO ≥ +20BP</code> 持续 > 5 日；USD/CNY 贴近中间价 <code>+1.8%~2.0%</code>；<code>10Y−1Y < 30BP</code>",
                "<span class=\"sig sig-long\">激活</span> 01 波段减仓/空期货、02 期限做陡（买短空长）、13 美元利率-汇率联动防御",
                "<span class=\"sig sig-short\">禁用</span> 04 非活跃老券流动性溢价、高杠杆隔夜套息"
              ],
              [
                "<strong>象限 3：低利率“资产荒”震荡市</strong>",
                "<code>10Y国债 − 7D OMO ≤ 25BP</code>（央行卖债敏感带）；信用/地方债利差分位 <code>< 20%</code>",
                "<span class=\"sig sig-long\">激活</span> 03 新老券利差、05 蝶式策略、06 隐含税率、07 跨品种期限、08 bond-swap",
                "<span class=\"sig sig-warn\">严控</span> 01 超长端追高裸多、11 低分位盲目信用下沉"
              ],
              [
                "<strong>象限 4：理财赎回 / 流动性冲击</strong>",
                "<code>R007 − DR007 ≥ +35BP</code>；基金单周大额净卖信用/二永；<code>5Y AAA-二永−国债</code> 10 日走阔 ≥ 15BP",
                "<span class=\"sig sig-warn\">待峰值确认后</span> 11 买二永空国债对冲、06 买国开空国债、04 做窄流动性溢价",
                "<span class=\"sig sig-short\">冲击初期严禁</span> 左侧硬接低流动性弱资质老券"
              ],
              [
                "<strong>象限 5：中美周期错配 / 锁汇红利期</strong>",
                "1Y CNY 债锁汇美元超额收益 <code>≥ +25–40BP</code>；10Y 中美利差倒挂 <code>Z-Score ≤ −2.0</code>",
                "<span class=\"sig sig-long\">激活</span> 12 人民币债券-美元掉期、14 中美利差跨市相对价值、13 联储转折择时",
                "<span class=\"sig sig-warn\">警惕</span> 离岸 CNH HIBOR 突升引发掉期点剧烈失真"
              ]
            ]
          }
        ],
        updated: "2026-12"
      },

      /* ==================== 一、方向型策略（1 项） ==================== */
      {
        id: "bonds-strat-01",
        group: "一、方向型策略",
        groupDesc: "预测利率整体变动方向，主动调整方向性久期敞口",
        shortTitle: "01 · 单边波段",
        title: "01 · 单边波段策略（方向型）",
        summary: "本质为宏观利率择时——综合宏观基本面、政策利率锚、资金面分层、12 类机构行为与 AI 方向模型判断收益率整体上下行方向并双向交易。",
        tags: ["方向型", "AI/数据科学", "PBOC", "CFETS"],
        specGrid: [
          { label: "策略定义", value: "通过对宏观经济走势、货币政策立场、资金面松紧、机构行为及市场情绪的综合研判，预测基准收益率曲线（核心标的：10Y/30Y 活跃国债、国开债及 T/TL 国债期货）的整体平移方向，主动做多或做空获取资本利得。" },
          { label: "最佳使用场景", value: "货币政策宽松/收紧拐点、经济基本面趋势明朗期（降息降准周期或强刺激复苏期）、利率波动率常态化放大环境。" },
          { label: "不适用 / 规避场景", value: "极窄幅无序震荡市（10Y 收益率连续日内振幅 < 1.5BP，易反复止损磨损）、突发性非经济外生冲击导致线性与历史规律短暂失效期。" },
          { label: "数据科学赋能方法", value: "将预测目标转为<strong>“变动方向分类”</strong>：① BiGRU-Inception-Attention / CNN-LSTM-Attention 多尺度时序预测（过去 60 日特征预测 10Y 国债未来 5 日方向）；② XGBoost / LightGBM 可解释趋势判定；③ DQN/PPO 强化学习端到端优化开/加/减/平仓；④ LLM 量化 PBOC 纪要情绪。" }
        ],
        formula: {
          label: "波段预期资本利得与综合择时得分",
          html: 'ΔP(%) ≈ −D<sub>mod</sub> × Δy , &nbsp;&nbsp; Signal<sub>Wave</sub> = w<sub>1</sub>·S<sub>政策锚</sub> + w<sub>2</sub>·S<sub>资金面</sub> + w<sub>3</sub>·S<sub>机构行为</sub> + w<sub>4</sub>·S<sub>一级招标</sub> + w<sub>5</sub>·S<sub>AI/LLM</sub>'
        },
        subTable: {
          headers: ["具体观测指标", "做多开仓 / 加仓阈值（看利率下行）", "做空 / 减仓防御阈值（看利率上行）", "止盈 / 止损信号"],
          rows: [
            [
              "<strong>政策利率偏离度</strong><br><code>10Y国债YTM − 7D OMO</code>",
              "<span class=\"sig sig-long\">左侧开多</span> 利差 <code>≥ 55–65BP</code> 且 PMI 连续 2 月 < 50、社融偏弱",
              "<span class=\"sig sig-short\">政策警戒/减多</span> 利差压缩至 <code>≤ 20–25BP</code>（进入央行二级卖债/曲线干预敏感区）",
              "触及 20BP 警戒区立即降久期至中性以下或用 T/TL 期货对冲"
            ],
            [
              "<strong>资金面与分层指标</strong><br><code>DR007 − 7D OMO</code> & <code>R007 − DR007</code>",
              "<span class=\"sig sig-long\">宽松确认</span> <code>DR007 − OMO ≤ +5BP</code> 且央行买断式逆回购净投放加量",
              "<span class=\"sig sig-short\">紧缩转空</span> <code>DR007 − OMO ≥ +20BP</code> 持续 > 3 日，或 <code>R007 − DR007 ≥ +30BP</code>",
              "连续负 Carry 超过 5 个交易日强制削减波段杠杆头寸"
            ],
            [
              "<strong>CFETS 12 类机构行为</strong><br>公募久期分位 · 大行/农商行净买卖",
              "<span class=\"sig sig-long\">筹码健康</span> 公募久期分位 <code>< 40%</code> + 农商行/保险逢高大额净买入承接",
              "<span class=\"sig sig-warn\">极度拥挤</span> 公募久期分位 <code>> 85%</code> 且国有大行连续 5 日大额净卖长端国债",
              "拥挤度 > 85% + 大行持续卖债共振时，分批止盈 50%–70%"
            ],
            [
              "<strong>一级招标微观热度</strong><br>全场倍数 · 边际与二级估值差",
              "<span class=\"sig sig-long\">顺势确认</span> 10Y/30Y 招标全场倍数 <code>≥ 3.5x</code> 且边际低于二级 <code>≥ 1.5–2BP</code>",
              "<span class=\"sig sig-short\">需求转弱</span> 全场倍数 <code>< 2.0x</code> 或边际高于二级 <code>≥ 2–3BP</code>（一级发飞）",
              "单笔波段硬止损 <code>5–8BP</code>；盈亏比约束 <code>≥ 1.5:1</code>"
            ],
            [
              "<strong>AI 方向概率 + LLM 情绪</strong><br><code>P(5日下行)</code> · <code>PBOC情绪分</code>",
              "<span class=\"sig sig-long\">系统做多</span> <code>P(5日下行) ≥ 65%</code> 且 LLM 货币政策情绪 <code>> +0.5</code>（偏鸽）",
              "<span class=\"sig sig-short\">系统做空/平仓</span> <code>P(5日上行) ≥ 65%</code> 或 LLM 情绪 <code>< −0.5</code>（防空转/鹰派）",
              "预测概率回落至 <code>45%–55%</code> 中性区自动平仓观望"
            ]
          ]
        },
        updated: "2026-12"
      },

      /* ==================== 二、单品种利差策略（4 项） ==================== */
      {
        id: "bonds-strat-02",
        group: "二、单品种利差策略",
        groupDesc: "同一券种内部期限斜率、新老券、流动性与曲度错配套利（共 4 项）",
        shortTitle: "02 · 期限策略",
        title: "02 · 期限策略（单品种利差）",
        summary: "在同一利率债品种（如国债或国开债）内部捕捉不同期限节点间的斜率变化（做陡 Steepener / 做平 Flattener），并结合骑乘与不确定性量化动态调仓。",
        tags: ["单品种利差", "AI/数据科学", "公式与计量"],
        specGrid: [
          { label: "策略定义", value: "围绕单一基准收益率曲线（如中债国债曲线）不同期限节点之间的期限利差（典型为 <code>10Y−1Y</code>、<code>10Y−2Y</code>、<code>30Y−10Y</code>），构建 DV01 中性的多空组合：预期曲线变陡则“买短空长”，预期变平则“买长空短”，或据此在子弹型/哑铃型组合间切换。" },
          { label: "最佳使用场景", value: "货币政策与财政发债节奏错配期（降准/宽松预期推动牛陡；超长特别国债集中供给推动 30Y−10Y 走阔；资产荒/险资开门红推动长端补降牛平）。" },
          { label: "不适用 / 规避场景", value: "收益率曲线发生纯粹平行移动且各期限弹性完全一致期（斜率无变化而承担双边交易与借券成本）。" },
          { label: "数据科学赋能方法", value: "① <strong>Dynamic Nelson-Siegel + 深度学习</strong>预测水平/斜率/曲率三因子重构整条曲线；② <strong>HJM 无套利约束神经网络</strong>避免违背期限一致性的预测偏差；③ <strong>不确定性量化（UQ）+ RL</strong> 根据置信区间宽窄决定进攻或防御仓位。" }
        ],
        formula: {
          label: "期限利差与 DV01 中性配比公式",
          html: 'Slope = Y<sub>long</sub> − Y<sub>short</sub> , &nbsp;&nbsp; 久期中性头寸比：<span class="frac"><span class="frac-num">面额<sub>short</sub></span><span class="frac-den">面额<sub>long</sub></span></span> = <span class="frac"><span class="frac-num">DV01<sub>long</sub></span><span class="frac-den">DV01<sub>short</sub></span></span>'
        },
        subTable: {
          headers: ["具体观测指标", "做陡信号（买短空长 Steepener）", "做平信号（买长空短 Flattener）", "实盘基准与止盈止损"],
          rows: [
            [
              "<strong>中长端斜率</strong><br><code>10Y国债 − 1Y国债</code>",
              "<span class=\"sig sig-long\">开仓做陡</span> 利差 <code>≤ 25–30BP</code>（历史分位 < 15%）且资金利率具备下行空间（或央行提示长端风险）",
              "<span class=\"sig sig-long\">开仓做平</span> 利差 <code>≥ 70–80BP</code>（历史分位 > 80%）且资金面平稳、配置盘向长端溢出",
              "回归至 <code>45–55BP</code>（50% 分位）止盈；单边逆向突破 <code>±10BP</code> 止损"
            ],
            [
              "<strong>期货标准斜率</strong><br><code>10Y国债 − 2Y国债</code><br>（期货 <code>T vs TS</code>）",
              "<span class=\"sig sig-long\">买 TS 空 T</span> 利差 <code>≤ 20–25BP</code>（分位 < 15%），按约 <code>4:1</code> 合约比例保持 DV01 中性",
              "<span class=\"sig sig-long\">买 T 空 TS</span> 利差 <code>≥ 55–65BP</code>（分位 > 80%），资金利率稳中偏紧压制短端",
              "回归至 <code>35–42BP</code> 止盈；移仓季重点校验 TS/T 跨期基差损耗"
            ],
            [
              "<strong>超长端期限利差</strong><br><code>30Y国债 − 10Y国债</code><br>（期货 <code>TL vs T</code>）",
              "<span class=\"sig sig-short\">平仓 / 做陡</span> 利差压至 <code>≤ 12–15BP</code>（历史低位），超长债凸性性价比下降且供给临近",
              "<span class=\"sig sig-long\">买 30Y 空 10Y</span> 利差走阔至 <code>≥ 22–25BP</code>（分位 > 75%）且险资配置盘入场承接",
              "<strong>兴业 2025.01–04 实盘：</strong>1 月 25BP 买 30Y 空 10Y，2 月收窄至 13–15BP 止盈；2 月底 20BP 上方二次建仓、3 月压回 15BP 落袋"
            ],
            [
              "<strong>UQ 置信区间控仓</strong><br><code>区间宽度 (U − L)</code>",
              "<span class=\"sig sig-warn\">减仓防御</span> 预测区间宽度突破历史 <code>> 80% 分位</code> → 仓位减半",
              "<span class=\"sig sig-long\">满额执行</span> 上下界方向一致且宽度 <code>< 30% 分位</code> → 按满配额度执行",
              "同步结合骑乘斜率 <code>(Y<sub>n</sub>−Y<sub>n−1</sub>) ≥ 12BP/年</code> 优选曲线最陡峭多头腿"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-03",
        group: "二、单品种利差策略",
        shortTitle: "03 · 新老券利差策略",
        title: "03 · 新老券利差策略（单品种利差）",
        summary: "围绕同期限同券种新券与次新券的倒“U”型生命周期演变，按“左侧走阔做阔 → 右侧换锚做窄”两阶段阈值精准套利。",
        tags: ["单品种利差", "AI/数据科学", "CFETS", "公式与计量"],
        specGrid: [
          { label: "策略定义", value: "交易同期限同一券种（以 10Y 国开债、10Y/30Y 国债最典型）中新发行债券（新券）与上一期发行债券（次新券）之间的收益率差（<code>次新券YTM − 新券YTM</code>）。受发行续发机制、二级流动性溢价与机构切券节奏塑造，利差呈经典<strong>倒“U”型</strong>轨迹。" },
          { label: "最佳使用场景", value: "利率震荡市或稳步牛市、活跃主券续发规模与换锚窗口可清晰预判期（如 10Y 国开债每次续发至 1000–2000 亿成为主活跃券前后）。" },
          { label: "不适用 / 规避场景", value: "新券单期规模偏小未能形成主活跃券地位；极端暴跌抛售潮（市场优先砸盘流动性最好的新券导致利差瞬间倒挂）。" },
          { label: "数据科学赋能方法", value: "① <strong>Random Forest / XGBoost 多因子模型</strong>提取一级定价、做市报价价差与换手率权重；② <strong>函数型数据分析 + Fisher-Rao 弹性时间轴对齐</strong>抽取各期倒“U”型共性拐点；③ <strong>图卷积网络（GCN）</strong>刻画银行/基金/券商/保险节点间的切券传导。" }
        ],
        formula: {
          label: "新老券利差与成交活跃度换锚比",
          html: 'Spread<sub>New-Old</sub> = Y<sub>次新券</sub> − Y<sub>新券</sub> , &nbsp;&nbsp; 换锚活跃比 = <span class="frac"><span class="frac-num">新券日成交笔数</span><span class="frac-den">次新券日成交笔数</span></span>'
        },
        subTable: {
          headers: ["生命周期阶段", "量化观测指标与阈值", "交易信号与组合构建（DV01 中性）", "止盈 / 止损纪律"],
          rows: [
            [
              "<strong>阶段一：倒“U”左侧</strong><br>（新券切为主活跃券）",
              "新券累计续发规模达 <code>600–1000亿</code>；<code>Spread<sub>New-Old</sub> ≤ 1.5–2BP</code>；换锚活跃比突破 <code>> 1.5x</code> 且持续抬升",
              "<span class=\"sig sig-long\">做阔利差</span> <strong>买新券 + 卖空/借券卖出次新券</strong>，收割新券成为活跃券后的流动性溢价抬升",
              "利差走阔至 <code>5–7BP</code>（或弹性对齐进度 ≥ 70%）止盈；若活跃比跌回 < 1.0x 且利差破 0BP 止损"
            ],
            [
              "<strong>阶段二：倒“U”右侧</strong><br>（下期新券公告换锚）",
              "<code>Spread<sub>New-Old</sub> ≥ 5–8BP</code>（滚动 Z-Score <code>≥ +1.5</code>）；下期全新主券已开始发行/续发，当前新券成交占比拐头下滑",
              "<span class=\"sig sig-short\">做窄利差</span> <strong>买次新券 + 卖空原新券</strong>，博弈原新券丧失流动性溢价向老券收益率收敛",
              "利差收窄至 <code>≤ 1.5–2BP</code> 全部平仓；开仓前须校验债券借贷费率，确保借券成本低于预期收益"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-04",
        group: "二、单品种利差策略",
        shortTitle: "04 · 流动性溢价策略",
        title: "04 · 流动性溢价策略（单品种利差）",
        summary: "以换手率、Bid-Ask 价差与成交笔数构建动态流动性隐因子，叠加资金分层与 LLM 舆情门控，宽松期赚取老券溢价收窄、冲击前果断撤离。",
        tags: ["单品种利差", "AI/数据科学", "CFETS", "硬控红线"],
        specGrid: [
          { label: "策略定义", value: "捕捉同一券种内因流动性水平分化导致的定价错配：非活跃老券、非标准剩余期限券（如 4Y/6Y/8Y/9Y）往往比同期限活跃券提供更高的收益率补偿（流动性溢价）。在资金宽松与资产荒期买入低流动性券、卖空活跃券或期货对冲赚取溢价收窄。" },
          { label: "最佳使用场景", value: "央行持续宽松、资金面平稳低波动、银行/保险/摊余成本法基金等配置盘因活跃券过贵而向老券和非关键期限外溢的阶段。" },
          { label: "不适用 / 规避场景", value: "资金面骤紧、跨季/跨年流动性摩擦期、公募与理财赎回潮爆发期（非活跃老券买盘枯竭，流动性溢价会非线性急剧走阔）。" },
          { label: "数据科学赋能方法", value: "① <strong>VAE / 分层概率决策链</strong>融合换手率、报价价差、成交量、成交笔数与有效价差提取动态流动性隐变量并概率预测；② <strong>FinBERT / LLM</strong> 实时解析央行例会与市场新闻，建立流动性突变的早期预警门控。" }
        ],
        formula: {
          label: "老券流动性溢价与净套利空间检验",
          html: 'Liq Premium = Y<sub>同剩余期限非活跃老券</sub> − Y<sub>活跃券插值曲线</sub> , &nbsp;&nbsp; 准入条件：Liq Premium ≥ 3 × (Bid-Ask<sub>老券</sub>)'
        },
        subTable: {
          headers: ["观测指标", "做窄开仓阈值（买老空新）", "风险预警与强制撤离阈值", "仓位与执行约束"],
          rows: [
            [
              "<strong>流动性溢价绝对值与分位</strong><br><code>非活跃老券YTM − 活跃券曲线</code>",
              "<span class=\"sig sig-long\">买老券空活跃券</span> 利率老券溢价 <code>≥ 6–10BP</code>（地方债/政金老券 <code>≥ 10–15BP</code>）且 250 日分位 <code>≥ 75%</code>",
              "<span class=\"sig sig-flat\">止盈切换</span> 溢价收窄至 <code>≤ 2–3BP</code>（分位 ≤ 25%）立即获利了结，切回高流动性活跃券",
              "老券双边买卖价差若 > 2BP，须等比例抬升开仓阈值防止摩擦吞噬收益"
            ],
            [
              "<strong>资金与情绪一票否决门控</strong><br><code>R007 − DR007</code> · <code>LLM流动性情绪</code>",
              "<span class=\"sig sig-long\">门控放行</span> <code>R007 − DR007 ≤ +15BP</code>、LLM 资金面情绪为正，且目标老券近 5 日在 X-Bond/经纪商持续有双边成交",
              "<span class=\"sig sig-short\">强制平仓</span> <code>R007 − DR007 ≥ +30BP</code> 或 LLM 监测到赎回/紧缩情绪 <code>< −0.6</code> → <strong>无条件清仓老券</strong>",
              "单只非活跃老券持仓规模严格控制在近 20 日市场日均成交量的 <code>2 倍以内</code>"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-05",
        group: "二、单品种利差策略",
        shortTitle: "05 · 蝶式策略",
        title: "05 · 蝶式策略（单品种利差）",
        summary: "同时配置短端、中端、长端三腿构建久期与斜率近似中性的蝶式敞口，依托曲度 Z-Score 与 NS-深度学习/SHAP 归因收割曲线“蝶形”扭曲回归。",
        tags: ["单品种利差", "AI/数据科学", "公式与计量"],
        specGrid: [
          { label: "策略定义", value: "在同一收益率曲线上同时做多（或做空）中端债券，并反向做空（或做多）短端与长端债券（或国债期货 TS/TF/T/TL），保持整体 DV01 中性，专门在收益率曲线弯曲程度（曲度）发生异常凸起或凹陷后向均值回归时获利。" },
          { label: "最佳使用场景", value: "单边方向不明朗的震荡市、特定中端/长端期限发债供给短期集中导致曲线局部凸起、资金面预期与长端基本面预期背离引发曲线扭曲阶段。" },
          { label: "不适用 / 规避场景", value: "单边极速快牛/快熊伴随制度性定价重构（三腿同时执行滑点放大且易触发凸性单边偏离）。" },
          { label: "数据科学赋能方法", value: "① <strong>深度学习-NS / Svensson 混合状态空间框架</strong>动态预测水平/斜率/曲率三因子，隐含预测整条曲线扭曲；② 引入 GDP/CPI/PPI 与 DR007/NCD 利率，通过 <strong>SHAP 框架</strong>解释各宏微观因子对曲度信号的非线性边际贡献。" }
        ],
        formula: {
          label: "蝶式曲度（Butterfly Spread）与 DV01 中性配比",
          html: 'BF = 2 × Y<sub>mid</sub> − (Y<sub>short</sub> + Y<sub>long</sub>) , &nbsp;&nbsp; DV01<sub>short</sub> + DV01<sub>long</sub> = DV01<sub>mid</sub> （典型 50% : 50% 双翼权重）'
        },
        subTable: {
          headers: ["典型蝶式组合", "量化阈值信号（250日滚动 Z-Score）", "多空头寸构建（保持 DV01 中性）", "止盈与结构性止损"],
          rows: [
            [
              "<strong>中端经典蝶式</strong><br><code>2×5Y − (2Y + 10Y)</code><br>（期货：<code>2×TF − TS − T</code>）",
              "<span class=\"sig sig-long\">做空曲度（5Y 偏便宜）</span> <code>Z-Score ≥ +1.5</code>（或绝对值 <code>≥ +15~20BP</code>）<br><span class=\"sig sig-short\">做多曲度（5Y 偏贵）</span> <code>Z-Score ≤ −1.5</code>（或 <code>≤ −10BP</code>）",
              "<strong>Z ≥ +1.5：</strong>买入 5Y（腹部）+ 卖出 2Y 与 10Y（双翼）<br><strong>Z ≤ −1.5：</strong>卖出 5Y + 买入 2Y 与 10Y",
              "曲度回归至 <code>|Z-Score| ≤ 0.3</code> 止盈；若 <code>|Z-Score| > 2.5</code> 且 SHAP 显示宏观主因发生结构性切换，强制止损"
            ],
            [
              "<strong>长端超长蝶式</strong><br><code>2×10Y − (5Y + 30Y)</code><br>（期货：<code>2×T − TF − TL</code>）",
              "<span class=\"sig sig-long\">买 10Y 空两端</span> <code>Z-Score ≥ +1.5</code>（10Y 交易盘集中止损致中枢凸起）<br><span class=\"sig sig-short\">空 10Y 买两端</span> <code>Z-Score ≤ −1.5</code>（10Y 交易过热致明显凹陷）",
              "优先使用中金所 <code>TF / T / TL</code> 国债期货搭建，将三腿摩擦成本压降至最低",
              "每日动态校准三腿 DV01 权重，防止价格波动引发方向性残余敞口漂移"
            ]
          ]
        },
        updated: "2026-12"
      },

      /* ==================== 三、跨品种利差策略（6 项） ==================== */
      {
        id: "bonds-strat-06",
        group: "三、跨品种利差策略",
        groupDesc: "不同债券品种与衍生品间的税收、资本权重、基差与信用定价错配套利（共 6 项）",
        shortTitle: "06 · 隐含税率策略",
        title: "06 · 隐含税率策略（跨品种利差）",
        summary: "利用国债免征 25% 企业所得税与国开/政金债需缴税的制度差异，依托 X-13/STL 多尺度分解与分位阈值捕捉中国债市均值回归属性最强的跨品种套利。",
        tags: ["跨品种利差", "AI/数据科学", "CFETS", "公式与计量"],
        specGrid: [
          { label: "策略定义", value: "国债与国开债（政金债）同属主权/准主权零信用风险利率债，因国债利息免征 25% 企业所得税而政金债需纳税，政金债收益率通常高于国债，二者相对比率即<strong>隐含税率</strong>。当公募（免税）与银行（缴税）边际买卖力量失衡导致隐含税率显著偏离中枢时，构建多空组合博弈均值回归。" },
          { label: "最佳使用场景", value: "全天候高频均值回归策略；尤其在牛市末期公募疯狂涌入压低隐含税率，或赎回冲击/熊市公募集中抛售国开债推升隐含税率后的超调修复阶段。" },
          { label: "不适用 / 规避场景", value: "税收法规调整传闻或落地期（例如公募基金免税政策或政金债税负规则变更导致中枢永久性重估）。" },
          { label: "数据科学赋能方法", value: "采用 <strong>X-13-ARIMA-SEATS / STL + CNN 多尺度分解</strong>将隐含税率拆解为趋势项、周期项与高频残差项，以 <strong>LSTM / Transformer</strong> 预测趋势与周期，以统计残差捕捉短期超调，结合 XGBoost 融合输出概率信号。" }
        ],
        formula: {
          label: "隐含税率（Implied Tax Rate）计算公式",
          html: 'Implied Tax Rate = 1 − <span class="frac"><span class="frac-num">Y<sub>国债</sub></span><span class="frac-den">Y<sub>国开债</sub></span></span> = <span class="frac"><span class="frac-num">Y<sub>国开债</sub> − Y<sub>国债</sub></span><span class="frac-den">Y<sub>国开债</sub></span></span> （理论免税上限 25%）'
        },
        subTable: {
          headers: ["观测指标（以 10Y 活跃券为锚）", "量化阈值区间", "交易信号与组合构建（DV01 中性）", "止盈 / 止损与机构税负提示"],
          rows: [
            [
              "<strong>隐含税率高位区</strong><br>（国开相对国债显著便宜）",
              "滚动 3 年分位 <code>≥ 80%</code><br>（低利率期参考 <code>≥ 8%–11%</code>；常规利率期 <code>≥ 12%–15%</code>；STL 残差 <code>> +1.5σ</code>）",
              "<span class=\"sig sig-long\">做空隐含税率</span> <strong>买 10Y 国开债 + 卖空 10Y 国债（或空 T 期货）</strong>，博弈国开补涨与隐含税率回落",
              "回落至 <code>45%–55% 分位</code>（约 6%–7%）止盈；免税主体（公募）享全额弹性，银行自营须校验税后净 Carry"
            ],
            [
              "<strong>隐含税率低位区</strong><br>（国开相对国债极度昂贵）",
              "滚动 3 年分位 <code>≤ 20%</code><br>（压缩至 <code>≤ 3.5%–5%</code>，如国开−国债绝对利差仅 5–8BP；STL 残差 <code>< −1.5σ</code>）",
              "<span class=\"sig sig-short\">做多隐含税率</span> <strong>买 10Y 国债 + 卖空/减持 10Y 国开债</strong>，获取免税安全垫与利差走阔保护",
              "回升至中枢止盈；若税收政策变更导致 STL 趋势项突破历史极值，立即终止均值回归交易"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-07",
        group: "三、跨品种利差策略",
        shortTitle: "07 · 跨品种期限利差策略",
        title: "07 · 跨品种期限利差策略（跨品种利差）",
        summary: "超越单条曲线斜率，比较国债、国开、农发、口行等不同利率债品种间的期限斜率差与跨品种跨期限相对价值，依托多模态注意力与 GNN 识别错配。",
        tags: ["跨品种利差", "AI/数据科学", "CFETS", "公式与计量"],
        specGrid: [
          { label: "策略定义", value: "对比不同利率债品种（国债、国开债、农发债、口行债等）在相同期限区间上的曲线斜率差异（如 <code>(10Y国开−3Y国开) − (10Y国债−3Y国债)</code>），或跨品种不同期限之间的利差错配，通过四腿（或双腿）DV01 中性组合获取相对价值回归收益。" },
          { label: "最佳使用场景", value: "不同发行人（财政部 vs 国开/农发/口行）发债期限结构短期错配（例如国开集中发 10Y 而财政部集中发短债导致两品种曲线斜率背离）、非国开政金债（农发/口行）流动性折价周期性波动期。" },
          { label: "不适用 / 规避场景", value: "极端低波动且各利率债品种曲线完全同步平移阶段（四腿交易摩擦成本高于潜在利差回归空间）。" },
          { label: "数据科学赋能方法", value: "① <strong>多模态深度学习 + 注意力机制</strong>并行处理各品种自身曲线三因子时序与跨品种利差动态；② <strong>跨品种图神经网络（GNN）</strong>将国债、国开、口行、农发、地方债、央票构造成关联图节点，传递曲线瞬时斜率与曲率高维向量捕捉跨品种跨期限套利。" }
        ],
        formula: {
          label: "跨品种斜率差（Cross-Issuer Slope Differential）",
          html: 'Diff<sub>Slope</sub> = (Y<sub>10Y,国开</sub> − Y<sub>3Y,国开</sub>) − (Y<sub>10Y,国债</sub> − Y<sub>3Y,国债</sub>) , &nbsp;&nbsp; 品种利差 = Y<sub>农发/口行</sub> − Y<sub>同期限国开</sub>'
        },
        subTable: {
          headers: ["核心观测指标", "开仓触发阈值", "多空组合构建（DV01 严格中性）", "止盈与止损规则"],
          rows: [
            [
              "<strong>国开 vs 国债期限斜率差</strong><br><code>(10Y−3Y)国开 − (10Y−3Y)国债</code>",
              "<span class=\"sig sig-long\">做窄斜率差</span> <code>Z-Score ≥ +1.5</code>（国开曲线显著陡于国债，即 10Y 国开相对便宜、3Y 相对偏贵）<br><span class=\"sig sig-short\">做阔斜率差</span> <code>Z-Score ≤ −1.5</code>",
              "<strong>Z ≥ +1.5：</strong>做平国开（买 10Y 国开 + 空 3Y 国开）+ 做陡国债（买 3Y 国债 + 空 10Y 国债）<br><strong>Z ≤ −1.5：</strong>反向四腿操作",
              "回归至 <code>|Z-Score| ≤ 0.3</code> 止盈；单边超 <code>±2.5σ</code> 且 GNN 提示结构性供给失衡则止损"
            ],
            [
              "<strong>非国开 vs 国开品种利差</strong><br><code>5Y/10Y 农发债/口行债 − 国开债</code>",
              "<span class=\"sig sig-long\">买非国开空国开</span> 10Y 农发/口行 − 国开利差走阔至 <code>≥ 6–9BP</code>（历史分位 > 80%）",
              "买入高流动性的农发/口行次活跃主券 + 卖空同期限国开债，锁定信用等价的超额利差",
              "收窄至 <code>≤ 2–3BP</code> 止盈；确保两腿预期收益 ≥ 3 倍买卖价差摩擦成本"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-08",
        group: "三、跨品种利差策略",
        shortTitle: "08 · bond-swap策略",
        title: "08 · bond-swap策略（跨品种利差：现券–利率互换基差）",
        summary: "交易国债/国开债现券收益率与同期限人民币利率互换（FR007 / Shibor 3M IRS）之间的 Asset Swap Spread，捕捉现券与衍生品定价脱节。",
        tags: ["跨品种利差", "CFETS", "公式与计量"],
        specGrid: [
          { label: "策略定义", value: "交易在岸现券（最常用 5Y/10Y 国开债或国债）收益率与同期限人民币利率互换（主力为 <code>FR007 IRS</code>，次选 <code>Shibor 3M IRS</code>）固定端利率之间的基差（Asset Swap Spread）。通过“买现券 + Pay IRS（付固定收浮动）”或反向组合，剥离利率方向风险、获取基差收敛与正 Carry。" },
          { label: "最佳使用场景", value: "外资通过“互换通”（日限额 450 亿元）集中对冲利率风险导致 IRS 波动快于现券、债市超调抛售引发现券跌深于 IRS、或银行负债端套保流集中推高/压低 IRS 固定利率阶段。" },
          { label: "不适用 / 规避场景", value: "银行间回购定盘利率（FR007）持续大幅高于现券票息且剧烈跳升期（导致 Pay IRS 浮息收入虽增但现券正回购融资成本同步飙升、基差波动失控）。" },
          { label: "实务执行抓手", value: "现券腿通过 CFETS X-Bond/ESP 执行，互换腿通过 CFETS 接入<strong>上海清算所强制 CCP 集中清算</strong>；同步跟踪 <code>FR007</code> 资金曲线与互换通净成交动向。" }
        ],
        formula: {
          label: "现券–互换基差（Bond-Swap / Asset Swap Spread）与净 Carry",
          html: 'ASW Spread = Y<sub>现券(如5Y国开)</sub> − Rate<sub>5Y FR007 IRS</sub> , &nbsp;&nbsp; Net Carry ≈ (Y<sub>现券</sub> − r<sub>融资</sub>) + (FR007<sub>浮息</sub> − Rate<sub>IRS固定</sub>)'
        },
        subTable: {
          headers: ["具体观测指标", "做窄基差信号（买现券 + Pay IRS）", "做阔基差信号（卖现券 + Receive IRS）", "止盈与风控要点"],
          rows: [
            [
              "<strong>核心国开–IRS 基差</strong><br><code>5Y国开YTM − 5Y FR007 IRS</code>",
              "<span class=\"sig sig-long\">买现券 + Pay IRS</span> 基差处于历史 <code>≥ 80% 分位</code>（如走阔至 <code>≥ 25–35BP</code>，现券相对 IRS 明显便宜）且资金面平稳",
              "<span class=\"sig sig-short\">卖现券 + Receive IRS</span> 基差跌至历史 <code>≤ 20% 分位</code>（如压窄至 <code>≤ 5–10BP</code>，IRS 相对现券偏高）",
              "回归至 <code>45%–55% 分位</code> 止盈；严控现券融资利率与 FR007 定盘利率间的基差偏离风险"
            ],
            [
              "<strong>长端国债–IRS 基差</strong><br><code>10Y国债YTM − 10Y FR007 IRS</code>",
              "<span class=\"sig sig-long\">买现券 + Pay IRS</span> <code>Z-Score ≥ +1.5</code>（常见于外资在互换通集中 Receive 压低 IRS 或境内抛现券超调）",
              "<span class=\"sig sig-short\">空期货 + Receive IRS</span> <code>Z-Score ≤ −1.5</code>（现券极度拥挤而 IRS 尚未跟降）",
              "保持现券与 IRS 的 <code>DV01 精准匹配</code>，纳入上清所 CCP 保证金与流动性测算"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-09",
        group: "三、跨品种利差策略",
        shortTitle: "09 · 地方债-国债利差策略",
        title: "09 · 地方债-国债利差策略（跨品种利差）",
        summary: "把握 2019 年利差压缩改革后 10–20BP 波动中枢，结合专项债供给节奏、RWA 权重差、GBDT+SHAP 财政特征与深度概率尾部预警捕捉均值回归。",
        tags: ["跨品种利差", "AI/数据科学", "CBA/金监", "公式与计量"],
        specGrid: [
          { label: "策略定义", value: "交易地方政府债（一般债 / 专项债）与同期限国债之间的信用与流动性利差（2019 年财政部利差压缩改革后中枢处于 <strong>10–20BP</strong>）。定价差异由地方财政实力、二级流动性折价、银行资本权重差（国债 0% vs 一般地方债 10% vs 专项债 20%）及免税配置需求交织决定。" },
          { label: "最佳使用场景", value: "季度/年度地方专项债发行放量高峰尾声（供给冲击把利差推升至 18–22BP 上沿）、银行免税配置资金充裕且财政化债政策落地提振信用预期期。" },
          { label: "不适用 / 规避场景", value: "利差极度压缩至 ≤ 8BP（扣减资本占用与流动性折价后性价比劣于国债）、高债务率省份爆发负面财政/隐性债务舆情风险期。" },
          { label: "数据科学赋能方法", value: "① <strong>GBDT / 随机森林 + SHAP</strong> 从地方 GDP、财政收入结构、债务率、土地出让收入中挖掘非线性定价因子；② <strong>LLM</strong> 解析地方政府工作报告、预决算草案与平台公告提取偿债意愿与化债进程；③ <strong>深度概率模型</strong>估计利差条件密度提前预警极端负向走阔。" }
        ],
        formula: {
          label: "地方债–国债利差与银行资本调整后超额利差",
          html: 'Spread<sub>LG-CGB</sub> = Y<sub>地方债</sub> − Y<sub>同期限国债</sub> , &nbsp;&nbsp; 净性价比 = Spread<sub>LG-CGB</sub> − (RWA<sub>地方债</sub> × 资本成本率)'
        },
        subTable: {
          headers: ["观测指标（10Y / 30Y 地方债）", "买地方债 + 空国债信号", "止盈 / 切回国债信号", "区域分层与风险门控"],
          rows: [
            [
              "<strong>基准地方债−国债利差</strong><br>（经济强省 / 基准一般债与专项债）",
              "<span class=\"sig sig-long\">买地方债空国债</span> 利差走阔至 <code>≥ 18–22BP</code>（历史分位 > 80%）且当月地方债供给进度已过 70%",
              "<span class=\"sig sig-flat\">止盈切回国债</span> 利差收窄至 <code>≤ 8–10BP</code>（分位 < 20%），迅速换回 0% RWA 且高流动性的国债",
              "银行自营同等利差下优先配置 <strong>一般债（10% RWA）</strong> 优于 <strong>专项债（20% RWA）</strong>"
            ],
            [
              "<strong>省份分化与深度概率尾部预警</strong><br><code>财政债务率</code> · <code>LLM化债情绪</code> · <code>尾部走阔概率</code>",
              "<span class=\"sig sig-long\">区域挖掘</span> 高债务率省份利差较经济强省走阔 <code>≥ 10–15BP</code> 且获专项化债额度落地支持",
              "<span class=\"sig sig-short\">规避/减仓</span> 深度概率模型显示 30 日利差向上尾部走阔概率 <code>> 25%</code> 或土地出让收入骤降预警",
              "结合一级地方债荷兰式招标（参考国债加点下限）与承销费率综合博弈一二级价差"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-10",
        group: "三、跨品种利差策略",
        shortTitle: "10 · 商金债-政金债利差策略",
        title: "10 · 商金债-政金债利差策略（跨品种利差）",
        summary: "捕捉国有大行/股份行高等级普通商业银行金融债（AAA）与同期限政金债之间的准利率信用+流动性利差周期回归。",
        tags: ["跨品种利差", "CBA/金监", "CFETS"],
        specGrid: [
          { label: "策略定义", value: "交易大型商业银行发行的普通金融债（以 3Y/5Y AAA 国股大行商金债为主，无减记条款、信用资质极高）与同期限政策性金融债（国开/农发）之间的利差（<code>Y<sub>商金债</sub> − Y<sub>政金债</sub></code>），通过“买商金债 + 空政金债/期货”收割银行金融债阶段性供给或流动性溢价回归。" },
          { label: "最佳使用场景", value: "商业银行集中发行商金债（如小微/绿色/科创专项金融债放量）导致短期供给消化承压、债券篮子（如商金债篮子/指数基金）建仓扩容前夕、信用债资产荒向高等级金融债外溢期。" },
          { label: "不适用 / 规避场景", value: "中小银行信用风险事件引发银行同业债普遍重定价、商金债利差极度压缩至 ≤ 5BP（完全丧失流动性折价补偿）。" },
          { label: "实务执行抓手", value: "结合市场创设的<strong>商金债债券篮子与银行债指数基金做市</strong>流转机会，优先选用大行/头部股份行 3Y/5Y 活跃商金债以保障二级变现效率；银行自营同步比对同业债权 RWA 权重（3 个月以上一般商业银行 40% / A+级 30%）。" }
        ],
        formula: {
          label: "商金债–政金债利差定义",
          html: 'Spread<sub>Bank-PFD</sub> = Y<sub>3Y/5Y AAA 商业银行普通金融债</sub> − Y<sub>同期限国开债</sub>'
        },
        subTable: {
          headers: ["观测指标", "做窄开仓信号（买商金债 + 空政金债）", "止盈 / 防御切换信号", "风控与筛选条件"],
          rows: [
            [
              "<strong>3Y / 5Y AAA 商金债−国开利差</strong>",
              "<span class=\"sig sig-long\">买商金空政金</span> 利差走阔至 <code>≥ 15–20BP</code>（滚动 3 年分位 <code>≥ 75%</code>）且处于商业银行集中发债供给尾声",
              "<span class=\"sig sig-flat\">止盈换仓</span> 利差收窄至 <code>≤ 5–8BP</code>（分位 <code>≤ 20%</code>）迅速平仓换回高流动性政金债",
              "严格限定发行人为国有大行、头部股份行及优质头部城商行；监控 <code>商金债 vs NCD</code> 性价比替代效应"
            ],
            [
              "<strong>商金债 vs 同期限同业存单（NCD）比价</strong>",
              "<span class=\"sig sig-long\">增强确认</span> 3Y 商金债较 1Y AAA NCD 期限利差 <code>≥ 20–25BP</code>，具备骑乘与利差双重保护垫",
              "<span class=\"sig sig-warn\">警惕倒挂</span> 若 1Y NCD 因银行缺负债大幅飙升逼近 3Y 商金债，暂停做多商金债等待负债端企稳",
              "跟踪银行同业存单净融资与超储率变化，防止负债荒拖累商金债估值"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-11",
        group: "三、跨品种利差策略",
        shortTitle: "11 · 信用利差策略",
        title: "11 · 信用利差策略（跨品种利差 · 含二永债实盘范式）",
        summary: "规模与活跃度最高的跨品种 Alpha 策略，整合兴业 2025 年 AAA- 二级资本债实盘阈值（56BP→42BP）、VMD 多尺度分解、DeepSMOTE-CatBoost 违约预警与 FinBERT 舆情排雷。",
        tags: ["跨品种利差", "AI/数据科学", "CBA/金监", "硬控红线"],
        specGrid: [
          { label: "策略定义", value: "挖掘各类信用债（中票/短融/公司债、商业银行二级资本债与永续债“二永债”、高等级城投/产业债）与基准利率债（国债/国开债）之间的信用利差定价错配，通过“买信用债 + 空同期限国债/国债期货对冲”捕获风险调整后的超额 Alpha。" },
          { label: "最佳使用场景", value: "公募/理财赎回潮引发的高等级信用债与二永债流动性错杀超调期、信用周期边际宽信用拐点、行业景气度反转左侧。" },
          { label: "不适用 / 规避场景", value: "信用利差全面压缩至历史 10% 以下极低分位（风险收益严重不对称）、实体违约潮扩散或中小银行二永债不赎回冲击初期。" },
          { label: "数据科学赋能方法", value: "① <strong>VMD（变分模态分解）+ GRU/Transformer 专家门控集成</strong>拆解低频经济周期、中频行业周期与高频噪音；② <strong>DeepSMOTE-CatBoost</strong> 解决违约样本极端不均衡并输出前瞻违约概率；③ <strong>FinBERT / LLM</strong> 提取财报 MD&A、电话会议与公告软信息提前预警评级下调。" }
        ],
        formula: {
          label: "信用利差分解与风险调整超额收益",
          html: 'Credit Spread = Y<sub>信用债</sub> − Y<sub>基准利率债</sub> = 违约预期损失(PD × LGD) + 流动性溢价 + 税收/条款溢价'
        },
        subTable: {
          headers: ["细分信用利差与观测指标", "做窄开仓信号（买信用 + 空利率对冲）", "止盈 / 避险退出阈值", "实盘案例与排雷红线"],
          rows: [
            [
              "<strong>二永债核心锚（实盘经典）</strong><br><code>5Y AAA- 商业银行二级资本债 − 5Y国债</code>",
              "<span class=\"sig sig-long\">买二永空国债</span> 利差因赎回/情绪走阔至 <code>≥ 50–56BP</code>（分位 > 75%）且剔除不赎回风险，同步卖空 5Y 国债 / TF 期货对冲",
              "<span class=\"sig sig-flat\">止盈平仓</span> 收窄至 <code>≤ 35–42BP</code> 分批兑现；跌破 <code>≤ 25BP</code>（分位 < 10%）全面转防御",
              "<strong>兴业 2025.03–04 实盘：</strong>3 月中旬利差走阔至 ~56BP 时买入二级资本债并卖空国债对冲，4 月初收窄至 ~42BP 落袋 ~14BP 纯利差收益"
            ],
            [
              "<strong>产业 / 城投高等级信用利差</strong><br><code>3Y/5Y AAA & AA+ 中票 − 同期限国开债</code>",
              "<span class=\"sig sig-long\">买信用空国开</span> 3Y AAA 利差 <code>≥ 35–45BP</code>、AA+ 利差 <code>≥ 50–65BP</code>（分位 > 75%）且 VMD 中低频趋势向下",
              "<span class=\"sig sig-warn\">防资产荒踩踏</span> 利差压缩至历史 <code>< 15% 分位</code> 严禁拉长久期和信用下沉，回缩至 1–3Y 高流动性高等级品种",
              "二永债须额外核查银行资本充足率与历史赎回记录，规避弱资质城农商行不赎回条款风险"
            ],
            [
              "<strong>AI 违约与舆情一票否决门控</strong><br><code>DeepSMOTE-CatBoost PD</code> · <code>FinBERT MD&A分</code>",
              "<span class=\"sig sig-long\">白名单放行</span> 1 年期前瞻违约概率 <code>PD < 0.3%</code>、中债隐含评级未下调且近 30 日财报/公告情绪稳定",
              "<span class=\"sig sig-short\">强制排雷</span> <code>PD 环比跃升 > 50%</code> 或 FinBERT 识别出会计异动/非标逾期/管理层语调恶化 → <strong>一票否决禁入/清仓</strong>",
              "信用排雷直连 OMS 事前硬拦截，杜绝为几十 BP 利差承担本金违约尾部风险"
            ]
          ]
        },
        updated: "2026-12"
      },

      /* ==================== 四、跨资产相关性交易策略（3 项） ==================== */
      {
        id: "bonds-strat-12",
        group: "四、跨资产相关性交易策略",
        groupDesc: "引入汇率、外汇掉期与美债跨资产定价协同，捕捉跨境与全球周期错配 Alpha（共 3 项）",
        shortTitle: "12 · 人民币债券-美元掉期策略",
        title: "12 · 人民币债券-美元掉期策略（跨资产相关性）",
        summary: "通过“买入在岸人民币短债/同业存单 + USD/CNY 外汇掉期锁汇”，将人民币资产转化为无汇率敞口的合成美元资产，捕捉中美掉期深度贴水带来的超额 Pick-up。",
        tags: ["跨资产联动", "跨境互联", "CFETS", "公式与计量"],
        specGrid: [
          { label: "策略定义", value: "境外投资者（通过北向债券通 / CIBM Direct）或具备跨境资质的金融机构，将美元通过 <strong>USD/CNY 外汇掉期（FX Swap）</strong>换入人民币购买 1Y 同业存单（NCD）或短端国债/政金债，并同时锁定远期换回美元的汇率，赚取<strong>合成美元收益率高于同期限美债/SOFR</strong>的无汇率敞口套利利差。" },
          { label: "最佳使用场景", value: "中美利差深度倒挂但美元掉期点（Swap Points）因境内美元流动性结构性偏紧而出现更深贴水、使得锁汇后合成美元收益显著跑赢美债/SOFR 的窗口；境内交易员亦借此预判外资买盘对 1Y NCD 与短端国债的强劲拉动。" },
          { label: "不适用 / 规避场景", value: "离岸人民币池（CNH）流动性突发抽紧导致掉期点剧烈反弹贴水消失、跨境资本汇出通道受限或外资债券利息免税政策变动期。" },
          { label: "实务联动增厚", value: "结合 2025 年落地的<strong>债券通项下离岸债券回购</strong>（盘活外资持债流动性）与日限额提至 <strong>450 亿元的互换通</strong>，可进一步叠加杠杆或对冲中长端人民币利率风险。" }
        ],
        formula: {
          label: "锁汇合成美元收益率与套利超额利差（Pick-up）",
          html: 'Y<sub>合成USD</sub> ≈ Y<sub>CNY短债/NCD</sub> + Implied USD/CNY Swap Pick-up , &nbsp;&nbsp; Pick-up Spread = Y<sub>合成USD</sub> − Y<sub>同期限UST / SOFR</sub>'
        },
        subTable: {
          headers: ["观测指标（主力期限：3M / 6M / 1Y）", "积极建仓 / 顺势做多信号", "窗口关闭 / 获利了结阈值", "跨境执行与风控要点"],
          rows: [
            [
              "<strong>1Y 锁汇超额收益</strong><br><code>1Y AAA NCD(或国债)合成USD收益 − 1Y美债/SOFR</code>",
              "<span class=\"sig sig-long\">外资建仓 & 境内顺多</span> 锁汇超额收益 <code>≥ +25–40BP</code>（持续 > 5 个交易日）→ 外资经北向通/CIBM 大举买入 1Y NCD 与短端利率债，境内交易盘同步顺势做多 1Y 存单/短债",
              "<span class=\"sig sig-flat\">套利结束 / 止盈</span> 锁汇超额收益收窄至 <code>≤ 0–5BP</code> 或转负 → 停止新增锁汇配置，防范外资存单到期不续作引发短端回调",
              "精准匹配现券到期日与 FX Swap 远端交割日，避免错配引发跨日汇率/利率裸敞口"
            ],
            [
              "<strong>外资托管与北向净买量验证</strong><br>上清所/中债登外资月度增量 · 债券通日均量",
              "<span class=\"sig sig-long\">资金流共振</span> 外资单月净增持同业存单 + 短端国债 <code>≥ 500亿元</code>，确认套利资金持续流入",
              "<span class=\"sig sig-warn\">掉期突变预警</span> 离岸 CNH HIBOR 隔夜飙升 <code>> 5%</code> 或 1Y 掉期点单周剧烈反弹 <code>> 300 pips</code> → 暂停展期",
              "核算预提所得税（WHT）与免税优惠政策窗口，使用 CLS/PVP 消除交割结算风险"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-13",
        group: "四、跨资产相关性交易策略",
        shortTitle: "13 · 美元利率-汇率联动策略",
        title: "13 · 美元利率-汇率联动策略（跨资产相关性）",
        summary: "捕捉“美联储政策信号 → USD/CNY 汇率传导 → 国内货币宽松空间与外资流量 → 人民币债收益率”的因果链条，以双机器学习（DML）去偏因果推断与 FOMC 多模态文本前瞻择时。",
        tags: ["跨资产联动", "AI/数据科学", "PBOC", "SAFE"],
        specGrid: [
          { label: "策略定义", value: "剖析美联储利率决策、点阵图变化、量化紧缩/宽松（QT/QE）对美元指数（DXY）和 USD/CNY 汇率的冲击，进而研判汇率压力如何通过<strong>货币政策约束渠道（稳汇率 vs 稳增长）</strong>与<strong>外资进出渠道</strong>传导至在岸人民币债券收益率，实现跨市场前瞻择时。" },
          { label: "最佳使用场景", value: "美联储货币政策重大转折期（加息见顶/启动降息/暂停降息）、美元大幅走强令 USD/CNY 逼近中间价波幅上限（+2%）引发国内稳汇率预期阶段、FOMC 议息会议与非农/CPI 重大数据窗口。" },
          { label: "不适用 / 规避场景", value: "汇率波动极低、国内债市完全由内生财政/地产事件主导且与美债脱钩阶段。" },
          { label: "数据科学赋能方法", value: "① <strong>Double/Debiased Machine Learning（双机器学习 DML）</strong>对“美联储信号→汇率→外资流量→中债收益率”全链条做因果效应量化，剔除伪相关误读；② <strong>多模态神经网络 + 微调 LLM</strong> 提取美联储主席表态与 FOMC 会议纪要的“政策暗示”情绪得分，融合利率结构化数据预判下一次议息情景。" }
        ],
        formula: {
          label: "因果传导链与汇率波幅边界监测",
          html: 'FOMC信号 → ΔUSD/CNY → (货币政策空间 & 外资净流) → ΔY<sub>CGB</sub> , &nbsp;&nbsp; 即期偏离度 = <span class="frac"><span class="frac-num">Spot<sub>USD/CNY</sub> − Fixing<sub>中间价</sub></span><span class="frac-den">Fixing<sub>中间价</sub></span></span> (上限 +2%)'
        },
        subTable: {
          headers: ["观测指标", "看多人民币债信号（汇率掣肘解除）", "防御/减仓信号（汇率约束压制债市）", "因果验证与风控纪律"],
          rows: [
            [
              "<strong>在岸汇率波幅边界</strong><br><code>USD/CNY 即期相对中间价偏离度</code>",
              "<span class=\"sig sig-long\">宽松窗口打开</span> 即期偏离中间价收窄至 <code>≤ +0.5%</code> 甚至转负（人民币走强），稳汇率约束解除 → 利好国内降准降息，增配中长端利率债",
              "<span class=\"sig sig-short\">稳汇率压制</span> 即期连续紧贴中间价上限 <code>+1.8% ~ +2.0%</code> 且央行发离岸央票稳汇率 → 警惕资金面收敛，降杠杆/减长端波段",
              "须区分“外盘美元走弱带来的被动升值”与“国内基本面复苏带来的主动升值”（后者未必利多债市）"
            ],
            [
              "<strong>联储政策文本 + 美债波动</strong><br><code>FOMC LLM情绪分</code> · <code>2Y美债 10日变动</code>",
              "<span class=\"sig sig-long\">鸽派共振</span> FOMC 文本转鸽（情绪分 <code>> +0.5</code>）+ 2Y 美债 10 日下行 <code>≥ 20BP</code> + 北向债券通单周净买入放量",
              "<span class=\"sig sig-warn\">鹰派冲击</span> FOMC 意外转鹰（情绪分 <code>< −0.5</code>）+ 2Y 美债飙升 <code>≥ 25BP</code> → 防范汇率贬值脉冲拖累短端资金面",
              "通过 DML 定期重估“美债→汇率→中债”因果弹性系数，若弹性显著衰减则降低该信号权重"
            ]
          ]
        },
        updated: "2026-12"
      },
      {
        id: "bonds-strat-14",
        group: "四、跨资产相关性交易策略",
        shortTitle: "14 · 中美利差策略",
        title: "14 · 中美利差策略（跨资产相关性）",
        summary: "追踪中美同期限国债收益率之差（10Y CGB − 10Y UST）的边际变化与周期错配拐点，利用 NS 三因子 12 节点有向二分图神经网络捕捉美债领先传导并布局跨境相对价值。",
        tags: ["跨资产联动", "AI/数据科学", "跨境互联", "公式与计量"],
        specGrid: [
          { label: "策略定义", value: "通过预测中美两国相同期限国债收益率之差（核心锚：<code>10Y CGB − 10Y UST</code> 与 <code>2Y CGB − 2Y UST</code>）的边际收窄或走阔趋势，在跨境多账簿（QDII / 南向通 / 离岸自营 + 在岸账簿）中布局中美两国国债的相对价值，获取跨市场配置与套利超额收益。" },
          { label: "最佳使用场景", value: "中美经济与货币周期高度错配触及极值后即将收敛的拐点（如美国高利率见顶回落而中国利率处于低位筑底）、全球大类资产再平衡与跨境资金轮动期。" },
          { label: "不适用 / 规避场景", value: "缺乏跨境双向配置/做空工具或无法有效对冲汇率风险（纯裸汇率暴露会令汇兑波动轻易吞噬中美利差收益）。" },
          { label: "数据科学赋能方法", value: "<strong>有向二分图神经网络（Directed Bipartite GNN）跨市场预测框架：</strong>将中美两国收益率曲线分别以 Nelson-Siegel 模型参数化为 6 个因子（水平/斜率/曲率及其一阶动量），共构成 <strong>12 个图节点特征向量</strong>，通过有向边精准捕捉两国因子间的历史领先滞后传导（如美债斜率因子领先中国斜率变动）。" }
        ],
        formula: {
          label: "中美利差与锁汇后跨境相对价值",
          html: 'Spread<sub>CN-US</sub> = Y<sub>10Y,CGB</sub> − Y<sub>10Y,UST</sub> , &nbsp;&nbsp; 跨境相对价值 = (Y<sub>UST</sub> − 锁汇成本) − Y<sub>CGB</sub>'
        },
        subTable: {
          headers: ["观测指标", "做窄倒挂信号（增配美债 / 减配或对冲中债）", "做阔倒挂 / 回归中债信号", "跨境风控与执行要点"],
          rows: [
            [
              "<strong>10Y 中美利差绝对值与分位</strong><br><code>10Y CGB − 10Y UST</code> 滚动 Z-Score",
              "<span class=\"sig sig-long\">配置美债相对价值</span> 倒挂逼近历史极端下沿（<code>Z-Score ≤ −2.0</code>）且美国通胀/就业见顶、二分图识别美债长端下行传导启动 → 跨境账簿增配长端美债/减持中债",
              "<span class=\"sig sig-short\">切换回归中债</span> 倒挂大幅修复至 <code>Z-Score ≥ +1.5</code>（美债暴跌/中债调整充分），或美国再通胀重启引发美债二次上行 → 止盈美债切回中债",
              "必须区分“全锁汇账簿（扣除 FX Swap/CCS 成本）”与“美元本位账簿（QDII/离岸自营）”，避免汇率错配"
            ],
            [
              "<strong>12 节点二分图领先传导信号</strong><br>美债 NS 斜率/水平因子领先得分",
              "<span class=\"sig sig-long\">美债领先牛陡</span> 二分图检测到美债斜率因子显著领先转陡（<code>置信度 ≥ 70%</code>）→ 提前布局中债长端或做窄倒挂",
              "<span class=\"sig sig-warn\">传导失效预警</span> 两国政策完全背离导致跨市场注意力权重衰减 <code>< 0.2</code> → 暂停跨市场配对，回归各自本币基本面",
              "同步监控 QDII / 南向通监管额度余额、美债税务（资本利得 vs 利息）与两地节假日截汇时间"
            ]
          ]
        },
        updated: "2026-12"
      },

      /* ==================== 五、回测与实盘准入纪律 ==================== */
      {
        id: "bonds-strat-15",
        group: "五、执行落地、回测与实盘准入纪律",
        groupDesc: "严防过拟合、扣减真实摩擦成本，与配置型底仓及一级投标协同落地",
        shortTitle: "15 · 回测纪律与实盘准入标准",
        title: "15 · 策略落地与回测准入标准（含配置底仓协同与一级“博边际”）",
        summary: "针对债市低信噪比与时变结构，建立 5 年训练 / 6 个月验证前推回测、0.3–0.7BP 全摩擦扣减与硬性绩效门槛，并衔接配置底仓与一级投标博边际。",
        tags: ["策略总纲", "AI/数据科学", "交易实务", "硬控红线"],
        specGrid: [
          { label: "前推式滚动回测纪律", value: "严禁未来函数与宏观发布日穿越，强制采用 <strong>Purged CV / 前推式滚动交叉验证（5 年训练窗 → 6 个月样本外验证期）</strong>，逐窗检验不同牛熊周期的策略稳健性。" },
          { label: "真实市场摩擦扣减", value: "所有 14 项交易型策略回测必须强制扣除<strong>主动做市买卖价差全成本 0.3–0.7BP</strong>，并对长假前后及重大数据发布瞬间施加额外流动性折扣；预期利差空间须 <code>≥ 2.5 倍摩擦成本</code> 方可开仓。" },
          { label: "配置底仓与 RWA 协同", value: "在低利率时代，以<strong>四大类 14 项交易型策略</strong>增厚收益的同时，底层配置盘（票息/骑乘/杠杆）严守公募 <code>≤ 140%</code> 杠杆、套息保护垫（<code>YTM − R007 ≥ +40BP</code> 加杠杆）及银行 <strong>RWA 税后 RAROC</strong> 优化。" },
          { label: "一级投标“博边际”增厚", value: "在国债（≤10Y 混合式 / >10Y 荷兰式）、政金债与地方债一级招标中，以缴款日 <code>R001</code> 试算上市保本价；当边际预期高于二级 <code>≥ 1.5–3BP</code> 且含返费净安全垫 <code>≥ 2BP</code>（如保险缺席 30Y 招标）时积极博边际，上市首日兑现。" }
        ],
        subTable: {
          headers: ["评价维度", "核心量化指标", "实盘准入红线阈值", "降仓 / 强制下线触发信号"],
          rows: [
            [
              "<strong>风险调整收益</strong>",
              "夏普比率（Sharpe） · 卡玛比率（Calmar） · 索提诺比率（Sortino）",
              "方向型策略样本外 <code>Sharpe ≥ 1.0</code>；多空利差策略 <code>Sharpe ≥ 1.5</code>；<code>Calmar ≥ 1.0</code>",
              "近 6 个月滚动 <code>Sharpe < 0.3</code> 或连续 2 季度跑输资金基准 → 降权 50% 并重检模型"
            ],
            [
              "<strong>稳健性与胜率</strong>",
              "最大回撤（Max Drawdown） · 交易胜率 · 盈亏比",
              "方向型胜率 <code>≥ 55%</code>（盈亏比 ≥ 1.3）；利差回归胜率 <code>≥ 65%</code>（盈亏比 ≥ 1.2）",
              "策略亏损触及最大回撤预算 <code>70%</code> 启动减半仓预警，触及 <code>100%</code> 无条件强制止损"
            ],
            [
              "<strong>泛化与摩擦鲁棒性</strong>",
              "样本内外绩效衰减 · 极限滑点压力测试",
              "样本外较样本内夏普衰减 <code>≤ 30%</code>；按 <code>0.7BP</code> 极限摩擦扣减后仍具显著正超额收益",
              "绩效衰减 <code>> 45%</code> 或滑点加码 0.2BP 即转亏 → 判定回测过拟合，禁止实盘上线"
            ]
          ]
        },
        updated: "2026-12"
      }
    ],

    /* ========================================================================
       三、风控与合规要求
       ======================================================================== */
    risk: [
      {
        id: "bonds-risk-1",
        shortTitle: "市场风险计量与账簿隔离（金规15号）",
        title: "市场风险计量与交易/银行账簿隔离（金规〔2025〕15 号硬控）",
        summary: "剥离银行账簿利率风险（IRRBB），严控交易账簿每日独立市值重估与定价因子独立获取。",
        tags: ["CBA/金监", "2025-2026新规", "硬控红线", "公式与计量"],
        details: [
          "<strong>核心敏感度与压测：</strong>实时计量组合 DV01、关键期限久期（KRD：1Y/3Y/5Y/7Y/10Y/30Y 节点，防范非平行扭曲）、凸性（Convexity）、FRTB 市场风险资本及极端利率上行压力测试。",
          "<strong>账簿边界硬隔离（金规〔2025〕15 号）：</strong>2025 年 6 月印发的《商业银行市场风险管理办法》明确<strong>市场风险不再包含银行账簿利率风险（IRRBB 单独管理）</strong>；严禁为降低资本占用人为在交易账簿与银行账簿间调节头寸；强制要求<strong>交易账簿每日独立市值重估</strong>，且估值参数必须独立于业务前台获取或独立校验。"
        ],
        formula: {
          label: "债券基点价值（DV01）与泰勒近似",
          html: 'DV01 = − <span class="frac"><span class="frac-num">∂P</span><span class="frac-den">∂y</span></span> × 0.0001 , &nbsp;&nbsp; ΔP ≈ −D<sub>mod</sub> · P · Δy + <span class="frac"><span class="frac-num">1</span><span class="frac-den">2</span></span> · Convexity · P · (Δy)<sup>2</sup>'
        },
        sources: [{ name: "中国银行业协会", url: "https://www.china-cba.net/" }]
      },
      {
        id: "bonds-risk-2",
        shortTitle: "信用穿透、流动性与异常交易拦截",
        title: "信用穿透、融资流动性与异常交易事前拦截",
        summary: "内部评级+白名单准入、严控隔夜滚续错配，OMS 事前拦截估值偏离、自成交与高频异常。",
        tags: ["CFETS", "NAFMII", "沪深交易所", "硬控红线"],
        details: [
          "<strong>信用与质押品风控：</strong>坚持内部评级优先于外部评级，管控单一发行人、集团及关联方集中度；建立财报、舆情及中债隐含评级预警，动态下调质押券折算率；禁止关联债自融质押。",
          "<strong>流动性与杠杆底线：</strong>严控正回购隔夜占比、跨季资金错配与日间 DVP 备付金截点；按公募/理财/券商自营各自法定杠杆比例实施系统硬控。",
          "<strong>交易系统事前硬控：</strong>前置校验<strong>偏离中债/中证估值超限委托</strong>（防利益输送/乌龙指）、防自成交/关联产品对倒、单券持仓占发行量上限，以及交易所债券程序化交易报撤单速率监控。"
        ]
      }
    ]
  }
};
