import { annualHoursFormula, annualHoursPerVolunteer, figures, nationalVolunteerTotal, populationEstimate } from './dataSources'

export type PortraitMetric = {
  label: string
  value: string
  detail: string
}

export type PortraitQuestion = {
  eyebrow: string
  title: string
  body: string
  dataLine: string
}

export type FaceDatum = {
  label: string
  value: string
  note: string
  percent: string
}

export type LoadCard = {
  title: string
  value: string
  body: string
}

export type ChallengeCard = {
  title: string
  value: string
  body: string
}

export type ContributorPage = {
  id: string
  chapter: string
  question: string
  lead: string
  focus: string[]
  quote: string
  flipFront: string
  flipBack: string
  scratchTitle: string
  scratchHidden: string
}

export const portraitMetrics: PortraitMetric[] = [
  { label: '心智障碍者历史估计', value: populationEstimate, detail: '2020年全国人大代表建议引用；统计年份未披露。' },
  { label: '2024年全国志愿者总数', value: nationalVolunteerTotal + '人', detail: '中国慈善发展报告（2025）。' },
]

export const portraitQuestions: PortraitQuestion[] = [
  {
    eyebrow: '01 / WHO',
    title: '心智障碍儿童是谁？',
    body: '他们可能是“星星的孩子”，也可能被诊断为智力发育迟缓、唐氏综合征或其他发展障碍。数据背后，是康复、教育、就业、未来安置与监护的长期压力。',
    dataLine: '2020年公开建议引用的历史估计为约' + populationEstimate + '。',
  },
  {
    eyebrow: '02 / WHO ELSE',
    title: '志愿者是谁？',
    body: '志愿者从不同生活走向同一个陪护现场。',
    dataLine: '2024年全国志愿者总数约' + nationalVolunteerTotal + '人。',
  },
  {
    eyebrow: '03 / COST',
    title: '他们付出什么？',
    body: '他们把周末、夜晚、节假日切成可以服务的时间，也把通勤、体力、情绪劳动和对孩子的牵挂一并带入陪护现场。',
    dataLine: '2024年全国活跃志愿者服务总时长' + figures.annualServiceYi + '亿小时。',
  },
  {
    eyebrow: '04 / GAP',
    title: '他们面临什么？',
    body: '距离、疲惫、流失、低回馈和风险保障的不确定性，让善意很难只靠热情维持。照亮他人的人，也需要被制度和社区接住。',
    dataLine: '一位受访者回忆，同期加入十多名志愿者，长期留下的可能仅 1-2 人。',
  },
]

export const registeredVolunteerFace: FaceDatum[] = []
export const activeVolunteerFace: FaceDatum[] = []

export const loadCards: LoadCard[] = [
  { title: '2024年活跃志愿者服务总时长', value: figures.annualServiceYi + '亿小时', body: annualHoursFormula + '，依据报告公布值复算。' },
  { title: '公益从业者量表结果', value: figures.phq9 + '%', body: '2025年刊发的202份受访者答卷中，PHQ-9得分≥5的比例。' },
]

export const challengeCards: ChallengeCard[] = [
  { title: '一次来回的路程', value: '两小时', body: '受访者03讲述的个人通勤经历。' },
]

export const volunteerJourney = [
  '从学校到服务地：受访者讲述自己的通勤与陪伴经历。',
  '从善意到制度：了解活动安排、培训与保险条件。',
]

export const contributorPages: ContributorPage[] = [
  {
    id: 'who',
    chapter: '他们是谁',
    question: '心智障碍儿童是谁？志愿者是谁？',
    lead: '她把“被看见”拆成两组人：一边是长期游离在公众视线之外的心智障碍儿童，一边是走近孩子和家庭的助残志愿者。',
    focus: [
      '2020年公开建议引用的历史估计为约' + populationEstimate + '。',
      '2024年全国志愿者总数约' + nationalVolunteerTotal + '人。',
    ],
    quote: '“这不是偶然的相遇，而是无数个家庭在漫长黑夜里等待的一束光。”',
    flipFront: '注册的、活跃的，年轻的、中年的，女性的、男性的。志愿者的面孔从来不是单一的。',
    flipBack: '宏观数据呈现规模，采访则给出具体的陪伴经历。',
    scratchTitle: '刮开第一层答案',
    scratchHidden: '他们是星星的孩子，也是千万个日复一日、无处言说的家庭。',
  },
  {
    id: 'cost',
    chapter: '他们付出了多少',
    question: '时间、精力、情感投入从哪里来？',
    lead: '她先让读者看见志愿者走进的世界：活动现场之外，还有家庭的长期照护。',
    focus: [
      '2024年全国活跃志愿者服务总时长' + figures.annualServiceYi + '亿小时。',
      '按报告公布值复算，人均年度服务时长约' + annualHoursPerVolunteer.toFixed(2) + '小时。',
    ],
    quote: '“善意从来不是无限的。它需要被支持，被回应，被接住。”',
    flipFront: '他们不是闲人，而是上班族、学生、退休老人，把本属于自己的时间拿出来填补缝隙。',
    flipBack: '这些时间从周末、夜晚、节假日里挤出来。付出不只是一张服务时长表，也是一种被压缩的生活。',
    scratchTitle: '刮开时间账本',
    scratchHidden: '走出那扇门后，他们可能回到同样需要照顾的家庭，也可能回到一份不敢请假的工位。',
  },
  {
    id: 'gap',
    chapter: '他们面临什么',
    question: '疲惫、流失与制度缺口如何形成？',
    lead: '她把困境写得更具体：职业倦怠、薪酬困境、长距离通勤和活动保障都需要分开来看。',
    focus: [
      figures.phq9 + '%的受访公益从业者PHQ-9得分≥5。',
      '同期加入的十多名志愿者中，坚持下来的可能仅 1-2 人。',
      '受访者03讲到个人往返通勤用时两小时。',
      '培训、保险是否适用，要看活动性质和组织安排。',
    ],
    quote: '“制度为志愿者撑起的伞，漏洞太多。”',
    flipFront: '价值感会断裂，热情会疲惫，风险边界也并不总是清楚。',
    flipBack: '公益行业的困境不只属于机构，也会落到每一次陪护现场：人少事多、资金不稳、保障不足。',
    scratchTitle: '刮开困境闭环',
    scratchHidden: '通勤以及活动后的愉悦与疲惫，都出现在受访者的经历里。',
  },
]

export const portraitSource =
  '统计出处见正文参考来源；通勤与陪伴为项目访谈个案。'
