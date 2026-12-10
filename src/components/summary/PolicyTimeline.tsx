const policyKinds = { family: '儿童服务', volunteer: '志愿者保障' } as const

const nodes = [
  {
    date: '2013-06-28',
    dateLabel: '成文',
    kind: 'volunteer',
    title: '中国助残志愿者注册管理办法（试行）',
    issuer: '中国残联 · 残联发〔2013〕9号',
    description: '明确助残志愿者的注册条件、招募注册程序和基本管理办法。',
    href: 'https://sqcl.gov.cn/dl3/xl301/2023-08-25/891.html',
  },
  {
    date: '2017-12-01',
    dateLabel: '施行',
    kind: 'volunteer',
    title: '志愿服务条例',
    issuer: '国务院 · 国务院令第685号',
    description: '明确专业培训和必要的服务条件，安排志愿者参与可能发生人身危险的活动前应购买相应人身意外伤害保险。',
    href: 'https://xzfg.moj.gov.cn/front/law/detail?LawID=430&Query=',
  },
  {
    date: '2018-10-01',
    dateLabel: '全面实施',
    kind: 'family',
    title: '国务院关于建立残疾儿童康复救助制度的意见',
    issuer: '国务院 · 国发〔2018〕20号',
    description: '面向符合条件的0至6岁残疾儿童及孤独症儿童提供康复救助，并鼓励志愿服务参与。',
    href: 'https://app.www.gov.cn/govdata/gov/201807/10/426759/article.html',
  },
  {
    date: '2024-04-12',
    dateLabel: '成文',
    kind: 'volunteer',
    title: '关于健全新时代志愿服务体系的意见',
    issuer: '中共中央办公厅、国务院办公厅',
    description: '提出为志愿者提供物资设备、安全保障及相应保险。',
    href: 'https://www.mee.gov.cn/zcwj/zyygwj/202404/t20240422_1071353.shtml',
  },
  {
    date: '2024-07-21',
    dateLabel: '成文',
    kind: 'family',
    title: '孤独症儿童关爱促进行动实施方案（2024—2028年）',
    issuer: '中国残联、教育部、民政部、国家卫生健康委、国家医保局、共青团中央、全国妇联',
    description: '部署康复服务、教康融合和家庭支持，动员志愿服务组织等社会力量参与。',
    href: 'https://zc.gjzwfw.gov.cn/art/2024/9/26/art_14_76475.html',
  },
  {
    date: '2024-12-31',
    dateLabel: '成文',
    kind: 'family',
    title: '关于加强困境孤独症儿童关爱服务工作的通知',
    issuer: '民政部、中国残联 · 民发〔2024〕75号',
    description: '引导社会力量参与关爱服务，通过政府购买服务等方式支持心理抚慰、喘息和社区服务。',
    href: 'https://www.gov.cn/zhengce/zhengceku/202501/content_7007215.htm',
  },
  {
    date: '2025-06-05',
    dateLabel: '官网公开',
    kind: 'volunteer',
    title: '关于志愿者招募和培训的工作指引（试行）',
    issuer: '中国志愿服务联合会印发 · 中央社会工作部官网公开',
    description: '按服务需要安排通识、专项及岗位培训，部分岗位须在完成培训后提供服务。',
    href: 'https://www.zyshgzb.gov.cn/n1/2025/0605/c459388-40494891.html',
  },
  {
    date: '2026-07-01',
    dateLabel: '成文 · 采访后更新',
    kind: 'family',
    title: '残疾人保障和发展“十五五”规划',
    issuer: '国务院残疾人工作委员会 · 残工委发〔2026〕4号',
    description: '提出加强残疾儿童康复救助服务质量评估，支持和规范社会力量举办康复医疗机构。官网于2026年9月28日公开。',
    href: 'https://www.ndrc.gov.cn/fggz/fzzlgh/gjjzxgh/202609/t20260928_1407872.html',
  },
] as const

export function PolicyTimeline() {
  return (
    <section className="policy-chronology review-blackboard" aria-labelledby="policy-chronology-title">
      <h2 id="policy-chronology-title">写进制度的支持</h2>
      <p>陪护中的支持，既涉及儿童与家庭的服务，也涉及志愿者的培训和保障。沿着这些关键节点，可以看到制度对相关责任作出的安排。</p>
      <ol>
        {nodes.map((node) => (
          <li key={node.date} className={`policy-chronology__node policy-chronology__node--${node.kind}`}>
            <div className="policy-chronology__date">
              <time dateTime={node.date}>{node.date}</time>
              <span>{node.dateLabel}</span>
            </div>
            <div className="policy-chronology__entry">
              <span className="policy-chronology__kind">{policyKinds[node.kind]}</span>
              <h3>《{node.title}》</h3>
              <p>{node.description}</p>
              <small>{node.issuer} · <a href={node.href} target="_blank" rel="noreferrer">查看原文<span className="policy-chronology__sr-only">《{node.title}》</span></a></small>
            </div>
          </li>
        ))}
      </ol>
      <p className="policy-chronology__note">上面的日期记录文件成文、公开或开始施行的时间。接下来的访谈呈现的是受访者在服务现场的经历。</p>
    </section>
  )
}
