/* ============================================================
   爆款之路 · THE ROAD TO VIRAL
   竖版闯关 × 营销知识 × 肉鸽构筑
   ============================================================ */
(() => {
'use strict';

/* ============================================================
   0. 常量
   ============================================================ */
const MAX_FLOOR = 12;
const START_HP = 100;
const TIME_PER_Q = 18;
const TOTAL_QUIRK_SHOWN = 8;
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

const STATS = {
  creative: { name: '创意', icon: '🎨', short: '创意' },
  data:     { name: '数据', icon: '📊', short: '数据' },
  insight:  { name: '洞察', icon: '🔮', short: '洞察' },
  channel:  { name: '渠道', icon: '📡', short: '渠道' },
};
const STAT_KEYS = Object.keys(STATS);

const CHAPTERS = [
  { n: 1, from: 1,  to: 3,  name: '校招季',   title: '实习生',  color: 'var(--sun)' },
  { n: 2, from: 4,  to: 6,  name: '试用期',   title: '营销专员', color: '#d9e0ff' },
  { n: 3, from: 7,  to: 9,  name: '项目期',   title: '市场主管', color: '#ffd6cc' },
  { n: 4, from: 10, to: 12, name: 'C 位之战', title: 'CMO',     color: '#dcf7b0' },
];

const RANKS = [
  { min: 0,  title: '实习生',   icon: '🧑‍💻' },
  { min: 4,  title: '营销专员', icon: '🧑‍🎨' },
  { min: 7,  title: '市场主管', icon: '🕵️' },
  { min: 10, title: '营销总监', icon: '👔' },
  { min: 12, title: 'CMO',      icon: '👑' },
];

const COMBO_MULT = [1, 1, 1.15, 1.3, 1.5, 1.7, 1.9, 2.1, 2.3, 2.5];

/* ============================================================
   1. 题库（50 题，真实营销原理 × 双选项）
   ============================================================ */
const BANK = [
  /* ── 品牌 ── */
  { id:'b1', cat:'brand', diff:1,
    scene:'新品发布会后台，老板把 PPT 翻到第 3 页，指着竞品的 slogan 问你。',
    q:'品牌定位的本质是什么？',
    opts:[{t:'在目标用户心智里占住一个独特位置', stat:'insight', label:'洞察派'}, {t:'把产品的所有功能点都讲一遍', stat:'creative', label:'创意派'}],
    a:0, hint:'定位看「谁在什么场景下第一个想到你」。', exp:'定位是「心智份额」而不是功能清单。用户记不住所有卖点，只会记住你代表的那一件事。' },
  { id:'b2', cat:'brand', diff:2,
    scene:'年终复盘会，CEO 问：我们今年的品牌知名度到底有没有涨？',
    q:'下面哪个指标最直接衡量品牌知名度？',
    opts:[{t:'目标人群里能说出品牌名的比例', stat:'data', label:'数据派'}, {t:'本月广告带来的点击量', stat:'channel', label:'渠道派'}],
    a:0, hint:'知名度测的是「记得」，不是「点了」。', exp:'知名度属于品牌认知层，测量的是无提示/提示回忆。点击量是效果层指标，不能代表品牌资产。' },
  { id:'b3', cat:'brand', diff:2,
    scene:'设计师发来 6 套视觉方案，运营说每个平台都要长得不一样才「网感」。',
    q:'品牌视觉的一致性该怎么理解？',
    opts:[{t:'核心识别元素与调性保持一致', stat:'creative', label:'创意派'}, {t:'所有平台的内容完全一模一样', stat:'channel', label:'渠道派'}],
    a:0, hint:'一致性锁的是识别，不是格式。', exp:'一致性指 logo、色板、语气这些识别锚点稳定；具体内容要按平台语境适配，否则会水土不服。' },
  { id:'b4', cat:'brand', diff:1,
    scene:'老板在群里转发了一篇《新消费品牌 10 个打法》，要求「像素级借鉴」。',
    q:'新品类上市，品牌工作第一步最该做什么？',
    opts:[{t:'明确要解决谁的什么问题', stat:'insight', label:'洞察派'}, {t:'立刻对标头部竞品的打法', stat:'channel', label:'渠道派'}],
    a:0, hint:'先有用户问题，才有品牌答案。', exp:'品类定义来自未被满足的需求。竞品打法是在别人的用户和资源结构下长出来的，直接抄容易错位。' },
  { id:'b5', cat:'brand', diff:2,
    scene:'品牌 slogan 评审，会议室里吵成一锅粥。',
    q:'判断一句 slogan 好坏，最该看哪一条？',
    opts:[{t:'记得住、能区分、说人话', stat:'creative', label:'创意派'}, {t:'词藻华丽、有文化底蕴', stat:'insight', label:'洞察派'}],
    a:0, hint:'口号是让用户复述的，不是给评委看的。', exp:'好 slogan 的三个硬标准：记忆成本低、和竞品有区隔、用日常语言说清价值。华丽但记不住的句子等于没有。' },
  { id:'b6', cat:'brand', diff:4,
    scene:'季度会上，销售老大拍桌子：「品牌不能直接带货，砍掉！」',
    q:'品牌投入与效果投放的关系，更合理的判断是？',
    opts:[{t:'品牌解决长期溢价与复购，效果解决短期转化', stat:'insight', label:'洞察派'}, {t:'预算有限时，先砍品牌保效果', stat:'data', label:'数据派'}],
    a:0, hint:'短期数字和长期资产，是两条时间轴。', exp:'品牌投资降低长期获客成本、提升溢价和复购；效果投放收割当下需求。成熟公司做组合配比，而不是二选一。' },
  { id:'b7', cat:'brand', diff:3,
    scene:'同一场活动，品牌部说要「走心」，增长部说要「转化」，预算只够一份。',
    q:'活动目标该怎么定？',
    opts:[{t:'先定一个主目标，再用辅助指标校验', stat:'data', label:'数据派'}, {t:'两个目标都写进 KPI，各占一半', stat:'creative', label:'创意派'}],
    a:0, hint:'一个活动一个主目标，否则谁都以为自己做成了。', exp:'目标不清等于没有目标。主目标决定创意、渠道和素材形态，辅助指标用于校验副作用，而不是平摊 KPI。' },
  { id:'b8', cat:'brand', diff:4,
    scene:'竞品靠一次争议营销上了热搜，老板问：我们跟不跟？',
    q:'面对「黑红也是红」的诱惑，更专业的判断是？',
    opts:[{t:'先评估对品牌资产与核心用户的伤害', stat:'insight', label:'洞察派'}, {t:'有热度就上，先涨粉再说', stat:'channel', label:'渠道派'}],
    a:0, hint:'声望是资产，负面流量会写进资产负值。', exp:'争议流量带来的是注意力，不一定是好感。要算清品牌调性、核心用户流失与长期搜索联想词的代价。' },

  /* ── 数据 ── */
  { id:'d1', cat:'data', diff:2,
    scene:'面试官推过来一张表：上月投放花了 30 万，新增付费用户 1200。',
    q:'CAC（获客成本）怎么算？',
    opts:[{t:'各获客渠道总花费 ÷ 新增付费用户数', stat:'data', label:'数据派'}, {t:'总营收 ÷ 总广告花费', stat:'channel', label:'渠道派'}],
    a:0, hint:'CAC 是「买来一个人」的价钱。', exp:'CAC = 获客总成本 / 新增用户数。用营收除以花费算出来的是 ROI 的倒数，两个指标不能混。' },
  { id:'d2', cat:'data', diff:2,
    scene:'A/B 测试跑了 3 天，B 版本转化率高 0.4 个百分点，老板说「明天全量」。',
    q:'你该怎么做？',
    opts:[{t:'先扩量到统计置信度足够再判断', stat:'data', label:'数据派'}, {t:'马上全量，抢时间窗口', stat:'creative', label:'创意派'}],
    a:0, hint:'小样本的领先，可能是噪声。', exp:'样本量不足时差异可能来自随机波动。先算显著性，并确认样本没有渠道/人群结构偏差。' },
  { id:'d3', cat:'data', diff:2,
    scene:'后台显示：自然流量稳定，转化率却从 3.1% 掉到 1.8%。',
    q:'第一件事先查什么？',
    opts:[{t:'埋点、归因口径与落地页是否变化', stat:'data', label:'数据派'}, {t:'渠道是不是不给我们量了', stat:'channel', label:'渠道派'}],
    a:0, hint:'流量没变而转化骤降，先怀疑测量本身。', exp:'数据突变优先排查「测量误差」：埋点、归因窗口、页面改版、活动叠加。确认口径没问题，再去查外部原因。' },
  { id:'d4', cat:'data', diff:4,
    scene:'投放后台一片绿：ROI 2.1。老板却盯着你：「那为什么账上没钱？」',
    q:'判断一个获客渠道是否健康，关键看什么？',
    opts:[{t:'CAC 是否低于 LTV，且回本周期可承受', stat:'data', label:'数据派'}, {t:'ROI 是否大于 1', stat:'channel', label:'渠道派'}],
    a:0, hint:'ROI 是当期账，LTV/CAC 才是生意账。', exp:'ROI>1 只说明当期没亏。渠道健康要看 CAC 与 LTV 的比值（常见基准 3:1）和回本周期，否则规模越大现金流越紧。' },
  { id:'d5', cat:'data', diff:2,
    scene:'信息流广告曝光 200 万，点击率 0.3%，创意同学说「再跑跑就热了」。',
    q:'曝光高、点击低，最可能的问题是？',
    opts:[{t:'素材或定向与人群不匹配', stat:'creative', label:'创意派'}, {t:'预算投得太少', stat:'channel', label:'渠道派'}],
    a:0, hint:'点击率低，问题在「给谁看」和「第一眼」。', exp:'低 CTR 通常指向素材吸引力或人群匹配度，而不是预算。数据要分层看：曝光→点击→落地页→转化。' },
  { id:'d6', cat:'data', diff:3,
    scene:'双十一复盘，三个平台后台的转化数加起来，比实际订单多了 40%。',
    q:'这多出来的数是怎么回事？',
    opts:[{t:'多平台归因重复计算，需要统一口径去重', stat:'data', label:'数据派'}, {t:'用户下了重复订单', stat:'insight', label:'洞察派'}],
    a:0, hint:'每个平台都想当「最后一击」。', exp:'各平台默认用各自的归因窗口抢功劳，同一笔订单会被多次计入。必须用统一归因模型或后链路数据校准。' },
  { id:'d7', cat:'data', diff:4,
    scene:'老板把预算表推过来：「品牌和效果，你分。」',
    q:'更专业的分配思路是？',
    opts:[{t:'按业务阶段与目标做组合，并设校验指标', stat:'insight', label:'洞察派'}, {t:'效果好就全给效果，简单直接', stat:'data', label:'数据派'}],
    a:0, hint:'看阶段、看品类、看竞争，别一刀切。', exp:'新品类需要品牌教育，成熟品类可以加大效果配比。核心是设「品牌健康指标 + 效果效率指标」双校验，按季度动态调。' },
  { id:'d8', cat:'data', diff:1,
    scene:'周报要写「本周数据亮点」，你手里有一堆截图。',
    q:'一份能推动决策的数据周报，最重要的是？',
    opts:[{t:'一个明确结论和对应动作', stat:'insight', label:'洞察派'}, {t:'把所有指标图表都放上去', stat:'data', label:'数据派'}],
    a:0, hint:'周报是决策工具，不是仪表盘截图合集。', exp:'好周报 = 结论 + 证据 + 建议动作。指标全铺会让读者自己找重点，反而没人行动。' },
  { id:'d9', cat:'data', diff:3,
    scene:'老板：这次活动声量很大，为什么 GMV 没动？',
    q:'最该补充的分析是？',
    opts:[{t:'拆解声量到转化的每一层漏斗', stat:'data', label:'数据派'}, {t:'再投一波，把声量做得更大', stat:'channel', label:'渠道派'}],
    a:0, hint:'声量是输入，GMV 是输出，中间有漏斗。', exp:'用漏斗定位断点：曝光→进店→加购→支付，哪一层掉了补哪一层。声量大不等于链路通。' },

  /* ── 内容 ── */
  { id:'c1', cat:'content', diff:1,
    scene:'短视频脚本评审，前 3 秒是品牌大 logo 加钢琴曲。',
    q:'这条片子最该改的是？',
    opts:[{t:'前 3 秒换成能留住人的钩子', stat:'creative', label:'创意派'}, {t:'把 logo 再放大一点', stat:'insight', label:'洞察派'}],
    a:0, hint:'前 3 秒决定用户滑不滑走。', exp:'短视频是「先留住再表达」。钩子可以是冲突、利益点、反常识或强画面，但必须与内容相关。' },
  { id:'c2', cat:'content', diff:2,
    scene:'同一篇笔记，两个标题：A.「我用了 30 天，终于把早八通勤缩短到 20 分钟」B.「通勤好物分享」',
    q:'哪个标题更可能被点开？为什么？',
    opts:[{t:'A，具体到可感知的利益与场景', stat:'creative', label:'创意派'}, {t:'B，简洁大气', stat:'insight', label:'洞察派'}],
    a:0, hint:'具体的数字和场景，比形容词有力。', exp:'好标题给「具体收益 + 明确人群/场景」。泛化标题没有信息增量，用户没有点开的理由。' },
  { id:'c3', cat:'content', diff:3,
    scene:'品牌要拍一条 15 秒信息流视频，产品卖点是「续航 48 小时」。',
    q:'更好的开场方式是？',
    opts:[{t:'先给一个用户痛点场景，再带出卖点', stat:'insight', label:'洞察派'}, {t:'先报参数，显得专业', stat:'data', label:'数据派'}],
    a:0, hint:'用户不为参数停留，只为自己的问题停留。', exp:'痛点开场让用户「对号入座」，参数作为解决方案出现，转化链路更顺。参数本身不是钩子。' },
  { id:'c4', cat:'content', diff:2,
    scene:'品牌被曝出供应商问题，评论区已经炸了。',
    q:'危机回应的第一原则是？',
    opts:[{t:'正面回应事实，给出解决方案和时间表', stat:'insight', label:'洞察派'}, {t:'先冷处理，等热度过去', stat:'channel', label:'渠道派'}],
    a:0, hint:'沉默会被解读成默认。', exp:'危机公关的核心是「事实 + 态度 + 行动 + 时间点」。含糊其辞或删评只会制造二次舆情。' },
  { id:'c5', cat:'content', diff:1,
    scene:'实习生写的文案全是「极致」「颠覆」「赋能」，读完不知道卖什么。',
    q:'文案的第一性原理是？',
    opts:[{t:'写给目标用户，围绕他关心的问题', stat:'insight', label:'洞察派'}, {t:'写得像老板喜欢的风格', stat:'creative', label:'创意派'}],
    a:0, hint:'文案的裁判是用户，不是老板。', exp:'文案是「对谁、说什么、为什么现在行动」。形容词堆砌无法替代清晰的价值主张。' },
  { id:'c6', cat:'content', diff:2,
    scene:'卖点写着「1200 万像素」，用户没感觉。',
    q:'怎么把卖点翻译成利益点？',
    opts:[{t:'把参数换成用户可感知的结果', stat:'creative', label:'创意派'}, {t:'把参数写得更醒目', stat:'data', label:'数据派'}],
    a:0, hint:'用户买的是结果，不是规格表。', exp:'「1200 万像素」→「孩子舞台上的汗珠都拍得清」。参数是证据，利益点才是购买理由。' },
  { id:'c7', cat:'content', diff:3,
    scene:'一个热点爆了，全网都在跟。老板问：我们蹭不蹭？',
    q:'最该先判断的是？',
    opts:[{t:'热点与品牌调性是否真有关联', stat:'insight', label:'洞察派'}, {t:'热度还能持续几小时', stat:'data', label:'数据派'}],
    a:0, hint:'硬蹭的反面教材，比不蹭更伤品牌。', exp:'借势的前提是「有关联、不冒犯、有增量」。强行关联会消耗品牌好感，甚至引发反噬。' },
  { id:'c8', cat:'content', diff:4,
    scene:'你负责的官方账号只有 2000 粉，老板要求下个月 10w+。',
    q:'更靠谱的策略是？',
    opts:[{t:'先做能被算法放大的内容，再谈涨粉', stat:'creative', label:'创意派'}, {t:'买一波粉丝撑起门面', stat:'channel', label:'渠道派'}],
    a:0, hint:'粉丝数不是内容分发的前提。', exp:'平台推荐机制看内容表现，不看你的粉丝量。先打磨高完播/高互动的选题，用内容撬动自然流量。' },
  { id:'c9', cat:'content', diff:2,
    scene:'详情页第一屏放了一张巨大品牌海报，转化率 0.6%。',
    q:'详情页首屏最该解决什么？',
    opts:[{t:'让用户 3 秒内知道「这是什么、凭什么买」', stat:'insight', label:'洞察派'}, {t:'展示品牌实力与荣誉墙', stat:'creative', label:'创意派'}],
    a:0, hint:'首屏是货架，不是展厅。', exp:'首屏承担「品类识别 + 核心卖点 + 行动引导」。品牌荣誉可以放后面，但不能占掉决策信息。' },

  /* ── 渠道 ── */
  { id:'h1', cat:'channel', diff:2,
    scene:'同一个账号，在 A 平台播放量 5 万，搬到 B 平台只有 800。',
    q:'最可能的原因？',
    opts:[{t:'不同平台的推荐机制与用户习惯不同', stat:'channel', label:'渠道派'}, {t:'B 平台用户审美更差', stat:'creative', label:'创意派'}],
    a:0, hint:'平台是不同生态，不是同一个货架。', exp:'分发逻辑、内容节奏、用户预期都不同。一稿多投要做适配，而不是复制粘贴。' },
  { id:'h2', cat:'channel', diff:2,
    scene:'运营周会：我们私域加了 3 万个好友，怎么变现？',
    q:'「私域」真正值钱的地方是？',
    opts:[{t:'能低成本、反复地触达并转化用户', stat:'channel', label:'渠道派'}, {t:'好友数量够多', stat:'data', label:'数据派'}],
    a:0, hint:'私域卖的是「可重复触达」，不是通讯录。', exp:'私域的核心是关系与复购，不是加人数量。没有内容和权益运营的私域，只是死粉仓库。' },
  { id:'h3', cat:'channel', diff:3,
    scene:'新品牌预算 5 万，老板列了 8 个平台都要投。',
    q:'冷启动阶段更该怎么做？',
    opts:[{t:'聚焦 1 个最小可行渠道，跑通再复制', stat:'channel', label:'渠道派'}, {t:'8 个平台都试，总有一个中', stat:'creative', label:'创意派'}],
    a:0, hint:'小预算最怕平均撒胡椒面。', exp:'冷启动要的是「找到一个能跑通的闭环」。单渠道做透，拿到可复用的素材与人群模型，再横向扩张。' },
  { id:'h4', cat:'channel', diff:3,
    scene:'落地页点击率不错，但下单率一直上不去，设计师已经把页面改了三版。',
    q:'下一步最该排查什么？',
    opts:[{t:'流量是否精准，用户是否真有需求', stat:'data', label:'数据派'}, {t:'继续换页面配色', stat:'creative', label:'创意派'}],
    a:0, hint:'页面优化救不了错的人。', exp:'转化 = 流量质量 × 页面说服力 × 承接体验。若流量不精准，页面再改也是事倍功半。' },
  { id:'h5', cat:'channel', diff:2,
    scene:'两个渠道：A 便宜但用户留存差，B 贵但复购好。预算只够一个。',
    q:'更该看什么来决策？',
    opts:[{t:'算清各自的 LTV / CAC 与回收周期', stat:'data', label:'数据派'}, {t:'选便宜的那个，省下的钱再投', stat:'channel', label:'渠道派'}],
    a:0, hint:'便宜的流量，可能是最贵的。', exp:'渠道价值看单位经济模型。低质流量会拉高退货、客诉和沉默成本，账面便宜不等于真便宜。' },
  { id:'h6', cat:'channel', diff:3,
    scene:'老板突然砍掉 30% 预算，要求「效果不能降」。',
    q:'你该怎么做？',
    opts:[{t:'砍掉低效长尾，把预算集中到高优人群与素材', stat:'data', label:'数据派'}, {t:'所有渠道等比例削减 30%', stat:'insight', label:'洞察派'}],
    a:0, hint:'预算收缩时，最忌讳平均主义。', exp:'先做边际效率排序，把预算压到 ROI 最高的组合，同时保留下一步测试的种子预算。' },
  { id:'h7', cat:'channel', diff:4,
    scene:'KOL 报价 8 万，粉丝 200 万，历史视频平均播放 3 万。',
    q:'投前最该核实什么？',
    opts:[{t:'粉丝画像、互动真实度与历史转化', stat:'data', label:'数据派'}, {t:'粉丝数是否行业第一', stat:'channel', label:'渠道派'}],
    a:0, hint:'粉丝数是最容易注水的指标。', exp:'看有效播放、互动率、粉丝画像匹配度、评论区真实度，以及是否有可验证的带货转化。' },
  { id:'h8', cat:'channel', diff:2,
    scene:'投放数据显示，70% 的转化来自搜索广告，老板想砍掉所有品牌广告。',
    q:'最需要提醒老板的风险是？',
    opts:[{t:'搜索转化可能抢了品牌广告的功劳', stat:'insight', label:'洞察派'}, {t:'搜索广告点击太贵', stat:'data', label:'数据派'}],
    a:0, hint:'用户搜你，可能是因为先看见了你。', exp:'品牌广告制造需求，搜索收割需求。用末次点击归因会系统性低估品牌投放，需要做增量实验。' },
  { id:'h9', cat:'channel', diff:3,
    scene:'直播带货首场，GMV 很漂亮，退货率 65%。',
    q:'怎么判断这场直播是否成功？',
    opts:[{t:'看扣除退货后的净 GMV 与用户复购', stat:'data', label:'数据派'}, {t:'看直播间峰值人数', stat:'channel', label:'渠道派'}],
    a:0, hint:'GMV 是流水，净收入才是钱。', exp:'要算退货率、履约成本、达人佣金后的净贡献，并观察新客复购。否则就是花钱买了个热闹。' },

  /* ── 增长 ── */
  { id:'g1', cat:'growth', diff:3,
    scene:'老板让你画「增长飞轮」，白板上已经画了 10 个箭头。',
    q:'增长循环和漏斗最本质的区别是？',
    opts:[{t:'循环里用户行为会带来新的用户', stat:'insight', label:'增长派'}, {t:'循环的图看起来更圆', stat:'creative', label:'创意派'}],
    a:0, hint:'关键在「自我强化」。', exp:'漏斗是线性消耗，需要持续买量；循环是用户行为反过来带来新用户，边际成本递减。' },
  { id:'g2', cat:'growth', diff:2,
    scene:'产品刚上线，老板要求「三个月百万用户」。',
    q:'AARRR 里最该先验证哪一环？',
    opts:[{t:'激活与留存，确认产品有价值', stat:'insight', label:'洞察派'}, {t:'拉新，先把用户量做起来', stat:'channel', label:'渠道派'}],
    a:0, hint:'漏水的桶，灌得越快漏得越多。', exp:'留存是增长的底盘。留存差时拉新只是把预算倒进漏斗，还会放大负面口碑。' },
  { id:'g3', cat:'growth', diff:3,
    scene:'渠道方说：加预算就能翻倍增长。',
    q:'决定是否加注，最关键的依据是？',
    opts:[{t:'LTV / CAC 与回本周期是否健康', stat:'data', label:'数据派'}, {t:'对方承诺的曝光量', stat:'channel', label:'渠道派'}],
    a:0, hint:'先确认单位经济模型，再谈规模。', exp:'规模化前必须确认每个用户都能赚钱，否则翻倍的是亏损。曝光量不是承诺，是报价单上的数字。' },
  { id:'g4', cat:'growth', diff:2,
    scene:'用户访谈里，10 个人有 9 个说「这个功能很好」，但后台使用率 3%。',
    q:'该信什么？',
    opts:[{t:'信行为数据，找出没用起来的原因', stat:'data', label:'数据派'}, {t:'信访谈，用户只是还不知道', stat:'insight', label:'洞察派'}],
    a:0, hint:'嘴上说的和手上做的，常常不是一回事。', exp:'用户会礼貌性夸赞，但真实选择体现在行为里。结合访谈找「为什么不用」，而不是否认数据。' },
  { id:'g5', cat:'growth', diff:3,
    scene:'裂变活动上线，参与率 12%，分享率 0.8%。',
    q:'提升分享率最有效的方向是？',
    opts:[{t:'增强分享动机，降低分享成本', stat:'creative', label:'创意派'}, {t:'把活动入口做得更醒目', stat:'channel', label:'渠道派'}],
    a:0, hint:'用户不分享，多半是「没好处」或「太麻烦」。', exp:'分享率取决于动机（利益/身份/情绪）和成本（操作步数、社交压力）。入口再大，动机不足也不会转。' },
  { id:'g6', cat:'growth', diff:4,
    scene:'财务问：我们的 LTV 是多少？你手上只有首单收入。',
    q:'计算 LTV 时应该包含什么？',
    opts:[{t:'复购与利润贡献，而不只是首单', stat:'data', label:'数据派'}, {t:'首单收入乘以用户数', stat:'channel', label:'渠道派'}],
    a:0, hint:'LTV 是「一辈子」，不是「第一次」。', exp:'LTV 要覆盖生命周期内的复购、客单价、毛利率与流失率。只算首单会严重低估或错估渠道价值。' },
  { id:'g7', cat:'growth', diff:4,
    scene:'留存曲线画出来：第 7 天跌到 8%，然后一直平着。',
    q:'这条曲线的「尾巴」说明什么？',
    opts:[{t:'存在稳定的核心用户与真实需求', stat:'insight', label:'洞察派'}, {t:'产品失败了，赶紧换方向', stat:'creative', label:'创意派'}],
    a:0, hint:'留存曲线变平，比留存数字更重要。', exp:'趋平的尾部代表有一批用户持续获得价值。下一步是放大这群人的特征，而不是全盘否定。' },
  { id:'g8', cat:'growth', diff:3,
    scene:'增长实验排了 12 个，团队只有 2 个开发。',
    q:'该怎么排序？',
    opts:[{t:'按影响面 × 成功概率 ÷ 成本打分', stat:'data', label:'数据派'}, {t:'按谁先提的来排', stat:'insight', label:'洞察派'}],
    a:0, hint:'ICE / RICE 这类框架的本质是「算性价比」。', exp:'有限资源要投在期望收益最高的实验上。优先级不是政治排序，是概率与成本的算术。' },
  { id:'g9', cat:'growth', diff:3,
    scene:'老板说：「我们要做增长，把能上的功能都上了。」',
    q:'增长的第一性动作更应该是？',
    opts:[{t:'找到用户愿意反复使用的核心场景', stat:'insight', label:'洞察派'}, {t:'快速堆功能，总有一个会爆', stat:'creative', label:'创意派'}],
    a:0, hint:'增长不是加法，是先找到那一个「啊哈时刻」。', exp:'先确认核心价值与激活路径，再围绕它做放大。功能堆砌会稀释体验，让用户更不知道该用什么。' },
  { id:'g10', cat:'growth', diff:2,
    scene:'新用户注册后 3 天内流失 60%，你准备做新手引导。',
    q:'新手引导最该优化什么？',
    opts:[{t:'让用户尽快完成第一次核心体验', stat:'insight', label:'洞察派'}, {t:'把所有功能都介绍一遍', stat:'data', label:'数据派'}],
    a:0, hint:'引导的目标是「完成一次」，不是「学会全部」。', exp:'激活的关键是缩短首次价值到达时间（time-to-value）。功能说明书式引导会增加认知负担。' },

  /* ── 营销黑话 ── */
  { id:'j1', cat:'jargon', diff:1,
    scene:'周会上，老板第 8 次说出那个词。',
    q:'老板说「我们要品效合一」，他最可能想要什么？',
    opts:[{t:'品牌声量和效果转化一起要', stat:'insight', label:'翻译官'}, {t:'把品牌预算全砍了', stat:'data', label:'耿直派'}],
    a:0, hint:'「品效合一」= 既要面子，也要里子。', exp:'品效合一是希望品牌与效果同时达成。现实里更稳的做法是拆成两类指标、分开考核，而不是用一个 KPI 糊在一起。' },
  { id:'j2', cat:'jargon', diff:2,
    scene:'新来的总监在 PPT 里写：「占领用户心智，打造品类第一联想。」',
    q:'「用户心智」到底指什么？',
    opts:[{t:'用户遇到某类需求时第一个想到你', stat:'insight', label:'翻译官'}, {t:'用户能背出你的广告语', stat:'creative', label:'耿直派'}],
    a:0, hint:'心智 = 需求触发时的第一反应。', exp:'心智份额体现在「想买某类东西时先想到谁」。背广告语是记忆，但不等于会优先选择你。' },
  { id:'j3', cat:'jargon', diff:2,
    scene:'合作方说：「我们会给你们赋能，一起把生态做大。」',
    q:'「赋能」在营销语境里通常真正意味着？',
    opts:[{t:'给工具、方法、资源，让对方自己跑起来', stat:'channel', label:'翻译官'}, {t:'替对方把活全干了', stat:'creative', label:'耿直派'}],
    a:0, hint:'赋能是「给渔」，不是「给鱼」。', exp:'赋能是能力转移：培训、工具、流量、数据、方法论。如果只是派几个人去干活，那不叫赋能，叫外包。' },
  { id:'j4', cat:'jargon', diff:3,
    scene:'复盘会上，老板说：「我们要形成闭环。」',
    q:'「闭环」在业务上指的是？',
    opts:[{t:'从获客到转化再到复购，能跑通并被数据验证', stat:'data', label:'翻译官'}, {t:'所有部门都进同一个群', stat:'insight', label:'耿直派'}],
    a:0, hint:'闭环的关键是「数据能回来」。', exp:'业务闭环 = 链路完整 + 数据可回收 + 能迭代。没有数据回流的流程，只是走完了流程。' },
  { id:'j5', cat:'jargon', diff:2,
    scene:'老板说：「你要找到这件事的抓手。」',
    q:'「抓手」最接近的意思是？',
    opts:[{t:'能撬动结果的可执行切入点', stat:'insight', label:'翻译官'}, {t:'抓住某个同事背锅', stat:'creative', label:'耿直派'}],
    a:0, hint:'抓手 = 具体到能立刻动手的那一步。', exp:'抓手强调的是落地动作与杠杆点。听到这个词，应该反问：本周具体做哪三件事、谁负责、怎么衡量。' },
  { id:'j6', cat:'jargon', diff:3,
    scene:'面试官问：你怎么理解「私域」？',
    q:'最准确的理解是？',
    opts:[{t:'品牌自己可控、能反复低成本触达的用户资产', stat:'channel', label:'翻译官'}, {t:'把用户拉进微信群发广告', stat:'creative', label:'耿直派'}],
    a:0, hint:'私域的本质是「资产」，不是「群」。', exp:'私域强调自有、可重复触达、数据可沉淀。微信群只是载体；没有分层运营和权益，群也会变成广告坟场。' },
  { id:'j7', cat:'jargon', diff:2,
    scene:'老板说：「这次要打组合拳。」',
    q:'「组合拳」通常意味着？',
    opts:[{t:'多个渠道和内容形式配合，形成叠加效应', stat:'channel', label:'翻译官'}, {t:'每个渠道都随便投一点', stat:'data', label:'耿直派'}],
    a:0, hint:'组合拳有主次、有节奏，不是平均用力。', exp:'组合拳讲的是渠道协同与节奏设计：预热、引爆、承接、复购。没有主次的「全渠道」只是分散预算。' },
  { id:'j8', cat:'jargon', diff:4,
    scene:'老板说：「先做小范围灰度，验证 PMF 再放量。」',
    q:'PMF（产品市场契合）验证的核心信号是？',
    opts:[{t:'用户自发复购与推荐，留存曲线趋稳', stat:'insight', label:'翻译官'}, {t:'内测群里的用户都说好', stat:'data', label:'耿直派'}],
    a:0, hint:'PMF 不是「说好」，是「离不开」。', exp:'PMF 的硬信号：自然留存趋稳、用户主动推荐、愿意付费、流失后回流。问卷好评只是弱信号。' },
];

/* ============================================================
   2. 敌人
   ============================================================ */
const FOES = {
  traffic:  { key:'traffic',  name:'流量怪兽',     emoji:'👾', cat:'data', diff:1, tag:'唯流量论', line:'“10w+ 才是硬道理。”', lines:['“点击就是正义。”','“阅读量呢？阅读量呢？”','“再买点量，数据就好看了。”'] },
  copyzomb: { key:'copyzomb', name:'文案僵尸',     emoji:'🧟', cat:'content', diff:1, tag:'陈词滥调', line:'“极致体验，颠覆行业。”', lines:['“赋能生态，闭环打法。”','“这句文案老板喜欢。”','“再改一版就好了。”'] },
  client:   { key:'client',   name:'甲方爸爸',     emoji:'🕴️', cat:'brand', diff:2, tag:'第五版需求', line:'“再大气一点，你懂的。”', lines:['“logo 再大一点。”','“要那种五彩斑斓的黑。”','“预算不变，效果翻倍。”'] },
  koc:      { key:'koc',      name:'KOC 水军',     emoji:'🤖', cat:'channel', diff:2, tag:'虚假种草', line:'“姐妹冲！真的巨好用！”', lines:['“已下单，回购三次。”','“评论区全是好评。”','“数据都是真的（假的）。”'] },
  rival:    { key:'rival',    name:'竞品狗',       emoji:'🐶', cat:'brand', diff:3, tag:'贴身肉搏', line:'“你们抄我们的？”', lines:['“我们降价了，跟不跟？”','“我们的 slogan 更好记。”','“投放全给你截胡。”'] },
  roi:      { key:'roi',      name:'ROI 巨魔',     emoji:'👹', cat:'data', diff:3, tag:'只认数字', line:'“不赚钱的创意都是耍流氓。”', lines:['“ROI 不到 3 别来汇报。”','“预算砍半，效果翻倍。”','“归因？我只看最后一下。”'] },
  algo:     { key:'algo',     name:'算法幽灵',     emoji:'👻', cat:'growth', diff:4, tag:'流量分配者', line:'“流量是我给的，也是我收的。”', lines:['“完播率不够，限流。”','“换个赛道吧。”','“这次的推荐机制又变了。”'] },
  synergy:  { key:'synergy',  name:'「品效合一」妖', emoji:'🦑', cat:'brand', diff:4, tag:'既要又要', line:'“品牌和效果，我全都要。”', lines:['“预算只有一份，KPI 有两套。”','“声量要爆，ROI 要 5。”','“做不到就是你没能力。”'] },
};
const BOSSES = {
  b1: { key:'b1', name:'10w+魔王',   emoji:'😈', cat:'data',    diff:2, tag:'第一章 BOSS', line:'“没有 10w+，你什么都不是。”', lines:['“数据不好看，就别提创意。”','“我只要爆款，不要正确。”','“再来一次，必须刷屏！”'] },
  b2: { key:'b2', name:'ROI 大祭司', emoji:'🗿', cat:'data',    diff:3, tag:'第二章 BOSS', line:'“一切不能回本的创意，都是浪费。”', lines:['“把预算表拿来。”','“这个转化率，你解释一下。”','“砍掉品牌，全投效果。”'] },
  b3: { key:'b3', name:'算法大魔王', emoji:'🧿', cat:'growth',  diff:4, tag:'第三章 BOSS', line:'“流量池的闸门，在我手里。”', lines:['“限流，下一个。”','“你猜今天推荐什么？”','“规则又改了，惊喜吗？”'] },
  b4: { key:'b4', name:'增长焦虑之神', emoji:'🌀', cat:'growth', diff:5, tag:'最终 BOSS', line:'“永远不够快，永远不够多。”', lines:['“别人都百万 DAU 了。”','“再快一点，再快一点。”','“你真的配当 CMO 吗？”'] },
};

/* ============================================================
   3. 遗物（爆款潜质）
   ============================================================ */
const QUIRKS = [
  { id:'q1',  name:'爆款嗅觉',   emoji:'👃', rarity:'common', desc:'每场战斗第一题答对时，额外 +1 随机属性' },
  { id:'q2',  name:'数据洁癖',   emoji:'🧮', rarity:'common', desc:'数据题答对时，伤害 +40%' },
  { id:'q3',  name:'甲方翻译器', emoji:'🗣️', rarity:'common', desc:'每场战斗开始时获得 10 点护盾' },
  { id:'q4',  name:'标题党退休', emoji:'🏷️', rarity:'common', desc:'答错时受到的伤害 -25%' },
  { id:'q5',  name:'私域鱼塘',   emoji:'🐟', rarity:'common', desc:'战斗胜利额外获得 6 预算' },
  { id:'q6',  name:'长尾理论',   emoji:'🪶', rarity:'common', desc:'连击中断时保留一半连击数' },
  { id:'q7',  name:'预算魔术',   emoji:'🪄', rarity:'common', desc:'商店所有商品 8 折' },
  { id:'q8',  name:'第一性原理', emoji:'🧠', rarity:'rare',   desc:'每场战斗第一题必定造成暴击' },
  { id:'q9',  name:'增长飞轮',   emoji:'⚙️', rarity:'rare',   desc:'每场战斗开始时，全部属性 +1' },
  { id:'q10', name:'品效合一',   emoji:'🪧', rarity:'rare',   desc:'答对时护盾 +8；答错时也保留 50% 连击' },
  { id:'q11', name:'心智占领',   emoji:'🧲', rarity:'rare',   desc:'每 3 次正确回答，永久 +1 洞察' },
  { id:'q12', name:'算法之子',   emoji:'📈', rarity:'rare',   desc:'连击达到 ×5 时，直接回满能量' },
  { id:'q13', name:'一键刷屏',   emoji:'📣', rarity:'rare',   desc:'能量上限降为 70，更快放出大招' },
  { id:'q14', name:'品牌资产',   emoji:'💎', rarity:'rare',   desc:'最大生命 +25，并立即回复 25' },
  { id:'q15', name:'玄学投放',   emoji:'🎲', rarity:'rare',   desc:'答错时有 25% 概率把伤害反弹给敌人' },
  { id:'q16', name:'用户洞察',   emoji:'🔍', rarity:'common', desc:'点击「提示」不再消耗预算（每场 1 次）' },
];

/* ============================================================
   4. 事件
   ============================================================ */
const EVENTS = [
  { id:'e1', title:'凌晨三点的改稿', emoji:'🌙',
    body:'客户在群里 @ 你：「整体没问题，就是感觉不对。明早 9 点前要。」现在 03:12。',
    opts:[
      { label:'改。客户就是上帝。', detail:'损失 12 点生命，获得 30 预算', apply:s => { s.hp -= 12; s.money += 30; }, result:'你改到天亮，黑眼圈换来了预算。' },
      { label:'先睡，明早用数据说服他。', detail:'洞察 +1，本层敌人攻击 +2', apply:s => { s.stats.insight += 1; s.money += 8; }, result:'你用 A/B 数据顶了回去，客户居然同意了。' },
    ]},
  { id:'e2', title:'老板的转发', emoji:'📱',
    body:'老板转发了一篇《0 预算做出 1000 万曝光》，附言：「学习一下。」',
    opts:[
      { label:'认真看完，提炼 3 条可落地动作', detail:'全属性 +1，损失 10 预算', apply:s => { STAT_KEYS.forEach(k => s.stats[k] += 1); s.money -= 10; }, result:'你写了 3 条方法，老板回了一个「嗯」。' },
      { label:'回复「收到」，然后继续干活', detail:'回复 15 点生命', apply:s => { s.hp = Math.min(s.maxHp, s.hp + 15); }, result:'你保住了时间，也保住了头发。' },
    ]},
  { id:'e3', title:'KOC 的报价单', emoji:'💌',
    body:'一个 5 万粉的 KOC 报价 2 万，说「我的粉丝特别精准」。后台数据看起来很漂亮。',
    opts:[
      { label:'要求看真实后台与历史转化', detail:'数据 +2，预算 -10', apply:s => { s.stats.data += 2; s.money -= 10; }, result:'你发现互动量注水 80%，省下了一笔冤枉钱。' },
      { label:'先投一次试试水', detail:'预算 -15，随机属性 +2', apply:s => { s.money -= 15; const k = pick(STAT_KEYS); s.stats[k] += 2; }, result:'数据一般，但你摸清了这类账号的底细。' },
    ]},
  { id:'e4', title:'竞品的黑稿', emoji:'🕵️',
    body:'有人递来一份「爆料」，说竞品数据造假，问你要不要放出去。',
    opts:[
      { label:'不碰。做自己的事。', detail:'洞察 +1，回复 10 生命', apply:s => { s.stats.insight += 1; s.hp = Math.min(s.maxHp, s.hp + 10); }, result:'你把精力放回产品，用户其实看得见。' },
      { label:'匿名发给媒体，借势一波', detail:'预算 +35，但损失 18 生命', apply:s => { s.money += 35; s.hp -= 18; }, result:'热度是有了，但评论区开始反噬。' },
    ]},
  { id:'e5', title:'实习生的问题', emoji:'🧑‍🎓',
    body:'实习生小声问你：「姐，我们做的这些，真的有用吗？」',
    opts:[
      { label:'花半小时，把方法论讲给他', detail:'全属性 +1，损失 8 生命', apply:s => { STAT_KEYS.forEach(k => s.stats[k] += 1); s.hp -= 8; }, result:'他眼睛亮了。你想起自己刚入行的时候。' },
      { label:'「先把手头的事做完。」', detail:'预算 +18', apply:s => { s.money += 18; }, result:'他哦了一声。你有点后悔。' },
    ]},
  { id:'e6', title:'行业大奖', emoji:'🏆',
    body:'一个奖项邀请你报名，报名费 5000，获奖率大概 30%。',
    opts:[
      { label:'报名。品牌背书值这个钱', detail:'损失 25 预算，全属性 +2', apply:s => { s.money -= 25; STAT_KEYS.forEach(k => s.stats[k] += 2); }, result:'就算没拿奖，案例包装也顺手做完了。' },
      { label:'不报。把钱花在用户身上', detail:'预算 +10，生命 +12', apply:s => { s.money += 10; s.hp = Math.min(s.maxHp, s.hp + 12); }, result:'你请团队喝了奶茶，士气 +100。' },
    ]},
  { id:'e7', title:'数据美化', emoji:'📊',
    body:'月报数据不好看，同事建议「口径调一下，看起来就漂亮了」。',
    opts:[
      { label:'不改。难看的数据才有信息量', detail:'数据 +2，洞察 +1', apply:s => { s.stats.data += 2; s.stats.insight += 1; }, result:'你被老板骂了，但下个月真的改进了。' },
      { label:'微调一下口径，先过这关', detail:'预算 +25，最大生命 -5', apply:s => { s.money += 25; s.maxHp -= 5; s.hp = Math.min(s.hp, s.maxHp); }, result:'数字好看了，问题还在。' },
    ]},
  { id:'e8', title:'一个爆款的机会', emoji:'🔥',
    body:'一个热点正在起飞，2 小时内不发就凉了。但素材还没过审。',
    opts:[
      { label:'赌一把，先发再说', detail:'50% 概率：全属性 +2；50%：损失 20 生命', apply:s => { if (Math.random() < .5) { STAT_KEYS.forEach(k => s.stats[k] += 2); s._eventWin = true; } else { s.hp -= 20; s._eventWin = false; } },
        result:'赌局已开。' },
      { label:'放弃，按流程走', detail:'回复 12 生命，预算 +10', apply:s => { s.hp = Math.min(s.maxHp, s.hp + 12); s.money += 10; }, result:'热点过去了，但你没有翻车。' },
    ]},
];

/* ============================================================
   5. 工具
   ============================================================ */
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const sum = obj => Object.values(obj).reduce((a, b) => a + b, 0);
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, reduceMotion() ? Math.min(ms, 60) : ms));

