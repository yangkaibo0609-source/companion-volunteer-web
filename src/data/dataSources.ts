export type EvidenceSource = {
  number: number
  title: string
  organization: string
  published: string
  period: string
  sample: string
  scope: string
  url: string
}

export const sources = {
  populationEstimate: {
    number: 1, title: '十三届全国人大三次会议第4266号建议及办理复文', organization: '全国人大代表提出建议；中国残疾人联合会公开',
    published: '2020-12-04', period: '底层估计年份未披露；2020年建议引用', sample: '建议文本未披露',
    scope: '全国心智障碍者的历史估计区间，数字出现在建议正文；估计方法未披露，不是最新普查人数或残联行政统计。',
    url: 'https://www.cdpf.org.cn/ztzl/lhycwqzt/qglhjytafw/2020nqglhjytablfwgk1/0a9d6ce4abdc45c3b02b7769465b6bde.htm',
  },
  rehab: {
    number: 2, title: '2025年残疾人事业发展统计公报', organization: '中国残疾人联合会',
    published: '2026-04-29', period: '2025年', sample: '行政统计，非问卷抽样',
    scope: '全国接受基本康复服务的持证残疾人，按残疾类别列示。见公报第一节「康复」。',
    url: 'https://www.cdpf.org.cn/zwgk/zccx/tjgb/a3d72eba115440349dfd19c73104d548.htm',
  },
  volunteers: {
    number: 3, title: '中国慈善发展报告（2025）', organization: '社会科学文献出版社',
    published: '2026年2月', period: '2024年', sample: '报告总量，非问卷样本量',
    scope: '公开摘要给出全国志愿者总数26,822万人，按亿取两位小数。摘要未标明实名注册范围或精确截止日。',
    url: 'https://cpms.ssap.com.cn/skwx_cmr/bookdetail?ID=8470923&SiteID=23',
  },
  service: {
    number: 4, title: '2024年中国志愿服务发展指数报告', organization: '翟雁、刘媛、朱晓红；社会科学文献出版社',
    published: '2026年2月', period: '2024年', sample: '报告描述全国活跃志愿者规模，非问卷样本量',
    scope: '公开摘要并列给出7704万名全国活跃志愿者及其41.06亿小时服务总量。活跃阈值、平台覆盖及去重方法需查报告正文。',
    url: 'https://cpms.ssap.com.cn/skwx_cmr/initDatabaseDetail?contentId=8470972&contentType=literature&siteId=23',
  },
  wellbeing: {
    number: 5, title: '公益人职业倦怠和心理健康调查报告', organization: '北京止于至善文化院发起；中国发展简报刊载',
    published: '2025-01-15', period: '具体调查起止日未核实', sample: '202份有效答卷',
    scope: '线上便利/滚雪球抽样，多领域公益从业者。见第三至五章；只描述受访样本的量表分组。',
    url: 'https://www.chinadevelopmentbrief.org.cn/news/detail/65796.html',
  },
  foundation: {
    number: 6, title: '基金会行业薪酬观察报告·2025', organization: '悦享新知、高瑞中国、昆明基金会中心网',
    published: '2025-11-21发布；中国慈善联合会11-24刊载', period: '2024年',
    sample: '专职人员有效样本量未在可核对页面披露',
    scope: '基金会披露数据中的专职人员，见「数据速览·2024」；权重及薪酬构成待核实。',
    url: 'https://www.charityalliance.org.cn/ds/2512eddcbc.html',
  },
  wages: {
    number: 7, title: '2025年城镇单位就业人员年平均工资情况', organization: '国家统计局',
    published: '2026-05-15', period: '本文使用表1中的2024年比较列',
    sample: '此处未列单项样本量',
    scope: '全国城镇非私营法人单位就业人员，按工资总额和年平均人数计算；税前工资，统计对象不同于基金会样本。',
    url: 'https://www.stats.gov.cn/sj/zxfbhjd/202605/t20260515_1963707.html',
  },
  volunteerLaw: {
    number: 8, title: '志愿服务条例', organization: '国务院',
    published: '2017-08-22公布，2017-12-01施行', period: '政策文件', sample: '不适用',
    scope: '中华人民共和国境内的志愿服务及有关活动；此处引用第十五至十七条。',
    url: 'https://xzfg.moj.gov.cn/front/law/detail?LawID=430',
  },
  volunteerSupport: {
    number: 9, title: '关于健全新时代志愿服务体系的意见', organization: '中共中央办公厅、国务院办公厅',
    published: '2024-04-12成文，2024-04-22公开', period: '政策文件', sample: '不适用',
    scope: '第七部分第二项，志愿者权益、物资设备、安全及保险保障。',
    url: 'https://www.mee.gov.cn/zcwj/zyygwj/202404/t20240422_1071353.shtml',
  },
} satisfies Record<string, EvidenceSource>

export type SourceId = keyof typeof sources

export const figures = {
  populationEstimateWan: [1200, 2000] as const,
  nationalVolunteersWan: 26822,
  wellbeingSample: 202,
  burnoutCases: 55,
  intellectualRehab: 66.3,
  psychosocialRehab: 152.8,
  activeVolunteersWan: 7704,
  annualServiceYi: 41.06,
  phq9: 63.86,
  gad7: 67.33,
  dissatisfied: 43.56,
  foundationMean: 81452,
  foundationMedian: 66000,
  urbanWage2024: 124110,
}

export const populationEstimate = figures.populationEstimateWan.map((value) => value + '万').join('至') + '人'
export const nationalVolunteerTotal = (figures.nationalVolunteersWan / 10000).toFixed(2) + '亿'
export const burnoutPercent = figures.burnoutCases / figures.wellbeingSample * 100
export const annualHoursPerVolunteer = figures.annualServiceYi * 10000 / figures.activeVolunteersWan
export const annualHoursFormula = `${figures.annualServiceYi}亿小时 ÷ ${figures.activeVolunteersWan}万人 ≈ ${annualHoursPerVolunteer.toFixed(2)}小时/人`
export const formatInteger = (value: number) => value.toLocaleString('zh-CN')
