import { sources, type Evidence } from './editorialSources'
export type SourceSegment = { text: string; emphasis?: boolean; source?: Evidence }

export type BlackboardMetric = { value: string; label: string }

export type BlackboardChart = { title: string; src: string; note?: string }

export type SourceParagraph = { segments: SourceSegment[]; chart?: BlackboardChart }

export type ScenePostscript = {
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

const paragraph = (segments: SourceSegment[], chart?: BlackboardChart): SourceParagraph => ({ segments, chart })
const chart = (title: string, src: string, note?: string): BlackboardChart => ({ title, src, note })

export const volunteerTotal = '2024年全国志愿者总数约2.68亿人'
export const volunteerTotalMetric = { value: '约2.68亿人', label: '2024年全国志愿者总数' }
export const annualHours = '约53.30小时/人'
const volunteerService = '2024年，7704万名活跃志愿者共提供41.06亿小时服务。'

export const volunteerHighFrequencyChart = chart(
  '访谈高频词',
  'https://dycharts.com/xshow/index.html?id=c_b0a628793cff844051f2a5d482d3c5eb',
)

export const dataBlackboardScenes: DataBlackboardScene[] = [
  {
    id: 'group', part: 1, label: '数据黑板 01', question: '心智障碍者：一个庞大却沉默的群体', sourceSection: '心智障碍者：一个庞大却沉默的群体',
    paragraphs: [
      paragraph([{ text: '心智障碍涵盖智力发育迟缓、孤独症谱系障碍、唐氏综合征等多种类型。2020年公开的一份全国人大代表建议引述历史估计：' }, { text: '我国心智障碍者约1200万至2000万人', emphasis: true, source: sources.population }, { text: '。在康复、教育、就业、未来安置与监护等各个环节，都面临巨大挑战。' }]),
      paragraph([{ text: '2025年，全国有795.9万名残疾人获得基本康复服务。同期统计中，51.3万名残疾儿童获得康复救助。', source: sources.rehab }]),
    ],
    metrics: [{ value: '1200万至2000万人', label: '2020年公开建议引用的历史估计' }],
  },
  {
    id: 'volunteers', part: 1, label: '数据黑板 02', question: '志愿者：照亮他人的人', sourceSection: '志愿者：照亮他人的人',
    paragraphs: [
      paragraph([{ text: '与心智障碍群体的庞大规模相对应的，是另一组同样惊人的数字。' }]),
      paragraph([{ text: volunteerTotal + '。', emphasis: true, source: sources.volunteers }, { text: '另一项统计采用实名登记口径，截至2025年11月为2.4亿人，同期有志愿队伍135万支、志愿服务项目1332万个。', source: sources.registered }]),
      paragraph([{ text: '那么，这些“照亮他人的人”，是什么样的人？', emphasis: true }]),
      paragraph([{ text: '对助残志愿者而言，服务可以是一次康复训练中的陪伴，也可以是教育辅导、文体活动和家庭支持。' }]),
    ],
    metrics: [volunteerTotalMetric, { value: '2.4亿人', label: '截至2025年11月全国实名登记志愿者' }],
  },
  {
    id: 'time', part: 2, label: '数据黑板 03', question: '他们付出了多少？', sourceSection: '他们付出了多少？',
    paragraphs: [
      paragraph([{ text: '要回答这个问题，先要看他们面对的是什么。' }]),
      paragraph([{ text: '心智障碍者家庭月均支出' }, { text: '5,871元', emphasis: true }, { text: '，其中子女相关支出占' }, { text: '43%', emphasis: true }, { text: '。而超六成家庭年收入低于' }, { text: '10万元', emphasis: true }, { text: '——收入与支出之间的缺口，让这些家庭常年走在钢丝上。' }]),
      paragraph([{ text: '家庭调查中，87%的照护者为母亲，64%需兼顾其他家人。调查记录了照护者的身心压力：75%有抑郁倾向，55%处于亚健康状态。而面对未来，11%的受访家庭制定了长远规划。' }]),
      paragraph([{ text: '这就是志愿者们走进的世界。' }]),
      paragraph([{ text: volunteerService, emphasis: true, source: sources.service }]),
      paragraph([{ text: '按报告公布值复算，人均年度服务时长' }, { text: annualHours, emphasis: true }, { text: '（41.06亿小时 ÷ 7704万人）。' }]),
      paragraph([{ text: '另据《中国社会组织》刊发的署名文章，截至2025年底，全国志愿服务时间超过53亿小时。', source: sources.yearEndService }]),
    ],
    metrics: [{ value: '5,871元', label: '心智障碍者家庭月均支出5,871元' }, { value: '41.06亿小时', label: '全国活跃志愿者年度贡献服务总时长' }, { value: annualHours, label: '2024年活跃志愿者人均年度时长（复算）' }],
    postscript: {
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
      paragraph([{ text: '2025年1月，《公益人职业倦怠和心理健康调查报告》发布。在202份受访公益从业者有效答卷中，约27%达到一定程度或较严重的职业倦怠分组（MBI-GS）；63.86%的PHQ-9得分≥5，67.33%的GAD-7得分≥5，43.56%落在SWLS不满意分组。', source: sources.mental }]),
      paragraph([{ text: '照亮他人的人，自己却正在被黑暗吞噬。' }]),
      paragraph([{ text: '《基金会行业薪酬观察报告（2025）》数据显示，2024年基金会专职人员平均年薪为81,452元，中位值为66,000元。', source: sources.foundation }]),
      paragraph([{ text: '同年，全国城镇非私营单位就业人员年平均工资为124,110元。', source: sources.wages }, { text: ' 这是一份需要“用爱发电”的职业，但情怀无法替代面包。', emphasis: true }], chart('公益人月收入分布', 'https://dycharts.com/xshow/index.html?id=c_ebe09a73226a8310bdeaadefed961a13', '图中各档为受访公益从业者的月收入区间。')),
      paragraph([{ text: '薪酬缺乏竞争力直接导致了人才流失。资金不稳定、薪资缺乏吸引力，使得新鲜血液难以进入，老员工“用爱发电”能坚持多久？' }]),
      paragraph([{ text: '项目访谈中，有志愿者提到往返学校和服务地点耗时两小时。服务之外，赶路也消耗他们的时间和体力。' }]),
      paragraph([{ text: volunteerTotal + '。', source: sources.volunteers }, { text: '同年，全国活跃志愿者为7704万人。', source: sources.service }]),
      paragraph([{ text: '对比政府主导的志愿服务项目（如“西部计划”享有每月2000-3300元生活补贴及交通补贴），民间助残志愿者同样付出时间与精力，却没有任何制度性的经济保障。' }]),
    ],
    metrics: [{ value: '63.86%', label: '受访者PHQ-9得分≥5' }, { value: '66,000元', label: '基金会专职人员年薪中位值为66,000元' }, { value: '7704万人', label: '2024年全国活跃志愿者人数' }],
  },
  {
    id: 'echo', part: 4, label: '数据黑板 05', question: '制度缺口：政策与现实的距离', sourceSection: '制度缺口：政策与现实的距离；数据揭示的真相是：',
    paragraphs: [
      paragraph([{ text: '2017年《志愿服务条例》明确了志愿者各项法定权利；2024年，中办国办印发《关于健全新时代志愿服务体系的意见》，提出“为志愿者提供物资设备、安全保障及相应保险”。' }]),
      paragraph([{ text: '中国残联统计显示，2025年全国有3929个助残社会组织。', source: sources.rehab }]),
      paragraph([{ text: '项目资料记录的保障安排包括场地意外险，以及外出活动单次保险。对于可能发生人身危险的志愿服务，《志愿服务条例》规定组织方应在事前购买相应保险。' }]),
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