function chapterOf(floor) {
  return CHAPTERS.find(c => floor >= c.from && floor <= c.to) || CHAPTERS[CHAPTERS.length - 1];
}
function rankOf(floor) {
  let r = RANKS[0];
  for (const x of RANKS) if (floor >= x.min) r = x;
  return r;
}
function comboMult(c) {
  return COMBO_MULT[Math.min(c, COMBO_MULT.length - 1)];
}
function catName(cat) {
  return { brand:'品牌', data:'数据', content:'内容', channel:'渠道', growth:'增长', jargon:'黑话' }[cat] || '综合';
}
function statOfAnswer(q, idx) {
  const o = q.opts[idx];
  return o && STATS[o.stat] ? o.stat : 'insight';
}

/* ============================================================
   6. 音效（WebAudio，无外部资源）
   ============================================================ */
const Sound = (() => {
  let ctx = null;
  let enabled = true;
  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur = .1, type = 'square', vol = .05, when = 0, slide = 0) {
    const c = ensure(); if (!c) return;
    const t0 = c.currentTime + when;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t0 + dur);
    g.gain.setValueAtTime(.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + .008);
    g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0 + dur + .02);
  }
  return {
    get enabled() { return enabled; },
    set enabled(v) { enabled = !!v; },
    toggle() { enabled = !enabled; if (enabled) tone(660, .06); return enabled; },
    click()  { tone(520, .045, 'square', .025); },
    ok()     { tone(660, .08, 'triangle', .06); tone(880, .1, 'triangle', .05, .07); tone(1180, .12, 'triangle', .04, .15); },
    bad()    { tone(190, .16, 'sawtooth', .05); tone(130, .2, 'sawtooth', .04, .1); },
    hit()    { tone(150, .1, 'square', .05, 0, -60); },
    crit()   { tone(320, .06, 'square', .06); tone(640, .1, 'square', .05, .05); tone(960, .14, 'triangle', .05, .12); },
    coin()   { tone(880, .06, 'square', .03); tone(1320, .1, 'square', .03, .05); },
    ult()    { tone(220, .3, 'sawtooth', .05, 0, 440); tone(440, .35, 'triangle', .05, .12, 300); },
    win()    { [523,659,784,1047].forEach((f,i)=>tone(f,.14,'triangle',.05,i*.1)); },
    lose()   { [392,330,262,196].forEach((f,i)=>tone(f,.22,'sawtooth',.045,i*.14)); },
  };
})();

