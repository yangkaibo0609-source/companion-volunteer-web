import { dataBlackboardScenes } from '../../data/dataBlackboard'
import { citationAnchor, sources, type Evidence } from '../../data/editorialSources'

export function SourceCitation({ evidence, anchor }: { evidence: Evidence; anchor?: string }) {
  return <sup><a className="editorial-source" id={anchor} href={'#source-' + evidence.id} aria-label={'来源' + evidence.number + '：' + evidence.title}>[{evidence.number}]</a></sup>
}

const methods = [
  { title: '志愿者总数与实名登记人数', text: '2024年全国志愿者总数原值为26,822万人，折合约2.68亿人。截至2025年11月，全国实名登记志愿者为2.4亿人。两项数字来自不同统计口径和时点。', evidence: [sources.volunteers, sources.registered] },
  { title: '志愿服务时长', text: '53.30小时为2024年41.06亿小时除以7704万人的复算结果。86.52小时是2021年调查中1.6万名活跃女性志愿者的人均年服务时长。另一篇资料把超过53亿小时列在截至2025年底的全国汇总中，文中未注明统计平台或累计起点。', evidence: [sources.service, sources.women, sources.yearEndService] },
  { title: '工资的比较年份', text: '2024年城镇非私营单位就业人员年平均工资为124,110元，基金会专职人员样本平均年薪为81,452元、中位数为66,000元。国家统计局同口径的2025年全国数值为129,441元。', evidence: [sources.foundation, sources.wages] },
  { title: '心智障碍者人数估计', text: '1200万至2000万来自2020年公开的人大代表建议所引历史估计。建议未披露统计年份及估计方法，2020年是建议公开年份。', evidence: [sources.population] },
]

const figureReturns: Partial<Record<Evidence['id'], { id: string; label: string }>> = {
  rehab: { id: 'figure-rehab', label: '康复服务图' },
  volunteers: { id: 'figure-registered-total', label: '志愿者统计图' },
  registered: { id: 'figure-registered-date', label: '志愿者统计图' },
  mental: { id: 'figure-mental', label: '心理量表图' },
  foundation: { id: 'figure-foundation', label: '同期工资图' },
  wages: { id: 'figure-wages', label: '同期工资图' },
}

export function SourceNotes() {
  return (
    <footer className="report-sources" aria-label="报道数据与来源">
      <details className="report-methods" id="report-methods">
        <summary>这些数字来自哪里</summary>
        <dl>
          {methods.map(({ title, text, evidence }, index) => (
            <div key={title}>
              <dt>{title}</dt><dd>{text}{evidence.map((source) => <SourceCitation key={source.id} evidence={source} anchor={`method-${index}-${source.id}`} />)}</dd>
            </div>
          ))}
        </dl>
      </details>
      <section aria-labelledby="source-index-title">
        <h2 id="source-index-title">参考来源</h2>
        <ol>
          {Object.values(sources).map((source) => {
            const notes = dataBlackboardScenes.flatMap((scene, board) => scene.paragraphs.flatMap((paragraph, index) =>
              paragraph.segments.flatMap((segment, position) => segment.source?.id === source.id
                ? [{ id: citationAnchor(scene.id, index, position), label: `黑板 ${String(board + 1).padStart(2, '0')} · 正文 ${index + 1}` }]
                : [])))
            const methodLinks = methods.flatMap(({ title, evidence }, index) => evidence.some((item) => item.id === source.id)
              ? [{ id: `method-${index}-${source.id}`, label: title }] : [])
            const figure = figureReturns[source.id]
            if (figure) notes.push(figure)
            return (
              <li id={'source-' + source.id} key={source.id}>
                <h3><a href={source.href} target="_blank" rel="noreferrer">{source.title} ↗</a></h3>
                <p>{source.detail}</p>
                <div className="report-sources__back">
                  {notes.map(({ id, label }) => <a key={id} href={'#' + id} onClick={() => {
                    const board = document.getElementById(id)?.closest('.data-blackboard-scene')
                    const toggle = board?.querySelector<HTMLButtonElement>('.data-blackboard[aria-expanded="false"]')
                    toggle?.click()
                    if (toggle) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
                  }}>↩ {label}</a>)}
                  {methodLinks.map(({ id, label }) => <a key={id} href={'#' + id} onClick={() => { const panel = document.getElementById('report-methods'); if (panel instanceof HTMLDetailsElement) panel.open = true }}>↩ {label}</a>)}
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </footer>
  )
}
