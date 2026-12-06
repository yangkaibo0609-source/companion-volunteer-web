export const sources = {
  population: {
    id: 'population', number: 1, title: '十三届全国人大三次会议第4266号建议及办理复文',
    href: 'https://www.cdpf.org.cn/ztzl/lhycwqzt/qglhjytafw/2020nqglhjytablfwgk1/0a9d6ce4abdc45c3b02b7769465b6bde.htm',
    detail: '中国残联公开，2020年12月。历史估计见代表建议正文。',
  },
  rehab: {
    id: 'rehab', number: 2, title: '2025年残疾人事业发展统计公报',
    href: 'https://www.cdpf.org.cn/zwgk/zccx/tjgb/a3d72eba115440349dfd19c73104d548.htm',
    detail: '中国残联，2026年4月29日。见康复、组织建设部分。',
  },
  volunteers: {
    id: 'volunteers', number: 3, title: '中国慈善发展报告（2025）',
    href: 'https://cpms.ssap.com.cn/skwx_cmr/bookdetail?ID=8470923&SiteID=23',
    detail: '社会科学文献出版社，2026年2月。2024年志愿者总数原值26,822万人。',
  },
  registered: {
    id: 'registered', number: 4, title: '进一步加强我国志愿服务的制度保障',
    href: 'https://www.nopss.gov.cn/n1/2026/0407/c219544-40696252.html',
    detail: '郭方天，《光明日报》，全国哲学社会科学工作办公室2026年4月7日转载。数据截至2025年11月。',
  },
  service: {
    id: 'service', number: 5, title: '2024年中国志愿服务发展指数报告',
    href: 'https://cpms.ssap.com.cn/skwx_cmr/initDatabaseDetail?contentId=8470972&contentType=literature&siteId=23',
    detail: '翟雁、刘媛、朱晓红，社会科学文献出版社，2026年2月。',
  },
  yearEndService: {
    id: 'year-end-service', number: 6, title: '理解“十五五”时期社会组织工作历史任务的底层逻辑',
    href: 'https://cswef.org/cswef/news/detail/id/1632.html',
    detail: '詹成付，《中国社会组织》署名文章，中国社会福利基金会转载。数据截至2025年年底。',
  },
  women: {
    id: 'women', number: 7, title: '中国志愿服务指数调研：女性志愿者调研报告（2021）',
    href: 'https://www.chinadevelopmentbrief.org.cn/news/detail/23319.html',
    detail: '中国发展简报刊载的原报告图版，调查对象为活跃女性志愿者。',
  },
  mental: {
    id: 'mental', number: 8, title: '公益人职业倦怠和心理健康调查报告',
    href: 'https://www.chinadevelopmentbrief.org.cn/news/detail/65796.html',
    detail: '北京止于至善文化院发起，中国发展简报2025年1月刊载，有效答卷202份。',
  },
  foundation: {
    id: 'foundation', number: 9, title: '基金会行业薪酬观察报告2025',
    href: 'https://www.charityalliance.org.cn/ds/2512eddcbc.html',
    detail: '基金会中心网与悦享新知，2025年11月21日发布。中国慈善联合会11月24日刊载报告图版。',
  },
  wages: {
    id: 'wages', number: 10, title: '2025年城镇单位就业人员年平均工资情况',
    href: 'https://www.stats.gov.cn/xxgk/sjfb/zxfb2020/202605/t20260515_1963707.html',
    detail: '国家统计局，2026年5月15日。2024年和2025年全国城镇非私营单位数值见表1。',
  },
} as const

export type Evidence = (typeof sources)[keyof typeof sources]

export function citationAnchor(sceneId: string, paragraph: number, segment: number) {
  return `citation-${sceneId}-${paragraph}-${segment}`
}