/* ============================================================
   6.5 背景音乐（程序化 Lo-Fi，无外部音频文件）
   轻快的 lo-fi 循环：Am7 - Fmaj7 - Cmaj7 - G6，92 BPM
   ============================================================ */
const BGM = (() => {
  const BPM = 92;
  const BAR = 60 / BPM * 4;
  const STEP = BAR / 16;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  // 和弦：Am7 / Fmaj7 / Cmaj7 / G6（MIDI）
  const CHORDS = [
    [57, 60, 64, 67],
    [53, 57, 60, 64],
    [48, 52, 55, 59],
    [55, 59, 62, 64],
  ];
  const BASS = [45, 41, 36, 43];
  // 每小节 16 步的琶音图案（数字为和弦音下标，- 为留白）
  const ARP = [0, 2, 1, 3, 2, 1, 3, 2, 0, 2, 1, 3, 1, 2, 3, 1];

  let ctx = null, master = null, comp = null, bus = null, verb = null, verbGain = null;
  let timer = null, fadeT = null;
  let barIdx = 0, nextTime = 0;
  let playing = false, volume = 0.5;

  function init() {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -20; comp.knee.value = 22; comp.ratio.value = 5;
      comp.attack.value = .006; comp.release.value = .25;
      master = ctx.createGain();
      master.gain.value = .34 * volume;
      bus = ctx.createGain();
      bus.connect(comp); comp.connect(master); master.connect(ctx.destination);

      // 房间混响
      verb = ctx.createConvolver();
      verb.buffer = impulse(1.7, 2.6);
      verbGain = ctx.createGain(); verbGain.gain.value = .22;
      bus.connect(verbGain); verbGain.connect(verb); verb.connect(comp);
      return ctx;
    } catch { return null; }
  }
  function impulse(seconds, decay) {
    const rate = ctx.sampleRate, len = Math.round(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let c = 0; c < 2; c++) {
      const ch = buf.getChannelData(c);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  function envelope(g, t, peak, attack, release) {
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(.0001, t + attack + release);
  }
  function pad(t, notes, dur) {
    notes.forEach((m, i) => {
      const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.value = mtof(m);
      o.detune.value = (i % 2 ? 6 : -5);
      f.type = 'lowpass'; f.frequency.value = 760; f.Q.value = .5;
      g.gain.value = 0;
      envelope(g, t, .028, .25, dur - .3);
      o.connect(f); f.connect(g); g.connect(bus);
      o.start(t); o.stop(t + dur + .1);
    });
  }
  function pluck(t, midi, gain, pan) {
    const o = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner();
    o.type = 'triangle'; o.frequency.value = mtof(midi);
    p.pan.value = pan;
    envelope(g, t, gain, .006, .34);
    o.connect(g); g.connect(p); p.connect(bus);
    o.start(t); o.stop(t + .45);
  }
  function bass(t, midi, dur) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'sine'; o.frequency.value = mtof(midi);
    f.type = 'lowpass'; f.frequency.value = 300;
    envelope(g, t, .13, .012, dur);
    o.connect(f); f.connect(g); g.connect(bus);
    o.start(t); o.stop(t + dur + .05);
  }
  function kick(t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(105, t);
    o.frequency.exponentialRampToValueAtTime(42, t + .16);
    envelope(g, t, .2, .004, .17);
    o.connect(g); g.connect(bus);
    o.start(t); o.stop(t + .24);
  }
  function hat(t, gain) {
    const len = Math.round(ctx.sampleRate * .045);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = buf; f.type = 'highpass'; f.frequency.value = 7000;
    g.gain.value = gain;
    src.connect(f); f.connect(g); g.connect(bus);
    src.start(t);
  }

  function scheduleBar(t) {
    const chord = CHORDS[barIdx % 4], root = BASS[barIdx % 4];
    pad(t, chord, BAR * .98);
    // 贝斯：第 1、3 拍，第 4 拍加一个八分推进
    bass(t, root, BAR * .5);
    bass(t + BAR * .5, root, BAR * .4);
    bass(t + BAR * .75, root + 7, BAR * .22);
    // 琶音
    ARP.forEach((idx, i) => {
      if (i % 2 === 0 || Math.random() < .55) {
        pluck(t + i * STEP, chord[idx] + 12 + (i % 8 === 0 ? 0 : 0), .065, (i % 2 ? .35 : -.35));
      }
    });
    // 鼓
    kick(t); kick(t + BAR * .5);
    for (let i = 0; i < 16; i += 2) hat(t + i * STEP, i % 4 === 0 ? .05 : .028);
    if ((barIdx + 1) % 4 === 0) {
      // 每 4 小节一次军鼓式轻击，给循环一点呼吸
      for (let i = 8; i < 16; i += 2) hat(t + i * STEP, .04);
    }
    barIdx++;
  }

  function tick() {
    if (!ctx) return;
    if (nextTime < ctx.currentTime - .2) nextTime = ctx.currentTime + .05;
    while (nextTime < ctx.currentTime + .3) {
      scheduleBar(nextTime);
      nextTime += BAR;
    }
  }

  async function start() {
    if (!init()) return false;
    if (ctx.state === 'suspended') await ctx.resume().catch(() => {});
    if (ctx.state !== 'running') return false;
    if (playing) return true;
    playing = true;
    // 淡入
    clearTimeout(fadeT);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(Math.max(.0001, master.gain.value), ctx.currentTime);
    master.gain.linearRampToValueAtTime(.34 * volume, ctx.currentTime + 1.2);
    nextTime = ctx.currentTime + .1;
    if (!timer) timer = setInterval(tick, 120);
    tick();
    return true;
  }
  function stop() {
    playing = false;
    if (timer) { clearInterval(timer); timer = null; }
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(.0001, ctx.currentTime + .45);
    }
  }
  async function toggle() {
    if (playing) { stop(); return false; }
    return start();
  }

  return {
    get playing() { return playing; },
    get bar() { return barIdx; },
    get ctxState() { return ctx ? ctx.state : 'none'; },
    start, stop, toggle,
    setVolume(v) { volume = clamp(v, 0, 1); if (master) master.gain.setTargetAtTime(.34 * volume, ctx.currentTime, .05); },
    suspend() { if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {}); },
    resume() { if (ctx && ctx.state === 'suspended' && playing) ctx.resume().catch(() => {}); },
  };
})();

