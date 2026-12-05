import { annualHoursFormula, annualHoursPerVolunteer, burnoutPercent, figures, formatInteger, type SourceId } from '../../data/dataSources'
import { SourceCitation } from './SourceCitation'

type ChartDefinition = {
  title: string
  unit: string
  time: string
  max: number
  rows: { label: string; value: number; display?: string }[]
  note: string
  sourceId: SourceId
}

const charts = {
  rehab: {
    title: '接受基本康复服务的持证残疾人', time: '2025年', unit: '万人', max: 160,
    rows: [
      { label: '智力残疾', value: figures.intellectualRehab },
      { label: '精神残疾', value: figures.psychosocialRehab },
    ],
    note: '这里只呈现两类服务人数；不表示各类别的总人口或康复覆盖率。', sourceId: 'rehab',
  },
  time: {
    title: '年度服务量如何折算为人均时长', time: '2024年', unit: '小时 / 人', max: 64,
    rows: [{ label: '按报告合计数复算', value: annualHoursPerVolunteer, display: annualHoursPerVolunteer.toFixed(2) }],
    note: `${annualHoursFormula}。每一格为8小时，仅作单位换算，不表示实际服务天数或每个人的时长。`,
    sourceId: 'service',
  },
  wages: {
    title: '基金会专职人员样本年薪', time: '2024年', unit: '元 / 年', max: 100000,
    rows: [
      { label: '平均数', value: figures.foundationMean, display: formatInteger(figures.foundationMean) },
      { label: '中位数', value: figures.foundationMedian, display: formatInteger(figures.foundationMedian) },
    ],
    note: '两条均来自基金会披露数据，专职人员有效样本量未见披露。全国城镇非私营单位年均工资在正文单列，统计对象不同。',
    sourceId: 'foundation',
  },
  wellbeing: {
    title: '公益从业者样本中的量表结果', time: '2025年刊发；调查起止日期未核实', unit: `%，n = ${figures.wellbeingSample}`, max: 100,
    rows: [
      { label: 'MBI-GS：一定程度或较严重倦怠', value: burnoutPercent, display: burnoutPercent.toFixed(2) },
      { label: 'PHQ-9：得分 ≥ 5', value: figures.phq9 },
      { label: 'GAD-7：得分 ≥ 5', value: figures.gad7 },
      { label: 'SWLS：三个不满意分组', value: figures.dissatisfied },
    ],
    note: '各量表独立，分组可以重叠。便利和滚雪球样本，量表分组不同于临床诊断。', sourceId: 'wellbeing',
  },
} satisfies Record<string, ChartDefinition>

export type EvidenceChartId = keyof typeof charts

export function EvidenceChart({ chartId, location }: { chartId: EvidenceChartId; location: string }) {
  const chart: ChartDefinition = charts[chartId]
  return (
    <figure className={'evidence-figure evidence-figure--' + chartId}>
      <figcaption>
        <strong>{chart.title}</strong>
        <span>{chart.time} · {chart.unit}</span>
      </figcaption>
      <ul className="evidence-bars">
        {chart.rows.map(({ label, value, display }) => (
          <li key={label}>
            <div><span>{label}</span><strong>{display ?? value}</strong></div>
            <svg viewBox={'0 0 ' + chart.max + ' 8'} preserveAspectRatio="none" aria-hidden="true">
              <rect width={chart.max} height="8" fill="currentColor" opacity=".14" />
              <rect width={value} height="8" fill="currentColor" />
              {chartId === 'time' && Array.from({ length: 7 }, (_, index) => (
                <path key={index} d={'M' + (index + 1) * 8 + ' 0V8'} stroke="var(--chart-paper)" strokeWidth=".35" />
              ))}
            </svg>
          </li>
        ))}
      </ul>
      <div className="evidence-scale" aria-hidden="true"><span>0</span><span>{formatInteger(chart.max)}</span></div>
      <p>{chart.note} <span>来源</span><SourceCitation sourceId={chart.sourceId} anchor={'chart-' + chartId} location={location + '图表'} /></p>
    </figure>
  )
}
