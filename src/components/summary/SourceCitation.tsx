import { useEffect, useState } from 'react'
import { sources, type EvidenceSource, type SourceId } from '../../data/dataSources'

function SourceFields({ source }: { source: EvidenceSource }) {
  return (
    <>
      <span>发布机构：{source.organization}</span>
      <span>发布日期：{source.published}</span>
      <span>统计年份：{source.period}</span>
      <span>样本量：{source.sample}</span>
      <span>统计口径：{source.scope}</span>
      <a href={source.url} target="_blank" rel="noreferrer">查阅原始材料</a>
    </>
  )
}

export function SourceCitation({ sourceId, anchor, location }: {
  sourceId: SourceId
  anchor: string
  location: string
}) {
  const [open, setOpen] = useState(false)
  const source = sources[sourceId]
  const id = 'citation-' + anchor + '-' + sourceId

  return (
    <span className="source-citation">
      <sup>
        <button
          type="button"
          id={id}
          className="source-citation__button"
          data-source-id={sourceId}
          data-citation-location={location}
          aria-label={'查看来源' + source.number + '：' + source.title}
          aria-expanded={open}
          aria-controls={id + '-detail'}
          onClick={() => setOpen(!open)}
        >[{source.number}]</button>
      </sup>
      <span id={id + '-detail'} className="source-citation__detail" hidden={!open}>
        <strong>{source.title}</strong>
        <SourceFields source={source} />
        <a href={'#source-' + sourceId}>在文末来源中查看</a>
      </span>
    </span>
  )
}

export function SourceIndex() {
  const [references, setReferences] = useState<{ source: string; id: string; label: string }[]>([])

  useEffect(() => {
    setReferences(Array.from(document.querySelectorAll<HTMLButtonElement>('[data-source-id]'), (button) => ({
      source: button.dataset.sourceId ?? '',
      id: button.id,
      label: button.dataset.citationLocation ?? '',
    })))
  }, [])

  return (
    <section className="source-index" aria-labelledby="source-index-title">
      <h2 id="source-index-title">参考来源</h2>
      <ol>
        {Object.entries(sources).map(([sourceId, source]) => {
          const places = references.filter((reference) => reference.source === sourceId)
          return (
            <li key={sourceId} id={'source-' + sourceId} tabIndex={-1}>
              <h3>{source.title}</h3>
              <SourceFields source={source} />
              {places.length > 0 && (
                <ul className="source-index__returns" aria-label="返回对应段落或图表">
                  {places.map((place) => (
                    <li key={place.id}><a href={'#' + place.id}>返回{place.label}</a></li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