/* ============================================================
   7. 存档
   ============================================================ */
const SAVE_KEY = 'baokuan_road_v1';
const DEFAULT_META = { runs:0, bestFloor:0, bestCombo:0, correct:0, answered:0, beaten:[], won:0, sound:true, music:true };
let meta = { ...DEFAULT_META };
function loadMeta() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) meta = { ...DEFAULT_META, ...JSON.parse(raw) };
  } catch {}
  Sound.enabled = meta.sound !== false;
  updateSoundBtn();
  updateMusicBtn();
}
function saveMeta() {
  meta.sound = Sound.enabled;
  meta.music = BGM.playing || meta.music;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(meta)); } catch {}
}
function updateSoundBtn() {
  const b = $('#btn-sound');
  if (!b) return;
  b.classList.toggle('off', !Sound.enabled);
  b.textContent = Sound.enabled ? '♪' : '×';
  b.title = Sound.enabled ? '音效开' : '音效关';
}
function updateMusicBtn() {
  const b = $('#btn-music');
  if (!b) return;
  b.classList.toggle('playing', BGM.playing);
  b.setAttribute('aria-pressed', BGM.playing ? 'true' : 'false');
  b.title = BGM.playing ? '关闭背景音乐' : '打开背景音乐';
}

/* 首次交互后启动音乐（浏览器自动播放策略要求用户手势） */
function initMusicOnGesture() {
  if (meta.music === false) return;
  BGM.start().then(ok => {
    updateMusicBtn();
  }).catch(() => {});
}

/* ============================================================
   8. 状态
   ============================================================ */
const state = {
  phase: 'home',          // home | map | battle | over | win
  run: null,
  // 战斗临时状态
  battle: null,
  timer: { id: null, left: 0, raf: null },
  busy: false,
};

function newRun() {
  const r = {
    hp: START_HP, maxHp: START_HP,
    money: 50,
    stats: { creative: 3, data: 3, insight: 3, channel: 3 },
    quirks: [],
    floor: 0,
    combo: 0, maxCombo: 0,
    energy: 0,
    correct: 0, wrong: 0, answered: 0,
    visited: [],            // [{floor, node}]
    picks: [],              // 每层选中的服务端节点索引
    route: [],              // 每层 2 个节点对象
    bossCleared: 0,
    hintsUsed: 0,
    skips: 2,
    map: null,
    lastQid: null,
    startedAt: Date.now(),
    seenQuirks: [],
    eventSeen: [],
    flagFirstQ: false,
    loginReward: false,
    ended: false,
    lastCorrectSide: null,
    sideRun: 0,
    sideHistory: [],
  };
  meta.runs += 1;
  saveMeta();
  state.run = r;
  r.map = buildMap();
  return r;
}

/* ---------- 地图生成 ---------- */
function buildMap() {
  const map = [];
  for (let f = 1; f <= MAX_FLOOR; f++) {
    const boss = f % 3 === 0;
    if (boss) {
      const b = BOSSES['b' + (f / 3)];
      map.push([{ kind: 'boss', foe: { ...b, boss: true }, floor: f, side: 0 }]);
      continue;
    }
    const A = makeNode(f, 0), B = makeNode(f, 1);
    // 避免同层两个相同的普通敌人
    if (A.kind === 'battle' && B.kind === 'battle' && A.foe.key === B.foe.key) {
      const others = Object.values(FOES).filter(x => x.key !== A.foe.key);
      B.foe = { ...pick(others) };
    }
    map.push([A, B]);
  }
  return map;
}
function makeNode(floor, side) {
  const boss = false;
  const roll = Math.random();
  const chapter = chapterOf(floor);
  let kind = 'battle';
  // 每章最后一层前的特殊节点更丰富
  if (roll < .16) kind = 'shop';
  else if (roll < .30) kind = 'event';
  else if (roll < .40) kind = 'rest';
  else if (roll < .54) kind = 'elite';
  const pool = Object.values(FOES).filter(f => Math.abs(f.diff - Math.min(4, Math.ceil(floor / 3))) <= 1);
  const base = pick(pool.length ? pool : Object.values(FOES));
  return {
    kind, floor, side,
    foe: { ...base },
    tag: CHAPTERS.find(c => c.n === chapter.n).name,
    elite: kind === 'elite',
    reward: kind === 'battle' || kind === 'elite' ? '属性 +1' : '',
  };
}
function nodeScale(floor) {
  return 1 + (floor - 1) * 0.10 + Math.floor((floor - 1) / 3) * 0.12;
}
function foeStats(node) {
  const f = node.floor;
  let hp = Math.round((52 + f * 17) * 1.12);
  let atk = 6 + f * 1.3;
  if (node.kind === 'boss') {
    const idx = Math.ceil(f / 3);
    hp = 200 + idx * 95;
    atk = 7 + f * 1.3 + idx * 1.5;
  }
  if (node.kind === 'elite') { hp = Math.round(hp * 1.3); atk = Math.round(atk * 1.15); }
  return { hp, maxHp: hp, atk, shield: 0, turn: 0 };
}

/* ============================================================
   9. DOM 缓存
   ============================================================ */
const D = {};
function cacheDom() {
  ['screen-home','screen-map','screen-battle','overlay','overlay-card','fx-layer','stage',
   'map-scroll','map-inner','map-nodes','map-lines','route-picker','map-tip','map-progress-bar',
   'hud-floor','hud-money','hud-combo','hud-chapter','rail-phase','rail-avatar','rail-name','rail-title',
   'rail-hpbar','rail-hptext','rail-stats','rail-quirks','rail-ladder','boss-quote','quote-next',
   'report-floor','report-acc','report-combo','report-best','report-spark','bestiary-grid','bestiary-count',
   'jargon-out','jargon-trans','btn-jargon','btn-copy','btn-start','btn-help','btn-sound','btn-music','btn-daily','home-meta',
   'foe-avatar','foe-intent','foe-name','foe-lv','foe-hpbar','foe-hptext','foe-line',
   'quiz-cat','quiz-count','quiz-scene','quiz-q','ans-text-0','ans-text-1','ans-label-0','ans-label-1',
   'answer-grid','timer','timer-fg','timer-num','btn-hint','btn-skip','skip-left','combo-hint','feedback',
   'me-avatar','me-title','me-name','me-hpbar','me-hptext','me-shield','me-stats','btn-ult','ult-ring',
   'gs-bars','gs-combo','combo-pips','battle-log','bl-list','bl-turn'
  ].forEach(id => { D[id.replace(/-/g, '_')] = document.getElementById(id); });
  D.answers = $$('.answer');
  D.intent = null;
}

/* ============================================================
   10. 渲染：HUD / 侧栏
   ============================================================ */
function renderHud() {
  const r = state.run;
  if (!r) return;
  const shownFloor = state.phase === 'map' ? Math.min(MAX_FLOOR, r.floor + 1) : r.floor;
  D.hud_floor.textContent = shownFloor;
  D.hud_money.textContent = r.money;
  D.hud_combo.textContent = '×' + comboMult(r.combo).toFixed(1);
  D.hud_combo.parentElement.classList.toggle('hot', r.combo >= 3);
  const ch = chapterOf(Math.max(1, shownFloor));
  D.hud_chapter.textContent = `第 ${ch.n} 章 · ${ch.name}`;
  D.hud_chapter.style.background = ch.color;
  D.rail_phase.textContent = { home:'待出发', map:'爬塔中', battle:'战斗中', over:'已阵亡', win:'已通关' }[state.phase] || '—';
  D.rail_phase.classList.toggle('on', state.phase === 'battle' || state.phase === 'map');
  D.report_floor.textContent = `${r.floor} / ${MAX_FLOOR}`;
  D.report_acc.textContent = r.answered ? Math.round(r.correct / r.answered * 100) + '%' : '—';
  D.report_combo.textContent = r.maxCombo;
  D.report_best.textContent = meta.bestFloor ? '第 ' + meta.bestFloor + ' 层' : '还没开始';
}
function renderRail() {
  const r = state.run;
  if (!r) return;
  const rank = rankOf(r.floor);
  D.rail_name.textContent = '阿爆';
  D.rail_title.textContent = rank.title;
  D.rail_avatar.textContent = rank.icon;
  D.rail_title.style.background = r.floor >= 12 ? 'var(--lime)' : 'var(--ink)';
  D.rail_name.style.fontSize = rank.title.length > 3 ? '13px' : '15px';
  const hpPct = clamp(r.hp / r.maxHp * 100, 0, 100);
  D.rail_hpbar.style.width = hpPct + '%';
  D.rail_hpbar.style.background = hpPct < 30 ? 'var(--verm)' : hpPct < 60 ? 'var(--sun)' : 'var(--lime)';
  D.rail_hptext.textContent = `${Math.max(0, r.hp)} / ${r.maxHp} 生命`;
  D.rail_stats.innerHTML = STAT_KEYS.map(k => {
    const v = r.stats[k];
    const pips = Math.max(5, Math.min(8, v));
    return `<li data-stat="${k}" title="${STATS[k].name}">
      <span class="s-ico">${STATS[k].icon}</span><span class="s-name">${STATS[k].name}</span>
      <span class="s-pips">${Array.from({length:pips},(_,i)=>`<i class="${i<v?'on':''}"></i>`).join('')}</span>
      <b>${v}</b></li>`;
  }).join('');
  D.rail_quirks.innerHTML = Array.from({length:TOTAL_QUIRK_SHOWN}, (_, i) => {
    const q = r.quirks[i];
    if (!q) return '<span class="quirk empty">·</span>';
    return `<span class="quirk" data-tip="${esc(q.name)} · ${esc(q.desc)}">${q.emoji}</span>`;
  }).join('');
  const nowMin = rankOf(r.floor).min;
  D.rail_ladder.innerHTML = RANKS.map((x) => {
    const done = r.floor >= x.min && x.min < 12;
    return `<li class="${done ? 'done' : ''} ${x.min === nowMin ? 'now' : ''}">${x.title}<em>${x.min ? '第' + x.min + '层' : '起点'}</em></li>`;
  }).join('');
}
function renderReport() {
  const r = state.run;
  const bars = D.report_spark.children;
  const hpPct = r ? r.hp / r.maxHp : 0;
  for (let i = 0; i < bars.length; i++) {
    const base = 22 + i * 9;
    const jitter = r ? (Math.sin(i * 2.3 + r.floor) * 12) : 0;
    bars[i].style.height = clamp(base + jitter * hpPct, 12, 100) + '%';
    bars[i].style.background = i === bars.length - 1 ? 'var(--verm)' : 'var(--cobalt)';
  }
  D.bestiary_grid.innerHTML = Object.values(FOES).map(f => {
    const got = meta.beaten.includes(f.key);
    return `<span class="beast ${got ? '' : 'locked'}" data-tip="${got ? esc(f.name) + ' · ' + esc(f.tag) : '？？？'}">${got ? f.emoji : '?'}</span>`;
  }).join('');
  D.bestiary_count.textContent = `${Object.values(FOES).filter(f => meta.beaten.includes(f.key)).length} / ${Object.values(FOES).length}`;
}
function renderHome() {
  const m = meta;
  if (m.runs > 0) {
    D.home_meta.textContent = `已爬塔 ${m.runs} 次 · 最高到第 ${m.bestFloor} 层 · 历史最高连击 ${m.bestCombo}`;
  } else {
    D.home_meta.textContent = '还没有战绩，今天就从实习生开始。';
  }
  renderReport();
}

/* ============================================================
   11. 地图渲染
   ============================================================ */
