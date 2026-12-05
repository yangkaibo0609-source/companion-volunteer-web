import { figures, formatInteger, nationalVolunteerTotal, populationEstimate, type SourceId } from './dataSources'

export type SourceSegment = { text: string; emphasis?: boolean; sourceId?: SourceId }
export type BlackboardMetric = { value: string; label: string; sourceId?: SourceId }
export type BlackboardChart = { title: string; src: string }
export type SourceParagraph = { segments: SourceSegment[]; chart?: BlackboardChart; evidenceChart?: EvidenceChartId }
export type EvidenceChartId = 'rehab' | 'time' | 'wellbeing' | 'wages'
export type ScenePostscript = { chart?: BlackboardChart; paragraphs: string[]; headingIndex?: number }

export type DataBlackboardScene = {
  id: string
  part: number
  label: string
  question: string
  sourceSection: string
  paragraphs: SourceParagraph[]
  metrics: BlackboardMetric[]
  evidenceChart?: EvidenceChartId
  relatedInterview?: { href: string; label: string }
  timeline?: string[]
  closing?: SourceParagraph
  postscript?: ScenePostscript
}

const paragraph = (...segments: (SourceSegment | string)[]): SourceParagraph => ({
  segments: segments.map((segment) => typeof segment === 'string' ? { text: segment } : segment),
})

export const ticketTransitionText = '接下来，让我们听一听，那些声音。'

export const dataBlackboardScenes: DataBlackboardScene[] = [
  {
    id: 'group', part: 1, label: '数据黑板 01', question: '心智障碍者：一个庞大却沉默的群体', sourceSection: '心智障碍者：一个庞大却沉默的群体',
    paragraphs: [
      paragraph('心智障碍涵盖智力发育迟缓、孤独症谱系障碍、唐氏综合征等多种类型。'),
      paragraph({ text: `2020年公开的一份全国人大代表建议引用的历史估计为：我国心智障碍者约${populationEstimate}。公开文本未披露该估计的统计年份及方法。`, sourceId: 'populationEstimate' }),
      paragraph({ text: '中国残联《2025年残疾人事业发展统计公报》列出了接受基本康复服务的持证残疾人，以下呈现其中的智力残疾和精神残疾两类。', sourceId: 'rehab' }),
    ],
    metrics: [],
    evidenceChart: 'rehab',
  },
  {
    id: 'volunteers', part: 1, label: '数据黑板 02', question: '志愿者：照亮他人的人', sourceSection: '志愿者：照亮他人的人',
    paragraphs: [
      paragraph('但有一些人，选择了走向他们。'),
      paragraph({ text: `《中国慈善发展报告（2025）》记载，2024年全国志愿者总数约为${nationalVolunteerTotal}人。`, sourceId: 'volunteers' }),
      paragraph({ text: '那么，这些“照亮他人的人”，是什么样的人？', emphasis: true }),
    ],
    metrics: [{ value: nationalVolunteerTotal + '人', label: '2024年全国志愿者总数', sourceId: 'volunteers' }],
  },
  {
    id: 'time', part: 2, label: '数据黑板 03', question: '他们付出了多少？', sourceSection: '他们付出了多少？',
    paragraphs: [
      paragraph({ text: `2024年，报告统计的${figures.activeVolunteersWan}万名全国活跃志愿者，共贡献了${figures.annualServiceYi}亿小时服务。`, emphasis: true, sourceId: 'service' }),
    ],
    metrics: [],
    evidenceChart: 'time',
    relatedInterview: { href: '#volunteer-message-03', label: '听受访者03谈往返两小时的经历' },
    postscript: {
      headingIndex: 1,
      paragraphs: [
        '他们走进“星星的孩子”的世界，走进那些被日常压得喘不过气的家庭。',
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
      paragraph('如果说志愿者和照护者的付出已经令人动容，那么他们面临的困境则令人不安。'),
      paragraph({ text: `一项发表于2025年的调查收到${figures.wellbeingSample}份公益从业者有效答卷。量表结果来自这组受访者，不等同于临床诊断。`, sourceId: 'wellbeing' }),
      { ...paragraph({ text: `基金会行业报告所列的2024年专职人员样本，平均年薪为${formatInteger(figures.foundationMean)}元，中位数为${formatInteger(figures.foundationMedian)}元。`, sourceId: 'foundation' }), evidenceChart: 'wages' },
      paragraph({ text: `同年，全国城镇非私营单位就业人员年平均工资为${formatInteger(figures.urbanWage2024)}元。两项统计对象不同，分别作为各自人群的薪酬背景。`, sourceId: 'wages' }),
    ],
    metrics: [
      { value: formatInteger(figures.foundationMedian) + '元', label: '2024年基金会样本专职人员年薪中位数', sourceId: 'foundation' },
    ],
    evidenceChart: 'wellbeing',
  },
  {
    id: 'echo', part: 4, label: '数据黑板 05', question: '制度缺口：政策与现实的距离', sourceSection: '制度缺口：政策与现实的距离；数据揭示的真相是：',
    paragraphs: [
      paragraph({ text: '2017年《志愿服务条例》规定，需要专门知识和技能的活动应开展培训；活动可能发生人身危险时，志愿服务组织应在活动前购买相应意外伤害保险。', sourceId: 'volunteerLaw' }),
      paragraph({ text: '2024年，两办发布的《关于健全新时代志愿服务体系的意见》提出为志愿者提供物资设备、安全保障及相应保险。', sourceId: 'volunteerSupport' }),
      paragraph('但数据说不完的是：一个内向的“星伙伴”因为朋友的到来而亮起来的眼神；一个健谈的男孩在朋友圈关心志愿者的情绪，说“一定要开心起来”；一个在地铁上累到睡过站的女孩，结束后说的第一个词是“愉悦”。'),
      paragraph('他们被爱照亮过，所以选择继续照亮别人。但那些照亮他人的人，谁来照亮他们？'),
    ],
    metrics: [],
    relatedInterview: { href: '#interview-story-aping', label: '阅读一段陪护中的沟通经历' },
  },
]
