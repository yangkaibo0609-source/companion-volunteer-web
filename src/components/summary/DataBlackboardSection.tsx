import { Fragment, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from 'react'
import { dataBlackboardScenes, type BlackboardMetric, type DataBlackboardScene as Scene, type SourceParagraph as SourceParagraphData } from '../../data/dataBlackboard'
import { dataSectionCovers, type SectionCoverAsset } from '../../data/sectionCovers'
import { citationAnchor } from '../../data/editorialSources'
import { SectionCover } from './SectionCover'
import { InlineDataChart } from './InlineDataChart'
import { SourceCitation } from './SourceNotes'
import { MentalFigure, RehabFigure, RegistrationFigure, WageFigure } from './VerifiedFigures'
import { VolunteerMessageWall } from './VolunteerMessageWall'
import { VolunteerPhotoWall } from './VolunteerPhotoWall'
import { VolunteerVoiceWall } from './VolunteerVoiceWall'

type DataBlackboardSectionProps = {
  sectionRef?: RefObject<HTMLElement | null>
}

function SourceParagraph({ paragraph, index, sceneId }: { paragraph: SourceParagraphData; index: number; sceneId: string }) {
  const hasSource = (id: string) => paragraph.segments.some((segment) => segment.source?.id === id)
  return (
    <>
      {paragraph.segments.length > 0 && (
        <p style={{ '--line-index': index } as CSSProperties}>
          {paragraph.segments.map((segment, segmentIndex) => (
            <span className={segment.emphasis ? 'source-emphasis' : undefined} key={`${segment.text}-${segmentIndex}`}>
              {segment.text}
              {segment.source && <SourceCitation evidence={segment.source} anchor={citationAnchor(sceneId, index, segmentIndex)} />}
            </span>
          ))}
        </p>
      )}
      {sceneId === 'group' && hasSource('rehab') && <RehabFigure />}
      {sceneId === 'volunteers' && hasSource('registered') && <RegistrationFigure />}
      {sceneId === 'dilemma' && hasSource('mental') && <MentalFigure />}
      {sceneId === 'dilemma' && hasSource('wages') && <WageFigure />}
      {sceneId === 'time' && hasSource('service') && (
        <figure className="editorial-interview-quote">
          <blockquote>“机构离学校远来回两小时，觉得很折腾很累。”</blockquote>
          <figcaption><a href="#volunteer-message-03">受访者03 · 阅读完整留言 ↗</a></figcaption>
        </figure>
      )}
      {sceneId === 'echo' && hasSource('rehab') && (
        <figure className="editorial-interview-quote">
          <blockquote>“读不懂孩子们的语言”</blockquote>
          <figcaption><a href="#interview-story-aping">志愿者访谈 · 阅读陪护故事 ↗</a></figcaption>
        </figure>
      )}
      {paragraph.chart && <InlineDataChart chart={paragraph.chart} />}
    </>
  )
}

function ChalkReveal({ paragraphs, visible, sceneId }: { paragraphs: SourceParagraphData[]; visible: boolean; sceneId: string }) {
  return (
    <div className={`chalk-lines${visible ? ' is-visible' : ''}`}>
      {paragraphs.map((paragraph, index) => <SourceParagraph index={index} key={`${index}-${paragraph.segments.map((segment) => segment.text).join('')}`} paragraph={paragraph} sceneId={sceneId} />)}
    </div>
  )
}

function ChalkMetric({
  metric,
  index,
  visible,
  selected,
  onSelect,
}: {
  metric: BlackboardMetric
  index: number
  visible: boolean
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      aria-pressed={selected}
      className={`chalk-metric${visible ? ' is-visible' : ''}${selected ? ' is-selected' : ''}`}
      onClick={onSelect}
      style={{ '--metric-index': index } as CSSProperties}
      type="button"
    >
      <strong>{metric.value}</strong>
      <span>{metric.label}</span>
    </button>
  )
}

function ChalkTimeline({ items, visible }: { items?: string[]; visible: boolean }) {
  if (!items?.length) return null

  return (
    <div className={`chalk-timeline${visible ? ' is-visible' : ''}`}>
      {items.map((item, index) => (
        <span key={item} style={{ '--time-index': index } as CSSProperties}>
          {item}
        </span>
      ))}
    </div>
  )
}

function HangingBlackboard({
  scene,
  open,
  notesId,
  onToggle,
}: {
  scene: Scene
  open: boolean
  notesId: string
  onToggle: () => void
}) {
  const [pull, setPull] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [settling, setSettling] = useState(false)
  const startY = useRef<number | null>(null)
  const dragged = useRef(false)

  useEffect(() => {
    if (!settling) return
    const timeout = window.setTimeout(() => setSettling(false), 760)
    return () => window.clearTimeout(timeout)
  }, [settling])

  const toggle = () => {
    setSettling(true)
    onToggle()
  }

  const beginPull = (event: PointerEvent<HTMLButtonElement>) => {
    dragged.current = false
    // Touch keeps native page scrolling and can toggle the board with a tap.
    if (event.pointerType === 'touch' || event.button !== 0) return
    startY.current = event.clientY
    setSettling(false)
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const movePull = (event: PointerEvent<HTMLButtonElement>) => {
    if (startY.current === null) return
    const distance = event.clientY - startY.current
    if (Math.abs(distance) > 4) dragged.current = true
    setPull(Math.min(Math.max(0, distance) / (open ? 58 : 92), 1))
  }

  const finishPull = (event: PointerEvent<HTMLButtonElement>, cancelled = false) => {
    if (startY.current === null) return
    const distance = event.clientY - startY.current
    startY.current = null
    setDragging(false)
    setPull(0)
    if (!cancelled && dragged.current && distance > (open ? 58 * .62 : 92 * .46)) toggle()
  }

  return (
    <button
      aria-controls={notesId}
      aria-expanded={open}
      className={`data-blackboard${open ? ' is-open' : ''}${dragging ? ' is-dragging' : ''}${settling ? ' is-settling' : ''}${pull > (open ? .62 : .46) ? ' is-armed' : ''}`}
      onClick={(event) => {
        if (event.detail === 0 || !dragged.current) toggle()
        dragged.current = false
      }}
      onLostPointerCapture={(event) => finishPull(event, true)}
      onPointerCancel={(event) => finishPull(event, true)}
      onPointerDown={beginPull}
      onPointerMove={movePull}
      onPointerUp={finishPull}
      style={{ '--board-pull': pull } as CSSProperties}
      type="button"
    >
      <span className="data-blackboard__ropes" aria-hidden="true" />
      <span className="data-blackboard__surface">
        <span className="data-blackboard__label">{scene.label}</span>
        <strong>{scene.question}</strong>
        <span className="data-blackboard__disclosure" aria-hidden="true">{open ? '收起数据 −' : '展开数据 ＋'}</span>
        <span className="data-blackboard__tray" aria-hidden="true" />
      </span>
    </button>
  )
}

function DataBlackboardScene({ scene }: { scene: Scene }) {
  const [open, setOpen] = useState(true)
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null)
  const notesId = `${scene.id}-blackboard-notes`

  return (
    <section id={`${scene.id}-blackboard`} className={`data-blackboard-scene data-blackboard-scene--${scene.id}${open ? ' is-open' : ''}`}>
      <div className="data-blackboard-scene__board">
        <HangingBlackboard notesId={notesId} onToggle={() => setOpen((current) => !current)} open={open} scene={scene} />
      </div>

      <div className="data-blackboard-scene__notes" hidden={!open} id={notesId}>
        <div className="chalk-notes-paper is-visible">
          <span className="chalk-notes-paper__pin" aria-hidden="true" />
          <ChalkReveal paragraphs={scene.paragraphs} visible sceneId={scene.id} />
          <div
            className="chalk-metric-cluster is-visible"
            style={{ '--metric-count': Math.min(scene.metrics.length, 4) } as CSSProperties}
          >
            {scene.metrics.map((metric, index) => (
              <ChalkMetric
                key={`${metric.value}${metric.label}`}
                metric={metric}
                index={index}
                selected={selectedMetric === `${metric.value}${metric.label}`}
                visible
                onSelect={() => setSelectedMetric((current) => (current === `${metric.value}${metric.label}` ? null : `${metric.value}${metric.label}`))}
              />
            ))}
          </div>
          {scene.postscript && (
            <section className="chalk-postscript" aria-label="时间的重量补充叙事">
              <div className="chalk-postscript__copy">
                {scene.postscript.paragraphs.map((text, index) => (
                  index === scene.postscript?.headingIndex
                    ? <h3 key={text}>{text}</h3>
                    : <p key={text}>{text}</p>
                ))}
              </div>
            </section>
          )}
          <ChalkTimeline items={scene.timeline} visible />
          {scene.closing && (
            <div className="chalk-closing is-visible">
              <SourceParagraph index={scene.paragraphs.length} paragraph={scene.closing} sceneId={scene.id} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function DataBlackboardSection({ sectionRef }: DataBlackboardSectionProps) {
  useEffect(() => {
    if (document.head.querySelector('[data-dycharts-preconnect]')) return

    const preconnect = document.createElement('link')
    preconnect.rel = 'preconnect'
    preconnect.href = 'https://dycharts.com'
    preconnect.crossOrigin = 'anonymous'
    preconnect.dataset.dychartsPreconnect = 'true'

    const dnsPrefetch = document.createElement('link')
    dnsPrefetch.rel = 'dns-prefetch'
    dnsPrefetch.href = 'https://dycharts.com'

    document.head.append(preconnect, dnsPrefetch)
  }, [])

  const coverBeforeScene: Record<string, SectionCoverAsset | undefined> = {
    group: dataSectionCovers.group,
    time: dataSectionCovers.time,
    dilemma: dataSectionCovers.dilemma,
    echo: dataSectionCovers.echo,
  }

  return (
    <section ref={sectionRef} className="data-blackboard-section" aria-label="数据黑板">
      {dataBlackboardScenes.map((scene) => {
        const cover = coverBeforeScene[scene.id]
        return (
          <Fragment key={scene.id}>
            {cover && (
              <SectionCover
                ariaLabel={cover.ariaLabel}
                id={cover.id}
                image={cover.image}
                webpImage={cover.webpImage}
                nextSectionId={`${scene.id}-blackboard`}
              />
            )}
            <DataBlackboardScene scene={scene} />
            {scene.id === 'volunteers' && (
              <>
                <VolunteerPhotoWall />
                <VolunteerVoiceWall />
              </>
            )}
            {scene.id === 'time' && <VolunteerMessageWall />}
          </Fragment>
        )
      })}
    </section>
  )
}