const ROW_H = 112;
function renderMap() {
  const r = state.run;
  const inner = D.map_inner;
  const rows = r.map;
  const totalH = 46 + rows.length * ROW_H + 30;
  inner.style.height = totalH + 'px';
  D.map_nodes.innerHTML = '';
  D.map_lines.innerHTML = '';

  const positions = [];
  rows.forEach((nodes, fi) => {
    const floor = fi + 1;
    const y = 46 + fi * ROW_H;
    const pos = nodes.length === 1 ? [50] : [29, 71];
    const chosenSide = r.picks[fi];
    const isCurrent = floor === r.floor + 1;
    const visited = floor <= r.floor;
    nodes.forEach((n, ni) => {
      const x = pos[ni];
      positions.push({ floor, idx: ni, x, y });
      const el = document.createElement('div');
      el.className = `node t-${n.kind} ${visited ? 'visited' : ''} ${isCurrent ? 'current' : ''} ${n.kind === 'boss' ? 'node-boss' : ''}`;
      el.style.left = x + '%';
      el.style.top = y + 'px';
      el.dataset.floor = floor;
      el.dataset.idx = ni;
      el.innerHTML = `
        <div class="node-avatar">${n.kind === 'shop' ? '🛒' : n.kind === 'rest' ? '☕' : n.kind === 'event' ? '❓' : n.foe.emoji}
          ${n.kind === 'boss' ? '<span class="crown">👑</span>' : ''}
        </div>
        <span class="node-tag">${n.kind === 'boss' ? 'BOSS' : n.kind === 'shop' ? '商店' : n.kind === 'rest' ? '休息' : n.kind === 'event' ? '事件' : catName(n.foe.cat)}</span>
        <span class="node-name">${esc(n.kind === 'battle' || n.kind === 'elite' || n.kind === 'boss' ? n.foe.name : n.kind === 'shop' ? '预算商店' : n.kind === 'rest' ? '工位摸鱼' : '突发状况')}</span>
        <span class="node-meta">${n.kind === 'shop' ? '买点东西' : n.kind === 'rest' ? '回血 / 加属性' : n.kind === 'event' ? '未知结果' : 'Lv.' + floor}</span>
        ${visited ? '<span class="stamp">已过</span>' : ''}
        ${isCurrent ? `<span class="here-flag">你在这</span>` : ''}
      `;
      D.map_nodes.appendChild(el);
    });
  });

  // 起点标记
  const start = document.createElement('div');
  start.className = 'start-flag';
  start.style.cssText = 'position:absolute;left:0;right:0;top:8px;';
  start.textContent = '— 入职入口 —';
  inner.appendChild(start);

  // 连线
  for (let fi = 0; fi < rows.length; fi++) {
    const prevPos = fi === 0 ? null : positions.filter(p => p.floor === fi);
    const curPos = positions.filter(p => p.floor === fi + 1);
    const from = prevPos ? (prevPos.find(p => p.idx === r.picks[fi - 1]) || prevPos[0]) : null;
    curPos.forEach(cp => {
      const a = from ? { x: from.x, y: from.y } : { x: 50, y: 8 };
      drawLine(a, cp, fi < r.floor, fi === r.floor);
    });
  }

  // 高亮当前层的两个（或一个）节点
  $$('.node.current').forEach(n => {
    const side = +n.dataset.idx;
    n.addEventListener('click', () => {
      Sound.click();
      startNode(+n.dataset.floor, side);
    });
  });
}

function drawLine(a, b, isPast, isCurrent) {
  const dxPct = b.x - a.x;
  const dy = b.y - a.y;
  const line = document.createElement('div');
  const innerW = D.map_inner.clientWidth || 560;
  const len = Math.hypot(dxPct / 100 * innerW, dy);
  const angle = Math.atan2(dy, dxPct / 100 * innerW) * 180 / Math.PI;
  line.style.cssText = `position:absolute;left:${a.x}%;top:${a.y}px;width:${len}px;height:0;transform-origin:0 0;transform:rotate(${angle}deg);border-top:2.5px ${isPast ? 'solid' : 'dashed'} ${isPast ? 'var(--ink)' : 'rgba(23,20,15,.28)'};z-index:0;`;
  if (isCurrent) {
    line.style.borderTopColor = 'var(--cobalt)';
    line.style.borderTopWidth = '3.5px';
  }
  D.map_lines.appendChild(line);
}

function renderRoutePicker() {
  const r = state.run;
  const next = r.floor + 1;
  const nodes = r.map[next - 1] || [];
  if (r.floor >= MAX_FLOOR) {
    D.route_picker.innerHTML = '<div class="picker-empty">已经到顶了。</div>';
    return;
  }
  D.map_tip.textContent = nodes.length === 1
    ? `第 ${next} 层 · ${chapterOf(next).name} · BOSS 关，没有退路。`
    : `第 ${next} 层 · ${chapterOf(next).name} · 选一条路，别选错。`;
  D.map_progress_bar.style.width = (r.floor / MAX_FLOOR * 100) + '%';
  const typeLabel = n => ({ battle:'战斗', elite:'精英', boss:'BOSS', shop:'商店', rest:'休息', event:'事件' }[n.kind]);
  const sideLabel = (i) => nodes.length === 1 ? '唯一' : (i === 0 ? '左' : '右');
  const risk = n => {
    if (n.kind === 'boss') return { t:'高危', cls:'r-danger' };
    if (n.kind === 'elite') return { t:'有风险', cls:'r-danger' };
    if (n.kind === 'shop') return { t:'补给', cls:'r-good' };
    if (n.kind === 'rest') return { t:'稳', cls:'r-good' };
    if (n.kind === 'event') return { t:'看运气', cls:'' };
    return { t:'常规', cls:'' };
  };
  const reward = n => {
    if (n.kind === 'shop') return ['买属性', '买遗物', '买命'];
    if (n.kind === 'rest') return ['回血', '属性 +1'];
    if (n.kind === 'event') return ['随机', '可能很赚'];
    if (n.kind === 'boss') return ['属性 +2', '稀有遗物'];
    if (n.kind === 'elite') return ['属性 +2', '预算更多'];
    return ['属性 +1', '预算'];
  };
  D.route_picker.innerHTML = `
    <div class="picker-head"><b>第 ${next} 层 · 选择你的路</b><span>${nodes.length === 1 ? 'BOSS 战' : '左右各一条'}</span></div>
    <div class="picker-grid" style="${nodes.length === 1 ? 'grid-template-columns:1fr' : ''}">
      ${nodes.map((n, i) => {
        const rk = risk(n);
        const emoji = n.kind === 'shop' ? '🛒' : n.kind === 'rest' ? '☕' : n.kind === 'event' ? '❓' : n.foe.emoji;
        const name = n.kind === 'shop' ? '预算商店' : n.kind === 'rest' ? '工位摸鱼' : n.kind === 'event' ? '突发状况' : n.foe.name;
        const desc = n.kind === 'shop' ? '花预算买属性、遗物或回血。' : n.kind === 'rest' ? '回 30% 生命，或永久 +1 属性。' : n.kind === 'event' ? '职场随机事件，选之前不知道结果。' : `「${n.foe.line}」`;
        return `<button class="pick-card" data-idx="${i}" type="button">
          <span class="pick-risk ${rk.cls}">${rk.t}</span>
          <span class="pick-top"><span class="pick-side">${sideLabel(i)}</span><span class="pick-type t-${n.kind}">${typeLabel(n)}</span><span style="font-size:13px">${emoji}</span></span>
          <span class="pick-name">${esc(name)}</span>
          <span class="pick-desc">${esc(desc)}</span>
          <span class="pick-reward">${reward(n).map(x => `<span>${x}</span>`).join('')}</span>
        </button>`;
      }).join('')}
    </div>`;
  $$('.pick-card', D.route_picker).forEach(b => {
    b.addEventListener('click', () => {
      Sound.click();
      startNode(next, +b.dataset.idx);
    });
  });
  // 滚动到当前层：把当前行放在视口上方约 1/3 处，露出下面的路
  requestAnimationFrame(() => {
    const cur = D.map_nodes.querySelector('.node.current');
    if (cur) {
      const top = cur.offsetTop - Math.min(200, D.map_scroll.clientHeight * 0.34);
      D.map_scroll.scrollTo({ top: Math.max(0, top), behavior: reduceMotion() ? 'auto' : 'smooth' });
    }
  });
}

/* ============================================================
   12. 屏幕切换
   ============================================================ */
function show(screen) {
  ['screen-home','screen-map','screen-battle'].forEach(id => {
    D[id.replace(/-/g, '_')].hidden = id !== 'screen-' + screen;
  });
}
function goHome() {
  state.phase = 'home';
  show('home');
  renderHome();
  renderHud();
  renderReport();
  if (state.run) renderRail();
  closeOverlay();
}
function goMap() {
  state.phase = 'map';
  show('map');
  renderMap();
  renderRoutePicker();
  renderHud();
  renderRail();
  renderReport();
  closeOverlay();
}
function goBattle() {
  state.phase = 'battle';
  show('battle');
  renderHud();
}

/* ============================================================
   13. 覆盖层
   ============================================================ */
function openOverlay(html, { onOpen } = {}) {
  clearToasts();
  D.overlay_card.innerHTML = html;
  D.overlay.hidden = false;
  D.overlay_card.scrollTop = 0;
  if (onOpen) onOpen(D.overlay_card);
  const focusable = D.overlay_card.querySelector('button, [href], input');
  if (focusable) focusable.focus({ preventScroll: true });
}
function clearToasts() {
  if (!D.fx_layer) return;
  D.fx_layer.querySelectorAll('.toast').forEach(el => el.remove());
}
function closeOverlay() {
  D.overlay.hidden = true;
  D.overlay_card.innerHTML = '';
}
function overlayOpen() { return !D.overlay.hidden; }

/* ============================================================
   14. 开始节点
   ============================================================ */
function startNode(floor, idx) {
  const r = state.run;
  if (!r || state.battle || r.ended || floor !== r.floor + 1) return;
  const node = r.map[floor - 1][idx];
  if (!node) return;
  r.picks[floor - 1] = idx;
  r.floor = floor;
  r.visited.push({ floor, idx });
  renderHud(); renderRail(); renderReport();

  if (node.kind === 'shop') return openShop();
  if (node.kind === 'rest') return openRest();
  if (node.kind === 'event') return openEvent();
  startBattle(node);
}

/* ============================================================
   15. 战斗
   ============================================================ */
let audioUnlocked = false;
function unlockAudio() { if (!audioUnlocked) { audioUnlocked = true; Sound.click(); initMusicOnGesture(); } }

function startBattle(node) {
  const r = state.run;
  const foe = foeStats(node);
  const boss = node.kind === 'boss';
  const elite = node.kind === 'elite';
  const maxHp = r.maxHp;

  // 每场战斗开始：应用遗物
  let shield = 0;
  if (r.quirks.some(q => q.id === 'q3')) shield += 10;
  if (r.quirks.some(q => q.id === 'q9')) {
    STAT_KEYS.forEach(k => r.stats[k] += 1);
    toast('增长飞轮：四维 +1', 'good');
  }

  state.battle = {
    node, foe,
    hp: foe.hp, maxHp: foe.hp, atk: foe.atk, shield: 0,
    qIndex: 0, damageDealt: 0,
    turn: 0,
    playerShield: shield,
    lastQuestion: null,
    usedHintThisBattle: false,
    firstAnswer: true,
    answerLog: [],
    pendingHeavy: false,
  };
  r.flagFirstQ = true;
  D.foe_avatar.textContent = node.foe.emoji;
  D.foe_name.textContent = node.foe.name;
  D.foe_lv.textContent = boss ? 'BOSS' : elite ? '精英' : 'Lv.' + node.floor;
  D.foe_line.textContent = node.foe.line;
  D.foe_line.style.color = 'rgba(243,236,220,.62)';
  renderFoeBars(true);
  D.me_title.textContent = rankOf(node.floor).title;
  D.me_hpbar.style.width = clamp(r.hp / maxHp * 100, 0, 100) + '%';
  D.me_hptext.textContent = `${Math.max(0, r.hp)} / ${maxHp}`;
  D.ult_ring.style.width = '0%';
  D.timer.classList.remove('warn');
  D.feedback.className = 'feedback';

  goBattle();
  showIntent();
  renderMeStats();
  updateUlt();
  logReset();
  addLog('info', `${node.foe.name} 拦住了去路`);
  nextQuestion();
}

function showIntent() {
  const b = state.battle;
  if (!b) return;
  const heavy = b.turn > 0 && b.turn % 3 === 2;
  if (b.foe.hp <= 0) return;
  const dmg = Math.round(b.atk * (heavy ? 1.6 : 1) * (0.92 + Math.random() * .16));
  b.intentDamage = dmg;
  b.intentHeavy = heavy;
  const el = $('#foe-intent');
  if (!el) return;
  el.innerHTML = `<span class="ib-label">${heavy ? '蓄力重击' : '下一步'}</span><b>${heavy ? '💥' : '⚔'} ${dmg}</b>`;
  el.className = 'intent-big' + (heavy ? ' windup' : '');
  el.title = heavy ? '蓄力重击，本次伤害提高 80%' : '普通攻击';
}

function renderFoeBars(instant) {
  const b = state.battle;
  if (!b) return;
  const pct = clamp(b.foe.hp / b.foe.maxHp * 100, 0, 100);
  D.foe_hpbar.style.width = pct + '%';
  D.foe_hptext.textContent = `${Math.max(0, Math.round(b.foe.hp))} / ${b.foe.maxHp}`;
}
function renderMeStats() {
  const r = state.run;
  D.me_stats.innerHTML = STAT_KEYS.map(k => `<span data-stat="${k}">${STATS[k].icon}${r.stats[k]}</span>`).join('');
  renderGrowth();
}

/* 成长条：四维进度 + 连击格子 */
function renderGrowth() {
  const r = state.run;
  if (!r || !D.gs_bars) return;
  const top = Math.max(1, ...STAT_KEYS.map(k => r.stats[k]));
  const cap = Math.max(10, top + 3);
  D.gs_bars.innerHTML = STAT_KEYS.map(k => `
    <div class="gs-bar" data-stat="${k}">
      <span class="gs-top"><span>${STATS[k].icon} ${STATS[k].name}</span><b>Lv.${r.stats[k]}</b></span>
      <span class="gs-track"><i style="width:${clamp(r.stats[k] / cap * 100, 2, 100)}%"></i></span>
    </div>`).join('');
  const mult = comboMult(r.combo);
  D.gs_combo.textContent = r.combo >= 3 ? `连击 ×${mult.toFixed(1)} 伤害提升中` : `连击 ×${mult.toFixed(1)}`;
  const shown = Math.min(10, Math.max(5, r.combo));
  D.combo_pips.innerHTML = Array.from({ length: shown }, (_, i) => {
    const on = i < r.combo;
    const burst = on && r.combo >= 5 && r.combo % 5 === 0 && i >= r.combo - 5;
    return `<i class="${on ? 'on' : ''} ${burst ? 'burst' : ''}"></i>`;
  }).join('');
}

