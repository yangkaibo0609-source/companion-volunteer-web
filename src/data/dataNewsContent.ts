type Evidence = { title: string; href: string }
export type SourceSegment = { text: string; emphasis?: boolean; source?: Evidence }

export type BlackboardMetric = { value: string; label: string }

export type BlackboardChart = { title: string; src: string; note?: string }

export type SourceParagraph = { segments: SourceSegment[]; chart?: BlackboardChart; note?: string }

export type ScenePostscript = {
  chart: BlackboardChart
  paragraphs: string[]
  headingIndex?: number
}

export type DataBlackboardScene = {
  id: string
  part: number
  label: string
  question: string
  sourceSection: string
  paragraphs: SourceParagraph[]
  metrics: BlackboardMetric[]
  timeline?: string[]
  closing?: SourceParagraph
  postscript?: ScenePostscript
}

const paragraph = (segments: SourceSegment[], chart?: BlackboardChart, note?: string): SourceParagraph => ({ segments, chart, note })
const chart = (title: string, src: string, note?: string): BlackboardChart => ({ title, src, note })

const sources = {
  foundation: { title: '基金会行业薪酬观察报告2025', href: 'https://www.charityalliance.org.cn/ds/2512eddcbc.html' },
  rehab: { title: '2025年残疾人事业发展统计公报', href: 'https://www.cdpf.org.cn/zwgk/zccx/tjgb/a3d72eba115440349dfd19c73104d548.htm' },
  population: { title: '中国残联公开的全国人大代表建议', href: 'https://www.cdpf.org.cn/ztzl/lhycwqzt/qglhjytafw/2020nqglhjytablfwgk1/0a9d6ce4abdc45c3b02b7769465b6bde.htm' },
  volunteers: { title: '中国慈善发展报告（2025）', href: 'https://cpms.ssap.com.cn/skwx_cmr/bookdetail?ID=8470923&SiteID=23' },
  service: { title: '2024年中国志愿服务发展指数报告', href: 'https://cpms.ssap.com.cn/skwx_cmr/initDatabaseDetail?contentId=8470972&contentType=literature&siteId=23' },
  mental: { title: '公益人职业倦怠和心理健康调查报告', href: 'https://www.chinadevelopmentbrief.org.cn/news/detail/65796.html' },
  wages: { title: '国家统计局城镇单位就业人员年平均工资表1', href: 'https://www.stats.gov.cn/sj/zxfbhjd/202605/t20260515_1963707.html' },
} satisfies Record<string, Evidence>

export const volunteerTotal = '2024年全国志愿者总数约2.68亿人'
export const volunteerTotalMetric = { value: '约2.68亿人', label: '2024年全国志愿者总数' }
export const annualHours = '约53.30小时/人'
const volunteerService = '2024年，7704万名活跃志愿者共提供41.06亿小时服务。'

export const volunteerHighFrequencyChart = chart(
  '访谈高频词',
  'https://dycharts.com/xshow/index.html?id=c_b0a628793cff844051f2a5d482d3c5eb',
  '为原有访谈词频图，语料范围与计数方法待核，不代表总体意见。',
)

