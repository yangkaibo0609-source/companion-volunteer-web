import { sources } from '../../data/editorialSources'
import { SourceCitation } from './SourceNotes'

type Bar = { label: string; value: number; display?: string }
const wages: Bar[] = [
  { label: '城镇非私营单位就业人员 · 平均', value: 124110, display: '124,110' },
  { label: '基金会专职人员 · 平均', value: 81452, display: '81,452' },
  { label: '基金会专职人员 · 中位数', value: 66000, display: '66,000' },
]
const mental: Bar[] = [
  { label: '职业倦怠 MBI-GS · 一定程度或较严重', value: 27.23 },
  { label: '抑郁症状 PHQ-9 · 得分 ≥ 5', value: 63.86 },
  { label: '焦虑症状 GAD-7 · 得分 ≥ 5', value: 67.33 },
  { label: '生活满意度 SWLS · 三个不满意分组', value: 43.56 },
]

function Bars({ items, limit, unit }: { items: Bar[]; limit: number; unit: string }) {
  return <ul className="evidence-figure__bars">
    {items.map(({ label, value, display }) => (
      <li key={label}>
        <div><span>{label}</span><strong>{display ?? value} {unit}</strong></div>
        <meter min={0} max={limit} value={value} aria-label={label} />
      </li>
    ))}
  </ul>
}

export function RehabFigure() {
  return <figure className="evidence-figure evidence-figure--rehab" aria-labelledby="rehab-figure-title">
    <h3 id="rehab-figure-title">2025年，全国康复服务与救助</h3>
    <dl className="evidence-figure__numbers">
      <div><dt>获得康复救助的残疾儿童</dt><dd>51.3<small> 万名</small></dd></div>
      <div><dt>获得基本康复服务的残疾人</dt><dd>795.9<small> 万人</small></dd></div>
    </dl>
    <p>获得基本康复服务的持证人士中：</p>
    <Bars items={[{label:'智力残疾人',value:66.3},{label:'精神残疾人',value:152.8}]} limit={160} unit="万人" />
    <figcaption>儿童康复救助和基本康复服务为公报的分别统计项目。中国残联《2025年残疾人事业发展统计公报》<SourceCitation evidence={sources.rehab} anchor="figure-rehab" /></figcaption>
  </figure>
}

export function RegistrationFigure() {
  return <figure className="evidence-figure" aria-labelledby="registration-figure-title">
    <h3 id="registration-figure-title">全国志愿者的两种统计口径</h3>
    <dl className="evidence-figure__numbers">
      <div><dt>2024年 · 全国志愿者总数</dt><dd>2.68<small> 亿人</small></dd></div>
      <div><dt>截至2025年11月 · 全国实名登记</dt><dd>2.4<small> 亿人</small></dd></div>
    </dl>
    <figcaption>《中国慈善发展报告（2025）》<SourceCitation evidence={sources.volunteers} anchor="figure-registered-total" />　郭方天，2026年4月7日<SourceCitation evidence={sources.registered} anchor="figure-registered-date" /></figcaption>
  </figure>
}

export function MentalFigure() {
  return <figure className="evidence-figure" aria-labelledby="mental-figure-title">
    <h3 id="mental-figure-title">公益从业者的量表结果</h3>
    <Bars items={mental} limit={100} unit="%" />
    <figcaption>202份有效答卷。各条呈现对应量表的得分和分组。《公益人职业倦怠和心理健康调查报告》<SourceCitation evidence={sources.mental} anchor="figure-mental" /></figcaption>
  </figure>
}

export function WageFigure() {
  return <figure className="evidence-figure" aria-labelledby="wages-figure-title">
    <h3 id="wages-figure-title">2024年，全国工资与基金会薪酬</h3>
    <Bars items={wages} limit={130000} unit="元/年" />
    <figcaption>全国城镇非私营单位就业人员与基金会披露的专职人员样本。国家统计局<SourceCitation evidence={sources.wages} anchor="figure-wages" />　基金会行业薪酬报告<SourceCitation evidence={sources.foundation} anchor="figure-foundation" /></figcaption>
  </figure>
}