/* 属性成长飘字：把「我变强了」写在脸上 */
function flashStatGain(stat, gain) {
  if (!D.gs_bars || reduceMotion()) return;
  const bar = D.gs_bars.querySelector(`.gs-bar[data-stat="${stat}"]`);
  const target = bar ? bar.querySelector('.gs-track i') : D.gs_bars;
  const st = D.stage.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'float-label';
  el.textContent = `${STATS[stat].icon} ${STATS[stat].name} +${gain}`;
  el.style.left = (rect.left + rect.width / 2 - st.left) + 'px';
  el.style.top = (rect.top - st.top - 24) + 'px';
  el.style.animationDuration = '.95s';
  D.fx_layer.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

/* 战斗日志 */
let logSeq = 0;
function logReset() {
  logSeq = 0;
  state.battle.log = [];
  if (D.bl_list) D.bl_list.innerHTML = '<p class="bl-empty">战斗开始。第一题，请作答。</p>';
  if (D.bl_turn) D.bl_turn.textContent = '回合 0';
}
function addLog(kind, text) {
  const b = state.battle;
  if (!b) return;
  logSeq += 1;
  const icons = { hit: '⚔', hurt: '💢', block: '🛡', combo: '🔥', gain: '📈', info: '·' };
  b.log.unshift({ kind, text, n: logSeq });
  b.log = b.log.slice(0, 3);
  if (D.bl_list) {
    D.bl_list.innerHTML = b.log.map(l => `<p><b>${icons[l.kind] || '·'} ${String(l.n).padStart(2, '0')}</b>${esc(l.text)}</p>`).join('');
  }
  if (D.bl_turn) D.bl_turn.textContent = `回合 ${b.log[0]?.n || 0}`;
}
function updateUlt() {
  const r = state.run;
  const cap = r.quirks.some(q => q.id === 'q13') ? 70 : 100;
  r.energy = clamp(r.energy, 0, cap);
  const pct = r.energy / cap * 100;
  D.ult_ring.style.width = pct + '%';
  const b = D.btn_ult;
  const ready = r.energy >= cap;
  b.disabled = !ready || state.busy;
  b.querySelector('.ult-txt i').textContent = ready ? '点击释放' : `能量 ${r.energy}/${cap}`;
}

/* ---------- 出题 ---------- */
/* 左右均衡（整局维度）：正确答案大致 50/50、优先换边、最多连续同侧 2 题。
   状态挂在 run 上而不是单场战斗上，避免短战斗里总从左边开始。 */
function arrangeSides(r) {
  const prev = r.lastCorrectSide;
  let side;
  if (prev == null) {
    side = Math.random() < .5 ? 0 : 1;
  } else {
    const alt = prev === 0 ? 1 : 0;
    side = (r.sideRun >= 2) ? alt : (Math.random() < .78 ? alt : prev);
  }
  const opts = [null, null];
  opts[side] = 0;
  opts[side === 0 ? 1 : 0] = 1;
  if (prev === side) r.sideRun = (r.sideRun || 0) + 1;
  else r.sideRun = 0;
  r.lastCorrectSide = side;
  r.sideHistory = r.sideHistory || [];
  r.sideHistory.push(side);
  return opts;
}

function pickQuestion() {
  const r = state.run;
  const b = state.battle;
  if (!b) return null;
  const preferred = b.node.foe.cat;
  let pool = BANK.filter(q => q.id !== r.lastQid);
  // 40% 权重给当前敌人科目
  const same = pool.filter(q => q.cat === preferred);
  let q;
  if (same.length && Math.random() < .55) q = pick(same);
  else {
    // 难度随层数提升：优先选择接近当前难度的题
    const target = clamp(1 + Math.floor(b.node.floor / 3.2), 1, 5);
    const scored = pool.map(x => ({ x, d: Math.abs(x.diff - target) + Math.random() * 2.2 })).sort((a, c) => a.d - c.d);
    q = scored[0].x;
  }
  r.lastQid = q.id;
  return q;
}

function nextQuestion() {
  const b = state.battle;
  if (!b) return;
  if (b.foe.hp <= 0) return;
  const q = pickQuestion();
  b.q = q;
  b.qIndex += 1;
  b.answerLocked = false;
  b.hintUsed = false;
  b.lastAnswerIdx = null;
  b.lastCorrect = null;

  D.quiz_cat.textContent = catName(q.cat);
  D.quiz_cat.className = 'quiz-cat c-' + q.cat;
  D.quiz_count.textContent = `第 ${b.qIndex} 题 · Lv.${b.node.floor}`;
  D.quiz_scene.textContent = q.scene;
  D.quiz_q.textContent = q.q;
  // shuffled[ui] = 该侧对应原题选项下标；arrangeSides 决定正确项落在哪一侧
  const shuffled = arrangeSides(state.run);
  b.shuffled = shuffled;
  b.correctSide = state.run.lastCorrectSide;
  shuffled.forEach((oi, ui) => {
    D['ans_text_' + ui].textContent = q.opts[oi].t;
    D['ans_label_' + ui].textContent = q.opts[oi].label || (ui === 0 ? 'A' : 'B');
  });
  D.answers.forEach(a => {
    a.disabled = false;
    a.classList.remove('correct', 'wrong', 'dim');
  });
  D.btn_hint.disabled = b.hintUsed;
  D.btn_hint.innerHTML = `💡 提示 <b>${r_hintCost()}</b> 预算`;
  D.btn_skip.disabled = state.run.skips <= 0;
  D.skip_left.textContent = '×' + state.run.skips;
  D.combo_hint.textContent = state.run.combo >= 3
    ? `连击 ×${comboMult(state.run.combo).toFixed(1)} · 这题答对伤害爆炸`
    : '答对叠连击，伤害会越来越夸张';
  startTimer(TIME_PER_Q);
}

function r_hintCost() {
  const r = state.run;
  if (r.quirks.some(q => q.id === 'q16') && !state.battle?.usedHintThisBattle) return 0;
  return 5;
}

/* ---------- 计时 ---------- */
function startTimer(sec) {
  stopTimer();
  const t0 = performance.now();
  state.timer.left = sec;
  D.timer.classList.remove('warn');
  D.timer_fg.style.strokeDashoffset = '0';
  D.timer_num.textContent = sec;
  const tick = () => {
    const elapsed = (performance.now() - t0) / 1000;
    const left = Math.max(0, sec - elapsed);
    state.timer.left = left;
    const frac = left / sec;
    D.timer_fg.style.strokeDashoffset = String(97.4 * (1 - frac));
    D.timer_num.textContent = Math.ceil(left);
    D.timer.classList.toggle('warn', left <= 5);
    if (left <= 0) {
      stopTimer();
      if (!state.battle?.answerLocked) onTimeout();
      return;
    }
    state.timer.raf = requestAnimationFrame(tick);
  };
  state.timer.raf = requestAnimationFrame(tick);
}
function stopTimer() {
  if (state.timer.raf) cancelAnimationFrame(state.timer.raf);
  state.timer.raf = null;
}

function onTimeout() {
  answer(0, true);
}

/* ---------- 核心：作答 ---------- */
async function answer(uiIdx, timeout = false) {
  const b = state.battle;
  const r = state.run;
  if (!b || b.answerLocked || !b.q || b.foe.hp <= 0) return;
  b.answerLocked = true;
  stopTimer();
  Sound.click();
  D.answers.forEach(a => { a.disabled = true; });

  const q = b.q;
  const chosenOpt = b.shuffled[uiIdx];
  const correctIdx = q.a;
  const isCorrect = chosenOpt === correctIdx;
  const chosenEl = D.answers[uiIdx];
  const correctUi = b.shuffled.indexOf(correctIdx);

  // 标记 UI
  if (isCorrect) chosenEl.classList.add('correct');
  else {
    chosenEl.classList.add('wrong');
    D.answers[correctUi].classList.add('correct');
    D.answers[uiIdx].classList.add('dim');
  }

  // 统计
  r.answered += 1;
  meta.answered += 1;
  b.lastCorrect = isCorrect;
  b.lastQ = q;
  b.lastOpt = chosenOpt;
  b.answerLog.push({ q, chosenOpt, isCorrect, timeout });

  if (isCorrect) {
    r.correct += 1;
    meta.correct += 1;
    r.combo += 1;
    r.maxCombo = Math.max(r.maxCombo, r.combo);
    meta.bestCombo = Math.max(meta.bestCombo, r.maxCombo);
    Sound.ok();
    // 遗物：每场第一题
    if (b.firstAnswer && r.quirks.some(x => x.id === 'q1')) {
      const k = pick(STAT_KEYS); r.stats[k] += 1;
      toast(`${q.opts[chosenOpt].label} · ${STATS[k].name} +1`, 'good', 1500);
    }
    dealDamage(chosenOpt, q, b);
  } else {
    Sound.bad();
    r.combo = 0;
    r.wrong += 1;
    if (r.quirks.some(x => x.id === 'q6') && r.maxCombo > 0) {
      r.combo = Math.floor(r.maxCombo / 2);
    }
    if (r.quirks.some(x => x.id === 'q10')) {
      r.combo = Math.max(r.combo, 1);
    }
    addLog('hurt', r.combo > 0 ? `答错，连击降到 ×${r.combo}` : '答错，连击清零');
  }
  b.firstAnswer = false;

  // 反馈面板
  showFeedback(q, isCorrect, chosenOpt, timeout);
  renderHud(); renderRail(); renderReport(); renderMeStats();

  await sleep(520);

  // 玩家胜利判断
  if (b.foe.hp <= 0) {
    await sleep(420);
    victory();
    return;
  }

  // 敌人反击
  await enemyTurn(isCorrect);
  if (r.hp <= 0) { defeat(); return; }
  if (b.foe.hp <= 0) { victory(); return; }

  // 下一题
  await sleep(700);
  if (!state.battle || state.battle.node !== b.node) return;
  nextQuestion();
}

/* ---------- 造成的伤害 ---------- */
function playerDamage(optIdx, q) {
  const r = state.run;
  const stat = q.opts[optIdx].stat;
  const vals = STAT_KEYS.map(k => r.stats[k]).sort((a, b) => b - a);
  const top = vals[0], second = vals[1];
  let base = 16 + top * 3 + second * 1.2 + r.stats.channel * 0.8;
  // 数据洁癖
  if (q.cat === 'data' && r.quirks.some(x => x.id === 'q2')) base *= 1.4;
  const mult = comboMult(r.combo);
  const critChance = clamp(0.04 + r.stats.creative * 0.012, 0.04, 0.42);
  const forceCrit = (state.run.quirks.some(x => x.id === 'q8') && state.battle.firstAnswer);
  const crit = forceCrit || Math.random() < critChance;
  let dmg = base * mult * (crit ? 1.7 : 1) * (0.92 + Math.random() * .16);
  dmg = Math.round(dmg);
  return { dmg, crit, stat, mult };
}

function dealDamage(optIdx, q, b) {
  const { dmg, crit, stat, mult } = playerDamage(optIdx, q);
  b.foe.hp -= dmg;
  b.damageDealt += dmg;
  renderFoeBars();

  const foeEl = $('#foe');
  const stageRect = D.stage.getBoundingClientRect();
  if (foeEl) {
    const rect = foeEl.getBoundingClientRect();
    fxText(rect.left + rect.width / 2 - stageRect.left, rect.top + rect.height / 2 - stageRect.top, `-${dmg}`, crit ? 'crit' : 'dmg');
  }
  if (crit) Sound.crit(); else Sound.hit();
  if (foeEl) {
    foeEl.classList.remove('shake'); void foeEl.offsetWidth; foeEl.classList.add('shake');
  }
  burstFx();
  addLog('hit', `${crit ? '暴击！' : ''}你打出 ${dmg} 伤害（${STATS[stat].name}流派）`);

  // 属性成长：练哪项、哪项涨；答得越多，单次成长越值钱
  const r = state.run;
  const gain = 1 + (r.correct > 0 && r.correct % 5 === 0 ? 1 : 0);
  r.stats[stat] += gain;
  flashStatGain(stat, gain);
  // 心智占领
  if (r.quirks.some(x => x.id === 'q11') && r.correct > 0 && r.correct % 3 === 0) {
    r.stats.insight += 1;
    toast('心智占领：洞察 +1', 'good', 1400);
  }
  // 能量
  r.energy += 18 + r.stats.data * 1.2 + (r.combo >= 5 ? 10 : 0);
  updateUlt();

  // 爆款：连击 5 的倍数
  if (r.combo >= 5 && r.combo % 5 === 0) {
    const bonus = Math.round(10 + r.combo * 4);
    b.foe.hp -= bonus;
    b.damageDealt += bonus;
    renderFoeBars();
    comboPop(`爆款 ×${r.combo}`);
    addLog('combo', `连击 ×${r.combo} 触发爆款，追加 ${bonus} 伤害`);
    if (foeEl) {
      const rect2 = foeEl.getBoundingClientRect();
      fxText(rect2.left + rect2.width / 2 - stageRect.left, rect2.top - 10 - stageRect.top, `+${bonus} 爆款`, 'dmg');
    }
    Sound.crit();
    if (r.quirks.some(x => x.id === 'q12')) { r.energy = 999; updateUlt(); }
  }
  if (r.quirks.some(x => x.id === 'q10')) {
    b.playerShield = Math.min(30, b.playerShield + 8);
    renderShield();
  }
}

/* ---------- 敌人回合 ---------- */
async function enemyTurn(isCorrect) {
  const b = state.battle;
  const r = state.run;
  b.turn += 1;
  const heavy = b.intentHeavy;
  let dmg = b.intentDamage || Math.round(b.atk * (0.9 + Math.random() * .2));
  if (heavy) dmg = Math.round(dmg * 1.6);
  if (!isCorrect) dmg = Math.round(dmg * 1.2);   // 答错被抓住破绽
  if (r.quirks.some(x => x.id === 'q4') && !isCorrect) dmg = Math.round(dmg * 0.75);
  // 急救保护：任何一击最多打掉当前生命的 75%，避免满血被秒
  dmg = Math.min(dmg, Math.max(8, Math.round(r.hp * 0.75)));
  if (isCorrect && r.stats.insight > 0) {
    const gain = Math.min(12, Math.round(1 + r.stats.insight * 0.5));
    b.playerShield = Math.min(30, b.playerShield + gain);
  }
  renderShield();

  // 敌人护盾/蓄力演出
  if (b.foe.hp <= 0) return;
  if (heavy) {
    toast('BOSS 蓄力重击！', 'bad', 1200);
    await sleep(360);
  }

  const absorbed = Math.min(b.playerShield, dmg);
  b.playerShield -= absorbed;
  const taken = dmg - absorbed;
  r.hp = Math.max(0, r.hp - taken);
  renderShield();
  renderMeBars();
  addLog(taken > 0 ? 'hurt' : 'block', taken > 0
    ? `${b.node.foe.name} 反击 ${dmg} 点${absorbed ? `（护盾挡下 ${absorbed}）` : ''}`
    : `护盾挡下全部 ${absorbed} 点伤害`);

  const meEl = $('#me');
  if (meEl) {
    const st = D.stage.getBoundingClientRect();
    const rect = meEl.getBoundingClientRect();
    fxText(rect.left + rect.width / 2 - st.left, rect.top + 4 - st.top, absorbed > 0 && taken === 0 ? `格挡 ${absorbed}` : `-${taken}`, 'hurt');
    meEl.classList.remove('shake'); void meEl.offsetWidth; meEl.classList.add('shake');
  }
  Sound.hit();
  showIntent();
}

function renderShield() {
  const b = state.battle;
  if (!b) return;
  if (b.playerShield > 0) {
    D.me_shield.hidden = false;
    D.me_shield.textContent = '🛡 ' + Math.round(b.playerShield);
  } else D.me_shield.hidden = true;
  const r = state.run;
  D.me_hpbar.style.width = clamp(r.hp / r.maxHp * 100, 0, 100) + '%';
  D.me_hptext.textContent = `${Math.max(0, Math.round(r.hp))} / ${r.maxHp}`;
}
function renderMeBars() {
  const r = state.run;
  D.me_hpbar.style.width = clamp(r.hp / r.maxHp * 100, 0, 100) + '%';
  D.me_hptext.textContent = `${Math.max(0, Math.round(r.hp))} / ${r.maxHp}`;
  renderRail();
  renderHud();
}

/* ---------- 反馈 ---------- */
function showFeedback(q, isCorrect, chosenOpt, timeout) {
  const correctText = q.opts[q.a].t;
  const chosenText = q.opts[chosenOpt].t;
  const fb = D.feedback;
  fb.className = 'feedback show ' + (isCorrect ? 'good' : 'bad');
  fb.innerHTML = `
    <span class="fb-title">${isCorrect ? '✅ 答对' : (timeout ? '⏰ 超时' : '❌ 答错')} ${isCorrect ? '· 攻击命中' : '· 敌人反击'}<i>${isCorrect ? '答案正确' : '正确答案：' + esc(correctText)}</i></span>
    <span class="fb-exp">${esc(q.exp)}</span>`;
  // 反馈面板覆盖在题目卡下方，3 秒后收起（下一题会重置）
  setTimeout(() => { if (state.battle && state.battle.q === q) fb.classList.remove('show'); }, 4200);
}

/* ---------- 终极技 ---------- */
function useUlt() {
  const r = state.run;
  const b = state.battle;
  if (!b || state.busy) return;
  const cap = r.quirks.some(q => q.id === 'q13') ? 70 : 100;
  if (r.energy < cap) return;
  state.busy = true;
  r.energy = 0;
  updateUlt();
  stopTimer();
  D.answers.forEach(a => a.disabled = true);
  Sound.ult();

  // 全屏演出
  const flash = document.createElement('div');
  flash.className = 'ult-flash';
  const word = document.createElement('div');
  word.className = 'ult-word';
  word.textContent = '刷 屏';
  D.fx_layer.appendChild(flash);
  D.fx_layer.appendChild(word);
  setTimeout(() => { flash.remove(); word.remove(); }, 950);

  const top = Math.max(...STAT_KEYS.map(k => r.stats[k]));
  const dmg = Math.round(top * 7 + r.stats.insight * 3 + 24 + r.combo * 2.5);  setTimeout(() => {
    b.foe.hp -= dmg;
    b.damageDealt += dmg;
    renderFoeBars();
    const foeEl = $('#foe');
    if (foeEl) {
      const st = D.stage.getBoundingClientRect();
      const rect = foeEl.getBoundingClientRect();
      fxText(rect.left + rect.width / 2 - st.left, rect.top + rect.height / 2 - st.top, `-${dmg}`, 'crit');
      foeEl.classList.remove('shake'); void foeEl.offsetWidth; foeEl.classList.add('shake');
    }
    const heal = Math.round(r.maxHp * 0.15);
    r.hp = Math.min(r.maxHp, r.hp + heal);
    renderMeBars();
    toast(`刷屏！造成 ${dmg} 伤害，回复 ${heal} 生命`, 'good', 2200);
    state.busy = false;
    if (b.foe.hp <= 0) { victory(); return; }
    b.answerLocked = true;
    // 大招后直接进入敌人回合，然后新题
    (async () => {
      await sleep(700);
      await enemyTurn(false);
      if (r.hp <= 0) { defeat(); return; }
      await sleep(600);
      nextQuestion();
    })();
  }, 650);
}

/* ============================================================
   16. 胜利 / 失败
   ============================================================ */
function victory() {
  const r = state.run;
  const b = state.battle;
  if (!b || b.done) return;
  b.done = true;
  stopTimer();
  state.busy = false;
  Sound.win();

  const boss = b.node.kind === 'boss';
  const elite = b.node.kind === 'elite';
  const money = Math.round((8 + b.node.floor * 2) * (boss ? 2.4 : elite ? 1.6 : 1) + (r.quirks.some(q => q.id === 'q5') ? 6 : 0));
  const statGain = boss ? 2 : elite ? 2 : 1;
  const statKey = boss ? pick(['insight','creative','data','channel'])
    : (b.lastQ && b.lastOpt != null ? statOfAnswer(b.lastQ, b.lastOpt) : pick(STAT_KEYS));
  const extraStat = boss ? STAT_KEYS.filter(k => k !== statKey) : [];

  r.money += money;
  r.stats[statKey] += statGain;
  extraStat.forEach(k => r.stats[k] += 1);
  if (boss) r.bossCleared += 1;
  if (meta.bestFloor < b.node.floor) meta.bestFloor = b.node.floor;
  const foeKey = b.node.foe.key;
  if (FOES[foeKey] && !meta.beaten.includes(foeKey)) meta.beaten.push(foeKey);
  saveMeta();

  // 奖励：概率掉遗物
  let quirk = null;
  if (boss) quirk = grantRandomQuirk('rare');
  else if (elite) quirk = grantRandomQuirk(Math.random() < .55 ? 'rare' : 'common');
  else if (Math.random() < .22) quirk = grantRandomQuirk('common');

  renderHud(); renderRail(); renderReport();

  const dmgTaken = Math.max(0, r.maxHp - r.hp);
  const review = b.answerLog.length ? (() => {
    const last = b.answerLog[b.answerLog.length - 1];
    return `<div class="answer-review"><b>最后一题 · ${catName(last.q.cat)}</b><span class="why">${esc(last.q.exp)}</span></div>`;
  })() : '';

  setTimeout(() => {
    openOverlay(`
      <div class="big-result">
        <span class="result-stamp">${boss ? 'BOSS 击破' : '搞定收工'}</span>
        <h3 class="ov-title" id="overlay-title">${boss ? '这一关，你赢了' : '拿下 ' + esc(b.node.foe.name)}</h3>
        <p class="ov-sub">共答 ${b.answerLog.length} 题 · 造成 ${b.damageDealt} 伤害${boss ? ' · 升职进度 +1' : ''}</p>
        <div class="reward-grid">
          <div class="reward-item"><span class="r-ico">🪙</span><span class="r-txt"><b>+${money} 预算</b><span>当前 ${r.money}</span></span></div>
          <div class="reward-item"><span class="r-ico">${STATS[statKey].icon}</span><span class="r-txt"><b>${STATS[statKey].name} +${statGain}</b><span>现在 ${r.stats[statKey]}</span></span></div>
          ${boss || elite ? `<div class="reward-item"><span class="r-ico">💠</span><span class="r-txt"><b>全属性成长</b><span>${boss ? 'BOSS 奖励' : '精英奖励'}</span></span></div>` : ''}
          ${quirk ? `<div class="reward-item"><span class="r-ico">${quirk.emoji}</span><span class="r-txt"><b>${esc(quirk.name)}</b><span>${esc(quirk.desc)}</span></span></div>` : ''}
        </div>
        ${review}
        <div class="ov-actions">
          <button class="btn btn-primary" data-act="continue" type="button">${boss ? '进入下一章' : '继续爬塔'} →</button>
        </div>
      </div>`, {
      onOpen(el) {
        const btn = el.querySelector('[data-act="continue"]');
        btn.addEventListener('click', () => {
          Sound.click();
          closeOverlay();
          state.battle = null;
          if (r.floor >= MAX_FLOOR) return runComplete();
          goMap();
        });
      }
    });
    // 键盘空格继续
    setTimeout(() => { const b2 = D.overlay_card.querySelector('[data-act="continue"]'); if (b2) b2.focus({ preventScroll: true }); }, 60);
  }, 520);
}

function grantRandomQuirk(rarity) {
  const r = state.run;
  const pool = QUIRKS.filter(q => !r.quirks.some(o => o.id === q.id) && (rarity === 'any' || q.rarity === rarity));
  const fallback = QUIRKS.filter(q => !r.quirks.some(o => o.id === q.id));
  const q = pick(pool.length ? pool : fallback);
  if (!q) return null;
  r.quirks.push(q);
  if (q.id === 'q14') { r.maxHp += 25; r.hp = Math.min(r.maxHp, r.hp + 25); }
  return q;
}

function defeat() {
  const r = state.run;
  if (!r || r.ended) return;
  r.ended = true;
  stopTimer();
  state.busy = false;
  Sound.lose();
  state.phase = 'over';
  if (meta.bestFloor < r.floor) meta.bestFloor = r.floor;
  meta.bestCombo = Math.max(meta.bestCombo, r.maxCombo);
  saveMeta();
  renderHud(); renderReport();

  const rank = rankOf(r.floor - 1);
  const acc = r.answered ? Math.round(r.correct / r.answered * 100) : 0;
  setTimeout(() => {
    openOverlay(`
      <div class="big-result html-gameover">
        <span class="result-stamp">KPI 未达标</span>
        <h3 class="ov-title" id="overlay-title">你被优化了。</h3>
        <p class="ov-sub">倒在第 ${r.floor} 层的「${esc(state.battle?.node.foe.name || '未知敌人')}」手里。职场就是这样，没人记得你加过多少班。</p>
        <div class="final-poster">
          <div class="fp-kicker">离职证明 / EXIT INTERVIEW</div>
          <div class="fp-title">${rank.icon} ${rank.title} · 阿爆</div>
          <div class="fp-stats">
            <span>到达层数<b>${r.floor}</b></span>
            <span>正确率<b>${acc}%</b></span>
            <span>最高连击<b>${r.maxCombo}</b></span>
            <span>击败敌人<b>${r.answered ? Math.round(r.correct / Math.max(1, 3)) : 0}</b></span>
          </div>
        </div>
        <p class="reward-note">${r.floor >= 9 ? '差一点就摸到 CMO 的门把手了。' : r.floor >= 5 ? '你已经比大部分实习生强了。' : '别灰心，营销本来就是不断试错。'}</p>
        <div class="ov-actions">
          <button class="btn btn-primary" data-act="retry" type="button">再来一局</button>
          <button class="btn btn-ghost" data-act="home" type="button">回到首页</button>
          <button class="btn btn-lime" data-act="share" type="button">复制战绩</button>
        </div>
      </div>`, {
      onOpen(el) {
        el.querySelector('[data-act="retry"]').addEventListener('click', () => { Sound.click(); closeOverlay(); startNewRun(); });
        el.querySelector('[data-act="home"]').addEventListener('click', () => { Sound.click(); closeOverlay(); goHome(); });
        el.querySelector('[data-act="share"]').addEventListener('click', async () => {
          const txt = `我在《爆款之路》爬到第 ${r.floor} 层，正确率 ${acc}%，最高连击 ${r.maxCombo}。你敢来吗？`;
          try { await navigator.clipboard.writeText(txt); toast('战绩已复制，去群里丢人（或炫耀）', 'good'); }
          catch { toast('复制失败，手动截图吧', 'bad'); }
        });
      }
    });
  }, 420);
}

function runComplete() {
  const r = state.run;
  r.ended = true;
  r.hp = r.maxHp;
  meta.won += 1;
  meta.bestFloor = MAX_FLOOR;
  saveMeta();
  state.phase = 'win';
  Sound.win();
  renderHud(); renderRail(); renderReport();
  const acc = r.answered ? Math.round(r.correct / r.answered * 100) : 0;
  const topStat = STAT_KEYS.reduce((a, b) => r.stats[a] >= r.stats[b] ? a : b);
  const mins = Math.max(1, Math.round((Date.now() - r.startedAt) / 60000));
  openOverlay(`
    <div class="big-result">
      <span class="result-stamp win">OFFER ACCEPTED</span>
      <h3 class="ov-title" id="overlay-title">你，升任 CMO。</h3>
      <p class="ov-sub">从实习生到 CMO，你答对了 ${r.correct} 道题，击穿了 ${r.floor} 层。</p>
      <div class="final-poster">
        <div class="fp-kicker">PROMOTION NOTICE / 晋升通知</div>
        <div class="fp-title">👑 阿爆 · 首席营销官</div>
        <div class="fp-stats">
          <span>用时<b>${mins} 分钟</b></span>
          <span>正确率<b>${acc}%</b></span>
          <span>最高连击<b>${r.maxCombo}</b></span>
          <span>招牌流派<b>${STATS[topStat].name}</b></span>
        </div>
      </div>
      <p class="reward-note">${topStat === 'data' ? '你靠数据打服了所有人。老板说：以后预算都归你管。' : topStat === 'creative' ? '你的创意让全公司转发。猎头已经开始挖你了。' : topStat === 'insight' ? '你总能看见别人看不见的东西。用户喜欢你，竞品怕你。' : '你把渠道玩成了杠杆。每一分预算都花在了刀刃上。'}</p>
      <div class="ov-actions">
        <button class="btn btn-primary" data-act="again" type="button">再爬一次</button>
        <button class="btn btn-ghost" data-act="home" type="button">回到首页</button>
        <button class="btn btn-lime" data-act="share" type="button">复制战绩</button>
      </div>
    </div>`, {
    onOpen(el) {
      el.querySelector('[data-act="again"]').addEventListener('click', () => { Sound.click(); closeOverlay(); startNewRun(); });
      el.querySelector('[data-act="home"]').addEventListener('click', () => { Sound.click(); closeOverlay(); goHome(); });
      el.querySelector('[data-act="share"]').addEventListener('click', async () => {
        const txt = `我从实习生一路打进 CMO 了！《爆款之路》正确率 ${acc}%，最高连击 ${r.maxCombo}。下一个到你。`;
        try { await navigator.clipboard.writeText(txt); toast('战绩已复制', 'good'); } catch { toast('复制失败', 'bad'); }
      });
    }
  });
}

/* ============================================================
   17. 商店 / 休息 / 事件
   ============================================================ */
function openShop() {
  const r = state.run;
  const discount = r.quirks.some(q => q.id === 'q7') ? .8 : 1;
  const price = n => Math.max(1, Math.round(n * discount));
  const items = [
    { id:'s1', name:'买点属性', ico:'💡', desc:'任意一项属性 +1', price: price(12), act:'stat' },
    { id:'s2', name:'续命咖啡', ico:'☕', desc:'回复 30 点生命', price: price(8), act:'heal' },
    { id:'s3', name:'爆款潜质', ico:'💠', desc:'随机获得一个遗物', price: price(26), act:'quirk' },
    { id:'s4', name:'再来一次', ico:'🔁', desc:'跳过次数 +1，能量 +30', price: price(10), act:'extra' },
  ];
  let bought = 0;
  const render = () => {
    const q = r.quirks;
    openOverlay(`
      <span class="ov-kicker">AD SLOT AUCTION</span>
      <h3 class="ov-title" id="overlay-title">预算商店</h3>
      <p class="ov-sub">把预算花在能变成「值」的地方。老板说这叫「投资」，不是「花钱」。</p>
      <div class="shop-grid">
        ${items.map(it => `<button class="shop-item" data-id="${it.id}" ${r.money < it.price || (it.act === 'quirk' && r.quirks.length >= TOTAL_QUIRK_SHOWN) ? 'disabled' : ''}>
          <span class="s-ico">${it.ico}</span>
          <span class="s-meta"><span class="s-name">${it.name}</span><span class="s-desc">${it.desc}</span></span>
          <span class="shop-price">🪙 ${it.price}</span>
        </button>`).join('')}
      </div>
      <div class="shop-foot">
        <span class="shop-wallet">🪙 ${r.money} 预算</span>
        <button class="btn btn-primary" data-act="leave" style="flex:none">继续爬塔 →</button>
      </div>`, {
      onOpen(el) {
        el.querySelectorAll('.shop-item').forEach(btn => {
          btn.addEventListener('click', () => {
            const it = items.find(x => x.id === btn.dataset.id);
            if (!it || r.money < it.price) return;
            if (it.act === 'stat') {
              // 选属性
              openStatPicker();
              return;
            }
            r.money -= it.price;
            if (it.act === 'heal') { r.hp = Math.min(r.maxHp, r.hp + 30); toast('续命咖啡：生命 +30', 'good'); }
            if (it.act === 'quirk') { const q2 = grantRandomQuirk('any'); toast(q2 ? `获得遗物：${q2.name}` : '已经没有新遗物了', q2 ? 'good' : 'bad'); }
            if (it.act === 'extra') { r.skips += 1; r.energy = Math.min(999, r.energy + 30); toast('跳过一次 +1，能量 +30', 'good'); }
            bought++;
            Sound.coin();
            renderHud(); renderRail(); renderReport();
            render();
          });
        });
        el.querySelector('[data-act="leave"]').addEventListener('click', () => {
          Sound.click(); closeOverlay(); goMap();
        });
      }
    });
  };
  const openStatPicker = () => {
    openOverlay(`
      <span class="ov-kicker">CHOOSE A STAT</span>
      <h3 class="ov-title" id="overlay-title">加点</h3>
      <p class="ov-sub">点哪一项，哪一项就变强。不过，别只堆一个。</p>
      <div class="event-opts">
        ${STAT_KEYS.map(k => `<button class="event-opt" data-k="${k}" type="button">
          <b>${STATS[k].icon} ${STATS[k].name} → ${r.stats[k] + 1}</b>
          <span>${statDesc(k)}</span>
        </button>`).join('')}
      </div>
      <div class="ov-actions"><button class="btn btn-ghost" data-act="back" type="button">算了</button></div>`, {
      onOpen(el) {
        el.querySelectorAll('.event-opt').forEach(b => b.addEventListener('click', () => {
          const k = b.dataset.k;
          r.stats[k] += 1;
          r.money -= items[0].price;
          Sound.coin();
          renderHud(); renderRail();
          render();
        }));
        el.querySelector('[data-act="back"]').addEventListener('click', render);
      }
    });
  };
  render();
}
function statDesc(k) {
  return {
    creative: '提高暴击率与暴击伤害，创意题更强。',
    data: '提高连击收益与能量获取，数据题更强。',
    insight: '答对时获得护盾，减少下一击伤害。',
    channel: '提高基础伤害，渠道题更强。',
  }[k];
}

function openRest() {
  const r = state.run;
  openOverlay(`
    <span class="ov-kicker">COFFEE BREAK</span>
    <h3 class="ov-title" id="overlay-title">工位摸鱼</h3>
    <p class="ov-sub">老板出差了。你有 20 分钟，可以回血，也可以偷偷学点东西。</p>
    <div class="event-opts">
      <button class="event-opt" data-act="heal" type="button"><b>☕ 睡一觉</b><span>回复 30% 最大生命（+${Math.round(r.maxHp * .3)}）</span></button>
      <button class="event-opt" data-act="stat" type="button"><b>📚 看会儿案例</b><span>四维属性各 +1</span></button>
    </div>`, {
    onOpen(el) {
      el.querySelector('[data-act="heal"]').addEventListener('click', () => {
        const heal = Math.round(r.maxHp * .3);
        r.hp = Math.min(r.maxHp, r.hp + heal);
        Sound.ok();
        toast(`摸鱼回血 +${heal}`, 'good');
        closeOverlay(); goMap();
      });
      el.querySelector('[data-act="stat"]').addEventListener('click', () => {
        STAT_KEYS.forEach(k => r.stats[k] += 1);
        Sound.ok();
        toast('四维属性 +1', 'good');
        closeOverlay(); goMap();
      });
    }
  });
}

function openEvent() {
  const r = state.run;
  const avail = EVENTS.filter(e => !r.eventSeen.includes(e.id));
  const ev = pick(avail.length ? avail : EVENTS);
  r.eventSeen.push(ev.id);
  openOverlay(`
    <span class="ov-kicker">PLOT TWIST</span>
    <h3 class="ov-title" id="overlay-title">${ev.emoji} ${esc(ev.title)}</h3>
    <p class="event-body">${esc(ev.body)}</p>
    <div class="event-opts">
      ${ev.opts.map((o, i) => `<button class="event-opt" data-i="${i}" type="button"><b>${esc(o.label)}</b><span>${esc(o.detail)}</span></button>`).join('')}
    </div>`, {
    onOpen(el) {
      el.querySelectorAll('.event-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const o = ev.opts[+btn.dataset.i];
          o.apply(r);
          r.hp = clamp(r.hp, 1, r.maxHp);
          Sound.coin();
          renderHud(); renderRail(); renderReport();
          const win = r._eventWin;
          openOverlay(`
            <span class="ov-kicker">RESULT</span>
            <h3 class="ov-title" id="overlay-title">${win === true ? '赌赢了。' : win === false ? '赌输了。' : '就这样。'}</h3>
            <p class="ov-sub">${esc(o.result)}</p>
            <div class="reward-grid">
              <div class="reward-item"><span class="r-ico">🪙</span><span class="r-txt"><b>${r.money} 预算</b><span>当前预算</span></span></div>
              <div class="reward-item"><span class="r-ico">❤️</span><span class="r-txt"><b>${Math.max(0, Math.round(r.hp))} / ${r.maxHp}</b><span>当前生命</span></span></div>
            </div>
            <div class="ov-actions"><button class="btn btn-primary" data-act="go" type="button">继续爬塔 →</button></div>`, {
            onOpen(el2) {
              el2.querySelector('[data-act="go"]').addEventListener('click', () => {
                Sound.click(); closeOverlay(); goMap();
              });
            }
          });
        });
      });
    }
  });
}