export const dataBlackboardScenes: DataBlackboardScene[] = [
  {
    id: 'group', part: 1, label: '数据黑板 01', question: '心智障碍者：一个庞大却沉默的群体', sourceSection: '心智障碍者：一个庞大却沉默的群体',
    paragraphs: [
      paragraph([{ text: '心智障碍涵盖智力发育迟缓、孤独症谱系障碍、唐氏综合征等多种类型。2020年公开的一份全国人大代表建议引述历史估计：' }, { text: '我国心智障碍者约1200万至2000万人', emphasis: true, source: sources.population }, { text: '。统计年份及估计方法未披露。在康复、教育、就业、未来安置与监护等各个环节，都面临巨大挑战。' }]),
      paragraph([{ text: '中国残联发布的《2025年残疾人事业发展统计公报》显示，接受基本康复服务的持证残疾人中，智力残疾人有66.3万人，精神残疾人有152.8万人。', source: sources.rehab }], chart('心智障碍者群体及康复服务数据', 'https://dycharts.com/xshow/index.html?id=c_d8e2c0c4c7dd61fa4c6508534d05e4a3', '原图将群体估计与持证类别并列；正文66.3万和152.8万仅指接受基本康复服务的持证人士。图内各分类底表待核，不据此计算覆盖率。')),
      paragraph([{ text: '在智力与精神残疾的交叉地带，孤独症（自闭症）是最受关注的一类。目前，我国孤独症谱系障碍人群已达1300万至1400万人。其中，0至14岁的孤独症儿童约有300万至500万人。' }, { text: '孤独症已成为导致我国儿童精神残疾的首要疾病。', emphasis: true }], undefined, '上段为旧稿引述，人数及排序依据待核。'),
    ],
    metrics: [{ value: '1200万至2000万人', label: '2020年公开建议引用的历史估计' }, { value: '1300万至1400万人', label: '我国孤独症谱系障碍人群已达1300万至1400万人' }, { value: '300万至500万人', label: '0至14岁的孤独症儿童约有300万至500万人' }],
  },
  {
    id: 'volunteers', part: 1, label: '数据黑板 02', question: '志愿者：照亮他人的人', sourceSection: '志愿者：照亮他人的人',
    paragraphs: [
      paragraph([{ text: '与心智障碍群体的庞大规模相对应的，是另一组同样惊人的数字。' }]),
      paragraph([{ text: volunteerTotal, emphasis: true, source: sources.volunteers }, { text: '。另据原文资料，志愿队伍135万个，志愿服务项目1332万个。其中，助残志愿者有3744.3万人，助残社会组织有2997个。他们的服务范围包括康复、就业帮助、教育辅导、托养照料、心理辅导、文体活动等多个领域。' }], chart('实名注册志愿者与助残志愿者', 'https://dycharts.com/xshow/index.html?id=c_2a3665964da43a6469214253e8055246', '原漏斗图引用《中国助残志愿服务发展报告（2022）》。其统计时点及底表待核，与正文2024年全国总数分开阅读。')),
      paragraph([{ text: '那么，这些“照亮他人的人”，是什么样的人？', emphasis: true }]),
      paragraph([{ text: '注册志愿者，女性撑起半边天。2024年，女性志愿者占比达到65.79%，男性占34.21%。近六年来，女性志愿者的比例还在持续攀升。' }]),
      paragraph([{ text: '这些注册志愿者大多受过良好教育。大专以上学历的占75.73%，本科及以上的占50.55%。他们很年轻，学生群体占61.46%，年龄集中在15至22岁。' }]),
      paragraph([{ text: '当我们把目光投向“活跃志愿者”——那些真正走进社区、走进心智障碍者家庭的人——数据呈现出另一种样貌：' }]),
      paragraph([{ text: '平均年龄43.1岁，男性占56.7%，已婚群体高达81%。大专及以上文化程度占比最高，受教育水平越高的居民，参与志愿服务的可能性也越高。' }], chart('注册志愿者与活跃志愿者画像', 'https://dycharts.com/xshow/index.html?id=c_ff52fe485a326c7c2bc78a1120e7ad26', '原图将平均年龄与性别比例并排，并引两份调查。两种单位、样本和年份需区分，不能读成同一尺度或同一批人。')),
    ],
    metrics: [volunteerTotalMetric, { value: '3744.3万人', label: '助残志愿者有3744.3万人' }, { value: '65.79%', label: '女性志愿者占比达到65.79%' }, { value: '61.46%', label: '学生群体占61.46%' }],
  },
  {
    id: 'time', part: 2, label: '数据黑板 03', question: '他们付出了多少？', sourceSection: '他们付出了多少？',
    paragraphs: [
      paragraph([{ text: '要回答这个问题，先要看他们面对的是什么。' }]),
      paragraph([{ text: '心智障碍者家庭月均支出' }, { text: '5,871元', emphasis: true }, { text: '，其中子女相关支出占' }, { text: '43%', emphasis: true }, { text: '。而超六成家庭年收入低于' }, { text: '10万元', emphasis: true }, { text: '——收入与支出之间的缺口，让这些家庭常年走在钢丝上。' }]),
      paragraph([{ text: '87%的照护者为母亲，64%需兼顾其他家人。她们的身体与精神承受着双重压力——75%有抑郁倾向，55%处于亚健康状态。而面对未来，仅11%的家庭制定了长远规划。' }], undefined, '上述家庭调查的样本、题级分母及量表仍待核。'),
      paragraph([{ text: '这就是志愿者们走进的世界。' }]),
      paragraph([{ text: volunteerService, emphasis: true, source: sources.service }]),
      paragraph([{ text: '按报告公布值复算，人均年度服务时长' }, { text: annualHours, emphasis: true }, { text: '（41.06亿小时 ÷ 7704万人）。' }]),
    ],
    metrics: [{ value: '5,871元', label: '心智障碍者家庭月均支出5,871元' }, { value: '41.06亿小时', label: '全国活跃志愿者年度贡献服务总时长' }, { value: annualHours, label: '2024年活跃志愿者人均年度时长（复算）' }],
    postscript: {
      chart: chart('原配图：公益薪酬与社会基准线', 'https://dycharts.com/xshow/index.html?id=c_2700ea033515c3a86b03a0f2916eb03e', '原链接实际为薪酬图，保留原位。图内基准线和部分岗位口径待核；本节时长依据2024年志愿服务发展指数报告。'),
      headingIndex: 2,
      paragraphs: [
        '这些时间从何而来？从周末、从夜晚、从节假日的休息中挤出来。他们不是闲人——他们是上班族、是学生、是退休老人，用本属于自己的时间，填补了公共服务与家庭需求之间的缝隙。',
        '他们走进“星星的孩子”的世界，走进那些被日常压得喘不过气的家庭。他们带着时间、体力和一份不计回报的心意。',
        '但走出那扇门之后呢？',
        '他们回到自己的生活里——可能是一个同样需要照顾的家庭，可能是一份不敢请假的工位，也可能是一个无人问津的夜晚。',
        '照亮他人的人，也渴望被看见。不是被赞美，是被理解——理解他们的疲惫，理解他们偶尔也想放弃的瞬间，理解他们其实也怕黑。',
        '善意从来不是无限的。它需要被支持，被回应，被接住。',
        '下一次，当你看到那束光，请记得——它也需要有人为它添一点灯油。',
      ],
    },
  },
  {
    id: 'dilemma', part: 3, label: '数据黑板 04', question: '职业倦怠与心理健康', sourceSection: '职业倦怠与心理健康；薪酬困境：情怀无法替代面包；志愿者的真实困境',
    paragraphs: [
      paragraph([{ text: '如果说志愿者和照护者的付出已经令人动容，那么他们面临的困境则令人不安。' }]),
      paragraph([{ text: '2025年1月，《公益人职业倦怠和心理健康调查报告》发布。在202份受访公益从业者有效答卷中，约27%达到一定程度或较严重的职业倦怠分组（MBI-GS）；63.86%的PHQ-9得分≥5，67.33%的GAD-7得分≥5，43.56%落在SWLS不满意分组。量表结果不等同于临床诊断。', source: sources.mental }], chart('公益人职业倦怠与心理健康', 'https://dycharts.com/xshow/index.html?id=c_cc8728a45d8205657697a74227d39e1b', '原图呈现倦怠、抑郁、焦虑的量表分组；不同量表的等级含义各异，不能读作诊断比例。正文另列生活满意度。')),
      paragraph([{ text: '照亮他人的人，自己却正在被黑暗吞噬。' }]),
      paragraph([{ text: '《基金会行业薪酬观察报告（2025）》数据显示，2024年基金会专职人员平均年薪为81,452元，中位值为66,000元。', source: sources.foundation }], undefined, '旧稿所引助理专员中位数的原表待核。'),
      paragraph([{ text: '同年，全国城镇非私营单位就业人员年平均工资为124,110元。两项统计对象不同。', source: sources.wages }, { text: ' 这是一份需要“用爱发电”的职业，但情怀无法替代面包。', emphasis: true }], chart('公益人月收入分布', 'https://dycharts.com/xshow/index.html?id=c_ebe09a73226a8310bdeaadefed961a13', '原图为公益人调查样本的月收入区间分布，与正文的2024年基金会年薪和全国年均工资口径不同。')),
      paragraph([{ text: '薪酬缺乏竞争力直接导致了人才流失。资金不稳定、薪资缺乏吸引力，使得新鲜血液难以进入，老员工“用爱发电”能坚持多久？' }]),
      paragraph([{ text: '志愿者的处境更直接：零薪酬，零补贴。服务地与学校或居住地之间的通勤，是最大的体力消耗。这些交通成本从未被计入服务时长，也从未被补偿。' }]),
      paragraph([{ text: volunteerTotal + '。', source: sources.volunteers }, { text: '同年，全国活跃志愿者为7704万人。', source: sources.service }], undefined, '总数与活跃人数是截面统计，不能据此判断退出或留存。项目访谈中的通勤与时间压力属于个案。'),
      paragraph([{ text: '对比政府主导的志愿服务项目（如“西部计划”享有每月2000-3300元生活补贴及交通补贴），民间助残志愿者同样付出时间与精力，却没有任何制度性的经济保障。' }]),
    ],
    metrics: [{ value: '63.86%', label: '受访者PHQ-9得分≥5' }, { value: '66,000元', label: '基金会专职人员年薪中位值为66,000元' }, { value: '7704万人', label: '2024年全国活跃志愿者人数' }],
  },
  {
    id: 'echo', part: 4, label: '数据黑板 05', question: '制度缺口：政策与现实的距离', sourceSection: '制度缺口：政策与现实的距离；数据揭示的真相是：',
    paragraphs: [
      paragraph([{ text: '2017年《志愿服务条例》明确了志愿者各项法定权利；2024年，中办国办印发《关于健全新时代志愿服务体系的意见》，提出“为志愿者提供物资设备、安全保障及相应保险”。' }]),
      paragraph([{ text: '然而，政策与现实之间落差显著。有地方志愿者平台因保险政策调整，已暂停为志愿者活动期间提供相关保险服务。机构的保障措施——购置场地意外险、外出活动购买单次保险。对于可能发生人身危险的志愿服务，条例规定组织方应在事前购买相应保险。' }], undefined, '地方平台公告及机构的保单材料待核。'),
      paragraph([{ text: '制度保障能否覆盖实际风险，还需要结合活动与保单核对。' }]),
      paragraph([{ text: '数据揭示的真相是：' }]),
      paragraph([{ text: '受访公益从业者中，63.86%的PHQ-9得分≥5。', source: sources.mental }, { text: '2024年基金会专职人员样本年薪中位数为6.6万元。', source: sources.foundation }, { text: volunteerTotal + '。', source: sources.volunteers }, { text: '同年，全国活跃志愿者为7704万人。', source: sources.service }]),
      paragraph([{ text: '制度为志愿者撑起的伞，漏洞太多。' }]),
      paragraph([{ text: '但数据说不完的是：一个内向的“星伙伴”因为朋友的到来而亮起来的眼神；一个健谈的男孩在朋友圈关心志愿者的情绪，说“一定要开心起来”；一个在地铁上累到睡过站的女孩，结束后说的第一个词是“愉悦”。' }]),
      paragraph([{ text: '他们被爱照亮过，所以选择继续照亮别人。但那些照亮他人的人，谁来照亮他们？' }]),
    ],
    metrics: [{ value: '63.86%', label: '受访者PHQ-9得分≥5' }, { value: '6.6万', label: '2024年基金会专职人员样本年薪中位数' }, volunteerTotalMetric],
    closing: paragraph([{ text: '接下来，让我们听一听，那些声音。' }]),
  },
]
