export type PolicyNode = {
  id: string
  dateLabel: string
  shortName: string
  name: string
  organization: string
  dates: string
  code?: string
  track: '家庭与儿童支持' | '志愿者保障'
  clause: string
  interpretation: string
  url: string
  update?: boolean
}

export const policyScenes: { title: string; nodes: PolicyNode[] }[] = [
  {
    title: '家庭如何获得支持？',
    nodes: [
      {
        id: 'care', dateLabel: '2015', shortName: '生活与护理补贴',
        name: '国务院关于全面建立困难残疾人生活补贴和重度残疾人护理补贴制度的意见',
        organization: '国务院', dates: '2015-09-22成文、09-25公开；2016-01-01起实施', code: '国发〔2015〕52号',
        track: '家庭与儿童支持',
        clause: '第二部分：生活补贴面向符合条件的困难残疾人；护理补贴面向残疾等级一级、二级且需要长期照护的重度残疾人。',
        interpretation: '把长期照护支出纳入制度支持。申请资格和补贴标准须对照地方细则。',
        url: 'https://www.beijing.gov.cn/zhengce/zhengcefagui/202402/t20240221_3566541.html',
      },
      {
        id: 'training', dateLabel: '2017', shortName: '志愿服务培训与保险',
        name: '志愿服务条例',
        organization: '国务院', dates: '2017-06-07通过、08-22公布；2017-12-01施行', code: '国务院令第685号',
        track: '志愿者保障',
        clause: '第十五至十七条：服务安排须与能力相适应；需要专门知识技能时应开展培训；可能发生人身危险的活动应在事前购买相应人身意外伤害保险。',
        interpretation: '培训和投保条件与具体活动相关。个案是否适用，需要了解组织方及活动风险。',
        url: 'https://xzfg.moj.gov.cn/front/law/detail?LawID=430',
      },
      {
        id: 'rehabilitation', dateLabel: '2018', shortName: '残疾儿童康复救助',
        name: '国务院关于建立残疾儿童康复救助制度的意见',
        organization: '国务院', dates: '2018-06-21成文、07-10公开；2018-10-01全面实施', code: '国发〔2018〕20号',
        track: '家庭与儿童支持',
        clause: '第三部分、第四部分：符合条件的0–6岁残疾儿童和孤独症儿童可申请相应救助，包括手术、辅助器具配置和康复训练等。',
        interpretation: '从家庭经济支持延伸到儿童康复服务。地方可以根据条件扩围。',
        url: 'https://app.www.gov.cn/govdata/gov/201807/10/426759/article.html',
      },
      {
        id: 'inclusive-education', dateLabel: '2021', shortName: '特殊教育与随班就读',
        name: '国务院办公厅关于转发教育部等部门“十四五”特殊教育发展提升行动计划的通知',
        organization: '国务院办公厅转发；教育部等七部门制订',
        dates: '2021-12-31成文、2022-01-25公开；覆盖“十四五”时期（2021—2025年）', code: '国办发〔2021〕60号',
        track: '家庭与儿童支持',
        clause: '重点任务涉及适宜的入学安置、普通学校随班就读、不同学段特殊教育以及推进融合教育。',
        interpretation: '把支持延伸到普通学校与各学段，回应不同儿童的入学与学习需要。',
        url: 'https://www.moe.gov.cn/jyb_xxgk/moe_1777/moe_1778/202201/t20220125_596312.html',
      },
    ],
  },
  {
    title: '谁来保障陪伴者？',
    nodes: [
      {
        id: 'volunteer-rights', dateLabel: '2024', shortName: '志愿服务权益保障',
        name: '中共中央办公厅、国务院办公厅关于健全新时代志愿服务体系的意见',
        organization: '中共中央办公厅、国务院办公厅', dates: '2024-04-12成文、04-22公开',
        track: '志愿者保障',
        clause: '第七部分第二项：推进物资设备、安全保障与相应保险，完善志愿者保险产品和服务。',
        interpretation: '保障有了更明确的方向。一场活动如何组织、投保，仍须查具体安排。',
        url: 'https://www.mee.gov.cn/zcwj/zyygwj/202404/t20240422_1071353.shtml',
      },
      {
        id: 'autism-support', dateLabel: '2024', shortName: '孤独症儿童关爱行动',
        name: '关于印发《孤独症儿童关爱促进行动实施方案（2024—2028年）》的通知',
        organization: '中国残联、教育部、民政部、国家卫生健康委、国家医保局、共青团中央、全国妇联',
        dates: '2024-07-21印发；行动实施周期为2024—2028年',
        track: '家庭与儿童支持',
        clause: '完善康复服务网络和教育支持；组织分工明确共青团动员志愿者、专业社工为儿童及家庭提供关爱服务。',
        interpretation: '志愿陪伴连接家庭与社区，也是专业服务之外的一层支持。',
        url: 'https://www.xuancheng.gov.cn/OpennessContent/show/3506932.html',
      },
      {
        id: 'education-update', dateLabel: '2026', shortName: '融合教育接续',
        name: '教育部等七部门关于印发《特殊教育发展提升“十五五”行动计划》的通知',
        organization: '教育部、国家发展改革委、民政部、财政部、人力资源社会保障部、国家卫生健康委、中国残联',
        dates: '2026-08-27印发、08-31公开；“十五五”行动计划', code: '教基〔2026〕9号',
        track: '家庭与儿童支持',
        clause: '任务（五）专列孤独症儿童教育，包括分层分类安置和教育支持。',
        interpretation: '采访之后的报道更新。这项计划接续此前教育安排，实施效果需要另行调查。',
        url: 'https://www.moe.gov.cn/srcsite/A06/s3331/202608/t20260831_1448305.html', update: true,
      },
    ],
  },
]