/* ============================================================
   18. 提示 / 跳过
   ============================================================ */
function useHint() {
  const b = state.battle;
  const r = state.run;
  if (!b || !b.q || b.answerLocked || b.hintUsed) return;
  const cost = r_hintCost();
  if (r.money < cost) { toast('预算不够，先去赚点钱', 'bad'); return; }
  if (cost > 0) r.money -= cost;
  b.hintUsed = true;
  b.usedHintThisBattle = true;
  D.btn_hint.disabled = true;
  Sound.coin();
  renderHud();
  toast(`💡 ${b.q.hint}`, 'good', 5200);
}

function useSkip() {
  const b = state.battle;
  const r = state.run;
  if (!b || !b.q || b.answerLocked || r.skips <= 0) return;
  r.skips -= 1;
  Sound.click();
  // 跳过＝直接判定为答对，但没有属性成长
  const q = b.q;
  b.answerLocked = true;
  stopTimer();
  D.answers.forEach(a => a.disabled = true);
  const correctUi = b.shuffled.indexOf(q.a);
  D.answers[correctUi].classList.add('correct');
  b.foe.hp -= Math.round(10 + Math.max(...Object.values(r.stats)) * 1.2);
  b.damageDealt += Math.round(10 + Math.max(...Object.values(r.stats)) * 1.2);
  r.correct += 1;
  meta.correct += 1;
  r.answered += 1;
  renderFoeBars();
  toast('跳过：躲过一劫，但没有属性成长', 'good');
  renderHud();
  (async () => {
    await sleep(500);
    if (b.foe.hp <= 0) return victory();
    await enemyTurn(true);
    if (r.hp <= 0) return defeat();
    await sleep(500);
    nextQuestion();
  })();
}

