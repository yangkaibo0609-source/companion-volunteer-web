export type SourceSegment = { text: string; emphasis?: boolean }

export type BlackboardMetric = { value: string; label: string }

export type BlackboardChart = { title: string; src: string }

type SourceNote = { label: string; href: string; detail: string }
export type SourceParagraph = { segments: SourceSegment[]; chart?: BlackboardChart; sources?: SourceNote[] }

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

const paragraph = (segments: SourceSegment[], chart?: BlackboardChart, sources?: SourceNote[]): SourceParagraph => ({ segments, chart, sources })
const chart = (title: string, src: string): BlackboardChart => ({ title, src })

const registration = {
  label: '《推进社会治理现代化走深走实》',
  href: 'https://www.zyshgzb.gov.cn/n1/2025/1113/c461303-40602957.html',
  detail: '中央社会工作部官网2025年11月13日刊载，所述数据为全国实名注册志愿者及各类志愿团队。',
}
const registeredProjects = {
  label: '《天天学习｜志愿之光温暖中国》',
  href: 'https://www.cac.gov.cn/2025-12/01/c_1766314730604945.htm',
  detail: '中央网信办官网2025年12月1日刊载，所述项目数量来自中国志愿服务网。',
}
const service = {
  label: '《2024年中国志愿服务发展指数报告》',
  href: 'https://www.pishu.com.cn/skwx_ps/initDatabaseDetail?contentId=16689794&contentType=literature&siteId=14',
  detail: '社会科学文献出版社，2026年2月出版，统计期为2024年。公开摘要未单列总量测算样本量。',
}
const total = {
  label: '《中国慈善发展报告（2025）》',
  href: 'https://cpms.ssap.com.cn/skwx_cmr/bookdetail?ID=8470923&SiteID=23',
  detail: '社会科学文献出版社2026年2月出版，列出2024年全国志愿者总量及活跃人数。',
}
const families = {
  label: '《心智障碍者家庭现状与未来托付需求调研》发布报道',
  href: 'https://static.nfnews.com/content/202512/04/c11966807.html',
  detail: '北京市晓更助残基金会2025年11月21日发布，南方+12月4日报道。8491份是家庭调查有效问卷，人数区间是调研引用的行业估计。',
}
const disabilityVolunteers = {
  label: '《助残志愿服务蓝皮书（2022）》发布报道',
  href: 'https://www.rmzxw.com.cn/c/2023-03-21/3317221.shtml?n2m=1',
  detail: '中国助残志愿者协会、社会科学文献出版社、南京特殊教育师范学院发布，人民政协网2023年3月21日报道，数据来自历年残疾人事业发展统计公报。',
}
const women = {
  label: '《中国志愿服务指数调研：女性志愿者调研报告（2021）》',
  href: 'https://www.chinadevelopmentbrief.org.cn/news/detail/23319.html',
  detail: '北京惠泽人公益发展中心主办发布，2022年3月8日。时长指标涉及1.6万名2021年服务不少于1小时的女性志愿者。',
}
const wages = {
  label: '《2024年城镇单位就业人员年平均工资情况》',
  href: 'https://www.stats.gov.cn/zwfwck/sjfb/202505/t20250516_1959826.html',
  detail: '国家统计局2025年5月16日发布，统计对象为2024年城镇单位就业人员。',
}
const foundation = {
  label: '《基金会行业薪酬观察报告2025——让前行者有坐标可参考》',
  href: 'https://www.charityalliance.org.cn/ds/2512eddcbc.html',
  detail: '基金会中心网、悦享新知，2025年11月21日发布。2024年统计共覆盖7188家基金会，公开页未单列专职人员有效薪酬样本数。',
}
const mental = {
  label: '《公益人职业倦怠和心理健康调查报告》',
  href: 'https://www.chinadevelopmentbrief.org.cn/news/detail/65796.html',
  detail: '北京止于至善文化研究院发布，中国发展简报2025年1月15日刊载。跨公益领域从业者有效问卷202份，采用任意抽样与滚雪球抽样。',
}
const law = {
  label: '《志愿服务条例》第十六、十七、十九条',
  href: 'https://xzfg.moj.gov.cn/front/law/detail?LawID=430&Query=',
  detail: '国务院令第685号，自2017年12月1日起施行。',
}

export const volunteerHighFrequencyChart = chart(
  '访谈高频词',
  'https://dycharts.com/xshow/index.html?id=c_b0a628793cff844051f2a5d482d3c5eb',
)