/* ============================================================
   19. 特效
   ============================================================ */
function fxText(x, y, text, cls = 'dmg') {
  if (reduceMotion()) return;
  const el = document.createElement('div');
  el.className = 'float-num ' + cls;
  el.textContent = text;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  D.fx_layer.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}
function burstFx() {
  if (reduceMotion() || !D.stage) return;
  const rect = D.stage.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'slash';
  el.style.left = '50%';
  el.style.top = '34%';
  D.fx_layer.appendChild(el);
  setTimeout(() => el.remove(), 500);
}
function comboPop(text) {
  if (reduceMotion()) return;
  const el = document.createElement('div');
  el.className = 'combo-pop';
  el.textContent = text;
  D.fx_layer.appendChild(el);
  setTimeout(() => el.remove(), 850);
}
function toast(msg, kind = 'good', ms = 2200) {
  const el = document.createElement('div');
  el.className = 'feedback show toast ' + (kind === 'bad' ? 'bad' : 'good');
  el.style.cssText = 'left:14px;right:14px;bottom:64px;position:absolute;z-index:50;pointer-events:none;';
  el.textContent = msg;
  D.fx_layer.appendChild(el);
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 250); }, ms);
}

/* ============================================================
   20. 流程入口
   ============================================================ */
function startNewRun() {
  if (location.hash !== '#play') {
    try { history.replaceState(null, '', '#play'); } catch {}
  }
  newRun();
  closeOverlay();
  D.feedback.className = 'feedback';
  goMap();
  renderRail();
  renderReport();
}

function refreshAll() { renderHud(); renderRail(); renderReport(); }

/* ============================================================
   21. 黑话生成器
   ============================================================ */
const JARGON = {
  pre: ['全域', '私域', '品效', '内容', '用户', '增长', '品牌', '场景', '生态', '情绪'],
  mid: ['链路', '心智', '矩阵', '场域', '杠杆', '颗粒度', '组合拳', '飞轮', '闭环', '势能'],
  suf: ['闭环', '打法', '沉淀', '破圈', '赋能', '抓手', '归一', '复用', '反哺', '共建'],
  end: ['，底层逻辑是先跑通最小闭环。', '，本质是找到用户的情绪价值。', '，关键在于把颗粒度做细。', '，核心是占领用户心智。', '，最终要形成增长飞轮。', '，别问，问就是品效合一。'],
  trans: [
    '翻译：把能免费触达的用户，重新装进一个新的群。',
    '翻译：我们也不知道有没有用，但 PPT 上很好看。',
    '翻译：老板想听「增长」，我们就说「增长」。',
    '翻译：先做个小程序，然后就没有然后了。',
    '翻译：把同一个动作换个词再说一遍。',
    '翻译：预算不够，概念来凑。',
  ],
};
function genJargon() {
  const a = pick(JARGON.pre), b = pick(JARGON.mid), c = pick(JARGON.suf);
  const txt = `${a}${b} × ${b}${c} × ${a}${c}${pick(JARGON.end)}`;
  D.jargon_out.textContent = txt;
  D.jargon_trans.textContent = pick(JARGON.trans);
}

/* ============================================================
   22. 老板语录
   ============================================================ */
const QUOTES = [
  '“这次一定要刷屏。”',
  '“预算不变，效果翻倍，你自己想办法。”',
  '“为什么别人能做 10w+？”',
  '“先做起来，再优化。”',
  '“要品效合一，懂吗？”',
  '“这个方向再想想，明天给我三版。”',
  '“我们不做投放，我们做品牌。”',
  '“你能不能有点网感？”',
  '“数据不会骗人……你把口径调一下。”',
  '“年轻人要多加班，这是福报。”',
  '“这个预算，我们先试试水。”',
  '“竞品都做了，我们为什么不做？”',
];
function nextQuote() {
  D.boss_quote.textContent = pick(QUOTES);
  const stamp = $('.stamp-mini');
  if (stamp) stamp.textContent = '第 ' + (2 + Math.floor(Math.random() * 27)) + ' 次改稿';
  Sound.click();
}

/* ============================================================
   23. 键盘 / 事件绑定
   ============================================================ */
function bind() {
  D.btn_start.addEventListener('click', () => { unlockAudio(); Sound.click(); startNewRun(); });
  D.btn_daily?.addEventListener('click', () => { unlockAudio(); startNewRun(); });
  // 手机上直接点任意地方也能起音乐（浏览器自动播放策略要求先有手势）
  document.addEventListener('pointerdown', () => unlockAudio(), { once: true });
  D.btn_help.addEventListener('click', () => openHelp());
  D.btn_sound.addEventListener('click', () => { Sound.toggle(); updateSoundBtn(); saveMeta(); });
  D.btn_music.addEventListener('click', async () => {
    unlockAudio();
    const ok = await BGM.toggle();
    meta.music = !!ok;
    updateMusicBtn();
    saveMeta();
    if (ok) Sound.coin();
  });  D.btn_jargon.addEventListener('click', genJargon);
  D.btn_copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(D.jargon_out.textContent); toast('黑话已复制，去开会吧', 'good'); }
    catch { toast('复制失败', 'bad'); }
  });
  D.quote_next.addEventListener('click', nextQuote);
  D.btn_hint.addEventListener('click', useHint);
  D.btn_skip.addEventListener('click', useSkip);
  D.btn_ult.addEventListener('click', useUlt);

  D.answers.forEach(a => a.addEventListener('click', () => {
    if (a.disabled) return;
    answer(+a.dataset.side).catch?.(err => console.error('answer error', err));
  }));

  // 键盘
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (e.key === 'Escape' && overlayOpen()) {
      // 不允许取消需要选择的覆盖层，避免卡死
      return;
    }
    if (overlayOpen()) {
      if (e.key === ' ' || e.key === 'Enter') {
        const primary = D.overlay_card.querySelector('.btn-primary, .event-opt, .shop-item:not(:disabled)');
        if (primary && (e.key === ' ')) { e.preventDefault(); primary.click(); }
      }
      if (/^[1-9]$/.test(e.key)) {
        const list = D.overlay_card.querySelectorAll('.event-opt, .draft-card, .shop-item:not(:disabled)');
        const el = list[+e.key - 1];
        if (el) el.click();
      }
      return;
    }
    if (state.phase === 'battle' && !state.battle?.answerLocked) {
      if (e.key === '1') { e.preventDefault(); answer(0); }
      if (e.key === '2') { e.preventDefault(); answer(1); }
      if (e.key === 'h' || e.key === 'H') useHint();
      if (e.key === 's' || e.key === 'S') useSkip();
      if (e.key === ' ') { e.preventDefault(); useUlt(); }
    }
    if (state.phase === 'map') {
      const cards = $$('.pick-card', D.route_picker);
      if (e.key === '1' || e.key === 'ArrowLeft') { e.preventDefault(); if (cards[0]) cards[0].click(); }
      if (e.key === '2' || e.key === 'ArrowRight') { e.preventDefault(); if (cards[1]) cards[1].click(); }
    }
  });
}

function openHelp() {
  openOverlay(`
    <span class="ov-kicker">PLAYER MANUAL</span>
    <h3 class="ov-title" id="overlay-title">怎么玩</h3>
    <ul class="help-list">
      <li><span class="h-ico">🗺️</span><span><b>选路</b>每层左右两个站点，类型、敌人、奖励都不同。先看卡片再点。</span></li>
      <li><span class="h-ico">⚔️</span><span><b>答题＝攻击</b>答对：造成伤害、属性 +1、连击 +1、能量 +18。答错：连击清零，敌人反击。</span></li>
      <li><span class="h-ico">🔥</span><span><b>连击</b>连对会叠加伤害倍率，最高 ×2.5；连击达到 5 的倍数触发「爆款」额外伤害。</span></li>
      <li><span class="h-ico">🛡️</span><span><b>洞察</b>答对会积累护盾，替你吃掉下一次伤害。</span></li>
      <li><span class="h-ico">🚀</span><span><b>刷屏</b>能量满 100 可释放，造成巨额伤害并回血。是保命，也是斩杀。</span></li>
      <li><span class="h-ico">💡</span><span><b>提示</b>5 预算换一句关键思路；<b>跳过</b>每局 2 次，保命但不涨属性。</span></li>
      <li><span class="h-ico">💠</span><span><b>遗物</b>全局生效的被动，越早拿到越强。BOSS 和精英必掉。</span></li>
      <li><span class="h-ico">⌨️</span><span><b>键盘</b>1 / 2 答题，H 提示，S 跳过，空格放大招，← → 选路。</span></li>
    </ul>
    <div class="ov-actions"><button class="btn btn-primary" data-act="ok" type="button">知道了</button></div>`, {
    onOpen(el) {
      el.querySelector('[data-act="ok"]').addEventListener('click', () => { Sound.click(); closeOverlay(); });
    }
  });
}

/* ============================================================
   24. 启动
   ============================================================ */
function boot() {
  cacheDom();
  loadMeta();
  bind();
  genJargon();
  renderHome();
  renderHud();
  renderReport();
  // 页面切回前台时恢复音乐（部分浏览器会挂起 audio context）
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) BGM.resume();
  });
  // 首页展示一个模拟的“地图预览”不需要，但要把 rail 默认填上
  const demo = { hp: START_HP, maxHp: START_HP, floor: 0, stats: { creative:3, data:3, insight:3, channel:3 }, quirks: [], money: 50, maxCombo: 0, correct: 0, answered: 0, energy: 0 };
  state.run = demo;
  renderRail();
  state.run = null;
  show('home');
  document.body.classList.add('booted');

  // 支持 #play 直达开局
  if (location.hash === '#play') setTimeout(() => { startNewRun(); }, 150);
}

document.addEventListener('DOMContentLoaded', boot);

// 便于自动化测试/调试的只读句柄（不影响游戏逻辑）
window.__BK = {
  get state() { return state; },
  get meta() { return meta; },
  get bank() { return BANK; },
  get quirks() { return QUIRKS; },
  get bgm() { return { playing: BGM.playing, bar: BGM.bar, ctx: BGM.ctxState }; },
  // 直接验证左右均衡算法：连续出 n 题的正确答案所在侧
  sideStats: (n = 400) => {
    const r = { lastCorrectSide: null, sideRun: 0, sideHistory: [] };
    for (let i = 0; i < n; i++) arrangeSides(r);
    const sides = r.sideHistory;
    let run = 1, maxRun = 1;
    for (let i = 1; i < sides.length; i++) {
      if (sides[i] === sides[i - 1]) { run++; maxRun = Math.max(maxRun, run); }
      else run = 1;
    }
    const left = sides.filter(s => s === 0).length;
    return { left, right: n - left, ratio: +(left / n).toFixed(3), maxRun };
  },
  // 自动驾驶：仅用于自动化测试，走真实的 answer()/胜利/地图流程
  autoPlay: async (opt = {}) => {
    const accuracy = opt.accuracy ?? 1;
    const maxSteps = opt.maxSteps ?? 800;
    let last = null;
    for (let i = 0; i < maxSteps; i++) {
      const r = state.run;
      if (!r) return 'no-run';
      if (state.phase === 'win') return 'win';
      if (state.phase === 'over') return 'over';
      if (overlayOpen()) {
        const el = D.overlay_card;
        const pickBtn = el.querySelector('[data-act="continue"], [data-act="go"], [data-act="ok"], [data-act="leave"]');
        if (pickBtn && !pickBtn.disabled) { pickBtn.click(); await sleep(320); continue; }
        const opt2 = el.querySelector('.event-opt, .shop-item:not(:disabled)');
        if (opt2) { opt2.click(); await sleep(320); continue; }
        return 'stuck-overlay';
      }
      if (state.phase === 'map') {
        const nodes = r.map[r.floor];
        if (!nodes) return 'no-nodes';
        let idx = nodes.findIndex(n => n.kind === 'battle' || n.kind === 'elite' || n.kind === 'boss');
        if (idx < 0) idx = 0;
        startNode(r.floor + 1, idx);
        await sleep(320);
        continue;
      }
      if (state.phase === 'battle') {
        const b = state.battle;
        if (!b) { await sleep(100); continue; }
        if (b.answerLocked) { await sleep(120); continue; }
        if (!b.q) { await sleep(100); continue; }
        const correctUi = b.shuffled.indexOf(b.q.a);
        let ui = correctUi;
        if (Math.random() > accuracy) ui = ui === 0 ? 1 : 0;
        // 若能放技能，满能量时放一次
        const cap = r.quirks.some(q => q.id === 'q13') ? 70 : 100;
        if (r.energy >= cap) useUlt();
        else answer(ui, false);
        await sleep(260);
        continue;
      }
      await sleep(120);
    }
    return 'timeout';
  },
};
})();