export const dataBlackboardScenes: DataBlackboardScene[] = [
  {
    id: 'group', part: 1, label: '数据黑板 01', question: '心智障碍者：一个庞大却沉默的群体', sourceSection: '心智障碍者：一个庞大却沉默的群体',
    paragraphs: [
      paragraph([{ text: '心智障碍涵盖智力发育迟缓、孤独症谱系障碍、唐氏综合征等多种类型。相关行业调研引用了' }, { text: '我国心智障碍群体约1200万至2000万人', emphasis: true }, { text: '的估计，本文用于交代群体规模。在康复、教育、就业、未来安置与监护等环节，他们面临诸多挑战。' }], undefined, [families]),
      paragraph([{ text: '中国残联发布的《2025年残疾人事业发展统计公报》显示，接受基本康复服务的持证残疾人中，智力残疾人有66.3万人，精神残疾人有152.8万人。' }], chart('心智障碍者群体及康复服务数据', 'https://dycharts.com/xshow/index.html?id=c_d8e2c0c4c7dd61fa4c6508534d05e4a3')),
      paragraph([{ text: '在智力与精神残疾的交叉地带，孤独症（自闭症）是最受关注的一类。目前，我国孤独症谱系障碍人群已达1300万至1400万人。其中，0至14岁的孤独症儿童约有300万至500万人。' }, { text: '孤独症已成为导致我国儿童精神残疾的首要疾病。', emphasis: true }]),
    ],
    metrics: [{ value: '1200万至2000万人', label: '我国心智障碍群体的行业估计' }, { value: '1300万至1400万人', label: '我国孤独症谱系障碍人群已达1300万至1400万人' }, { value: '300万至500万人', label: '0至14岁的孤独症儿童约有300万至500万人' }],
  },
  {
    id: 'volunteers', part: 1, label: '数据黑板 02', question: '志愿者：照亮他人的人', sourceSection: '志愿者：照亮他人的人',
    paragraphs: [
      paragraph([{ text: '与心智障碍群体的庞大规模相对应的，是另一组同样惊人的数字。' }]),
      paragraph([{ text: '2025年11月的公开报道显示，' }, { text: '我国实名注册志愿者达到2.4亿人', emphasis: true }, { text: '，志愿队伍135万支。中国志愿服务网同一时期记录志愿服务项目1332万个。《中国慈善发展报告（2025）》采用另一统计口径，所述2024年全国志愿者总量为26822万人，其中活跃志愿者7704万人。' }], undefined, [registration, registeredProjects, total]),
      paragraph([{ text: '截至2021年，各级残联登记在册的助残志愿者有3744.3万人，全国有2997个助残社会组织。助残志愿者的服务范围包括康复、就业帮助、教育辅导、托养照料、心理辅导和文体活动等。' }], chart('实名注册志愿者与助残志愿者', 'https://dycharts.com/xshow/index.html?id=c_2a3665964da43a6469214253e8055246'), [disabilityVolunteers]),
      paragraph([{ text: '那么，这些“照亮他人的人”，是什么样的人？', emphasis: true }]),
      paragraph([{ text: '注册志愿者，女性撑起半边天。2024年，女性志愿者占比达到65.79%，男性占34.21%。近六年来，女性志愿者的比例还在持续攀升。' }]),
      paragraph([{ text: '这些注册志愿者大多受过良好教育。大专以上学历的占75.73%，本科及以上的占50.55%。他们很年轻，学生群体占61.46%，年龄集中在15至22岁。' }]),
      paragraph([{ text: '当我们把目光投向“活跃志愿者”——那些真正走进社区、走进心智障碍者家庭的人——数据呈现出另一种样貌：' }]),
      paragraph([{ text: '平均年龄43.1岁，男性占56.7%，已婚群体高达81%。大专及以上文化程度占比最高，受教育水平越高的居民，参与志愿服务的可能性也越高。' }], chart('注册志愿者与活跃志愿者画像', 'https://dycharts.com/xshow/index.html?id=c_ff52fe485a326c7c2bc78a1120e7ad26')),
    ],
    metrics: [{ value: '2.68亿人', label: '2024年全国志愿者总量（约数）' }, { value: '3744.3万人', label: '2021年各级残联登记在册的助残志愿者人数' }, { value: '65.79%', label: '女性志愿者占比达到65.79%' }, { value: '61.46%', label: '学生群体占61.46%' }],
  },
  {
    id: 'time', part: 2, label: '数据黑板 03', question: '他们付出了多少？', sourceSection: '他们付出了多少？',
    paragraphs: [
      paragraph([{ text: '要回答这个问题，先要看他们面对的是什么。' }]),
      paragraph([{ text: '心智障碍者家庭月均支出' }, { text: '5,871元', emphasis: true }, { text: '，其中子女相关支出占' }, { text: '43%', emphasis: true }, { text: '。而超六成家庭年收入低于' }, { text: '10万元', emphasis: true }, { text: '——收入与支出之间的缺口，让这些家庭常年走在钢丝上。' }]),
      paragraph([{ text: '87%的照护者为母亲，64%需兼顾其他家人。她们的身体与精神承受着双重压力——75%有抑郁倾向，55%处于亚健康状态。而面对未来，仅11%的家庭制定了长远规划。' }]),
      paragraph([{ text: '这就是志愿者们走进的世界。' }]),
      paragraph([{ text: '《2024年中国志愿服务发展指数报告》记录，' }, { text: '7704万名活跃志愿者贡献了41.06亿小时服务', emphasis: true }, { text: '。另一项针对2021年女性志愿者的调查发现，纳入时长统计的女性志愿者人均全年服务86.52小时。' }], undefined, [service, women]),
    ],
    metrics: [{ value: '5,871元', label: '心智障碍者家庭月均支出5,871元' }, { value: '41.06亿小时', label: '2024年活跃志愿者服务总时长' }, { value: '7704万人', label: '2024年报告统计的活跃志愿者人数' }],
    postscript: {
      chart: chart('志愿者服务时间来源', 'https://dycharts.com/xshow/index.html?id=c_2700ea033515c3a86b03a0f2916eb03e'),
      headingIndex: 2,
      paragraphs: [
        '这些时间从何而来？从周末、从夜晚、从节假日的休息中挤出来。他们不是闲人——他们是上班族、是学生、是退休老人，用本属于自己的时间，填补了公共服务与家庭需求之间的缝隙。',
        '他们走进“星星的孩子”的世界，走进那些被日常压得喘不过气的家庭。他们从2.68亿人中走来，带着时间、体力和一份不计回报的心意。',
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
      paragraph([{ text: '《公益人职业倦怠和心理健康调查报告》通过任意抽样与滚雪球抽样，收集了202名跨公益领域从业者的有效问卷。按问卷得分分组，约27%的受访者有一定程度或较严重的职业倦怠，63.86%的抑郁症状量表得分达到5分及以上，67.33%的焦虑症状量表得分达到5分及以上，43.56%落在生活满意度的不满意分组。这些比例描述的是受访从业者的量表得分。' }], chart('公益人职业倦怠与心理健康', 'https://dycharts.com/xshow/index.html?id=c_cc8728a45d8205657697a74227d39e1b'), [mental]),
      paragraph([{ text: '照亮他人的人，自己却正在被黑暗吞噬。' }]),
      paragraph([{ text: '2024年基金会专职人员年平均薪酬为81,452元，中位数为66,000元。' }], undefined, [foundation]),
      paragraph([{ text: '国家统计局公布的2024年城镇单位年平均工资，非私营单位为124,110元，私营单位为69,476元。这些数字分别描述基金会专职人员和两类城镇单位就业人员，作为有薪工作的行业背景。' }, { text: ' 这是一份需要“用爱发电”的职业，但情怀无法替代面包。', emphasis: true }], chart('公益人月收入分布', 'https://dycharts.com/xshow/index.html?id=c_ebe09a73226a8310bdeaadefed961a13'), [wages]),
      paragraph([{ text: '资金不稳定、薪资缺乏吸引力，老员工“用爱发电”能坚持多久？' }]),
      paragraph([{ text: '对受访陪护志愿者来说，往返学校或住处与服务地点的通勤，也会消耗时间和体力。' }]),
      paragraph([{ text: '注册规模和活跃人数各自反映不同统计口径。本次访谈中，志愿者提到学业、工作、通勤及服务时间安排会影响持续参与。' }]),
    ],
    metrics: [{ value: '63.86%', label: '受访公益从业者抑郁症状量表得分达到5分及以上' }, { value: '66,000元', label: '2024年基金会专职人员年薪中位数' }, { value: '7704万人', label: '2024年报告统计的活跃志愿者人数' }],
  },
  {
    id: 'echo', part: 4, label: '数据黑板 05', question: '制度缺口：政策与现实的距离', sourceSection: '制度缺口：政策与现实的距离；数据揭示的真相是：',
    paragraphs: [
      paragraph([{ text: '2017年《志愿服务条例》明确了志愿者各项法定权利；2024年，中办国办印发《关于健全新时代志愿服务体系的意见》，提出“为志愿者提供物资设备、安全保障及相应保险”。' }]),
      paragraph([{ text: '现行制度已对专业培训、必要服务条件和特定风险活动中的保险作出规定。本次访谈记录了受访者获得支持的具体经历，材料范围限于采访对象提到的服务活动。' }], undefined, [law]),
      paragraph([{ text: '在受访公益从业者中，63.86%的抑郁症状量表得分达到5分及以上。2024年基金会专职人员年薪中位数为6.6万元。两项资料都把从业者所处的工作环境带进了讨论。' }], undefined, [mental, foundation]),
      paragraph([{ text: '但数据说不完的是：一个内向的“星伙伴”因为朋友的到来而亮起来的眼神；一个健谈的男孩在朋友圈关心志愿者的情绪，说“一定要开心起来”；一个在地铁上累到睡过站的女孩，结束后说的第一个词是“愉悦”。' }]),
      paragraph([{ text: '他们被爱照亮过，所以选择继续照亮别人。但那些照亮他人的人，谁来照亮他们？' }]),
    ],
    metrics: [{ value: '63.86%', label: '受访公益从业者抑郁症状量表得分达到5分及以上' }, { value: '6.6万元', label: '2024年基金会专职人员年薪中位数' }, { value: '2.68亿', label: '2024年全国志愿者总量（约数）' }],
    closing: paragraph([{ text: '接下来，让我们听一听，那些声音。' }]),
  },
]
